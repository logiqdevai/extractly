import http from 'node:http';
import type { AddressInfo } from 'node:net';
import type { INestApplication } from '@nestjs/common';

export interface StreamEvent {
  type: string;
  data: any;
}

export interface OpenStream {
  status: number;
  events: StreamEvent[];
  /** Resolves when an event of `type` arrives (optionally matching `where`). */
  waitFor: (
    type: string,
    where?: (data: any) => boolean,
    timeoutMs?: number,
  ) => Promise<StreamEvent>;
  close: () => void;
}

/** Opens an SSE connection the way a browser EventSource does (plain GET, token in the URL). */
export async function openStream(
  app: INestApplication,
  path: string,
): Promise<OpenStream> {
  const server = app.getHttpServer() as http.Server;
  if (!server.listening)
    await new Promise<void>((done) => server.listen(0, done));
  const { port } = server.address() as AddressInfo;

  return new Promise((resolve, reject) => {
    const events: StreamEvent[] = [];
    const waiters: {
      type: string;
      where?: (data: any) => boolean;
      done: (event: StreamEvent) => void;
    }[] = [];
    let buffer = '';

    const req = http.get(
      {
        host: '127.0.0.1',
        port,
        path,
        headers: { Accept: 'text/event-stream' },
      },
      (res) => {
        res.setEncoding('utf8');
        res.on('data', (chunk: string) => {
          buffer += chunk;
          let separator = buffer.indexOf('\n\n');
          while (separator >= 0) {
            const block = buffer.slice(0, separator);
            buffer = buffer.slice(separator + 2);
            separator = buffer.indexOf('\n\n');
            let type = 'message';
            const data: string[] = [];
            for (const line of block.split('\n')) {
              if (line.startsWith('event:')) type = line.slice(6).trim();
              else if (line.startsWith('data:'))
                data.push(line.slice(5).trim());
            }
            if (!data.length) continue;
            let parsed: unknown = data.join('\n');
            try {
              parsed = JSON.parse(parsed as string);
            } catch {
              // keep raw text
            }
            const event = { type, data: parsed };
            events.push(event);
            for (const waiter of [...waiters]) {
              if (
                waiter.type === type &&
                (!waiter.where || waiter.where(parsed))
              ) {
                waiters.splice(waiters.indexOf(waiter), 1);
                waiter.done(event);
              }
            }
          }
        });
        resolve({
          status: res.statusCode ?? 0,
          events,
          waitFor: (type, where, timeoutMs = 15_000) => {
            const existing = events.find(
              (event) => event.type === type && (!where || where(event.data)),
            );
            if (existing) return Promise.resolve(existing);
            return new Promise((done, fail) => {
              const timer = setTimeout(
                () =>
                  fail(new Error(`No "${type}" event within ${timeoutMs}ms`)),
                timeoutMs,
              );
              waiters.push({
                type,
                where,
                done: (event) => {
                  clearTimeout(timer);
                  done(event);
                },
              });
            });
          },
          close: () => req.destroy(),
        });
      },
    );
    req.on('error', (error) => {
      if ((error as NodeJS.ErrnoException).code !== 'ECONNRESET') reject(error);
    });
  });
}

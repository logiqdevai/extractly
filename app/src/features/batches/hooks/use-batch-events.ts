import { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { getEventStreamToken, eventStreamUrl } from "../services/batches.services";
import { BatchEventTypes, StreamStates, type BatchCounts, type BatchDetail, type StreamState } from "../interfaces/batches.interfaces";
import { BATCHES_KEY, DASHBOARD_KEY, DOCUMENTS_KEY } from "./use-batches";

const RECONNECT_DELAYS_MS = [1_000, 2_000, 5_000, 10_000, 20_000];

/**
 * Live updates for one batch over Server-Sent Events. Events only say *what* changed (ids, statuses,
 * counts); the hook refreshes the matching queries so the screen always shows the server's state.
 * After any (re)connect the server sends `ready` and everything is reloaded, so nothing is missed.
 */
export function useBatchEvents(batchId: string | undefined): StreamState {
  const queryClient = useQueryClient();
  const [state, setState] = useState<StreamState>(StreamStates.CONNECTING);
  const refreshTimer = useRef<number | null>(null);

  useEffect(() => {
    if (!batchId) return;
    let source: EventSource | null = null;
    let retryTimer: number | null = null;
    let attempt = 0;
    let closed = false;

    const refreshDocuments = () => {
      // Many status events can arrive at once; refetch at most a few times per second.
      if (refreshTimer.current !== null) return;
      refreshTimer.current = window.setTimeout(() => {
        refreshTimer.current = null;
        queryClient.invalidateQueries({ queryKey: [DOCUMENTS_KEY] });
        queryClient.invalidateQueries({ queryKey: [BATCHES_KEY, "validation", batchId] });
      }, 300);
    };

    const setCounts = (counts: BatchCounts) => {
      queryClient.setQueryData<BatchDetail>([BATCHES_KEY, "detail", batchId], (batch) => (batch ? { ...batch, counts } : batch));
    };

    const parse = (event: MessageEvent) => {
      try {
        return JSON.parse(event.data);
      } catch {
        return {};
      }
    };

    const scheduleReconnect = () => {
      if (closed) return;
      setState(StreamStates.RECONNECTING);
      const delay = RECONNECT_DELAYS_MS[Math.min(attempt, RECONNECT_DELAYS_MS.length - 1)];
      attempt += 1;
      retryTimer = window.setTimeout(connect, delay);
    };

    async function connect() {
      if (closed) return;
      try {
        const { token } = await getEventStreamToken(batchId as string);
        if (closed) return;
        source = new EventSource(eventStreamUrl(batchId as string, token));
      } catch {
        scheduleReconnect();
        return;
      }

      source.addEventListener(BatchEventTypes.READY, () => {
        attempt = 0;
        setState(StreamStates.LIVE);
        queryClient.invalidateQueries({ queryKey: [BATCHES_KEY, "detail", batchId] });
        refreshDocuments();
      });
      source.addEventListener(BatchEventTypes.DOCUMENT_STATUS, refreshDocuments);
      source.addEventListener(BatchEventTypes.DOCUMENTS_CHANGED, () => {
        queryClient.invalidateQueries({ queryKey: [BATCHES_KEY, "detail", batchId] });
        refreshDocuments();
      });
      source.addEventListener(BatchEventTypes.BATCH_PROGRESS, (event) => {
        const data = parse(event as MessageEvent);
        if (data.counts) setCounts(data.counts);
      });
      source.addEventListener(BatchEventTypes.BATCH_COMPLETED, (event) => {
        const data = parse(event as MessageEvent);
        if (data.counts) setCounts(data.counts);
        queryClient.invalidateQueries({ queryKey: [BATCHES_KEY] });
        queryClient.invalidateQueries({ queryKey: [DASHBOARD_KEY] });
        refreshDocuments();
      });
      source.addEventListener(BatchEventTypes.EXPORT_READY, () => {
        queryClient.invalidateQueries({ queryKey: ["exports"] });
        queryClient.invalidateQueries({ queryKey: [BATCHES_KEY, "detail", batchId] });
      });
      source.onerror = () => {
        // The stream token is short-lived, so get a new one instead of letting EventSource retry with the old one.
        source?.close();
        source = null;
        scheduleReconnect();
      };
    }

    void connect();
    return () => {
      closed = true;
      source?.close();
      if (retryTimer !== null) window.clearTimeout(retryTimer);
      if (refreshTimer.current !== null) {
        window.clearTimeout(refreshTimer.current);
        refreshTimer.current = null;
      }
    };
  }, [batchId, queryClient]);

  return state;
}

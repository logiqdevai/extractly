import { ConfigService } from '@nestjs/config';
import { FileBufferStore, MemoryLimitError } from './file-buffer.store';

const MB = 1024 * 1024;

function store(totalMb = 3, batchMb = 2): FileBufferStore {
  const values: Record<string, number> = {
    PROCESSING_MAX_MEMORY_MB: totalMb,
    UPLOAD_MAX_BATCH_PENDING_MB: batchMb,
  };
  return new FileBufferStore({
    get: (key: string) => values[key],
  } as unknown as ConfigService);
}

describe('FileBufferStore', () => {
  it('holds and releases files, tracking memory', () => {
    const files = store();
    files.put('d1', 'b1', Buffer.alloc(MB));
    expect(files.has('d1')).toBe(true);
    expect(files.usedBytes).toBe(MB);
    files.release('d1');
    expect(files.has('d1')).toBe(false);
    expect(files.usedBytes).toBe(0);
    expect(files.bytesForBatch('b1')).toBe(0);
  });

  it('enforces the per-batch limit', () => {
    const files = store(10, 2);
    files.put('d1', 'b1', Buffer.alloc(2 * MB));
    expect(() => files.put('d2', 'b1', Buffer.alloc(1))).toThrow(
      MemoryLimitError,
    );
    expect(() => files.put('d3', 'b2', Buffer.alloc(MB))).not.toThrow();
  });

  it('enforces the global limit', () => {
    const files = store(3, 2);
    files.put('d1', 'b1', Buffer.alloc(2 * MB));
    files.put('d2', 'b2', Buffer.alloc(MB));
    expect(() => files.assertCapacity('b3', 1)).toThrow(MemoryLimitError);
  });

  it('replacing a file does not double count it', () => {
    const files = store();
    files.put('d1', 'b1', Buffer.alloc(MB));
    files.put('d1', 'b1', Buffer.alloc(MB));
    expect(files.usedBytes).toBe(MB);
  });

  it('lists held ids and clears everything', () => {
    const files = store();
    files.put('d1', 'b1', Buffer.alloc(10));
    files.put('d2', 'b1', Buffer.alloc(10));
    expect(files.heldDocumentIds().sort()).toEqual(['d1', 'd2']);
    files.releaseMany(['d1']);
    expect(files.size).toBe(1);
    files.clear();
    expect(files.usedBytes).toBe(0);
  });
});

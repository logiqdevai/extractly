import { Global, Module } from '@nestjs/common';
import { FileBufferStore } from './file-buffer.store';

/** Global so every module shares the same single in-memory store. */
@Global()
@Module({
  providers: [FileBufferStore],
  exports: [FileBufferStore],
})
export class FileBufferModule {}

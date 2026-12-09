/** A processing failure with a message that is safe to show to the user (never file content). */
export class ProcessingError extends Error {
  constructor(
    message: string,
    readonly retryable: boolean,
    /** The file itself is the problem (empty, damaged, unsupported): uploading it again cannot help. */
    readonly permanent = false,
  ) {
    super(message);
    this.name = 'ProcessingError';
  }
}

export const NEEDS_FILE_MESSAGE = 'Please upload this file again';

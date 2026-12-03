/** A processing failure with a message that is safe to show to the user (never file content). */
export class ProcessingError extends Error {
  constructor(
    message: string,
    readonly retryable: boolean,
  ) {
    super(message);
    this.name = 'ProcessingError';
  }
}

export const NEEDS_FILE_MESSAGE = 'Please upload this file again';

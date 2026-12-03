import OpenAI from 'openai';

/**
 * Error raised by the AI layer. `retryable` tells the background job whether trying again later can help
 * (rate limits, timeouts, 5xx) or not (bad input, refused content, missing key).
 */
export class AiRequestError extends Error {
  constructor(
    message: string,
    readonly retryable: boolean,
    readonly status?: number,
  ) {
    super(message);
    this.name = 'AiRequestError';
  }
}

export function toAiRequestError(error: unknown): AiRequestError {
  if (error instanceof AiRequestError) return error;

  if (error instanceof OpenAI.RateLimitError) {
    return new AiRequestError(
      'The AI service is busy (rate limit). Will retry.',
      true,
      429,
    );
  }
  if (error instanceof OpenAI.APIConnectionTimeoutError) {
    return new AiRequestError('The AI service timed out. Will retry.', true);
  }
  if (error instanceof OpenAI.APIConnectionError) {
    return new AiRequestError(
      'Could not reach the AI service. Will retry.',
      true,
    );
  }
  if (error instanceof OpenAI.InternalServerError) {
    return new AiRequestError(
      'The AI service had a temporary error. Will retry.',
      true,
      error.status,
    );
  }
  if (
    error instanceof OpenAI.AuthenticationError ||
    error instanceof OpenAI.PermissionDeniedError
  ) {
    return new AiRequestError(
      'The AI service rejected the API key. Check OPENAI_API_KEY.',
      false,
      error.status,
    );
  }
  if (error instanceof OpenAI.APIError) {
    const status = typeof error.status === 'number' ? error.status : undefined;
    const retryable =
      status === 408 ||
      status === 409 ||
      (status !== undefined && status >= 500);
    return new AiRequestError(
      `The AI service rejected the request (${status ?? 'error'}).`,
      retryable,
      status,
    );
  }
  return new AiRequestError(
    error instanceof Error ? error.message : 'Unknown AI error',
    false,
  );
}

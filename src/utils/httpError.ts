export class HttpError extends Error {
  public readonly statusCode: number;
  public readonly details?: unknown;

  constructor(statusCode: number, message: string, details?: unknown) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    Error.captureStackTrace?.(this, HttpError);
  }
}

export const isHttpError = (error: unknown): error is HttpError =>
  error instanceof HttpError && typeof error.statusCode === 'number';

export default HttpError;


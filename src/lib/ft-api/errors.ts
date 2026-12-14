export type FtErrorCode = "unauthorized" | "rate_limited" | "unavailable";

export class FtApiError extends Error {
  readonly code: FtErrorCode;

  constructor(code: FtErrorCode, message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "FtApiError";
    this.code = code;
  }
}

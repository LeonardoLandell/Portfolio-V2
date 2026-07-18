export class RepositoryError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message);
    this.name = "RepositoryError";
    this.cause = options?.cause;
  }
}

export function ensureData<T>(data: T | null | undefined, message: string): NonNullable<T> {
  if (data === null || data === undefined) throw new RepositoryError(message);
  return data;
}

export function throwIfError(error: unknown, message: string): void {
  if (error) throw new RepositoryError(message, { cause: error });
}

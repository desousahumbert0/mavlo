/** An error with a stable code, so each language can show its own message. */
export class ToolError extends Error {
  constructor(public readonly code: string) {
    super(code);
    this.name = "ToolError";
  }
}

export const errorCode = (e: unknown): string | null => (e instanceof ToolError ? e.code : null);

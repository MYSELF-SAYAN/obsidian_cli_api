/**
 * Helper to convert request parameters into Obsidian CLI arguments.
 * It joins each key with its value as `key=value`.
 * Values that are arrays are repeated (`key=val1 key=val2`).
 */
export function buildCliArgs(params: Record<string, any>): string[] {
  const args: string[] = [];
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    if (Array.isArray(value)) {
      for (const v of value) {
        args.push(`${key}=${v}`);
      }
    } else {
      args.push(`${key}=${value}`);
    }
  }
  return args;
}

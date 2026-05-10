export function parseObsidianOutput(input: string) {
  const lines = input
    .split("\n")
    .map(l => l.trim())
    .filter(Boolean);

  // -----------------------------
  // 1. KEY-VALUE FORMAT
  // -----------------------------
  const isKV = lines.some(l => l.includes("\t"));

  if (isKV) {
    const obj: Record<string, any> = {};

    for (const line of lines) {
      const [key, value] = line.split("\t");
      obj[key] = value;
    }

    return {
      type: "kv",
      data: obj
    };
  }

  // -----------------------------
  // 2. LIST FORMAT
  // -----------------------------
  const isList =
    lines.length > 1 &&
    !lines[0].includes(":") &&
    !lines[0].includes("\t");

  if (isList) {
    return {
      type: "list",
      data: lines
    };
  }

  // -----------------------------
  // 3. MESSAGE FORMAT
  // -----------------------------
  return {
    type: "message",
    data: lines.join("\n")
  };
}
export function encodeMarkdown(md: string): string {
  return md
    // escape backslashes first
    .replace(/\\/g, "\\\\")
    // escape quotes (important for CLI)
    .replace(/"/g, '\\"')
    // normalize newlines for CLI transport
    .replace(/\r\n/g, "\n");
}
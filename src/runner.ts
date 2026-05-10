import { spawn } from "child_process";

export function runObsidian(command: string, args: string[] = []) {
  return new Promise<string>((resolve, reject) => {
    const child = spawn("obsidian", [command, ...args]);

    let output = "";
    let error = "";

    child.stdout.on("data", (data) => {
      output += data.toString();
    });

    child.stderr.on("data", (data) => {
      error += data.toString();
    });

    child.on("close", (code) => {
      if (code === 0) resolve(output.trim());
      else reject(error || `Exit code ${code}`);
    });

    child.on("error", reject);
  });
}
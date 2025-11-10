import { execSync } from "node:child_process";

export const executeCommand = (command) => {
  try {
    const output = execSync(command, {
      encoding: "utf-8",
      maxBuffer: 10 * 1024 * 1024,
    });
    return output || "Command executed successfully (no output)";
  } catch (error) {
    return `Error: ${error.message}\nStderr: ${error.stderr || ""}`;
  }
};

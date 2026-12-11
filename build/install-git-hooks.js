import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import process from "node:process";

if (existsSync(".git") && existsSync("node_modules/lint-staged") && !process.env.CI) {
  const hooksPath = execFileSync("git", ["config", "--default", ".githooks", "--get", "core.hooksPath"], {
    encoding: "utf8",
  }).trim();

  if (hooksPath === ".githooks") {
    execFileSync("git", ["config", "--local", "core.hooksPath", ".githooks"]);
  } else {
    process.stderr.write(
      `Existing Git hooks path: ${hooksPath}. Call npm run format:staged from its pre-commit hook.\n`,
    );
  }
}

import assert from "node:assert/strict";
import test from "node:test";
import { verifyModuleFiles } from "../build/verify-package.js";

test("the module package rejects repository files, tests and pack sources", () => {
  for (const name of ["wiki/runtime.md", "assets/tests/data.json", "packs-src/demo/item.json", "README.md"]) {
    const files = new Map([[name, Buffer.from("unexpected")]]);
    assert.throws(() => verifyModuleFiles(files), /Development or unexpected file/u);
  }
});

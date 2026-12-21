import assert from "node:assert/strict";
import fs from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { packageExistingDirectory, prepareRelease } from "../build/release.js";
import { verifyModuleFiles } from "../build/verify-package.js";

test("the module package rejects repository files, tests and pack sources", () => {
  for (const name of ["wiki/runtime.md", "assets/tests/data.json", "packs-src/demo/item.json", "README.md"]) {
    const files = new Map([[name, Buffer.from("unexpected")]]);
    assert.throws(() => verifyModuleFiles(files), /Development or unexpected file/u);
  }
});

function fixture(t) {
  const projectRoot = fs.mkdtempSync(path.join(tmpdir(), "foundry-release-"));
  t.after(() => fs.rmSync(projectRoot, { recursive: true, force: true }));
  const moduleDirectory = path.join(projectRoot, "example-module");
  const artifactDirectory = path.join(projectRoot, "artifacts");
  const tag = "1.2.3";
  const manifest = {
    id: "example-module",
    title: "Example Module",
    version: tag,
    compatibility: { minimum: "14" },
    esmodules: ["module.js"],
  };
  fs.mkdirSync(moduleDirectory);
  fs.writeFileSync(path.join(moduleDirectory, "module.json"), JSON.stringify(manifest));
  fs.writeFileSync(path.join(moduleDirectory, "module.js"), "export {};\n");
  fs.writeFileSync(path.join(projectRoot, "CHANGELOG.md"), `## [${tag}] - 2026-11-19\n\n### Added\n\n- Test.\n`);
  return { projectRoot, moduleDirectory, artifactDirectory, tag, repository: "example-owner/example-module" };
}

for (const prepare of [prepareRelease, packageExistingDirectory]) {
  test(prepare.name + " preserves the previous release when the requested version has no changelog entry", (t) => {
    const input = fixture(t);
    packageExistingDirectory(input);
    const names = ["module.json", "module.zip", "install-section.md", "changelog-section.md"];
    const previous = names.map((name) => fs.readFileSync(path.join(input.artifactDirectory, name)));

    assert.throws(() => prepare({ ...input, tag: "99.98.97" }), /exactly one section/u);
    for (const [index, name] of names.entries()) {
      assert.deepEqual(fs.readFileSync(path.join(input.artifactDirectory, name)), previous[index], name);
    }
  });
}

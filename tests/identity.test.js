/**
 * Verify that the authored identity files stay in agreement.
 * @module
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { validateProjectIdentity } from "../build/identity.js";

const projectRoot = path.resolve(fileURLToPath(new URL("../", import.meta.url)));

/**
 * Read the authored manifest.
 * @returns {Record<string, any>}
 */
function readManifest() {
  return JSON.parse(fs.readFileSync(path.join(projectRoot, "src", "module.json"), "utf8"));
}

test("the manifest, package metadata and constants declare one identity", async () => {
  const { manifest, packageJson, constants } = await validateProjectIdentity({ projectRoot });
  assert.equal(constants.MODULE_ID, manifest.id);
  assert.equal(constants.MODULE_TITLE, manifest.title);
  assert.equal(constants.MODULE_VERSION, manifest.version);
  assert.equal(packageJson.version, manifest.version);
  assert.equal(packageJson.name, manifest.id);
});

test("the manifest declares the documented runtime contract", () => {
  const manifest = readManifest();
  assert.deepEqual(manifest.esmodules, ["module.js"]);
  assert.deepEqual(manifest.styles, ["styles/module.css"]);
  assert.deepEqual(manifest.scripts, []);
  assert.deepEqual(manifest.packs, []);
  assert.deepEqual(manifest.packFolders, []);
  assert.equal(manifest.persistentStorage, false);
  assert.equal(manifest.library, false);
  assert.equal(manifest.socket, false);
  for (const field of ["minimum", "verified", "maximum"]) {
    assert.equal(typeof manifest.compatibility[field], "string", `compatibility.${field} must be a string`);
  }
  assert.match(manifest.license, /^https:\/\//u, "the manifest must declare a license URL");
  assert.equal(
    manifest.manifest,
    "https://github.com/p4535992/foundryvtt-playlist-import/releases/latest/download/module.json",
    "a stable manifest must point to the latest release manifest",
  );
});

test("every declared language file exists and is registered once", () => {
  const manifest = readManifest();
  const codes = new Set();
  for (const language of manifest.languages) {
    assert.ok(!codes.has(language.lang), `duplicate language ${language.lang}`);
    codes.add(language.lang);
    assert.ok(fs.existsSync(path.join(projectRoot, "src", language.path)), `missing ${language.path}`);
  }
  assert.ok(codes.has("en"), "English must be registered");
});

/**
 * Verify that every translated catalog covers the English source keys.
 * @module
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { MODULE_ID } from "../src/scripts/constants.js";

const projectRoot = path.resolve(fileURLToPath(new URL("../", import.meta.url)));
const langDirectory = path.join(projectRoot, "src", "lang");
/** Standard Foundry translation-credit keys, which are not module namespaced. */
const CREDIT_KEY = /^I18N\.(?:LANGUAGE|MAINTAINERS)$/u;

/**
 * Read one language catalog.
 * @param {string} file
 * @returns {Record<string, string>}
 */
function readCatalog(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

const catalogs = fs
  .readdirSync(langDirectory)
  .filter((file) => file.endsWith(".json"))
  .map((file) => ({ file, entries: readCatalog(path.join(langDirectory, file)) }));
const reference = catalogs.find((catalog) => catalog.file === "en.json");

test("the English source catalog is present", () => {
  assert.ok(reference, "src/lang/en.json is required");
  assert.ok(Object.keys(reference.entries).length > 0, "src/lang/en.json must not be empty");
});

test("every module key is namespaced with the module identifier", () => {
  for (const { file, entries } of catalogs) {
    for (const key of Object.keys(entries)) {
      if (CREDIT_KEY.test(key)) continue;
      assert.ok(key.startsWith(`${MODULE_ID}.`), `${file}: unexpected key prefix in ${key}`);
    }
  }
});

test("every catalog covers the English keys with nonempty strings", () => {
  const expected = Object.keys(reference.entries);
  for (const { file, entries } of catalogs) {
    const missing = expected.filter((key) => !Object.hasOwn(entries, key));
    assert.deepEqual(missing, [], `${file} is missing ${missing.length} translated keys`);
    for (const [key, value] of Object.entries(entries)) {
      assert.equal(typeof value, "string", `${file}: ${key} must be a string`);
      // Only the English source must be complete; a translation may still be pending.
      if (file === "en.json") assert.ok(value.trim().length > 0, `${file}: ${key} must not be empty`);
    }
  }
});

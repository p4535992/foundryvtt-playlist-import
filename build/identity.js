/**
 * Validate the authored module identity and translation keys.
 * @module
 */

import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { PROJECT_ROOT, readManifest } from "./config.js";
import { parseReleaseTag } from "./verify-package.js";

/**
 * Fail validation when identity metadata disagrees.
 * @param {unknown} condition
 * @param {string} message
 * @returns {void}
 */
function requireIdentity(condition, message) {
  if (!condition) throw new Error(message);
}

/**
 * Validate the manifest, package metadata and literal module constants together.
 * @param {{projectRoot?: string}} [options]
 * @returns {Promise<{manifest: import("./types.js").Manifest, packageJson: {name: string, version: string, description?: string, main: string, type: string, license: string}, constants: typeof import("../src/scripts/constants.js")}>}
 */
export async function validateProjectIdentity({ projectRoot = PROJECT_ROOT } = {}) {
  const manifest = readManifest(projectRoot);
  const packageJson = JSON.parse(await fs.readFile(path.join(projectRoot, "package.json"), "utf8"));
  requireIdentity(
    typeof manifest.title === "string" && manifest.title.trim().length > 0,
    "src/module.json title must be a nonempty string.",
  );
  parseReleaseTag(manifest.version);
  requireIdentity(packageJson.name === manifest.id, "package.json name must match src/module.json id.");
  requireIdentity(packageJson.version === manifest.version, "package.json version must match src/module.json version.");
  requireIdentity(packageJson.type === "module", "package.json must declare type: module.");
  requireIdentity(packageJson.main === "module.js", "package.json main must be module.js.");
  requireIdentity(
    packageJson.license === "SEE LICENSE IN LICENSE",
    "package.json license must be SEE LICENSE IN LICENSE.",
  );

  const filename = path.join(projectRoot, "src", "scripts", "constants.js");
  const source = await fs.readFile(filename);
  const url = pathToFileURL(filename);
  // The trusted constants module has no Foundry side effects. A content key keeps
  // repeated validation accurate after a local rename in the same Node process.
  url.searchParams.set("identity", createHash("sha256").update(source).digest("hex"));
  const constants = await import(url.href);
  for (const [name, field] of [
    ["MODULE_ID", "id"],
    ["MODULE_TITLE", "title"],
    ["MODULE_VERSION", "version"],
  ]) {
    requireIdentity(
      constants[name] === manifest[field],
      `src/scripts/constants.js ${name} must match src/module.json ${field}.`,
    );
  }
  requireIdentity(
    constants.MODULE_PATH === `modules/${manifest.id}`,
    "src/scripts/constants.js MODULE_PATH must derive from MODULE_ID.",
  );
  return { manifest, packageJson, constants };
}

/**
 * Read and validate a translation file without changing the source.
 * @param {Buffer} bytes
 * @param {{moduleId: string, filename?: string}} options
 * @returns {Record<string, unknown>}
 */
export function parseLanguageSource(bytes, { moduleId, filename = "Language source" }) {
  requireIdentity(/^[a-z][a-z0-9_-]*$/u.test(moduleId), "A valid module ID is required to validate translations.");
  const translations = JSON.parse(bytes.toString("utf8"));
  requireIdentity(
    translations && typeof translations === "object" && !Array.isArray(translations),
    `${filename} must contain a JSON object.`,
  );
  // Keep the historical nested catalog format available alongside flat keys.
  const legacy = "PLAYLIST_IMPORT";
  for (const [key, value] of Object.entries(translations)) {
    if (key === "I18N.LANGUAGE" || key === "I18N.MAINTAINERS") continue;
    if (key === legacy || key === moduleId) {
      requireIdentity(
        value && typeof value === "object" && !Array.isArray(value),
        `${filename} ${key} must be an object.`,
      );
    } else {
      requireIdentity(
        key.startsWith(`${moduleId}.`),
        `${filename} must use the ${moduleId}. prefix for its translation keys.`,
      );
    }
  }
  return translations;
}

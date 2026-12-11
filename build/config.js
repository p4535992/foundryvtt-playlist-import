/**
 * Resolve project paths, module metadata and local Foundry configuration.
 * @module
 */

/** @import { FoundryConfig, Manifest } from "./types.js" */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Absolute path of the project containing the build tools. */
export const PROJECT_ROOT = path.resolve(fileURLToPath(new URL("../", import.meta.url)));

/**
 * Read and validate the source module identifier.
 * @param {string} [projectRoot]
 * @returns {Manifest}
 */
export function readManifest(projectRoot = PROJECT_ROOT) {
  const file = path.join(projectRoot, "src", "module.json");
  const manifest = JSON.parse(fs.readFileSync(file, "utf8"));
  if (!manifest || !/^[a-z][a-z0-9_-]*$/.test(manifest.id ?? "")) {
    throw new Error(
      "src/module.json must have a lowercase module id containing letters, numbers, hyphens, and underscores.",
    );
  }
  return manifest;
}

/**
 * Resolve an output directory from the current module identifier.
 * @param {string} [base]
 * @param {string} [projectRoot]
 * @returns {string}
 */
export function getModuleDirectory(base = "dist", projectRoot = PROJECT_ROOT) {
  return path.resolve(projectRoot, base, readManifest(projectRoot).id);
}

/**
 * Read the local launch configuration.
 * @param {{optional?: boolean, projectRoot?: string}} [options]
 * @returns {FoundryConfig}
 */
export function readFoundryConfig({ optional = false, projectRoot = PROJECT_ROOT } = {}) {
  const file = path.join(projectRoot, "foundryconfig.json");
  if (!fs.existsSync(file)) {
    if (optional) return {};
    throw new Error(
      "Create foundryconfig.json from foundryconfig.example.json and configure your local Foundry paths.",
    );
  }
  const config = JSON.parse(fs.readFileSync(file, "utf8"));
  if (!config || typeof config !== "object" || Array.isArray(config)) {
    throw new Error("foundryconfig.json must contain a JSON object.");
  }
  return config;
}

/**
 * Resolve and validate the configured Foundry data directory.
 * @param {FoundryConfig} config
 * @returns {string}
 */
export function getFoundryDataDirectory(config) {
  if (typeof config.dataPath !== "string" || !path.isAbsolute(config.dataPath)) {
    throw new Error("foundryconfig.json dataPath must be an absolute path to your Foundry Data directory.");
  }
  const directory = path.resolve(config.dataPath);
  if (path.basename(directory) !== "Data" || !fs.statSync(directory, { throwIfNoEntry: false })?.isDirectory()) {
    throw new Error(`Foundry Data directory does not exist: ${directory}`);
  }
  return directory;
}

/**
 * Check whether this ES module was invoked as the command entry point.
 * @param {string} importMetaUrl
 * @returns {boolean}
 */
export function isMain(importMetaUrl) {
  return Boolean(process.argv[1]) && path.resolve(process.argv[1]) === fileURLToPath(importMetaUrl);
}

/**
 * Print the failure and set the process exit code.
 * @param {unknown} error
 * @returns {void}
 */
export function reportError(error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}

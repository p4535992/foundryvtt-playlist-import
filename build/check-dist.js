/**
 * Verify a fresh build of the installable distribution.
 * @module
 */

/** @import { Verification } from "./types.js" */

import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { PROJECT_ROOT, getModuleDirectory, isMain, readManifest, reportError } from "./config.js";
import { runPacks } from "./packs.js";
import { collectModuleFiles, verifyModuleDirectory, verifyModuleFiles } from "./verify-package.js";

/**
 * Rebuild the distribution in isolation and verify its installable contents.
 * @param {{projectRoot?: string}} [options]
 * @returns {Promise<Verification>}
 */
export async function checkDistribution({ projectRoot = PROJECT_ROOT } = {}) {
  const built = getModuleDirectory("dist", projectRoot);
  if (!readManifest(projectRoot).packs?.length) return verifyModuleDirectory(built);

  const stage = await fs.mkdtemp(path.join(os.tmpdir(), "foundry-module-check-"));
  try {
    await runPacks({ action: "pack", projectRoot, outRoot: stage });
    const packsDirectory = path.join(getModuleDirectory(stage, projectRoot), "packs");
    return verifyModuleFiles(collectModuleFiles(built, { packsDirectory }));
  } finally {
    await fs.rm(stage, { recursive: true, force: true });
  }
}

if (isMain(import.meta.url)) {
  checkDistribution()
    .then(({ manifest, fileCount }) => console.log(`Verified ${manifest.id}: ${fileCount} distribution files.`))
    .catch(reportError);
}

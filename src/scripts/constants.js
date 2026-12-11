/**
 * Define the package identity and the namespaced resource paths.
 * @module
 */

/** Stable Foundry package identifier. */
export const MODULE_ID = "playlist_import";
/** Display name used in application windows. */
export const MODULE_TITLE = "Playlist Importer";
/** Source version validated against the manifest. */
export const MODULE_VERSION = "14.0.2";
/** Base path for resources served by this module. */
export const MODULE_PATH = `modules/${MODULE_ID}`;

/**
 * Read the installed version, falling back to the authored module version.
 * @returns {string}
 */
export function getModuleVersion() {
  return globalThis.game?.modules?.get(MODULE_ID)?.version ?? MODULE_VERSION;
}

/**
 * Qualify a localization key with the module identifier.
 * @param {string} key
 * @returns {string}
 */
export function translationKey(key) {
  return `${MODULE_ID}.${key}`;
}

/**
 * Legacy aggregate retained for the existing runtime call sites.
 * @deprecated Import the named identity constants instead.
 */
const CONSTANTS = {
  MODULE_NAME: MODULE_ID,
  MODULE_ID,
  MODULE_TITLE,
  MODULE_VERSION,
  PATH: `${MODULE_PATH}/`,
};

export default CONSTANTS;

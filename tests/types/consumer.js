/**
 * Compile-only example of an integration consuming the generated declarations.
 * @module
 */

/** @import * as constants from "../../.generated/types/src/scripts/constants.js" */

/**
 * Assert the generated declarations expose the module identity.
 * @param {typeof constants.MODULE_ID} id - A candidate module identifier.
 * @returns {boolean}
 */
export function checkConsumer(id) {
  return id === "playlist_import";
}

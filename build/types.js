/**
 * Records shared by the development, packaging and publication commands.
 * @module
 */

/**
 * Local paths and launch profiles from foundryconfig.json.
 * @typedef {{dataPath?: string, foundryUrl?: string, vitePort?: number, defaultVersion?: string, versions?: Record<string, {entry?: string, executable?: string, args?: string[]}>}} FoundryConfig
 */
/**
 * Manifest fields consumed by the development tools.
 * @typedef {{id: string, title: string, version: string, packs?: {name: string, path: string}[], description?: string, manifest?: string, download?: string, url?: string}} Manifest
 */
/**
 * Buffers keyed by their portable archive paths.
 * @typedef {Map<string, Buffer>} PackageFiles
 */
/**
 * Input staged for a release.
 * @typedef {{tag: string, repository: string, moduleDirectory: string, artifactDirectory: string}} PackageInput
 */
/**
 * Paths and metadata of the two assets produced by release preparation.
 * @typedef {{manifest: Manifest, manifestPath: string, zipPath: string, fileCount: number}} PackageOutput
 */
/**
 * Human-authored notes selected for a release tag.
 * @typedef {{version: string, date: string, body: string}} ChangelogEntry
 */
/**
 * Optional release-specific verification parameters.
 * @typedef {{release?: boolean, tag?: string, repository?: string}} VerifyOptions
 */
/**
 * Outcome of directory or archive verification.
 * @typedef {{manifest: Manifest, fileCount: number, changelog?: ChangelogEntry | null}} Verification
 */
/**
 * Identity and channel of a publication.
 * @typedef {{tag: string, version: string, channel: string, prerelease: boolean, commit: string}} ReleaseRequest
 */
/**
 * A release asset on the remote service.
 * @typedef {{name: string, id: number, size: number, state: string, digest?: string}} RemoteAsset
 */
/**
 * File contents before a planned project identity change.
 * @typedef {{file: string, relative: string, before: string}} IdentityFile
 */
/**
 * Requested project metadata changes.
 * @typedef {{projectRoot?: string, id?: string, title?: string, description?: string, version?: string, repository?: string}} RenameOptions
 */
/**
 * Vite build options shared by staging and development.
 * @typedef {{projectRoot?: string, command?: "serve" | "build", mode?: string, outRoot?: string, watchMode?: boolean}} BuildOptions
 */
/**
 * Recorded upstream blob hashes and reviewed revision.
 * @typedef {{repository: string, ref: string, reviewedOn: string, schemaVersion: number, files: {path: string, gitBlobSha: string}[]}} Baseline
 */
/**
 * @callback PackOperation - Compile or extract a compendium using the Foundry CLI.
 * @param {string} source - Input directory.
 * @param {string} destination - Output directory.
 * @param {Record<string, boolean>} options - CLI operation switches.
 * @returns {Promise<unknown>}
 */
/**
 * Prepared bytes and digest for a release asset.
 * @typedef {{name: string, bytes: Buffer, digest: string, contentType: string}} LocalAsset
 */
/**
 * Fields inspected when resuming publication.
 * @typedef {{id: number, tag_name: string, draft: boolean, prerelease: boolean, body: string, target_commitish: string}} RemoteRelease
 */
/**
 * API client used by the publication commands.
 * @typedef {ReturnType<typeof import("./publish-release.js").createGitHubApi>} ReleaseClient
 */

export {};

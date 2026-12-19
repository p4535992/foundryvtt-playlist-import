# Changelog

Notable changes to the Playlist Importer module are recorded here. Entries follow
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [14.0.3] - 2026-12-19

### Fixed

- Package only runtime files from `src/` and compiled packs. Keep the wiki, tests and repository documents out of the module ZIP.

## [14.0.2] - 2026-12-11

### Added

- Add the module build toolchain: `build/` scripts, Vite 8 bundle, ESLint flat configuration, TypeScript declaration checks and TypeDoc reference generation.
- Add the identity contract in `src/scripts/constants.js`, validated against `src/module.json` and `package.json`.

### Changed

- Align the manifest with the documented contract: string compatibility versions, `license`, `packs`, `packFolders`, `persistentStorage`, `library` and `styles` entries.
- Point `manifest` to the stable latest release and `changelog` to `CHANGELOG.md`.
- Keep the historical `PLAYLIST_IMPORT` translation namespace and the flat language keys.

### Removed

- Remove the unused `lib-wrapper` and `socketlib` requirements and the unused `socket` declaration.
- Remove the unused Font Awesome import and the unused Svelte, TyphonJS, jQuery, Moment and PIXI dependencies.
- Remove the legacy `utils/` build helpers, `vite.config.mjs`, `.eslintrc.json`, `.eslintignore` and `tsconfig.json`.

### Fixed

- Correct the drag and drop defects on Foundry VTT 14: no empty folder for a drop without audio files, no duplicated folder path for a module folder, and duplicate checking honoured during a drop.
- Accept audio extensions case insensitively and only when they match exactly, so `Track.MP3` is imported and `fake.mp3x` is not.
- Resolve the drop target from the closest playlist or folder row instead of its class names, so a drop on any part of a row reaches the intended playlist or folder.
- Watch the multiple selection marker on the whole playlist directory and recompute it globally, so the guard also works when the marker is added to a descendant.
- Accept file drops anywhere in the playlist directory tab with the plain behaviour as fallback, and leave the Foundry document drag and drop untouched.
- Report an unreachable storage or folder with a notification instead of an unhandled promise rejection, so a misconfigured s3 bucket or a missing directory is explained to the user.
- Await the deletion of the imported folders and playlists before a re-import with `shouldDeletePlaylist`, and delete the sub folders together with their parent instead of reparenting them, so the new import starts on a clean world and the same folder name no longer appears twice.

## [14.0.1]

### Fixed

- Bug fixes, see https://github.com/p4535992/foundryvtt-playlist-import/pull/28

## [14.0.0]

### Changed

- Update the module manifest.

## [13.0.5]

### Added

- Feature, see https://github.com/p4535992/foundryvtt-playlist-import/pull/24

### Fixed

- Bug fix, see https://github.com/p4535992/foundryvtt-playlist-import/pull/24

## [13.0.4]

### Added

- Remake the import feature for a full architecture import with Foundry VTT folders, thanks to @St4rwolf13, see https://github.com/p4535992/foundryvtt-playlist-import/pull/22

### Fixed

- Bug fix, see https://github.com/p4535992/foundryvtt-playlist-import/issues/14 and https://github.com/p4535992/foundryvtt-playlist-import/pull/22

## [13.0.2-3 (BETA)]

### Added

- Feature, thanks to @St4rwolf13, see https://github.com/p4535992/foundryvtt-playlist-import/pull/21
- Feature, thanks to MountainCat1, see https://github.com/p4535992/foundryvtt-playlist-import/pull/19

### Fixed

- Bug fix, see https://github.com/p4535992/foundryvtt-playlist-import/issues/18 and https://github.com/p4535992/foundryvtt-playlist-import/pull/23

## [13.0.1]

### Fixed

- Bug fix, see https://github.com/p4535992/foundryvtt-playlist-import/issues/12 and https://github.com/p4535992/foundryvtt-playlist-import/pull/17

## [13.0.0]

### Changed

- Upgrade for Foundry VTT 13 and replace part of the jQuery code with vanilla JavaScript, thanks to @St4rwolf13 and @cstby, see https://github.com/p4535992/foundryvtt-playlist-import/pull/16

## [1.9.0]

### Changed

- Upgrade for Foundry VTT 11.

## [1.8.6]

### Fixed

- Bug fix, see https://github.com/p4535992/foundryvtt-playlist-import/issues/6

## [1.8.4-5]

### Added

- Add drag and drop support.
- Add more audio file support.

## [1.8.3]

### Changed

- Updated languages.

## [1.8.1-2]

### Changed

- Upgrade to Foundry VTT 10.

## [1.7.5]

### Changed

- Some clean up and better design pattern.

## [1.7.4]

### Fixed

- Some clean up, and bug fix a typo.

## [1.7.3]

### Added

- Add a button for deleting all the imported playlists.
- Add the setting `Delete playlist before import`.
- Add the setting `Maintain original folder name`.
- Add the setting `Override playlist`.

### Fixed

- A bunch of bug fixing.

## [1.7.2]

### Added

- Forked release.

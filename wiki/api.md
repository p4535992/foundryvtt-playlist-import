# Playlist Importer API

Reference for the behaviour this module exposes to a world. This page is the entry
point of the generated TypeDoc reference in `.generated/reference`.

## Identity

`src/scripts/constants.js` is the single source of truth for the package identity.
`npm run lint:json` validates the constants against `src/module.json` and `package.json`.

| Constant         | Value                     |
| ---------------- | ------------------------- |
| `MODULE_ID`      | `playlist_import`         |
| `MODULE_TITLE`   | `Playlist Importer`       |
| `MODULE_VERSION` | `14.0.2`                  |
| `MODULE_PATH`    | `modules/playlist_import` |

`translationKey(key)` returns `${MODULE_ID}.${key}`, and `getModuleVersion()` reads the
installed version from `game.modules` with the authored version as a fallback.

## Settings

All settings are registered by `registerSettings()` from `src/scripts/settings.js`.

| Key                                   | Scope  | Config | Default          | Purpose                                                      |
| ------------------------------------- | ------ | ------ | ---------------- | ------------------------------------------------------------ |
| `songs`                               | world  | no     | `{}`             | Memory of the imported files used by the legacy import path. |
| `bucket`                              | world  | yes    | `""`             | Bucket used when the `s3` source is selected.                |
| `shouldRepeat`                        | world  | yes    | `false`          | Repeat imported playlists.                                   |
| `shouldStream`                        | world  | yes    | `false`          | Set the imported playlist mode to streaming.                 |
| `shouldUseNewFolderStructureCreation` | world  | yes    | `true`           | Recreate the source folder tree as Foundry folders.          |
| `folderDir`                           | world  | yes    | `music`          | Folder the imported files are uploaded to.                   |
| `fadeTime`                            | world  | yes    | `0`              | Fade time applied to the imported playlists.                 |
| `logVolume`                           | world  | yes    | `0.5`            | Volume applied to the imported playlists.                    |
| `enableDuplicateChecking`             | world  | yes    | `true`           | Skip sounds already present in the target playlist.          |
| `customRegexDelete`                   | world  | yes    | `^\d\d+ *_*-* *` | Prefix removed from the imported file names.                 |
| `shouldOverridePlaylist`              | world  | yes    | `true`           | Reuse an existing playlist with the same name.               |
| `source`                              | world  | yes    | `data`           | File picker source: `data`, `public` or `s3`.                |
| `shouldDeletePlaylist`                | world  | yes    | `false`          | Delete the target playlist before importing.                 |
| `maintainOriginalFolderName`          | world  | yes    | `false`          | Keep the original folder name instead of the cleaned one.    |
| `skipEmptyFolders`                    | world  | yes    | `false`          | Do not create Foundry folders that contain no audio file.    |
| `debug`                               | client | yes    | `false`          | Enable the client debug logging.                             |

## Drag and drop

The playlist directory accepts file and folder drops when the module is active.

- A drop that contains no supported audio file is ignored: no folder and no playlist is created.
- A folder drop recreates the dropped tree below the configured `folderDir`. When the drop
  target is a folder already created by the module, the path is not prefixed twice.
- With `enableDuplicateChecking` enabled, a sound already present in the target playlist is
  not uploaded again.
- `skipEmptyFolders` controls whether folders without audio files are created.

## Legacy import

The import button scans the configured `folderDir` recursively and creates one playlist per
folder. The scan is asynchronous: the "Operation Completed" dialog appears before the last
folders are processed, and `songs` is only populated by this path.

## Hooks

| Hook                      | Purpose                                                                 |
| ------------------------- | ----------------------------------------------------------------------- |
| `init` (once)             | Register the module settings.                                           |
| `ready`                   | Register the playlist directory drop handler and the interface buttons. |
| `renderPlaylistDirectory` | Add the import, delete-all and clear-memory controls.                   |
| `renderSettings`          | Add the clear-memory control to the settings window.                    |
| `deletePlaylist`          | Keep the `songs` memory consistent.                                     |
| `deletePlaylistSound`     | Keep the `songs` memory consistent.                                     |

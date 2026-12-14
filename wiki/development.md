# Development

The module uses the build toolchain of `p4535992/foundryvtt-module-template` while keeping
its own published runtime and package identity.

## Requirements

- Node.js 24.14.1 or later. `.nvmrc` selects the Node 24 line; the local toolchain also runs
  on newer Node releases because `engines.node` is `>=24.14.1`.
- npm and the committed `package-lock.json` for reproducible installs.
- A separate, licensed Foundry VTT installation for runtime checks.

Foundry runs the generated `module.js`. Vite, Sass, ESLint, Prettier, TypeScript and TypeDoc
are development dependencies only; the module has no runtime dependency.

## Layout

| Path                       | Contents                                                                         |
| -------------------------- | -------------------------------------------------------------------------------- |
| `src/module.js`            | Runtime entry point bundled to `dist/playlist_import/module.js`.                 |
| `src/scripts/constants.js` | Authored identity: `MODULE_ID`, `MODULE_TITLE`, `MODULE_VERSION`, `MODULE_PATH`. |
| `src/scripts/settings.js`  | World and client settings.                                                       |
| `src/scripts/lib/lib.js`   | Logging and file-system helpers.                                                 |
| `src/lang/`                | Flat translation catalogs keyed with the `playlist_import.` prefix.              |
| `src/styles/module.scss`   | Scoped stylesheet compiled to `styles/module.css`.                               |
| `build/`                   | Build, validation, packaging and release tools.                                  |
| `tests/`                   | Node test runner suites and the compile-only declaration consumer.               |
| `wiki/`                    | This documentation set.                                                          |

## Commands

Run `npm install` in the repository root to install the dependencies. Formatting uses the [Prettier configuration](../.prettierrc.json).

| Command                           | Purpose                                                                |
| --------------------------------- | ---------------------------------------------------------------------- |
| `npm run build`                   | Production bundle in `dist/playlist_import`.                           |
| `npm run dev`                     | Development bundle with source maps.                                   |
| `npm run watch`                   | Development bundle that rebuilds on change.                            |
| `npm run hot`                     | Vite development server proxied to a running Foundry instance.         |
| `npm run clean`                   | Remove the generated module directory.                                 |
| `npm run lint`                    | ESLint plus the JSON and identity source checks.                       |
| `npm run format` / `format:check` | Apply or verify Prettier formatting.                                   |
| `npm test`                        | Node test runner suites in `tests/`.                                   |
| `npm run types` / `types:check`   | Emit declarations, then type-check the consumer.                       |
| `npm run docs`                    | TypeDoc reference in `.generated/reference`.                           |
| `npm run check`                   | Lint, format, types, docs, tests, build and distribution verification. |
| `npm run link`                    | Link the build into the Foundry data directory.                        |
| `npm run foundry`                 | Launch the configured Foundry build.                                   |

## Local Foundry configuration

Copy `foundryconfig.example.json` to `foundryconfig.json` and set `dataPath` to the absolute
Foundry `Data` directory. `foundryconfig.json` is ignored by Git. `npm run link` and
`npm run foundry` read it; every other command works without it.

## Identity contract

Three files must agree, and `npm run lint:json` fails when they do not:

1. `src/module.json` declares `id`, `title` and `version`.
2. `package.json` declares the same `name` and `version`, with `type: module` and `main: module.js`.
3. `src/scripts/constants.js` exports `MODULE_ID`, `MODULE_TITLE`, `MODULE_VERSION` and
   `MODULE_PATH`.

## Deliberate deviations from the template

- The module id keeps the underscore (`playlist_import`) because it is the published install
  directory and world data key. The build tools therefore accept `[a-z0-9_-]` in the id.
- Translation catalogs keep the historical `PLAYLIST_IMPORT` namespace and flat dotted keys,
  so existing keys and user overrides stay valid. `build/identity.js` accepts both the flat
  and the nested shape.
- `engines.node` has no upper bound so the toolchain runs on the installed Node release.
- TypeDoc reports undocumented symbols instead of failing, because the legacy runtime is not
  fully annotated yet.
- `upstream.json` is not used: the module adopts the toolchain, not the template runtime, so
  there is no upstream file set to compare.

## Folder import and progress reporting

With **Use the new folder structure creation method** enabled, `neoBeginPlaylistImport` reads the settings and puts the base music directory on a stack. For each directory it creates the child folders, pushes them onto the stack and imports audio files into the matching playlist. It applies the naming rules, filters unsupported files and honours the duplicate and empty-folder settings.

The importer tags the folders and playlists it creates so cleanup can distinguish them from manually created documents. Duplicate checks use both the playlist’s current sounds and the hidden `Songs` world setting, keyed by playlist and track name.

`_playlistStatusPrompt` calls `_countTotalAudioFiles` to count folders, playlists and audio files, then creates the dialog and progress controls. The import loop passes the returned state to `_incrementPlaylistStatusPromptProgressBar` to update the counters and display.

## Handling dropped audio

`hookRenderPlaylistDirectory` attaches a drop listener to the directory list. It determines whether the target is empty space, a folder or a playlist. It passes `targetType`, `targettedFolderName`, `targettedPlaylistName` and `audioFiles` to `PLIMP._DropImportAudioFiles`.

The handler selects the upload path from the settings and destination, creates the necessary folders and playlists, and imports the sounds. See [Drag and Drop](../README.md#drag-and-drop) for the behavior of each target.

## README guidelines

Write the [README](../README.md) for GMs and players. Keep installation, configuration, examples, compatibility, support and credits there. When updating the project or importing template changes, keep the source layout, internal implementation, build commands, checks and release instructions in this guide. Record release history in [CHANGELOG.md](../CHANGELOG.md).

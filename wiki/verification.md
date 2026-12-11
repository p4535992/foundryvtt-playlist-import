# Verification

## Automated checks

`npm run check` runs, in order:

1. `npm run lint` — ESLint over the repository plus `build/check-source.js`, which validates
   the JSON sources, the identity contract and the manifest requirements.
2. `npm run format:check` — Prettier.
3. `npm run types:check` — emits declarations to `.generated/types` and type-checks
   `tests/types/consumer.js` against them.
4. `npm run docs` — TypeDoc reference generation with warnings treated as errors.
5. `npm test` — the Node test runner suites.
6. `npm run build` — production bundle.
7. `node build/check-dist.js` — verifies the installable layout: required files, manifest
   asset paths, language JSON, and the absence of development files.

The test suites cover the identity contract, the manifest runtime contract and the
translation coverage:

| Suite                     | Guards                                                                                     |
| ------------------------- | ------------------------------------------------------------------------------------------ |
| `tests/identity.test.js`  | Manifest, `package.json` and constants agree; manifest fields and release URLs stay valid. |
| `tests/languages.test.js` | Every catalog covers the English keys with nonempty strings and namespaced keys.           |

## Manual Foundry verification

The automated checks never start Foundry. Before a release, verify in a licensed Foundry 14
world:

1. Enable the module and confirm the settings window lists every documented setting.
2. Drop a folder of audio files on the playlist directory: the folder tree and the playlists
   are created below `folderDir`.
3. Drop a single audio file, then a non-audio file: the first creates one playlist, the second
   creates nothing.
4. Drop the same folder twice with `enableDuplicateChecking` enabled: no sound is added twice.
5. Use the import button on a populated `folderDir` and confirm the progress dialog completes.
6. Use the delete-all and clear-memory controls and confirm the playlists and the `songs`
   memory are updated.

## Known limits

- The legacy import path is fire-and-forget: the completion dialog appears before the last
  folders are processed, so a visual check must wait for the playlist count to settle.
- `shouldStream` sets the playlist mode only; it does not set the per-sound `streaming` flag.
- `_deletePlaylistIfEmpty` compares the leaf name, so a playlist named `parent_leaf` is not
  removed by that helper.

# Build and development tools

This directory contains the Node.js scripts for local Foundry development, Vite builds, compendiums, and release packaging.

Prefer the npm aliases so the command interface remains independent of file placement:

| File              | Command                                                             | Purpose                                                                                       |
| ----------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| clean.js          | `npm run clean`                                                     | Clean marked module output while preserving live compendiums                                  |
| packs.js          | `npm run pack` / `npm run unpack`                                   | Compile or extract declared compendiums                                                       |
| link.js           | `npm run link`                                                      | Link the built module to the configured Foundry Data directory                                |
| foundry.js        | `npm run foundry -- --version 14`                                   | Start the selected local Foundry installation                                                 |
| check-source.js   | `npm run lint:json`                                                 | Validate JSON, literal identity constants, three-way version equality, and translation source |
| build.js          | `npm run build` / `npm run dev` / `npm run watch` / `npm run stage` | Build the module using Vite                                                                   |
| release.js        | `npm run release:prepare`                                           | Build and package a release in isolated staging                                               |
| check-dist.js     | `npm run check`                                                     | Check the production distribution using freshly compiled packs in temporary storage           |
| verify-package.js | `npm run verify:package`                                            | Verify a built module or release archive                                                      |

## Module identity and translations

Keep `src/module.json`, `package.json`, and `src/scripts/constants.js` in sync. After changing package metadata, refresh the lockfile. Record release changes in the changelog.

Keep the `playlist_import.` prefix on flat translation keys in `src/lang/*.json`. Keep translation credits at the top level. Build, watch, and hot reload validate the keys and copy each file unchanged.

## Work with one compendium

Select a pack by its exact name in src/module.json:

```sh
npm run pack -- --pack example-items
npm run unpack -- --pack example-items
```

Without `--pack`, the command processes every declared pack. Unknown names fail before loading the compendium library. Existing output requires `--force`; close Foundry and preserve any edits before replacing it.

Pack sources live in packs-src/&lt;pack-name&gt;/ and compiled databases live in dist/&lt;module-id&gt;/packs/. The tools do not apply game-system-specific migrations, reset document ownership, or normalize authored item names.

## Shared implementation

The commands use `config.js` for project paths and module metadata. The build reuses `clean.js` to preserve development compendiums. Release preparation runs `packs.js` against its own staging directory.

The [project documentation](../wiki/development.md) covers setup, configuration, and use in Foundry. Build scripts are excluded from the installed module and its release ZIP.

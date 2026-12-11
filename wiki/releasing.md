# Releasing

## 1. Bump the version

The version lives in three files and must be identical everywhere:

1. `src/module.json` — `version`, plus the `download` URL for the new tag.
2. `package.json` — `version`.
3. `src/scripts/constants.js` — `MODULE_VERSION`.

`npm run lint:json` fails when the three values disagree.

## 2. Write the release notes

Add one dated section to `CHANGELOG.md`:

```markdown
## [14.0.2] - 2026-12-11

### Fixed

- Correct the drag and drop defects on Foundry VTT 14.

### Added

- Add one bullet per new capability.
```

Rules enforced by the release pipeline:

- Exactly one `## [<version>] - YYYY-MM-DD` heading for the released version.
- At least one category from `Added`, `Changed`, `Deprecated`, `Removed`, `Fixed`, `Security`.
- At least one meaningful bullet per category, and no duplicate categories.
- `Unreleased` never substitutes for the dated version entry.

## 3. Run the release workflow

Start **Create Release** manually and provide:

- `version` — the version without the `v` prefix, matching `CHANGELOG.md`.
- `channel` — `stable` updates the latest feed; `prerelease` keeps its own tag.

The workflow checks out the selected commit, validates the release notes, runs `npm run check`,
prepares an isolated package with `npm run release:prepare`, verifies the artifacts with
`npm run verify:package`, and only then publishes `module.json` and `module.zip`.

## 4. What the artifacts contain

- `module.zip` — the `playlist_import/` directory with `module.js`, `styles/module.css`,
  `lang/`, `module.json`, `README.md`, `CHANGELOG.md`, `LICENSE`, `THIRD_PARTY_NOTICES.md`
  and `wiki/`.
- `module.json` — byte-identical to the manifest inside the archive, pointing to the stable
  latest manifest for a stable release.
- `install-section.md` and `changelog-section.md` — the release description, rendered from
  `.github/RELEASE_TEMPLATE.md` and from the dated `CHANGELOG.md` entry. The template must keep
  the `<!-- foundry-module-template:installation:start -->` and
  `<!-- foundry-module-template:installation:end -->` markers and may only use the documented
  placeholders, otherwise `npm run release:prepare` stops before writing any artifact.

## Notes

- The previous `main.yml` workflow, which built the archive after a manual GitHub release,
  is replaced by this pipeline. Publishing now happens from the workflow.
- `npm run release:prepare` and `npm run verify:package` can be run locally; they require the
  `--tag` and `--repository` arguments.

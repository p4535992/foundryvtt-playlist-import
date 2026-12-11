# Playlist importer

![GitHub issues](https://img.shields.io/github/issues-raw/p4535992/foundryvtt-playlist-import?style=for-the-badge)

![Latest Release Download Count](https://img.shields.io/github/downloads/p4535992/foundryvtt-playlist-import/latest/module.zip?color=2b82fc&label=DOWNLOADS&style=for-the-badge)

[![Forge Installs](https://img.shields.io/badge/dynamic/json?label=Forge%20Installs&query=package.installs&suffix=%25&url=https%3A%2F%2Fforge-vtt.com%2Fapi%2Fbazaar%2Fpackage%2Fplaylist_import&colorB=006400&style=for-the-badge)](https://forge-vtt.com/bazaar#package=playlist_import)

![Foundry Core Compatible Version](https://img.shields.io/badge/dynamic/json.svg?url=https%3A%2F%2Fraw.githubusercontent.com%2Fp4535992%2Ffoundryvtt-playlist-import%2Fmain%2Fsrc%2Fmodule.json&label=Foundry%20Version&query=$.compatibility.verified&colorB=orange&style=for-the-badge)

![Latest Version](https://img.shields.io/badge/dynamic/json.svg?url=https%3A%2F%2Fraw.githubusercontent.com%2Fp4535992%2Ffoundryvtt-playlist-import%2Fmain%2Fsrc%2Fmodule.json&label=Latest%20Release&prefix=v&query=$.version&colorB=red&style=for-the-badge)

[![Foundry Hub Endorsements](https://img.shields.io/endpoint?logoColor=white&url=https%3A%2F%2Fwww.foundryvtt-hub.com%2Fwp-json%2Fhubapi%2Fv1%2Fpackage%2Fplaylist_import%2Fshield%2Fendorsements&style=for-the-badge)](https://www.foundryvtt-hub.com/package/playlist_import/)

![GitHub all releases](https://img.shields.io/github/downloads/p4535992/foundryvtt-playlist-import/total?style=for-the-badge)

[![Translation status](https://weblate.foundryvtt-hub.com/widgets/playlist_import/-/287x66-black.png)](https://weblate.foundryvtt-hub.com/engage/playlist_import/)

### If you want to buy me a coffee [![alt-text](https://img.shields.io/badge/-Patreon-%23ff424d?style=for-the-badge)](https://www.patreon.com/p4535992)

This module aims to simplify the process of adding multiple music tracks to Foundry VTT, allowing for bulk importation of songs.

If you're like me, you probably enjoy amassing a large collection of songs to play for your players! However, importing your songs one at a time can be sluggish and time consuming. Playlist importer allows you to bulk import all of your songs!

The module reads a folder of your Foundry data (local `data`, `public` or S3), recreates the folder tree as Foundry folders and creates one playlist per folder with every audio file inside it. The import can be repeated at any time: only the new files are added, and the documents created by the module are the only ones it ever deletes.

I will only personally be maintaining the most recent version of foundry. In short, this means you may not get backwards compatibility for any breaking changes.
Fortunately, you should be able to use releases to download a compatible version if it exists.

![Playlist directory imported from the music folder](wiki/imgs/playlist-directory.png)

This is a module that enables drag and drop functionality for sound files too: drop one or more audio files on the playlist directory and the module uploads them and creates the playlist for you.

## Installation

It's always better and easier to install modules through the in-app browser.

To install this module manually:

1. Inside the Foundry "Configuration and Setup" screen, click "Add-on Modules"
2. Click "Install Module"
3. In the "Manifest URL" field, paste the following url:
   `https://raw.githubusercontent.com/p4535992/foundryvtt-playlist-import/main/src/module.json`
4. Click 'Install' and wait for installation to complete
5. Don't forget to enable the module in game using the "Manage Module" button

## Features

1. Bulk import of an entire folder tree in one click.
2. Foundry folders and playlists that mirror the disk structure (one playlist per folder), or one playlist per folder with the legacy method.
3. Re-import without duplicates: duplicate checking, playlist override and "delete before import" for the documents created by the module.
4. Only audio files are imported (`aac`, `flac`, `m4a`, `mid`, `mp3`, `ogg`, `opus`, `wav`, `webm`), with the track names cleaned up automatically.
5. Two buttons in the playlist directory (`Playlist Import`, `Delete All Imported Playlist`) and a `Playlist-Importer Memory Clear` button in the sidebar **Settings** tab.
6. Drag and drop of audio files on the playlist directory, with three different behaviours.
7. Translations: English, Spanish, French.

### What the module does not do

- It never deletes a playlist or a folder it did not create: every document created by the import carries the `isPlaylistImported` flag.
- The unit of work is a folder: the files placed directly in the base music directory go to the playlist named after the base directory.
- It does not run on the server: the import is a client-side loop, so the browser tab must stay open until the progress prompt closes.
- The duplicate memory is keyed by playlist and track name, so the track names should be unique across the folders.

## Usage

_Note_: The paths are vague, as you may have a different data path for your instance of FoundryVTT. If you have questions, feel free to message me.

1. Download and install the module, then enable it in your world.
2. Inside your `/FoundryVTT/Data/` folder create a folder for your music (`music` in the examples).
3. Open **Game Settings → Configure Settings → Playlist Importer** and set:
    1. **Select source:** `data`, `public` or `s3`.
    2. **Base music directory:** the folder created at step 2 (`music`).
    3. **S3 Bucket:** only when the source is `s3`, the name of the bucket.
    4. **Use the new folder structure creation method:** enabled to create Foundry folders and playlists, disabled to create only playlists.
4. Fill the folder with your music, organized in subfolders (see the structure below).
5. Open the **Playlists** sidebar tab and click **Playlist Import**.
6. Confirm with **Begin Import** and wait for the progress prompt to close.
7. A prompt confirms that the task is completed: the folders and the playlists are already in the sidebar.

![Import confirmation dialog](wiki/imgs/import-dialog.png)

![Import in progress with the progress bar](wiki/imgs/import-progress.png)

The import can be repeated as many times as you want: the documents created by the module are tagged, so **Delete All Imported Playlist** (or the **Delete playlist before import** setting) removes only them, and the duplicate checker skips the tracks that are already in the playlists.

### Example Structure

The screenshots above come from this tree, where `music` is the **Base music directory**:

```
/FoundryVTT/Data
|
|---> /music <----- This should be selected as the base music directory
|     |
|     |------> 00 - main theme.mp3
|     |
|     |------> /battle
|     |        |
|     |        |----> 01 - drums of war.mp3
|     |        |----> 02 - last stand.mp3
|     |
|     |------> /tavern
|     |        |
|     |        |----> 01 - merry lute.mp3
|     |        |----> 02 - drunken song.mp3
|     |
|     |------> /ambient
|              |
|              |----> /dungeon
|                     |
|                     |----> 01 - deep echoes.mp3
```

With the new folder structure creation method the result is:

```
music                  (playlist, 1 sound)
music/battle           (folder + playlist, 2 sounds)
music/tavern           (folder + playlist, 2 sounds)
music/ambient          (folder + playlist, no sound)
music/ambient/dungeon  (folder + playlist, 1 sound)
```

An empty folder becomes an empty playlist unless **Skip empty folders** is enabled, and **Maintain original folder name** names the playlists after the last segment of the path (`battle` instead of `music/battle`).

## Settings

![Playlist Importer settings](wiki/imgs/module-settings.png)

The screenshot shows a sample configuration (folder import enabled, delete before import enabled); the defaults are in the table.

| Setting                                      | Default          | Description                                                                                                                   |
| -------------------------------------------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Select source:                               | `data`           | Storage of the music folder: `data`, `public` or `s3`.                                                                        |
| Base music directory                         | `music`          | Folder to import, relative to the selected source.                                                                            |
| S3 Bucket:                                   | _(empty)_        | Bucket name, only for the `s3` source.                                                                                        |
| Use the new folder structure creation method | `true`           | Creates Foundry folders and playlists that mirror the disk structure; when disabled the legacy method creates only playlists. |
| Set repeat for tracks                        | `false`          | Default `repeat` of the imported sounds.                                                                                      |
| Set stream for tracks                        | `false`          | Default `stream` of the imported sounds.                                                                                      |
| Set default fading Time                      | `0`              | Fade time in ms applied to the imported sounds (1000 ms = 1 s).                                                               |
| Set default volume                           | `0.5`            | Volume from `0.0` to `1.0` applied to the imported sounds.                                                                    |
| Song Duplicate Checker                       | `true`           | Skips the tracks already present in the target playlist.                                                                      |
| Reassign Regex                               | `^\d\d+ *_*-* *` | Regex used to clean the track names (leading numbers, dashes, underscores).                                                   |
| Override playlist                            | `true`           | Updates the existing playlist with the same name instead of creating a second one, so the ids are preserved.                  |
| Delete playlist before import                | `false`          | Deletes the playlists and the folders created by the module before importing again.                                           |
| Maintain original folder name                | `false`          | Names the playlist after the last folder of the path instead of the full hierarchy.                                           |
| Skip empty folders                           | `false`          | Does not create a playlist for a folder without audio files.                                                                  |
| Enable debugging                             | `false`          | Prints the debug messages of the module in the browser console.                                                               |

**Songs** is the internal memory of the imported tracks (a hidden world setting, `config: false`): the **Playlist-Importer Memory Clear** button of the sidebar **Settings** tab resets it.

## Attributions

Thanks to Ariphaos for their help with creating a more user friendly naming convention when importing playlists!

Thanks to Sciguymjm for all the suggestions for improvements to the importer!
Thanks to users JJBocanegra, Jlanatta, and JMMarchant, and mikkerlo for assisting in the development of Playlist Importer.

## Language Translations

Spanish: Thanks to Lozalojo for providing the Spanish translation.

French: Thanks to Clement for providing the French translation.

## Performance

The duplicate check is a lookup on the sounds of the target playlist plus the world-level memory of the imported tracks (`Songs`), so the cost of an import is dominated by the number of files and by the storage: every folder is browsed once and the sounds are added one by one.

Two practical consequences:

- the track names should be unique across the folders, because the memory is keyed by playlist and track name;
- a large library is faster on a local `data` folder than on a remote S3 bucket, where every browse and every file read is a network round trip.

## The new import method

The new import method "neoBeginPlaylistImport", enabled by the **Use the new folder structure creation method** setting, works like this:

- first it get all the module settings in variables for later uses
- Then it initialize a FILO (first in, last out) stack by adding the setted "Base music directory" first
- then it start the main import loop, it pop an element (dad folder) from the stack and "work" on it
    - It make the child folders of the dad folder, and put them in the stack as well for recursivity
    - make the playlist for the dad folder (let call it dad playlist)
    - import all audio files in the dad playlist

It also do a lot of other work in the main loop such as :

- tagging folders and playlists so we can delete only what the module imported
- creating and updating the progress bar prompt
- checking for duplicates, skipping empty folders, filtering to import only audio files, sanitize audio names...

### For the progress bar prompt

Here some explain on how the progress bar work :
all the creation is on the **"\_playlistStatusPrompt"** method

- first it count with the helper method **"\_countTotalAudioFiles"** all folders, playlists and audio files in the directories structure
- Then it create all DOM elements (the texts, the progress bar, a div that contain all)
- Make the FoundryVTT Dialog that will be the popup/prompt
- Finally return a big JS Object that contain all elements to update the progress bar in the prompt (the totals, the current values and the FoundryVtt Dialog object)

And for updating this big object we use another method that we call in the import loop **"\_incrementPlaylistStatusPromptProgressBar"**, we pass the big object **"\_playlistStatusPrompt"** return to us and the increment we want to add to our counters and the method will update the values and the text of our progress Dialog/prompt.

## Drag and Drop

This module have a **DROP** feature (as in Drag&Drop, you drag audio files and drop them) for audio files on the in game AUDIO tab of FoundryVTT
three behaviours exist for now

**PLAIN**, **FOLDER** and **PLAYLIST** the behaviours is chosen depending on where you **DROP** the audio files

a good explanation with image is explained here : [drag and drop issue](https://github.com/p4535992/foundryvtt-playlist-import/issues/7)

for **PLAIN** :

- If you drag and drop audio files into The "Plain" of the foundryVTT audio tab
    - It will create a new "Dropped_Audios" playlist and import the files into it (quite simple)
    - it will upload the audio files into the configured folder set in the module settings

for **FOLDER** :

- If you drop the audio files on a folder
    - It will create again a new "Dropped_Audios" playlist in this specific folder and import the audio files in this created playlist
    - it will also create the directory into the foundryVTT server system and upload the audio files inside for better management

for **PLAYLIST** :

- If you drag the audio files and drop them on a already existing playlist
    - It will import the audio files into this specific playlist
    - it will upload the audio files into the configured folder set in the module settings

for all the targets :

- a drop containing no audio file is ignored, no playlist is created
- with the "Enable duplicate checking" setting enabled, an audio file already present in the target playlist is skipped
- dropping on a folder created by the module uploads the audio files inside that folder path, without repeating the configured base directory

### For the technical side of the Drop

it start on the hook for when the PLAYLIST/AUDIO tab appear on the in game screen
linked to this method : `hookRenderPlaylistDirectory`

the first step is to add the `event listener`
[website for a quick tuto on event listener](https://www.w3schools.com/js/js_htmldom_eventlistener.asp)

to the `directoriesList` DOM Element, on the in game screen, it represent the big space in the TAB where are displayed all the playlists and audios
when this `directoriesList` Element receive a `drop` event we act.

come the difficult part, we parse all the elements that can be put inside this `directoriesList` father element
theres a lot of other DOM Element (text, div...) all theses element are different depending on if there is a Folder, or a playlists or an audio files...

so I parsed a lot manually with experimentation and the debug/dev mode of my navigator...

the two things we must receive from that big parsing and engineering are :

- The `targetType` which tell us if user DROP the files on a playlist, on the plain father element or a folder element, this element will tell us which behaviours to adopt / what to do next on the code.
- And the name of which Playlist of Folder (`targettedPlaylistName` / `targettedFolderName`) the user DROP the files on, this element will be used to know on which playlist/folder we must import the audio files and I got theses element by experimenting a lot too.

once this big step passed we can pass all the informations into another function that will manage the import and upload of the audio files.
the `_DropImportAudioFiles` of the `PLIMP` object.

we pass :

- the `targetType`
- the `targettedFolderName`
- the `targettedPlaylistName`
- and the `audioFiles`

and now on the `_DropImportAudioFiles` method, we use same brick of code to adapt our behaviours based on the `targetType`, based of what said before on the drag and drop part of the document, we take a lot of infos and variables from the settings, then we create some folder or playlist, create a directory on the system for the folder part, and at last we can launch the upload of the audio files and then Import them once on the server.

## Known limitations

- The import is a client-side loop: the tab must stay open until the progress prompt closes, and a reload in the middle of an import leaves the work half done (a new import completes it).
- Only the documents created by the module are deleted by **Delete All Imported Playlist** and by the **Delete playlist before import** setting; a playlist or folder created by hand is never touched.
- The configured storage must exist and be readable: an unreachable folder or an `s3` source without an S3 configuration stops the import with a warning (`Cannot read the folder "..." from the "..." storage`).
- The duplicate memory is keyed by playlist and track name, so two different files with the same name in the same folder are imported once.
- The track names are cleaned up by the **Reassign Regex** setting: an aggressive regex can make two different files collide.

## Build

The module uses the build toolchain of [foundryvtt-module-template](https://github.com/p4535992/foundryvtt-module-template).
See [Development](wiki/development.md) for the complete command reference.

## Install all packages

```bash
npm install
```

### dev

`dev` builds a development bundle with source maps.

```bash
npm run dev
```

### build

`build` creates the installable distribution in `dist/playlist_import`.

```bash
npm run build
```

### watch

`watch` rebuilds the bundle when a source file changes.

```bash
npm run watch
```

### check

`check` runs the lint, formatting, type declaration, documentation, test, build and
distribution verification steps.

```bash
npm run check
```

### format

`format` applies Prettier using the configuration in [.prettierrc.json](./.prettierrc.json).

```bash
npm run format
```

## [Changelog](./CHANGELOG.md)

## Issues

Any issues, bugs, or feature requests are always welcome to be reported directly to the [Issue Tracker](https://github.com/p4535992/foundryvtt-playlist-import/issues), or using the [Bug Reporter Module](https://foundryvtt.com/packages/bug-reporter/).

## License

- **Project license.** [GNU General Public License, version 3](LICENSE).
- **Foundry Virtual Tabletop.** The platform’s [End User License Agreement](https://foundryvtt.com/article/license/) includes the Limited License for Package Development.

See **[Third-party notices](THIRD_PARTY_NOTICES.md)** for the upstream license references.

## Acknowledgements

Bootstrapped with League of Extraordinary FoundryVTT Developers [foundry-vtt-types](https://github.com/League-of-Foundry-Developers/foundry-vtt-types).

## Credit

Thanks to anyone who helps me with this code! I appreciate the user community's feedback on this project!

- Ty to [janckoch](https://github.com/janckoch) for the module [Ensemble](https://github.com/janckoch/Ensemble)

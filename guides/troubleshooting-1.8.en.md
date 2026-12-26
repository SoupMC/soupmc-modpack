# SoupMC 1.8.9: common problems

## Where the log lives
In the 1.8.9 game folder: `logs\latest.log`. If the game closed by itself, look in `crash-reports` too. When asking for help on Discord, send the whole file (not a screenshot).

## The game does not start
1. **Mods of another version in the same folder.** The 1.8.9 `mods` folder may only hold the mods of the 1.8.9 zip. A 1.21.11 (Fabric) mod in there stops the game from starting. Give 1.8.9 its own game folder (see the install guide).
2. **Duplicate mod** ("Duplicate Mods"): an old file of the same mod is left over. Keep only the newest.
3. **Old Forge.** The pack needs **11.15.1.2318**.
4. **Wrong Java.** 1.8.9 needs **Java 8**. Its Forge does not start with a newer one.
5. **No internet the first time.** The Polyfrost mods download OneConfig on first start.

## Voice chat
- **"Microphone unavailable":** in Windows, check *Settings → Privacy → Microphone* and allow desktop apps to use it. Then press **V** and pick your microphone.
- **Nobody hears me:** the server needs the voice chat. The icon in the corner of the screen shows if you are connected.

## It does not update
- The pack only updates itself in the instance of the `.mrpack` or the folder of the zip. In the Modrinth App and the CurseForge app it only tells you.
- On Windows the files are swapped **after** you close the game. Wait a few seconds before opening it again.

## Low FPS
- PC with a dedicated graphics card: in Windows, *Settings → System → Display → Graphics*, set the launcher's `javaw.exe` to **High performance**.
- Laptop: keep it plugged in and on the *Best performance* power mode.
- Lower the render distance in *Options → Video Settings*.

# SoupMC 1.8.9: instalación en PC (Forge)

Necesitas: **Minecraft Java 1.8.9**, **Forge 11.15.1.2318** y **Java 8** (los launchers de abajo ya instalan Java solos).

Hay dos archivos. Usa **uno** de ellos:
- `SoupMC-MC1.8.9.mrpack`: instancia lista (Prism, XMCL, Modrinth App). Es lo más fácil.
- `SoupMC-MC1.8.9.zip`: carpeta `mods` para copiar a mano (launcher oficial y launchers de cuenta no premium).

**¿Cuenta no premium?** Prism, XMCL, MultiMC, Modrinth App y ATLauncher solo juegan con cuenta original de Microsoft. Con cuenta no premium, usa la **Opción B**.

## Opción A: Prism Launcher / XMCL / Modrinth App (cuenta original)
1. **Prism Launcher:** *Añadir instancia* → *Importar* → elige el `.mrpack` → OK. En el aviso, marca **"I trust this modpack and wish to proceed regardless"** y continúa.
   **XMCL:** **+** (*Crear juego*) → *Importar modpack* → *Archivo local* → archivo `.mrpack`.
   **Modrinth App:** arrastra el `.mrpack` a la ventana (o *+* → *Importar desde archivo*).
2. El launcher descarga Minecraft 1.8.9, Forge y los mods.
3. Abre la instancia. SoupMC (`soupmc.com`) ya aparece en la lista de servidores.

## Opción B: launcher oficial o de cuenta no premium
1. Instala **Forge 11.15.1.2318** para **1.8.9**: <https://files.minecraftforge.net/net/minecraftforge/forge/index_1.8.9.html> (*Installer*, luego *Install client*).
2. **Usa una carpeta de juego solo para la 1.8.9.** Si no, los mods de 1.21.11 y de 1.8.9 quedan en la misma carpeta `mods` y el juego no abre. En el launcher: *Instalaciones* → perfil de Forge 1.8.9 → *Editar* → *Directorio del juego* → crea y elige una carpeta, por ejemplo `%appdata%\.minecraft-soupmc-1.8`.
3. Copia la carpeta `mods/` del zip dentro de esa carpeta.
4. Lista de servidores: copia `extras/servers.dat` a la misma carpeta. Trae SoupMC. Hazlo **solo si tu lista está vacía** (el archivo reemplaza la lista entera).
5. Elige el perfil de Forge 1.8.9 y juega.

## La primera vez
- El juego descarga **OneConfig** (unos 18 MB), que usan los mods de Polyfrost. Necesitas internet en esa primera apertura.
- **Chat de voz:** pulsa **V** dentro de un servidor para elegir el micrófono. Solo funciona en servidores que tienen el chat de voz.
- **Teclas y comandos** de cada mod: mira `LEEME-mods.md` en el zip (resumen: F = Perspective, Z = soltar el stack, P = CPS Display, `;` crea waypoint, `` ` `` abre los waypoints, Y = Full Bright, V = chat de voz, Shift derecho = menú de OneConfig).
- **Marcador igual al de Lunar:** copia `extras/scoreboard-igual-lunar/SidebarMod.config` a la carpeta `config` del juego. En el `.mrpack` ya viene así.

## Actualización
El pack se actualiza solo: cuando sale una versión nueva, el juego muestra las novedades y pregunta si quieres actualizar. En Windows el cambio termina cuando cierras el juego.

## Texturas
Las texturas de PvP del SoupMC por ahora son solo de 1.21.11. Las de 1.8.9 llegan en una actualización.

## Si hay problemas
Mira `LEEME-problemas.md` en el zip.

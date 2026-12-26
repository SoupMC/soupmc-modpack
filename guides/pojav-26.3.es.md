# SoupMC: instalación en el celular (sucesores de Pojav)

El **PojavLauncher original fue descontinuado** y no ejecuta 26.3. Usa un sucesor:
- **Android:** **Zalith Launcher 2**, **Fold Craft Launcher (FCL)** o **Mojo Launcher** (aceptan cuenta offline/no premium). **Amethyst** solo funciona con una cuenta Microsoft que tenga Minecraft Java original.
- **iPhone/iPad:** **Amethyst-iOS**. Todavía no confirmamos si ejecuta la 26.3. Si no abre, usa el pack recomendado, el de la otra versión.

Requisitos (valen para todos):
- **Minecraft 26.3 con Fabric Loader 0.20.1 o más nuevo.** Con un loader más viejo (0.16, 0.17, 0.18...) el juego muestra **"Incompatible mods found"**: OneConfig, PolyCompose, VanillaHUD, OverflowAnimations y Fabric Language Kotlin piden **0.19.5 o más**. Muchos launchers ofrecen un Fabric viejo por defecto: elige la versión del loader a mano.
- **Java 25** (el launcher lo elige solo para 26.3; si pregunta, usa el runtime 25).
- **Renderizador:** en Zalith y FCL elige **MobileGlues** (Krypton Wrapper, el predeterminado, no ejecuta la 26.3). En Mojo, abre el lápiz de la instancia > Renderer y elige **LTW** o **Zink** (GL4ES, el predeterminado, tampoco la ejecuta). Si la pantalla queda negra o el juego se cierra al abrir, cambia el renderizador antes de tocar los mods.
- El launcher empieza con cerca de 1 GB de RAM: súbelo a mano a **2 GB como mínimo** (3 GB si el celular tiene 6 GB o más, 4 GB con 8 GB o más).

Hay dos archivos para celular. Usa **uno** de ellos:
- `SoupMC-MC26.3-Pojav.mrpack`: si tu launcher importa modpacks de Modrinth (`.mrpack`), crea la instancia ya con Minecraft 26.3, Fabric Loader 0.20.1 y todos los mods.
- `SoupMC-MC26.3-Pojav.zip`: carpeta `mods` para copiar a mano (funciona en cualquier launcher).

## Opción A: importar el .mrpack
1. Importa el `.mrpack`:
   - **Zalith:** Download (barra superior) > Modpack > Import Modpack.
   - **FCL:** Download (nube) > Modpack > Install a Modpack > Import from local file.
   - **Mojo:** flecha junto al perfil > Create new instance > Create modpack instance > Import local modpack.
   - Dynamic FPS (opcional) ya viene activado. Desactívalo en la lista de mods de la instancia si no lo quieres.
2. Revisa la instancia creada: versión **26.3**, **Fabric 0.20.1**.
3. Si tu launcher no acepta `.mrpack`, usa la Opción B.

## Opción B: copiar la carpeta mods
1. Crea un perfil **Fabric 26.3** eligiendo **Fabric Loader 0.20.1** (o más nuevo).
2. Abre la carpeta del juego del perfil (en Zalith hay un botón de administrador de archivos / carpeta del juego). Con el aislamiento de versión activado (por defecto), la carpeta `mods` está **dentro de la carpeta de la instancia**, no en la `.minecraft` raíz: Zalith `Android/data/com.movtery.zalithlauncher.v2/files/.minecraft/versions/<instancia>/`, FCL `FCL/.minecraft/versions/<instancia>/`, Mojo `Android/data/git.artdeell.mjlaunch/files/instances/<instancia>/`.
3. En la carpeta `mods`, **borra los mods viejos** (de 1.8.9, los `PORT-*-1.0.0.jar` del paquete anterior y `fast-collect-1.0.0-pojav.jar` / `old-inventory-mod-1.0.0.jar`).
4. Copia **todo el contenido** de `mods/` del zip a la carpeta `mods` del perfil. No lo mezcles con los archivos del zip de PC o de Lunar.
5. Lista de servidores: copia `extras/servers.dat` a la carpeta `.minecraft` del perfil **solo si tu lista está vacía**.
6. Opcionales: `opcional/dynamic-fps-*.jar` va a `mods/` si quieres ahorrar batería con el juego en segundo plano. `extras/scoreboard-igual-lunar/SidebarMod.config` va a `config/` (marcador igual al de Lunar).

## Controles táctiles
Solo funciona en **Mojo** (y Amethyst): copia `extras/controles-HG-PvP.json` a `Android/data/git.artdeell.mjlaunch/files/controlmap/` y, en *Custom controls*, toca el engranaje > *Load*. Zalith y FCL usan otro formato y no aceptan ese archivo. Es el diseño por defecto más 6 botones: **Q, Z, F, P, ; y `** (soltar, soltar el stack, Perspective, CPS, crear waypoint y abrir los waypoints).

## Qué cambia respecto al PC
- **Sin Iris (shaders):** se traba o deja el cielo blanco en el celular.
- **Sin ImmediatelyFast:** es solo rendimiento y puede fallar con MobileGlues.
- **Con Podium:** sin él, **Sodium cierra el juego a propósito** cuando detecta un launcher derivado de Pojav ("PojavLauncher is not supported"). Podium solo desactiva esa comprobación. Si quitas Sodium, quita Podium también.
- **Fast Collect adaptado al toque:** el doble toque acepta hasta 300 ms entre toques, y en el *Modo pantalla táctil* de Minecraft el doble toque en un ítem junta todos los iguales en ese espacio.
- La pantalla de configuración de OneConfig (VanillaHUD, PolySprint, PolyTime, OverflowAnimations; tecla Right Shift) **puede abrirse en blanco** en algunos celulares. Los mods funcionan; solo falla esa pantalla.

## Rendimiento en el celular
- Empieza con distancia de renderizado 6 a 8 y simulación 5.
- Los resource packs de PvP con texturas enormes (cielo de 6144x4096, animaciones de cientos de cuadros) superan el límite de textura de muchas GPU de celular. Si el juego se traba al cargar un pack, prueba sin él.
- Si algo no abre, quita primero **Sodium + Podium** y vuelve a probar; luego mira el `latest.log` (`LEEME-problemas.md`).

## Texturas

El paquete descarga solo las **texturas de PvP** ya optimizadas la primera vez que abres el juego (unos 130 MB, en segundo plano), y las nuevas que salgan después. Para usarlas, abre **Opciones → Paquetes de recursos**. Si borras una, se vuelve a descargar. Para desactivarlo, pon `"textures": false` en `config/soupmc-updater/config.json`.

Para usarla: **Opciones → Paquetes de recursos**, pasa la textura que quieras a la derecha y haz clic en **Listo**. La textura del servidor de SoupMC carga encima. Cada textura también se puede descargar por separado en el canal de texturas del Discord.

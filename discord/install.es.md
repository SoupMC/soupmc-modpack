Guía de instalación para Discord (ES). Cada bloque entre las líneas `<!-- MSG n -->` es UN mensaje de Discord. Copia solo el contenido, sin la línea del marcador.

<!-- MSG 1 -->
# :crossed_swords: SoupMC: paquete de mods del cliente
Los mods de HG de la **1.8.9** en Minecraft **1.21.11**, listos para jugar en SoupMC.

**Qué trae el paquete**
- **Mods de HG/PvP:** HitDelayFix, BetterDrop, Dropstack, FastChat, FastRecraft, Command Hotkeys, Perspective, CPS Display, DJTastyMod (FPS y coordenadas), ArmorStatusHUD, StatusEffectHUD, Block Overlay, Waypoints, Nick Hider, Full Bright, Old Inventory, Fast Collect, Craft Predict, Smooth Packs
- **Marcador igual al de Lunar** (Sidebar Mod ya configurado) y **SoupMC en la lista de servidores**
- **Polyfrost:** VanillaHUD, PolySprint, PolyTime, OverflowAnimations
- **Rendimiento:** Sodium, Lithium, ImmediatelyFast, FerriteCore, Entity Culling
- **Opcionales en PC:** Iris (shaders) y Dynamic FPS

**Requisitos**
- Minecraft **1.21.11** con **Fabric Loader 0.20.1** o más nuevo
- **Java 21** (los launchers modernos lo descargan solos)
- RAM para el juego: **4 GB** en PC, **3 GB** en el celular (4 GB si el celular tiene 8 GB o más)

**Archivos**
- :desktop: PC: [.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack) · [CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-curseforge.zip) · [MultiMC/Prism .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-multimc.zip) · [carpeta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.zip)
- :iphone: Celular: [.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack) · [CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav-curseforge.zip) · [carpeta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.zip)
- :new_moon: Lunar Client: [.zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Lunar.zip)
-# No mezcles archivos de PC, celular y Lunar. Cada uno es para un lugar.

<!-- MSG 2 -->
## :mag: ¿Cuál es tu caso?
Busca tu launcher y ve a su sección más abajo.
Guía completa: <https://github.com/SoupMC/soupmc-modpack>

**:desktop: PC**
- **Modrinth App** → `.mrpack` (lo más fácil)
- **Prism Launcher / MultiMC** → `.mrpack` o MultiMC `.zip`
- **CurseForge** → CurseForge `.zip`
- **XMCL** → cualquiera, arrastra el archivo
- **ATLauncher / GDLauncher** → `.mrpack`
- **HMCL** → `.mrpack`
- **SKLauncher / TLauncher** → carpeta mods `.zip` (manual)
- **Launcher oficial de Mojang** → Fabric Installer + carpeta mods `.zip`
- **Lunar Client** → Lunar `.zip`
- **Feather (ahora Dawn)** → `.mrpack`
- **Badlion** → no acepta mods Fabric, usa otro launcher

**:iphone: Android**
- **Zalith Launcher 2** → `.mrpack` del celular (recomendado)
- **Fold Craft Launcher (FCL)** → `.mrpack` del celular
- **Mojo Launcher (el "MJ Launcher")** → `.mrpack` del celular
- **Amethyst** → `.mrpack` del celular
- **PojavLauncher** → fue descontinuado y no corre la 1.21.11. Cámbialo por uno de los de arriba

**:apple: iPhone / iPad**
- **Amethyst iOS** → carpeta mods `.zip` del celular (manual)

:warning: **Siempre Fabric Loader 0.20.1 o más nuevo.** Loader viejo = pantalla de **"Incompatible mods"**.

<!-- MSG 3 -->
# :desktop: PC
## Modrinth App :star: (lo más fácil)
Archivo: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack)
1. Descarga e instala la [Modrinth App](https://modrinth.com/app).
2. Haz clic en **+** (crear instancia) y elige **importar desde archivo**.
3. Selecciona el `.mrpack`. La app instala Minecraft 1.21.11, Fabric 0.20.1, Java y todos los mods sola.
4. Haz clic en **Jugar**. SoupMC ya está en la lista de servidores.
-# Para usar Iris o Dynamic FPS, actívalos en la pestaña de mods de la instancia.

## Prism Launcher / MultiMC
Archivo: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack) o [MultiMC .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-multimc.zip)
1. Haz clic en **Añadir instancia** → **Importar**.
2. Elige el archivo y haz clic en **OK**.
3. Con el `.mrpack`, Prism pregunta qué **mods opcionales** quieres (Iris, Dynamic FPS). Márcalos o déjalos sin marcar.
4. Aparece el aviso **"Easy There!"** porque los mods de HG no están en Modrinth. Marca **"I trust this modpack"** y haz clic en **OK**.
5. Selecciona la instancia y haz clic en **Iniciar**.
-# MultiMC: usa el MultiMC `.zip` (no abre el CurseForge `.zip`) e instala Java 21 antes. Prism descarga Java solo.

<!-- MSG 4 -->
## CurseForge (app)
Archivo: [SoupMC-PC CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-curseforge.zip)
1. En la app, abre **Minecraft** y haz clic en **Create Custom Profile**.
2. Haz clic en **Import** (arriba de la ventana) y elige el `.zip`. **No lo descomprimas.**
3. Espera la instalación y haz clic en **Play**.
-# Si la importación falla (puede que la app todavía no tenga Fabric 0.20.1 en su lista), usa Modrinth App o Prism con el `.mrpack`.

## X Minecraft Launcher (XMCL)
Archivo: cualquiera de los tres de PC. Lo más simple es el [.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack).
1. **Arrastra el archivo** a la ventana de XMCL (o usa importar modpack).
2. Confirma la creación de la instancia y espera las descargas.
3. Haz clic en **Jugar**.

## ATLauncher / GDLauncher
Archivo: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack)
1. **ATLauncher:** pestaña **Instances** → **Import** → **Browse** → elige el `.mrpack` → **Install**.
2. **GDLauncher:** **+** (nueva instancia) → pestaña de importar archivo → elige el `.mrpack`.
3. Espera a que se instale y juega.
-# En ATLauncher el archivo tiene que terminar en `.mrpack`. Si el navegador lo renombra, corrige el nombre. El MultiMC `.zip` también funciona ahí.

<!-- MSG 5 -->
## HMCL
Archivo: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack) (o el [CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-curseforge.zip))
1. En la pantalla principal, abre **Instalar modpack** (también puedes arrastrar el archivo a la ventana).
2. Elige **archivo local** y selecciona el `.mrpack`.
3. Confirma el nombre y espera. HMCL instala Fabric y Java 21 solo.

## SKLauncher / TLauncher (manual)
Archivo: [SoupMC-PC carpeta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.zip)
1. Crea una instalación **Fabric** de la **1.21.11** con el loader **0.20.1** o más nuevo.
2. Abre la carpeta `mods` de esa instalación (normalmente `%appdata%\.minecraft\mods`).
3. **Borra los mods viejos** y copia ahí **todo** lo que está en `mods/` del zip.
4. Inicia la instalación Fabric que creaste.
-# :warning: Varios antivirus marcan TLauncher como adware. Si puedes, usa Prism o SKLauncher.

## Launcher oficial + Fabric Installer
Archivo: [SoupMC-PC carpeta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.zip)
1. Cierra el launcher y ejecuta el [Fabric Installer](https://fabricmc.net/use/installer/).
2. Elige **1.21.11**, loader **0.20.1** y deja marcado **Crear perfil**. Haz clic en **Instalar**.
3. Presiona `Win + R`, escribe `%appdata%\.minecraft` y abre la carpeta `mods` (créala si no existe). **Borra los mods viejos.**
4. Copia **todo** lo de `mods/` del zip ahí.
5. Opcional: copia `extras/servers.dat` a `.minecraft` (solo si tu lista está vacía) y `extras/scoreboard-igual-lunar/SidebarMod.config` a `.minecraft\config`.
6. En el launcher, elige el perfil **fabric-loader-1.21.11** y juega.
-# Mac: `~/Library/Application Support/minecraft/mods` · Linux: `~/.minecraft/mods`

<!-- MSG 6 -->
## Lunar Client
Archivo: [SoupMC-Lunar .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Lunar.zip)
Lunar ya tiene Fabric API, rendimiento y varios HUD. Este zip solo trae lo que le falta.
1. Descomprime el zip.
2. En Lunar, elige la versión **1.21.11**, haz clic en el engranaje :gear: y cambia el loader a **Fabric**.
3. Abre la pestaña **Mods** y **arrastra los `.jar`** del zip ahí.
4. Juega normalmente.
-# **No** uses el `.mrpack` de PC en Lunar y **no** pongas otra Fabric API. Si Lunar muestra un error, quita el último mod que añadiste.

## Feather (ahora Dawn)
Archivo: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack)
1. Feather se está convirtiendo en **Dawn**. Actualiza la app.
2. Arrastra el `.mrpack` a la ventana o usa **Profiles → Import**.
3. Elige el perfil creado y juega.

## Badlion
Badlion no acepta mods Fabric propios. Usa Modrinth App o Prism.

<!-- MSG 7 -->
# :iphone: Android
**Antes que nada, vale para todos los launchers:**
- **Importa el archivo desde el propio launcher.** Desde Android 11 los gestores de archivos (incluido Files de Google) no entran en `Android/data`, así que copiar mods a mano es difícil.
- **Renderizador:** **Freedreno/Turnip** (celular con Snapdragon/Adreno) o **Zink** (Kopper Zink en Mali). Los dos fueron probados y funcionan. **MobileGlues** y **LTW** también corren la 1.21.11. **No uses GL4ES / Holy GL4ES** (solo llega a la 1.21.4, pantalla negra o crash).
- **Memoria:** 3 GB para el juego (4 GB si el celular tiene 8 GB o más). Deja al menos 2 GB para Android.
- **Java 21** (el launcher lo elige solo para la 1.21.11).
- ¿Necesitas abrir la carpeta del juego? Usa el botón de carpeta/archivos del launcher, o la app **Archivos** del sistema (el launcher aparece en el menú lateral), o **MT Manager**.

## Zalith Launcher 2 :star: (recomendado)
Archivo: [SoupMC-Pojav .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack)
1. Descarga el `.mrpack` en el celular.
2. En Zalith, ve a **Download** → **Modpack** → **Import Modpack** y elige el archivo. O toca el `.mrpack` en el gestor de archivos → **Abrir con** → Zalith Launcher 2.
3. Confirma el aviso de compatibilidad y espera la instalación.
4. En **Ajustes → Renderizador**, elige Freedreno/Turnip, Zink o MobileGlues.
5. Ajusta la memoria y juega.

<!-- MSG 8 -->
## Amethyst
Archivo: [SoupMC-Pojav .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack)
1. Toca **Crear nuevo perfil** → **Crear perfil de modpack** → **Import Zip or mrpack**.
2. Elige el `.mrpack` y espera.
3. Renderizador: Zink, Kopper Zink o MobileGlues (nunca Holy GL4ES).
4. :warning: Al abrir puede aparecer **"Sodium detected!"**. **No toques "Delete Sodium and Launch".** Cierra el aviso, activa **"Run sodium forcefully"** en los ajustes del launcher (pide resolver una cuenta) y abre de nuevo.
-# El paquete del celular ya trae Podium, que hace que Sodium acepte launchers derivados de Pojav.

## Mojo Launcher (el "MJ Launcher")
Archivo: [SoupMC-Pojav .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack)
-# Descárgalo solo de Play Store o del sitio oficial `mojolauncher.io`. Otros sitios con nombre parecido no son oficiales.
1. Toca **Create new instance** → **Import local modpack**.
2. Elige el `.mrpack` y espera la instalación.
3. Renderizador: **LTW**. En Mojo, Sodium solo corre con LTW. Si tu celular no soporta LTW, prueba Freedreno o Zink.
4. Ajusta la memoria y juega.

## Fold Craft Launcher (FCL)
Archivo: [SoupMC-Pojav .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack)
1. Ve a **Download** → **Modpack** → importar modpack local, o abre el `.mrpack` desde el gestor de archivos con FCL.
2. Espera la instalación y elige el renderizador (Zink o MobileGlues).
3. Juega.
-# Si tu launcher no abre el `.mrpack`, prueba el [CurseForge .zip del celular](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav-curseforge.zip).

<!-- MSG 9 -->
## PojavLauncher
PojavLauncher fue **descontinuado** y no corre la 1.21.11. Instala **Zalith Launcher 2**, **Amethyst** o **Mojo** y sigue su sección.

## :video_game: Controles táctiles (opcional)
El zip del celular ([carpeta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.zip)) trae `extras/controles-HG-PvP.json`: el diseño estándar con 6 botones más (`Q`, `Z`, `F`, `P`, `;` y `` ` ``: soltar, soltar el stack, Perspective, CPS, crear waypoint y abrir los waypoints).
1. Copia el archivo a la carpeta `controlmap` del launcher.
2. Elige el diseño en el editor de controles del launcher.

# :apple: iPhone / iPad (Amethyst iOS)
Archivo: [SoupMC-Pojav carpeta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.zip)
-# Amethyst iOS todavía no importa `.mrpack` desde archivo. La instalación es manual.
**Antes:** Amethyst tiene que estar instalado con **TrollStore** (la mejor opción) o **SideStore/AltStore**, y con **JIT activo** (en iOS 17.4+ usa **StikDebug**: ábrelo y toca *Connect by App* → Amethyst). Sin JIT el juego no abre. En iOS 26 todavía es experimental.
1. En Amethyst, crea un perfil **Fabric** de la **1.21.11** con el loader **0.20.1**.
2. Abre el perfil una vez y ciérralo (para que se creen las carpetas).
3. En la app **Archivos**, descomprime el zip y copia todo lo de `mods/` a **En mi iPhone → Amethyst → … → mods** del perfil.
4. Renderizador: **ANGLE** o **MobileGlues**.
5. Usa la memoria más baja que abra sin cerrar la app y juega.

<!-- MSG 10 -->
# :tools: ¿Algo salió mal?
**"Incompatible mods found" / mods incompatibles**
Tu Fabric Loader es viejo. El paquete pide **0.20.1 o más nuevo**.
- **Prism / MultiMC:** instancia → **Editar** → **Versión** → selecciona Fabric Loader → **Cambiar versión** → 0.20.1.
- **Launcher oficial:** ejecuta de nuevo el Fabric Installer con el loader 0.20.1 y usa el perfil nuevo.
- **Celular:** importa el `.mrpack` de nuevo (ya pide la 0.20.1). Si creaste el perfil a mano, elige el loader manualmente.
- También aparece si **mezclaste** archivos de PC, celular o Lunar, o dejaste mods viejos de la 1.8.9 en la carpeta. Borra la carpeta `mods` y copia de nuevo.

**El juego se cierra al abrir / pantalla negra en el celular**
1. Cambia el renderizador (primero Freedreno o Zink). GL4ES no sirve.
2. Baja la memoria si el celular tiene poca RAM, o súbela si te sobra.
3. En Amethyst, revisa el aviso de Sodium en su sección.

**El paquete de texturas del servidor no carga**
- En la lista de servidores, selecciona SoupMC → **Editar** → **Paquetes de recursos del servidor: Activado**. Entra de nuevo y acepta la descarga.
- En el celular, los packs muy pesados pasan el límite de la tarjeta gráfica. Prueba sin otros resource packs activos y con distancia de renderizado de 6 a 8.

**Pantalla de configuración de Polyfrost en blanco (Right Shift)** en el celular: los mods funcionan, solo esa pantalla falla en algunos equipos.

<!-- MSG 11 -->
## :page_facing_up: Dónde está el `latest.log`
Envía este archivo cuando pidas ayuda.
- **Launcher oficial / TLauncher / SKLauncher:** `%appdata%\.minecraft\logs\latest.log`
- **Prism / MultiMC:** instancia → **Carpeta** → `minecraft\logs` (o `.minecraft\logs`). Prism también tiene la pestaña **Minecraft Log** con el botón **Upload**.
- **Modrinth App:** instancia → pestaña **Logs**.
- **CurseForge:** perfil → **⋯** → **Open Folder** → `logs`.
- **XMCL / ATLauncher / GDLauncher / HMCL:** abre la carpeta de la instancia → `logs` (en HMCL, *Explorar* → carpeta del juego).
- **Lunar:** carpeta `.lunarclient\logs` dentro de tu carpeta de usuario.
- **Zalith 2:** en la pantalla de error, **Share Logs**. El archivo está en `.minecraft/versions/<nombre>/logs/latest.log`.
- **FCL:** `/sdcard/FCL/log/latest_game.log`.
- **Amethyst / Mojo:** botón **Share log file** en el menú principal.
- **Amethyst iOS:** app **Archivos** → **En mi iPhone** → **Amethyst**, carpeta del perfil → `logs`.

## :tickets: Pedir ayuda
Abre un ticket en <#1557124782942724217> con:
1. Launcher y si es **PC, Android o iPhone** (y el modelo del celular).
2. Qué archivo del paquete usaste.
3. Captura del error.
4. El **`latest.log`** (el archivo, no una captura).
-# No mandes el log en pedazos por el chat. Adjunta el archivo en el ticket.

<!-- MSG 12 -->
# :hourglass: Minecraft 1.8.9 y 1.7.10 (PC)
Hay un paquete para cada versión, con **Forge**, los mismos mods de HG/PvP, **chat de voz** y actualización automática.
- **1.8.9:** [.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.8.9.mrpack) · [CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.8.9-curseforge.zip) · [MultiMC .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.8.9-multimc.zip) · [carpeta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.8.9.zip) · [guía](<https://github.com/SoupMC/soupmc-modpack/blob/main/guides/pc-1.8.es.md>)
- **1.7.10:** [.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.7.10.mrpack) · [CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.7.10-curseforge.zip) · [MultiMC .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.7.10-multimc.zip) · [carpeta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.7.10.zip) · [guía](<https://github.com/SoupMC/soupmc-modpack/blob/main/guides/pc-1.7.es.md>)
1. **Cuenta original:** importa el `.mrpack` en Prism, XMCL o Modrinth App. Instala Forge, Java 8 y los mods.
2. **Launcher oficial y otros:** instala el **Forge** de esa versión, usa una **carpeta de juego solo para ella** y copia la carpeta `mods/` del zip.
3. Pulsa **V** dentro del servidor para elegir el micrófono.
-# Las texturas de PvP de esas versiones llegan en otra actualización. El chat de voz es una versión no oficial, hecha por nosotros: si falla, habla con SoupMC.

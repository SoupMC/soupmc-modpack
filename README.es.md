# SoupMC: paquete de mods del cliente

[Português](README.md) · **Español** · [English](README.en.md)

Los mods de HG de **1.8.9** en Minecraft **1.21.11**, listos para jugar en **SoupMC** (`soupmc.com`). Tres variantes:
**PC**, **celular** (Android y iPhone) y **Lunar Client**.

Este repositorio sirve solo para las **descargas** (pestaña [Releases](https://github.com/SoupMC/soupmc-modpack/releases))
y las instrucciones de instalación.

## Descarga

Los enlaces de abajo siempre descargan la versión más nueva.

| Variante | Archivo | Para qué |
|---|---|---|
| :desktop: PC | [SoupMC-PC.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack) | Modrinth App, Prism, ATLauncher, GDLauncher, XMCL, HMCL, Feather/Dawn (**lo más fácil**) |
| :desktop: PC | [SoupMC-PC-curseforge.zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-curseforge.zip) | app de CurseForge (también Prism, ATLauncher, XMCL, HMCL) |
| :desktop: PC | [SoupMC-PC-multimc.zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-multimc.zip) | MultiMC (también Prism, ATLauncher, XMCL, HMCL) |
| :desktop: PC | [SoupMC-PC.zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.zip) | carpeta `mods` para copiar a mano: launcher oficial, SKLauncher, TLauncher |
| :iphone: Android | [SoupMC-Pojav.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack) | Zalith Launcher 2, FCL, Mojo, Amethyst |
| :iphone: Android | [SoupMC-Pojav-curseforge.zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav-curseforge.zip) | si tu launcher no abre el `.mrpack` |
| :iphone: Android | [SoupMC-Pojav-multimc.zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav-multimc.zip) | launchers que importan instancias MultiMC (FCL) |
| :apple: iPhone / iPad | [SoupMC-Pojav.zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.zip) | Amethyst iOS (manual), también trae los controles táctiles |
| :new_moon: Lunar Client | [SoupMC-Lunar.zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Lunar.zip) | Lunar Client 1.21.11 (solo lo que Lunar no tiene) |

> No mezcles archivos de PC, celular y Lunar. Cada uno es para un lugar.
>
> Hashes SHA-256: [SHA256SUMS.txt](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SHA256SUMS.txt). Versiones anteriores: [Releases](https://github.com/SoupMC/soupmc-modpack/releases).

### Minecraft 1.8.9 y 1.7.10 (PC, Forge)

Un paquete para cada versión, con Forge, Java 8, los mismos mods de HG/PvP, chat de voz y actualización automática. Las texturas de PvP de esas versiones llegan en otra actualización.

| Versión | Archivos | Guías |
|---|---|---|
| **1.8.9** | [.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.8.9.mrpack) · [CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.8.9-curseforge.zip) · [MultiMC .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.8.9-multimc.zip) · [carpeta `mods` .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.8.9.zip) | [instalar](guides/pc-1.8.es.md) · [teclas y comandos](guides/mods-1.8.es.md) · [problemas](guides/troubleshooting-1.8.es.md) |
| **1.7.10** | [.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.7.10.mrpack) · [CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.7.10-curseforge.zip) · [MultiMC .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.7.10-multimc.zip) · [carpeta `mods` .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.7.10.zip) | [instalar](guides/pc-1.7.es.md) · [teclas y comandos](guides/mods-1.7.es.md) · [problemas](guides/troubleshooting-1.7.es.md) |

## Requisitos

- Minecraft **1.21.11** con **Fabric Loader 0.20.1** o más nuevo (loader viejo = pantalla de **"Incompatible mods"**)
- **Java 21** (los launchers modernos lo descargan solos)
- RAM para el juego: **4 GB** en PC, **3 GB** en el celular (4 GB si el celular tiene 8 GB o más)

## Qué trae el paquete

| Grupo | Mods | PC | Celular | Lunar |
|---|---|---|---|---|
| HG/PvP (ports de 1.8.9) | HitDelayFix, BetterDrop, Dropstack, FastChat, FastRecraft, Command Hotkeys, Hide Item Name | sí | sí | sí |
| HUD y visual (ports de 1.8.9) | Perspective, CPS Display, DJTastyMod (FPS y coordenadas), ArmorStatusHUD, StatusEffectHUD, Sidebar Mod (marcador igual al de Lunar), Block Overlay, Waypoints, Nick Hider, Full Bright | sí | sí | Lunar ya lo tiene |
| Inventario | Old Inventory, Fast Collect (en el celular, adaptado al toque) | sí | sí | sí |
| Polyfrost | OneConfig, VanillaHUD, PolySprint, PolyTime, OverflowAnimations | sí | sí | Lunar ya lo tiene |
| Rendimiento | Sodium, Lithium, FerriteCore, Entity Culling, ImmediatelyFast (solo PC) | sí | sí | Lunar ya lo tiene |
| Otros | Fabric API, Mod Menu, YetAnotherConfigLib, Skyboxify, Organize, Podium (solo celular) | sí | sí | parte |
| Opcionales | Iris (shaders, solo PC) y Dynamic FPS | desactivados | Dynamic FPS desactivado | - |

También trae **SoupMC en la lista de servidores** y el **marcador igual al de Lunar** ya configurado.

### Texturas

El paquete descarga solo **15 texturas de PvP** la primera vez que abres el juego (unos 130 MB, en segundo plano), optimizadas sin cambiar el aspecto: sin basura de autoría, sin el cielo duplicado y sin texturas gigantes que traban placas débiles y celulares. Para usarlas: **Opciones → Paquetes de recursos**, pasa la que quieras a la derecha y haz clic en **Listo**. La textura del servidor de SoupMC carga encima.

Para descargarlas aparte: [todas juntas](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Texturas.zip) o una por una: [Defaultzada](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/defaultzada.zip) · [Lovers Rock](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/lovers-rock.zip) · [Fault](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/fault.zip) · [v1tor 2025](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/v1tor-2025.zip) · [1x3](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/1x3.zip) · [2face](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/2face.zip) · [CopaMush](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/copamush.zip) · [ZRP 2.0](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/zrp-2.zip) · [Zepphyre Revamp](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/zepphyre-revamp.zip) · [Default Yukirito](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/default-yukirito.zip) · [fwck rose](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/fwck-rose.zip) · [grillz](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/grillz.zip) · [qq blue win](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/qq-blue-win.zip) · [sorrows](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/sorrows.zip) · [zph](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/zph.zip). Pon el `.zip` (sin descomprimir) en **Opciones → Paquetes de recursos → Abrir carpeta de paquetes**.

### Teclas principales

| Tecla | Qué hace |
|---|---|
| **F** | Perspective (gira solo la cámara en 3ª persona) |
| **Z** | suelta el stack entero de la mano (Dropstack) |
| **P** | config del CPS Display |
| **;** / **`** | crea waypoint / abre los waypoints |
| **Y** | Full Bright |
| **Right Shift** | menú de Polyfrost (OneConfig) |

La primera vez que abre el juego, Perspective le quita la **F** a "cambiar objeto de mano" y CPS Display le quita la **P**
a "Interacciones sociales" (como en 1.8.9). Para recuperar esas funciones, pon otra tecla en *Opciones → Controles*.
Comandos de cada mod: `LEEME-mods.md` dentro del zip.

## Qué archivo usar

| Dónde juegas | Archivo | Sección |
|---|---|---|
| Modrinth App | `SoupMC-PC.mrpack` | [Modrinth App](#modrinth-app-lo-más-fácil) |
| Prism Launcher / MultiMC | `SoupMC-PC.mrpack` o `SoupMC-PC-multimc.zip` | [Prism / MultiMC](#prism-launcher--multimc) |
| CurseForge | `SoupMC-PC-curseforge.zip` | [CurseForge](#curseforge-app) |
| XMCL | cualquiera de los tres de PC | [XMCL](#x-minecraft-launcher-xmcl) |
| ATLauncher / GDLauncher | `SoupMC-PC.mrpack` | [ATLauncher / GDLauncher](#atlauncher--gdlauncher) |
| HMCL | `SoupMC-PC.mrpack` | [HMCL](#hmcl) |
| SKLauncher / TLauncher | `SoupMC-PC.zip` (manual) | [SKLauncher / TLauncher](#sklauncher--tlauncher-manual) |
| Launcher oficial de Mojang | Fabric Installer + `SoupMC-PC.zip` | [Launcher oficial](#launcher-oficial--fabric-installer) |
| Lunar Client | `SoupMC-Lunar.zip` | [Lunar Client](#lunar-client) |
| Feather (ahora Dawn) | `SoupMC-PC.mrpack` | [Feather](#feather-ahora-dawn) |
| Badlion | no acepta mods Fabric, usa otro launcher | [Badlion](#badlion) |
| Android: Zalith Launcher 2 (recomendado), Amethyst, Mojo, FCL | `SoupMC-Pojav.mrpack` | [Android](#android) |
| PojavLauncher | descontinuado, no corre 1.21.11 | [PojavLauncher](#pojavlauncher) |
| iPhone / iPad (Amethyst iOS) | `SoupMC-Pojav.zip` (manual) | [iPhone / iPad](#iphone--ipad-amethyst-ios) |

## PC
### Modrinth App (lo más fácil)
Archivo: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack)
1. Descarga e instala la [Modrinth App](https://modrinth.com/app).
2. Haz clic en **+** (crear instancia) y elige **importar desde archivo**.
3. Selecciona el `.mrpack`. La app instala Minecraft 1.21.11, Fabric 0.20.1, Java y todos los mods sola.
4. Haz clic en **Jugar**. SoupMC ya está en la lista de servidores.

> Para usar Iris o Dynamic FPS, actívalos en la pestaña de mods de la instancia.

### Prism Launcher / MultiMC
Archivo: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack) o [MultiMC .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-multimc.zip)
1. Haz clic en **Añadir instancia** → **Importar**.
2. Elige el archivo y haz clic en **OK**.
3. Con el `.mrpack`, Prism pregunta qué **mods opcionales** quieres (Iris, Dynamic FPS). Márcalos o déjalos sin marcar.
4. Aparece el aviso **"Easy There!"** porque los mods de HG no están en Modrinth. Marca **"I trust this modpack"** y haz clic en **OK**.
5. Selecciona la instancia y haz clic en **Iniciar**.

> MultiMC: usa el MultiMC `.zip` (no abre el CurseForge `.zip`) e instala Java 21 antes. Prism descarga Java solo.

### CurseForge (app)
Archivo: [SoupMC-PC CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-curseforge.zip)
1. En la app, abre **Minecraft** y haz clic en **Create Custom Profile**.
2. Haz clic en **Import** (arriba de la ventana) y elige el `.zip`. **No lo descomprimas.**
3. Espera la instalación y haz clic en **Play**.

> Si la importación falla (puede que la app todavía no tenga Fabric 0.20.1 en su lista), usa Modrinth App o Prism con el `.mrpack`.

### X Minecraft Launcher (XMCL)
Archivo: cualquiera de los tres de PC. Lo más simple es el [.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack).
1. **Arrastra el archivo** a la ventana de XMCL (o usa importar modpack).
2. Confirma la creación de la instancia y espera las descargas.
3. Haz clic en **Jugar**.

### ATLauncher / GDLauncher
Archivo: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack)
1. **ATLauncher:** pestaña **Instances** → **Import** → **Browse** → elige el `.mrpack` → **Install**.
2. **GDLauncher:** **+** (nueva instancia) → pestaña de importar archivo → elige el `.mrpack`.
3. Espera a que se instale y juega.

> En ATLauncher el archivo tiene que terminar en `.mrpack`. Si el navegador lo renombra, corrige el nombre. El MultiMC `.zip` también funciona ahí.

### HMCL
Archivo: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack) (o el [CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-curseforge.zip))
1. En la pantalla principal, abre **Instalar modpack** (también puedes arrastrar el archivo a la ventana).
2. Elige **archivo local** y selecciona el `.mrpack`.
3. Confirma el nombre y espera. HMCL instala Fabric y Java 21 solo.

### SKLauncher / TLauncher (manual)
Archivo: [SoupMC-PC carpeta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.zip)
1. Crea una instalación **Fabric** de la **1.21.11** con el loader **0.20.1** o más nuevo.
2. Abre la carpeta `mods` de esa instalación (normalmente `%appdata%\.minecraft\mods`).
3. **Borra los mods viejos** y copia ahí **todo** lo que está en `mods/` del zip.
4. Inicia la instalación Fabric que creaste.

> :warning: Varios antivirus marcan TLauncher como adware. Si puedes, usa Prism o SKLauncher.

### Launcher oficial + Fabric Installer
Archivo: [SoupMC-PC carpeta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.zip)
1. Cierra el launcher y ejecuta el [Fabric Installer](https://fabricmc.net/use/installer/).
2. Elige **1.21.11**, loader **0.20.1** y deja marcado **Crear perfil**. Haz clic en **Instalar**.
3. Presiona `Win + R`, escribe `%appdata%\.minecraft` y abre la carpeta `mods` (créala si no existe). **Borra los mods viejos.**
4. Copia **todo** lo de `mods/` del zip ahí.
5. Opcional: copia `extras/servers.dat` a `.minecraft` (solo si tu lista está vacía) y `extras/scoreboard-igual-lunar/SidebarMod.config` a `.minecraft\config`.
6. En el launcher, elige el perfil **fabric-loader-1.21.11** y juega.

> Mac: `~/Library/Application Support/minecraft/mods` · Linux: `~/.minecraft/mods`

### Lunar Client
Archivo: [SoupMC-Lunar .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Lunar.zip)
Lunar ya tiene Fabric API, rendimiento y varios HUD. Este zip solo trae lo que le falta.
1. Descomprime el zip.
2. En Lunar, elige la versión **1.21.11**, haz clic en el engranaje :gear: y cambia el loader a **Fabric**.
3. Abre la pestaña **Mods** y **arrastra los `.jar`** del zip ahí.
4. Juega normalmente.

> **No** uses el `.mrpack` de PC en Lunar y **no** pongas otra Fabric API. Si Lunar muestra un error, quita el último mod que añadiste.

### Feather (ahora Dawn)
Archivo: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack)
1. Feather se está convirtiendo en **Dawn**. Actualiza la app.
2. Arrastra el `.mrpack` a la ventana o usa **Profiles → Import**.
3. Elige el perfil creado y juega.

### Badlion
Badlion no acepta mods Fabric propios. Usa Modrinth App o Prism.

## Android

#### Antes que nada, vale para todos los launchers:

- **Importa el archivo desde el propio launcher.** Desde Android 11 los gestores de archivos (incluido Files de Google) no entran en `Android/data`, así que copiar mods a mano es difícil.
- **Renderizador:** **Freedreno/Turnip** (celular con Snapdragon/Adreno) o **Zink** (Kopper Zink en Mali). Los dos fueron probados y funcionan. **MobileGlues** y **LTW** también corren la 1.21.11. **No uses GL4ES / Holy GL4ES** (solo llega a la 1.21.4, pantalla negra o crash).
- **Memoria:** 3 GB para el juego (4 GB si el celular tiene 8 GB o más). Deja al menos 2 GB para Android.
- **Java 21** (el launcher lo elige solo para la 1.21.11).
- ¿Necesitas abrir la carpeta del juego? Usa el botón de carpeta/archivos del launcher, o la app **Archivos** del sistema (el launcher aparece en el menú lateral), o **MT Manager**.

### Zalith Launcher 2 (recomendado)
Archivo: [SoupMC-Pojav .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack)
1. Descarga el `.mrpack` en el celular.
2. En Zalith, ve a **Download** → **Modpack** → **Import Modpack** y elige el archivo. O toca el `.mrpack` en el gestor de archivos → **Abrir con** → Zalith Launcher 2.
3. Confirma el aviso de compatibilidad y espera la instalación.
4. En **Ajustes → Renderizador**, elige Freedreno/Turnip, Zink o MobileGlues.
5. Ajusta la memoria y juega.

### Amethyst
Archivo: [SoupMC-Pojav .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack)
1. Toca **Crear nuevo perfil** → **Crear perfil de modpack** → **Import Zip or mrpack**.
2. Elige el `.mrpack` y espera.
3. Renderizador: Zink, Kopper Zink o MobileGlues (nunca Holy GL4ES).
4. :warning: Al abrir puede aparecer **"Sodium detected!"**. **No toques "Delete Sodium and Launch".** Cierra el aviso, activa **"Run sodium forcefully"** en los ajustes del launcher (pide resolver una cuenta) y abre de nuevo.

> El paquete del celular ya trae Podium, que hace que Sodium acepte launchers derivados de Pojav.

### Mojo Launcher (el "MJ Launcher")
Archivo: [SoupMC-Pojav .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack)

> Descárgalo solo de Play Store o del sitio oficial `mojolauncher.io`. Otros sitios con nombre parecido no son oficiales.

1. Toca **Create new instance** → **Import local modpack**.
2. Elige el `.mrpack` y espera la instalación.
3. Renderizador: **LTW**. En Mojo, Sodium solo corre con LTW. Si tu celular no soporta LTW, prueba Freedreno o Zink.
4. Ajusta la memoria y juega.

### Fold Craft Launcher (FCL)
Archivo: [SoupMC-Pojav .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack)
1. Ve a **Download** → **Modpack** → importar modpack local, o abre el `.mrpack` desde el gestor de archivos con FCL.
2. Espera la instalación y elige el renderizador (Zink o MobileGlues).
3. Juega.

> Si tu launcher no abre el `.mrpack`, prueba el [CurseForge .zip del celular](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav-curseforge.zip).

### PojavLauncher
PojavLauncher fue **descontinuado** y no corre la 1.21.11. Instala **Zalith Launcher 2**, **Amethyst** o **Mojo** y sigue su sección.

### Controles táctiles (opcional)
El zip del celular ([carpeta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.zip)) trae `extras/controles-HG-PvP.json`: el diseño estándar con 6 botones más (`Q`, `Z`, `F`, `P`, `;` y `` ` ``: soltar, soltar el stack, Perspective, CPS, crear waypoint y abrir los waypoints).
1. Copia el archivo a la carpeta `controlmap` del launcher.
2. Elige el diseño en el editor de controles del launcher.

## iPhone / iPad (Amethyst iOS)
Archivo: [SoupMC-Pojav carpeta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.zip)

> Amethyst iOS todavía no importa `.mrpack` desde archivo. La instalación es manual.

**Antes:** Amethyst tiene que estar instalado con **TrollStore** (la mejor opción) o **SideStore/AltStore**, y con **JIT activo** (en iOS 17.4+ usa **StikDebug**: ábrelo y toca *Connect by App* → Amethyst). Sin JIT el juego no abre. En iOS 26 todavía es experimental.
1. En Amethyst, crea un perfil **Fabric** de la **1.21.11** con el loader **0.20.1**.
2. Abre el perfil una vez y ciérralo (para que se creen las carpetas).
3. En la app **Archivos**, descomprime el zip y copia todo lo de `mods/` a **En mi iPhone → Amethyst → … → mods** del perfil.
4. Renderizador: **ANGLE** o **MobileGlues**.
5. Usa la memoria más baja que abra sin cerrar la app y juega.

## ¿Algo salió mal?

#### "Incompatible mods found" / mods incompatibles

Tu Fabric Loader es viejo. El paquete pide **0.20.1 o más nuevo**.
- **Prism / MultiMC:** instancia → **Editar** → **Versión** → selecciona Fabric Loader → **Cambiar versión** → 0.20.1.
- **Launcher oficial:** ejecuta de nuevo el Fabric Installer con el loader 0.20.1 y usa el perfil nuevo.
- **Celular:** importa el `.mrpack` de nuevo (ya pide la 0.20.1). Si creaste el perfil a mano, elige el loader manualmente.
- También aparece si **mezclaste** archivos de PC, celular o Lunar, o dejaste mods viejos de la 1.8.9 en la carpeta. Borra la carpeta `mods` y copia de nuevo.

#### El juego se cierra al abrir / pantalla negra en el celular

1. Cambia el renderizador (primero Freedreno o Zink). GL4ES no sirve.
2. Baja la memoria si el celular tiene poca RAM, o súbela si te sobra.
3. En Amethyst, revisa el aviso de Sodium en su sección.

#### El paquete de texturas del servidor no carga

- En la lista de servidores, selecciona SoupMC → **Editar** → **Paquetes de recursos del servidor: Activado**. Entra de nuevo y acepta la descarga.
- En el celular, los packs muy pesados pasan el límite de la tarjeta gráfica. Prueba sin otros resource packs activos y con distancia de renderizado de 6 a 8.

**Pantalla de configuración de Polyfrost en blanco (Right Shift)** en el celular: los mods funcionan, solo esa pantalla falla en algunos equipos.

### Dónde está el `latest.log`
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

### Pedir ayuda
Abre un ticket en el Discord de SoupMC con:
1. Launcher y si es **PC, Android o iPhone** (y el modelo del celular).
2. Qué archivo del paquete usaste.
3. Captura del error.
4. El **`latest.log`** (el archivo, no una captura).

> No mandes el log en pedazos por el chat. Adjunta el archivo en el ticket.


## Verificar la descarga

Cada release trae el `SHA256SUMS.txt`. En Windows: `certutil -hashfile SoupMC-PC.mrpack SHA256`. En Linux/Mac:
`sha256sum -c SHA256SUMS.txt --ignore-missing`.

## Créditos

El paquete se distribuye con **autorización de los autores** de los mods.

- **Daarkey**: ports de los mods de HG/PvP de 1.8.9 a 1.21.11, Full Bright, Hide Item Name, controles táctiles y la
  adaptación de Fast Collect al celular.
- Autores de los mods originales de 1.8.9: Ghast (HitDelayFix), powns (BetterDrop, créditos de Block Overlay), periodic
  (Dropstack), cinque (FastChat, Waypoints), Fyu (Waypoints, DJTastyMod), Stenox (FastRecraft), canelex (Perspective Mod),
  Dams4K (CPS Display), The_BloodHound y OFP (DJTastyMod), bspkrs (ArmorStatusHUD, StatusEffectHUD), revamp (Sidebar
  Mod), Aycy (Block Overlay), dgb (Command Hotkeys), Sk1er LLC (Nick Hider).
- **vaapey**: Old Inventory y Fast Collect.
- **Polyfrost**: OneConfig, PolyCompose, VanillaHUD, PolySprint, PolyTime, OverflowAnimations.
- **CaffeineMC**: Sodium y Lithium. **tr7zw**: Entity Culling. **IrisShaders**: Iris. **RaphiMC**: ImmediatelyFast.
  **malte0811**: FerriteCore. **juliand665**: Dynamic FPS. **isXander**: YetAnotherConfigLib. **TerraformersMC**: Mod
  Menu. **FabricMC**: Fabric API y Fabric Language Kotlin. Y los autores de Skyboxify, Organize y Podium.

Los mods de terceros siguen bajo las licencias de sus autores. Minecraft es marca de Mojang/Microsoft. SoupMC no tiene
relación con Mojang.

Guia de instalação para o Discord (PT-BR). Cada bloco entre as linhas `<!-- MSG n -->` é UMA mensagem do Discord. Copie só o conteúdo, sem a linha do marcador.

<!-- MSG 1 -->
# :crossed_swords: SoupMC: pacote de mods do cliente
Os mods de HG do **1.8.9** no Minecraft **1.21.11**, prontos para jogar no SoupMC.

**O que vem no pacote**
- **Mods de HG/PvP:** HitDelayFix, BetterDrop, Dropstack, FastChat, FastRecraft, Command Hotkeys, Perspective, CPS Display, DJTastyMod (FPS e coordenadas), ArmorStatusHUD, StatusEffectHUD, Block Overlay, Waypoints, Nick Hider, Full Bright, Old Inventory, Fast Collect, Craft Predict, Smooth Packs
- **Placar igual ao do Lunar** (Sidebar Mod já configurado) e o **SoupMC na lista de servidores**
- **Polyfrost:** VanillaHUD, PolySprint, PolyTime, OverflowAnimations
- **Desempenho:** Sodium, Lithium, ImmediatelyFast, FerriteCore, Entity Culling
- **Opcionais no PC:** Iris (shaders) e Dynamic FPS

**Requisitos**
- Minecraft **1.21.11** com **Fabric Loader 0.20.1** ou mais novo
- **Java 21** (os launchers modernos baixam sozinhos)
- RAM para o jogo: **4 GB** no PC, **3 GB** no celular (4 GB se o celular tiver 8 GB ou mais)

**Arquivos**
- :desktop: PC: [.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack) · [CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-curseforge.zip) · [MultiMC/Prism .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-multimc.zip) · [pasta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.zip)
- :iphone: Celular: [.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack) · [CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav-curseforge.zip) · [pasta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.zip)
- :new_moon: Lunar Client: [.zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Lunar.zip)
-# Não misture arquivos de PC, celular e Lunar. Cada um é para um lugar.

<!-- MSG 2 -->
## :mag: Qual é o seu caso?
Ache o seu launcher e vá até a seção dele logo abaixo.
Guia completo: <https://github.com/SoupMC/soupmc-modpack>

**:desktop: PC**
- **Modrinth App** → `.mrpack` (o mais fácil)
- **Prism Launcher / MultiMC** → `.mrpack` ou MultiMC `.zip`
- **CurseForge** → CurseForge `.zip`
- **XMCL** → qualquer um, arraste o arquivo
- **ATLauncher / GDLauncher** → `.mrpack`
- **HMCL** → `.mrpack`
- **SKLauncher / TLauncher** → pasta mods `.zip` (manual)
- **Launcher oficial da Mojang** → Fabric Installer + pasta mods `.zip`
- **Lunar Client** → Lunar `.zip`
- **Feather (agora Dawn)** → `.mrpack`
- **Badlion** → não aceita mods Fabric, use outro launcher

**:iphone: Android**
- **Zalith Launcher 2** → `.mrpack` do celular (recomendado)
- **Fold Craft Launcher (FCL)** → `.mrpack` do celular
- **Mojo Launcher (o "MJ Launcher")** → `.mrpack` do celular
- **Amethyst** → `.mrpack` do celular
- **PojavLauncher** → foi descontinuado e não roda a 1.21.11. Troque por um dos acima

**:apple: iPhone / iPad**
- **Amethyst iOS** → pasta mods `.zip` do celular (manual)

:warning: **Sempre Fabric Loader 0.20.1 ou mais novo.** Loader antigo = tela de **"Incompatible mods"**.

<!-- MSG 3 -->
# :desktop: PC
## Modrinth App :star: (o mais fácil)
Arquivo: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack)
1. Baixe e instale o [Modrinth App](https://modrinth.com/app).
2. Clique no **+** (criar instância) e escolha **importar de arquivo**.
3. Selecione o `.mrpack`. O app instala o Minecraft 1.21.11, o Fabric 0.20.1, o Java e todos os mods sozinho.
4. Clique em **Jogar**. O SoupMC já está na lista de servidores.
-# Para usar Iris ou Dynamic FPS, ative na aba de mods da instância.

## Prism Launcher / MultiMC
Arquivo: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack) ou [MultiMC .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-multimc.zip)
1. Clique em **Adicionar instância** → **Importar**.
2. Escolha o arquivo e clique em **OK**.
3. Com o `.mrpack`, o Prism pergunta quais **mods opcionais** você quer (Iris, Dynamic FPS). Marque ou deixe sem marcar.
4. Aparece o aviso **"Easy There!"** porque os mods de HG não estão no Modrinth. Marque **"I trust this modpack"** e clique em **OK**.
5. Selecione a instância e clique em **Iniciar**.
-# MultiMC: use o MultiMC `.zip` (ele não abre o CurseForge `.zip`) e instale o Java 21 antes. O Prism baixa o Java sozinho.

<!-- MSG 4 -->
## CurseForge (app)
Arquivo: [SoupMC-PC CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-curseforge.zip)
1. No app, abra **Minecraft** e clique em **Create Custom Profile**.
2. Clique em **Import** (no topo da janela) e escolha o `.zip`. **Não descompacte.**
3. Espere a instalação e clique em **Play**.
-# Se der erro na importação (o app pode não ter o Fabric 0.20.1 na lista ainda), use o Modrinth App ou o Prism com o `.mrpack`.

## X Minecraft Launcher (XMCL)
Arquivo: qualquer um dos três do PC. O mais simples é o [.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack).
1. **Arraste o arquivo** para a janela do XMCL (ou use importar modpack).
2. Confirme a criação da instância e espere os downloads.
3. Clique em **Jogar**.

## ATLauncher / GDLauncher
Arquivo: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack)
1. **ATLauncher:** aba **Instances** → **Import** → **Browse** → escolha o `.mrpack` → **Install**.
2. **GDLauncher:** **+** (nova instância) → aba de importar arquivo → escolha o `.mrpack`.
3. Espere instalar e jogue.
-# No ATLauncher o arquivo precisa terminar em `.mrpack`. Se o navegador renomear, corrija o nome. O MultiMC `.zip` também funciona nele.

<!-- MSG 5 -->
## HMCL
Arquivo: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack) (ou o [CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-curseforge.zip))
1. Na tela inicial, abra **Instalar modpack** (também dá para arrastar o arquivo na janela).
2. Escolha **arquivo local** e selecione o `.mrpack`.
3. Confirme o nome e espere. O HMCL instala o Fabric e o Java 21 sozinho.

## SKLauncher / TLauncher (manual)
Arquivo: [SoupMC-PC pasta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.zip)
1. Crie uma instalação **Fabric** do **1.21.11** com o loader **0.20.1** ou mais novo.
2. Abra a pasta `mods` dessa instalação (normalmente `%appdata%\.minecraft\mods`).
3. **Apague os mods antigos** e copie para lá **tudo** que está em `mods/` do zip.
4. Inicie a instalação Fabric que você criou.
-# :warning: O TLauncher é marcado como adware por vários antivírus. Se puder, prefira o Prism ou o SKLauncher.

## Launcher oficial + Fabric Installer
Arquivo: [SoupMC-PC pasta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.zip)
1. Feche o launcher e rode o [Fabric Installer](https://fabricmc.net/use/installer/).
2. Escolha **1.21.11**, loader **0.20.1** e deixe **Criar perfil** marcado. Clique em **Instalar**.
3. Aperte `Win + R`, digite `%appdata%\.minecraft` e abra a pasta `mods` (crie se não existir). **Apague os mods antigos.**
4. Copie **tudo** de `mods/` do zip para lá.
5. Opcional: copie `extras/servers.dat` para `.minecraft` (só se sua lista estiver vazia) e `extras/scoreboard-igual-lunar/SidebarMod.config` para `.minecraft\config`.
6. No launcher, escolha o perfil **fabric-loader-1.21.11** e jogue.
-# Mac: `~/Library/Application Support/minecraft/mods` · Linux: `~/.minecraft/mods`

<!-- MSG 6 -->
## Lunar Client
Arquivo: [SoupMC-Lunar .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Lunar.zip)
O Lunar já tem Fabric API, desempenho e vários HUDs. Esse zip só traz o que falta nele.
1. Descompacte o zip.
2. No Lunar, escolha a versão **1.21.11**, clique na engrenagem :gear: e mude o loader para **Fabric**.
3. Abra a aba **Mods** e **arraste os `.jar`** do zip para lá.
4. Jogue normalmente.
-# **Não** use o `.mrpack` do PC no Lunar e **não** coloque outra Fabric API. Se o Lunar mostrar erro, tire o último mod que você adicionou.

## Feather (agora Dawn)
Arquivo: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack)
1. O Feather está virando **Dawn**. Atualize o app.
2. Arraste o `.mrpack` para a janela ou use **Profiles → Import**.
3. Escolha o perfil criado e jogue.

## Badlion
O Badlion não aceita mods Fabric próprios. Use o Modrinth App ou o Prism.

<!-- MSG 7 -->
# :iphone: Android
**Antes de tudo, vale para todos os launchers:**
- **Importe o arquivo pelo próprio launcher.** Desde o Android 11 os gerenciadores de arquivos (inclusive o Files do Google) não entram em `Android/data`, então copiar mods à mão é difícil.
- **Renderizador:** **Freedreno/Turnip** (celular com Snapdragon/Adreno) ou **Zink** (Kopper Zink nos Mali). Os dois foram testados e funcionam. **MobileGlues** e **LTW** também rodam a 1.21.11. **Não use GL4ES / Holy GL4ES** (só vai até a 1.21.4, tela preta ou crash).
- **Memória:** 3 GB para o jogo (4 GB se o celular tiver 8 GB ou mais). Deixe pelo menos 2 GB para o Android.
- **Java 21** (o launcher escolhe sozinho para a 1.21.11).
- Precisa abrir a pasta do jogo? Use o botão de pasta/arquivos do launcher, ou o app **Arquivos** do sistema (o launcher aparece no menu lateral), ou o **MT Manager**.

## Zalith Launcher 2 :star: (recomendado)
Arquivo: [SoupMC-Pojav .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack)
1. Baixe o `.mrpack` no celular.
2. No Zalith, vá em **Download** → **Modpack** → **Import Modpack** e escolha o arquivo. Ou toque no `.mrpack` no gerenciador de arquivos → **Abrir com** → Zalith Launcher 2.
3. Confirme o aviso de compatibilidade e espere instalar.
4. Em **Configurações → Renderizador**, escolha Freedreno/Turnip, Zink ou MobileGlues.
5. Ajuste a memória e jogue.

<!-- MSG 8 -->
## Amethyst
Arquivo: [SoupMC-Pojav .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack)
1. Toque em **Criar novo perfil** → **Criar perfil de modpack** → **Import Zip or mrpack**.
2. Escolha o `.mrpack` e espere.
3. Renderizador: Zink, Kopper Zink ou MobileGlues (nunca Holy GL4ES).
4. :warning: Ao abrir, pode aparecer **"Sodium detected!"**. **Não toque em "Delete Sodium and Launch".** Feche o aviso, ative **"Run sodium forcefully"** nas configurações do launcher (ele pede uma continha) e abra de novo.
-# O pacote do celular já traz o Podium, que faz o Sodium aceitar launchers derivados do Pojav.

## Mojo Launcher (o "MJ Launcher")
Arquivo: [SoupMC-Pojav .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack)
-# Baixe só pela Play Store ou pelo site oficial `mojolauncher.io`. Outros sites com nome parecido não são oficiais.
1. Toque em **Create new instance** → **Import local modpack**.
2. Escolha o `.mrpack` e espere instalar.
3. Renderizador: **LTW**. No Mojo o Sodium só roda com LTW. Se o celular não suportar LTW, teste Freedreno ou Zink.
4. Ajuste a memória e jogue.

## Fold Craft Launcher (FCL)
Arquivo: [SoupMC-Pojav .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack)
1. Vá em **Download** → **Modpack** → importar modpack local, ou abra o `.mrpack` no gerenciador de arquivos com o FCL.
2. Espere instalar e escolha o renderizador (Zink ou MobileGlues).
3. Jogue.
-# Se o seu launcher não abrir o `.mrpack`, tente o [CurseForge .zip do celular](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav-curseforge.zip).

<!-- MSG 9 -->
## PojavLauncher
O PojavLauncher foi **descontinuado** e não roda a 1.21.11. Instale o **Zalith Launcher 2**, o **Amethyst** ou o **Mojo** e siga a seção dele.

## :video_game: Controles por toque (opcional)
O zip do celular ([pasta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.zip)) traz `extras/controles-HG-PvP.json`: o layout padrão com mais 6 botões (`Q`, `Z`, `F`, `P`, `;` e `` ` ``: dropar, dropar o pack, Perspective, CPS, criar waypoint e abrir os waypoints).
1. Copie o arquivo para a pasta `controlmap` do launcher.
2. Escolha o layout no editor de controles do launcher.

# :apple: iPhone / iPad (Amethyst iOS)
Arquivo: [SoupMC-Pojav pasta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.zip)
-# O Amethyst iOS ainda não importa `.mrpack` de arquivo. A instalação é manual.
**Antes:** o Amethyst precisa estar instalado por **TrollStore** (melhor opção) ou **SideStore/AltStore**, e com **JIT ativo** (no iOS 17.4+ use o **StikDebug**: abra ele e toque em *Connect by App* → Amethyst). Sem JIT o jogo não abre. No iOS 26 ainda é experimental.
1. No Amethyst, crie um perfil **Fabric** do **1.21.11** com o loader **0.20.1**.
2. Abra o perfil uma vez e feche (para criar as pastas).
3. No app **Arquivos**, descompacte o zip e copie tudo de `mods/` para **Neste iPhone → Amethyst → … → mods** do perfil.
4. Renderizador: **ANGLE** ou **MobileGlues**.
5. Use a menor memória que abrir sem fechar o app e jogue.

<!-- MSG 10 -->
# :tools: Deu problema?
**"Incompatible mods found" / mods incompatíveis**
O Fabric Loader está velho. O pacote pede **0.20.1 ou mais novo**.
- **Prism / MultiMC:** instância → **Editar** → **Versão** → selecione Fabric Loader → **Mudar versão** → 0.20.1.
- **Launcher oficial:** rode o Fabric Installer de novo com o loader 0.20.1 e use o perfil novo.
- **Celular:** importe o `.mrpack` de novo (ele já pede o 0.20.1). Se criou o perfil à mão, escolha o loader manualmente.
- Também aparece se você **misturou** arquivos de PC, celular ou Lunar, ou deixou mods antigos da 1.8.9 na pasta. Apague a pasta `mods` e copie de novo.

**O jogo fecha ao abrir / tela preta no celular**
1. Troque o renderizador (Freedreno ou Zink primeiro). GL4ES não serve.
2. Baixe a memória se o celular tiver pouca RAM, ou suba se tiver sobrando.
3. No Amethyst, veja o aviso do Sodium na seção dele.

**O pacote de texturas do servidor não carrega**
- Na lista de servidores, selecione o SoupMC → **Editar** → **Pacotes de recursos do servidor: Ativado**. Entre de novo e aceite o download.
- No celular, packs muito pesados passam do limite da placa de vídeo. Teste sem outros resource packs ativos e com distância de renderização 6 a 8.

**Tela de configuração da Polyfrost em branco (Right Shift)** no celular: os mods funcionam, só essa tela falha em alguns aparelhos.

<!-- MSG 11 -->
## :page_facing_up: Onde fica o `latest.log`
Mande esse arquivo quando pedir ajuda.
- **Launcher oficial / TLauncher / SKLauncher:** `%appdata%\.minecraft\logs\latest.log`
- **Prism / MultiMC:** instância → **Pasta** → `minecraft\logs` (ou `.minecraft\logs`). O Prism também tem a aba **Minecraft Log** com o botão **Upload**.
- **Modrinth App:** instância → aba **Logs**.
- **CurseForge:** perfil → **⋯** → **Open Folder** → `logs`.
- **XMCL / ATLauncher / GDLauncher / HMCL:** abra a pasta da instância → `logs` (no HMCL, *Navegar* → pasta do jogo).
- **Lunar:** pasta `.lunarclient\logs` dentro da sua pasta de usuário.
- **Zalith 2:** na tela de erro, **Share Logs**. O arquivo fica em `.minecraft/versions/<nome>/logs/latest.log`.
- **FCL:** `/sdcard/FCL/log/latest_game.log`.
- **Amethyst / Mojo:** botão **Share log file** no menu principal.
- **Amethyst iOS:** app **Arquivos** → **Neste iPhone** → **Amethyst**, pasta do perfil → `logs`.

## :tickets: Pedir ajuda
Abra um ticket em <#1557124782942724217> com:
1. Launcher e se é **PC, Android ou iPhone** (e o modelo do celular).
2. Qual arquivo do pacote você usou.
3. Print do erro.
4. O **`latest.log`** (arquivo, não print).
-# Não mande o log em pedaços no chat. Anexe o arquivo no ticket.

<!-- MSG 12 -->
# :hourglass: Minecraft 1.8.9 e 1.7.10 (PC)
Há um pacote para cada versão, com **Forge**, os mesmos mods de HG/PvP, **chat de voz** e atualização automática.
- **1.8.9:** [.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.8.9.mrpack) · [CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.8.9-curseforge.zip) · [MultiMC .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.8.9-multimc.zip) · [pasta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.8.9.zip) · [guia](<https://github.com/SoupMC/soupmc-modpack/blob/main/guides/pc-1.8.pt-BR.md>)
- **1.7.10:** [.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.7.10.mrpack) · [CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.7.10-curseforge.zip) · [MultiMC .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.7.10-multimc.zip) · [pasta mods .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.7.10.zip) · [guia](<https://github.com/SoupMC/soupmc-modpack/blob/main/guides/pc-1.7.pt-BR.md>)
1. **Conta original:** importe o `.mrpack` no Prism, no XMCL ou no Modrinth App. Ele instala o Forge, o Java 8 e os mods.
2. **Launcher oficial e outros:** instale o **Forge** da versão, use uma **pasta de jogo só para ela** e copie a pasta `mods/` do zip.
3. Aperte **V** dentro do servidor para escolher o microfone.
-# As texturas de PvP dessas versões chegam em outra atualização. O chat de voz é uma versão não oficial, feita por nós: se der problema, fale com o SoupMC.

# SoupMC: instalação no celular (sucessores do Pojav)

O **PojavLauncher original foi descontinuado** e não roda o 26.3. Use um sucessor dele:
- **Android:** **Zalith Launcher 2**, **Fold Craft Launcher (FCL)** ou **Mojo Launcher** (aceitam conta offline/pirata). O **Amethyst** só funciona com conta Microsoft que tenha o Minecraft Java original.
- **iPhone/iPad:** **Amethyst-iOS**. Ainda não confirmamos se ele roda a 26.3. Se não abrir, use o pacote recomendado, o da outra versão.

Requisitos (valem para todos):
- **Minecraft 26.3 com Fabric Loader 0.20.1 ou mais novo.** Com loader mais velho (0.16, 0.17, 0.18...) o jogo mostra **"Incompatible mods found"**: OneConfig, PolyCompose, VanillaHUD, OverflowAnimations e Fabric Language Kotlin pedem **0.19.5 ou mais**. Muitos launchers oferecem um Fabric antigo por padrão: escolha a versão do loader manualmente.
- **Java 25** (o launcher escolhe sozinho para o 26.3; se perguntar, use o runtime 25).
- **Renderizador:** no Zalith e no FCL escolha **MobileGlues** (o Krypton Wrapper, que é o padrão deles, não roda a 26.3). No Mojo, abra o lápis da instância > Renderer e escolha **LTW** ou **Zink** (o GL4ES, que é o padrão, também não roda). Se a tela ficar preta ou o jogo fechar ao abrir, troque o renderizador antes de mexer nos mods.
- O launcher começa com cerca de 1 GB de RAM: aumente à mão para **2 GB no mínimo** (3 GB se o celular tiver 6 GB ou mais, 4 GB com 8 GB ou mais).

Há dois arquivos para celular. Use **um** deles:
- `SoupMC-MC26.3-Pojav.mrpack`: se o seu launcher importa modpack do Modrinth (`.mrpack`), ele cria a instância já com Minecraft 26.3, Fabric Loader 0.20.1 e todos os mods.
- `SoupMC-MC26.3-Pojav.zip`: pasta `mods` para copiar à mão (funciona em qualquer launcher).

## Opção A: importar o .mrpack
1. Importe o `.mrpack`:
   - **Zalith:** Download (barra de cima) > Modpack > Import Modpack.
   - **FCL:** Download (nuvem) > Modpack > Install a Modpack > Import from local file.
   - **Mojo:** seta ao lado do perfil > Create new instance > Create modpack instance > Import local modpack.
   - O Dynamic FPS (opcional) já vem ligado. Desligue na lista de mods da instância se não quiser.
2. Confira na instância criada: versão **26.3**, **Fabric 0.20.1**.
3. Se o seu launcher não aceitar `.mrpack`, use a Opção B.

## Opção B: copiar a pasta mods
1. Crie um perfil **Fabric 26.3** escolhendo o **Fabric Loader 0.20.1** (ou mais novo).
2. Abra a pasta do jogo do perfil (no Zalith há um botão de gerenciador de arquivos / pasta do jogo). Com isolamento de versão ligado (o padrão), a pasta `mods` fica **dentro da pasta da instância**, não na `.minecraft` raiz: Zalith `Android/data/com.movtery.zalithlauncher.v2/files/.minecraft/versions/<instância>/`, FCL `FCL/.minecraft/versions/<instância>/`, Mojo `Android/data/git.artdeell.mjlaunch/files/instances/<instância>/`.
3. Na pasta `mods`, **apague os mods antigos** (do 1.8.9, os `PORT-*-1.0.0.jar` do pacote antigo e `fast-collect-1.0.0-pojav.jar` / `old-inventory-mod-1.0.0.jar`).
4. Copie **todo o conteúdo** de `mods/` do zip para a pasta `mods` do perfil. Não misture com os arquivos do zip do PC ou do Lunar.
5. Lista de servidores: copie `extras/servers.dat` para a pasta `.minecraft` do perfil **só se a sua lista estiver vazia**.
6. Opcionais: `opcional/dynamic-fps-*.jar` vai para `mods/` se você quiser economizar bateria com o jogo em segundo plano. `extras/scoreboard-igual-lunar/SidebarMod.config` vai para `config/` (placar igual ao do Lunar).

## Controles por toque
Só funciona no **Mojo** (e no Amethyst): copie `extras/controles-HG-PvP.json` para `Android/data/git.artdeell.mjlaunch/files/controlmap/` e, em *Custom controls*, toque na engrenagem > *Load*. O Zalith e o FCL usam outro formato e não aceitam esse arquivo. É o layout padrão mais 6 botões: **Q, Z, F, P, ; e `** (dropar, dropar o pack, Perspective, CPS, criar waypoint e abrir os waypoints).

## O que muda em relação ao PC
- **Sem Iris (shaders):** trava ou deixa o céu branco no celular.
- **Sem ImmediatelyFast:** é só desempenho e pode dar problema com o MobileGlues.
- **Com Podium:** sem ele o **Sodium fecha o jogo de propósito** quando percebe que está num launcher derivado do Pojav ("PojavLauncher is not supported"). O Podium só desliga essa checagem. Se você tirar o Sodium, tire o Podium junto.
- **Fast Collect adaptado ao toque:** o toque duplo aceita até 300 ms entre os toques, e no *Modo tela sensível ao toque* do Minecraft o toque duplo num item junta todos os iguais naquele espaço.
- A tela de configuração do OneConfig (VanillaHUD, PolySprint, PolyTime, OverflowAnimations; tecla Right Shift) **pode abrir em branco** em alguns celulares. Os mods funcionam; só essa tela falha.

## Desempenho no celular
- Comece com distância de renderização 6 a 8 e simulação 5.
- Resource packs de PvP com texturas enormes (céu de 6144x4096, animações de centenas de quadros) passam do limite de textura de muitas GPUs de celular. Se o jogo travar ao carregar um pack, teste sem ele.
- Se algo não abrir, tire primeiro **Sodium + Podium** e teste de novo; depois veja o `latest.log` (`LEIA-ME-problemas.md`).

## Texturas

O pacote baixa sozinho as **texturas de PvP** já otimizadas na primeira vez que você abre o jogo (uns 130 MB, em segundo plano), e as novas que saírem depois. Para usar, abra **Opções → Pacotes de recursos**. Se apagar uma, ela é baixada de novo. Para desligar, coloque `"textures": false` em `config/soupmc-updater/config.json`.

Para usar: **Opções → Pacotes de recursos**, passe a textura que quiser para a direita e clique em **Concluído**. A textura do servidor do SoupMC carrega por cima dela. Cada textura também pode ser baixada separada no canal de texturas do Discord.

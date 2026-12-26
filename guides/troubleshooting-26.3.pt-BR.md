# SoupMC: problemas comuns

## Onde fica o `latest.log`
Quase todo problema se resolve lendo o começo e o fim do `latest.log`. A 1ª linha diz a versão do loader:
`Loading Minecraft 26.3 with Fabric Loader 0.20.1`.

| Launcher | Arquivo |
|---|---|
| Launcher oficial | `%appdata%\.minecraft\logs\latest.log` (`Win + R`, cole o caminho) |
| Prism Launcher | botão direito na instância → *Pasta* → `minecraft\logs\latest.log` (ou a aba *Log do Minecraft* com a instância aberta) |
| XMCL | pasta da instância → `logs\latest.log` |
| Modrinth App | `%appdata%\ModrinthApp\profiles\<perfil>\logs\latest.log` |
| Lunar Client | `%userprofile%\.lunarclient\logs\` (arquivo mais recente) |
| Amethyst / Zalith / Mojo | pasta do jogo do perfil → `logs/latest.log`; os derivados do Pojav também gravam `latestlog.txt` na pasta do launcher (`Android/data/<pacote do launcher>/files/`). Se o launcher tiver *Compartilhar log*, use. |

Ao pedir ajuda no Discord, mande o arquivo inteiro (não print).

## "Incompatible mods found" / "Mods incompatíveis"
O Fabric lista o mod e o que falta. Causas, da mais comum para a menos comum:
1. **Fabric Loader velho.** O pacote precisa do **0.20.1** (mínimo 0.19.5 para OneConfig, PolyCompose, VanillaHUD, OverflowAnimations e Fabric Language Kotlin; 0.19.3 para PolySprint e PolyTime). Confira a 1ª linha do `latest.log`. "Fabric 0.141.7" é a **Fabric API**, não o loader. No celular, crie o perfil escolhendo o loader 0.20.1 à mão.
2. **Pastas misturadas.** O zip do **Lunar** fora do Lunar não tem Fabric API (o Lunar fornece): BetterDrop, Command Hotkeys, Dropstack, FastRecraft, HitDelayFix e YACL acusam falta da `fabric-api`. Use o zip do PC (ou do Pojav) fora do Lunar.
3. **Mod duplicado** ("Duplicate mods" / dois arquivos com o mesmo id): sobrou um jar do pacote antigo. Apague `PORT-*-1.0.0.jar`, `fast-collect-1.0.0*.jar` e `old-inventory-mod-1.0.0.jar` antigos; o pacote novo traz `PORT-*-1.1.0.jar`, `fast-collect-1.0.0+soupmc.jar` (ou `+pojav`) e `old-inventory-1.0.0+soupmc.jar`. Não copie o `fast-collect` do PC junto com o do Pojav.
4. **Sobras da 1.8.9 ou de outro pacote** (OptiFine, Patcher, mods de outra versão do Minecraft). Deixe em `mods` só o que veio no zip.
5. **Java velho.** A 26.3 precisa do Java 25. Com Java 17 o jogo nem chega na tela do Fabric.

No celular, se aparecer "**PojavLauncher is not supported**" do Sodium: falta o **Podium** (está no zip do Pojav). Sem Podium, tire o Sodium.

## Erro no resource pack ("Resource reload failed" / `failed_reload`)
O jogo volta para as texturas padrão e mostra o aviso de falha ao recarregar.
1. Entre no servidor **só com o pacote do servidor**: em *Opções → Pacotes de recursos*, tire os outros packs e entre de novo.
2. Apague o cache do pacote do servidor e entre de novo: pasta `downloads` dentro da pasta do jogo (`.minecraft\downloads`).
3. **Shaders:** desligue o shader do Iris e teste. O pacote do SoupMC usa shaders de núcleo (core shaders) e não precisa de shaderpack.
4. **Celular:** use o renderizador **Freedreno** ou **Zink** (ou MobileGlues). Packs com texturas gigantes (céu 6144x4096, animações enormes, brilho 4096x4096) passam do limite de textura de muitas GPUs de celular. Teste sem o pack local.
5. No `latest.log`, procure `Failed to load`, `Caught error loading resourcepacks` ou `Unable to fit`: a linha diz qual pack e qual arquivo quebrou.

## FPS baixo
- Confirme que o Sodium está ativo: aperte `F3`; no canto direito aparece "Sodium Renderer".
- Desligue o shader do Iris se estiver usando.
- PC com placa de vídeo dedicada: no Windows, *Configurações → Sistema → Tela → Gráficos*, ponha o `javaw.exe` do launcher em **Alto desempenho**.
- Notebook: deixe na tomada e no modo de energia *Melhor desempenho*.
- Os benchmarks (`docs/bench/`) mostram que o pacote em si custa pouco: o pacote da Polyfrost e o pacote de recursos do servidor ficam dentro do ruído de medição.

## Tela de configuração da Polyfrost em branco (celular)
É conhecido no Pojav e derivados: a tela do OneConfig (Right Shift) pode abrir vazia. Os mods continuam funcionando com a config padrão.

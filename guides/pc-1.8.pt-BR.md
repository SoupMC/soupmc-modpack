# SoupMC 1.8.9: instalação no PC (Forge)

Precisa de: **Minecraft Java 1.8.9**, **Forge 11.15.1.2318** e **Java 8** (os launchers abaixo já instalam o Java sozinhos).

Há dois arquivos. Use **um** deles:
- `SoupMC-MC1.8.9.mrpack`: instância pronta (Prism, XMCL, Modrinth App). É o jeito mais fácil.
- `SoupMC-MC1.8.9.zip`: pasta `mods` para copiar à mão (launcher oficial e launchers de conta pirata).

**Conta pirata?** Prism, XMCL, MultiMC, Modrinth App e ATLauncher só jogam com conta original da Microsoft. Com conta pirata, use a **Opção B**.

## Opção A: Prism Launcher / XMCL / Modrinth App (conta original)
1. **Prism Launcher:** *Adicionar instância* → *Importar* → escolha o `.mrpack` → OK. No aviso, marque **"I trust this modpack and wish to proceed regardless"** e continue.
   **XMCL:** **+** (*Criar jogo*) → *Importar modpack* → *Arquivo local* → arquivo `.mrpack`.
   **Modrinth App:** arraste o `.mrpack` para a janela (ou *+* → *Importar do arquivo*).
2. O launcher baixa o Minecraft 1.8.9, o Forge e os mods.
3. Abra a instância. O SoupMC (`soupmc.com`) já aparece na lista de servidores.

## Opção B: launcher oficial ou de conta pirata
1. Instale o **Forge 11.15.1.2318** para o **1.8.9**: <https://files.minecraftforge.net/net/minecraftforge/forge/index_1.8.9.html> (*Installer*, depois *Install client*).
2. **Use uma pasta de jogo só para a 1.8.9**, senão os mods da 1.21.11 e da 1.8.9 ficam na mesma pasta `mods` e o jogo não abre. No launcher: *Instalações* → perfil do Forge 1.8.9 → *Editar* → *Diretório do jogo* → crie e escolha uma pasta, por exemplo `%appdata%\.minecraft-soupmc-1.8`.
3. Copie a pasta `mods/` do zip para dentro dessa pasta.
4. Lista de servidores: copie `extras/servers.dat` para a mesma pasta. Ele traz o SoupMC. Faça isso **só se a sua lista estiver vazia** (o arquivo substitui a lista inteira).
5. Escolha o perfil do Forge 1.8.9 e jogue.

## Na primeira vez
- O jogo baixa a **OneConfig** (uns 18 MB), que os mods da Polyfrost usam. Precisa de internet nessa primeira abertura.
- **Chat de voz:** aperte **V** dentro de um servidor para escolher o microfone. Só funciona em servidor que tem o chat de voz.
- **Teclas e comandos** de cada mod: veja `LEIA-ME-mods.md` no zip (resumo: F = Perspective, Z = dropar o pack, P = CPS Display, `;` cria waypoint, `` ` `` abre os waypoints, Y = Full Bright, V = chat de voz, Shift direito = menu da OneConfig).
- **Placar igual ao Lunar:** copie `extras/scoreboard-igual-lunar/SidebarMod.config` para a pasta `config` do jogo. No `.mrpack` ele já vem assim.

## Atualização
O pacote se atualiza sozinho: quando sai versão nova, o jogo mostra as novidades e pergunta se você quer atualizar. No Windows a troca termina quando você fecha o jogo.

## Texturas
As texturas de PvP do SoupMC ainda são só da 1.21.11. As da 1.8.9 chegam numa atualização.

## Se der problema
Veja `LEIA-ME-problemas.md` no zip.

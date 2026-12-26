# SoupMC 1.7.10: problemas comuns

## Onde fica o log
Na pasta do jogo da 1.7.10: `logs\latest.log`. Se o jogo fechou sozinho, olhe também `crash-reports`. Ao pedir ajuda no Discord, mande o arquivo inteiro (não print).

## O jogo não abre
1. **Mods de outra versão na mesma pasta.** A pasta `mods` da 1.7.10 só pode ter os mods do zip da 1.7.10. Mod da 1.21.11 (Fabric) ali dentro impede o jogo de abrir. Use uma pasta de jogo só para a 1.7.10 (está no guia de instalação).
2. **Mod duplicado** ("Duplicate Mods"): sobrou um arquivo antigo do mesmo mod. Deixe só o mais novo.
3. **Forge velho.** O pacote precisa do **10.13.4.1614**.
4. **Java errado.** A 1.7.10 precisa do **Java 8**. Com Java mais novo o Forge dela não abre.

## Chat de voz
- **"Microfone indisponível":** confira no Windows em *Configurações → Privacidade → Microfone* se aplicativos de área de trabalho podem usar o microfone. Depois aperte **V** e escolha o microfone.
- **Ninguém me ouve:** o servidor precisa ter o chat de voz. O ícone no canto da tela mostra se você está conectado.

## Não atualiza
- O pacote só se atualiza sozinho se você usa a instância do `.mrpack` ou a pasta do zip. No Modrinth App e no app da CurseForge ele só avisa.
- No Windows a troca dos arquivos termina **depois** que você fecha o jogo. Espere alguns segundos antes de abrir de novo.

## FPS baixo
- PC com placa de vídeo dedicada: no Windows, *Configurações → Sistema → Tela → Gráficos*, ponha o `javaw.exe` do launcher em **Alto desempenho**.
- Notebook: deixe na tomada e no modo de energia *Melhor desempenho*.
- Diminua a distância de renderização em *Opções → Configurações de vídeo*.

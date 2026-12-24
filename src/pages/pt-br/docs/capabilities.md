---
layout: ../../../layouts/Site.astro
title: Recursos
description: Superfícies nativas e serviços do sistema para shells Wayland.
docs: true
---

# Recursos

O Splinter oferece superfícies Wayland nativas e serviços com dados reais para barras, painéis e outras interfaces de shell.

## Superfícies e interação

- Superfícies layer-shell nativas nos monitores correspondentes, com conexão e desconexão de monitores e escala fracionária (com fallback para escala inteira).
- Reserva de espaço nas bordas, visibilidade, passagem de eventos e foco do teclado; comandos em execução controlam zonas exclusivas, regiões de entrada, modos de teclado e visibilidade.
- Popouts ancorados para barras e menus da bandeja, com comandos `shell.popup` para abrir, fechar, alternar ou redimensionar. Os shells podem reservar espaço nas bordas e usar o elemento opcional `<merged-shape>` para desenhar painéis conectados.
- O bloqueio de sessão e as telas de login estão no roteiro.

O protótipo de entrada de texto e IME passou nos testes iniciais, com limitações a tratar em desfazer, área de transferência e ocultação de senhas.

## Serviços nativos do sistema

O canal `shell.monitors` informa os monitores conectados em tempo real. Os serviços abaixo estão integrados ao runtime. A disponibilidade depende do compositor e dos serviços do sistema em execução.

| Área | Recursos disponíveis |
| --- | --- |
| Janelas e áreas de trabalho | Áreas de trabalho, clientes, monitores, janela ativa e comandos do Hyprland |
| Áudio e mídia | Ajuste de volume, mudo e dispositivo padrão via PipeWire, além de controles de reprodução via MPRIS |
| Conectividade | Estado da rede e busca de redes Wi-Fi via NetworkManager, além de estado e controles de dispositivos via BlueZ |
| Energia e hardware | Bateria, perfis de energia, brilho da tela e do teclado, além de estatísticas de CPU, memória e disco sob demanda |
| Integração com o desktop | Notificações com modo Não Perturbe e opção de limpar, itens da bandeja e submenus |
| Sessão | Comandos de energia e encerramento de sessão via logind, além do estado de suspensão e retomada |

## Experiência para autores

O SDK independente de frameworks, a integração Svelte, o preset Vite, os dados simulados tipados, o estado compartilhado `ui.*` e a recarga do bundle estão implementados. Execute um shell a partir do diretório do manifesto e consulte seu barramento pela CLI:

```sh
splinter-shell ./my-shell
splinter-shell ctl --app-id my-shell get shell.monitors
splinter-shell ctl --app-id my-shell sub shell.monitors
splinter-shell ctl --app-id my-shell cmd ui.set '{"key":"drawer","value":true}'
splinter-shell ctl --app-id my-shell reload
```

O socket oferece `get`, `sub`, `cmd` e `reload`.

## Plugins e recursos futuros

O primeiro [adaptador SPP](../../spp/) executa plugins confiáveis e disponibiliza as interfaces públicas no barramento tipado. O exemplo em Python já rodou em um shell em execução. A configuração em Lua, novas capacidades do host SPP e outros perfis de execução estão no roteiro.

As próximas fases incluem controle de janelas Wayland, detecção e inibição de inatividade, captura de tela, autenticação, descoberta de aplicativos, cache de imagens, áudio por aplicativo e mais métricas de hardware.

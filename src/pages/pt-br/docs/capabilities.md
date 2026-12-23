---
layout: ../../../layouts/Site.astro
title: Recursos
description: Superfícies funcionais, serviços nativos e pontos de extensão planejados.
docs: true
---

# Recursos

A base do runtime está em funcionamento. Serviços nativos e superfícies desktop mais especializadas estão sendo desenvolvidos em etapas.

## Superfícies e interação

- Superfícies layer-shell nativas nos monitores correspondentes, com conexão e desconexão de monitores e escala fracionária (com fallback para escala inteira).
- Reserva de espaço nas bordas, visibilidade, passagem de eventos e foco do teclado; comandos em execução controlam zonas exclusivas, regiões de entrada, modos de teclado e visibilidade.
- Popouts, menus da bandeja, formas de painéis mescladas, bloqueio de sessão e telas de login ainda estão planejados.

O protótipo de entrada de texto e IME passou nos testes iniciais, com limitações a tratar em desfazer, área de transferência e ocultação de senhas.

## Serviços nativos do sistema

O canal `shell.monitors` informa os monitores conectados em tempo real. O serviço de estatísticas publica `system.cpu`, `system.memory` e `system.disk` sob demanda.

Esquemas e lógica de processamento já existem para partes do Hyprland, áudio, MPRIS, energia, brilho, rede, Bluetooth, notificações e descoberta de aplicativos. Suas integrações completas com dados reais ainda estão planejadas.

| Área | Recursos planejados |
| --- | --- |
| Janelas e áreas de trabalho | Áreas de trabalho, clientes, monitores e comandos Hyprland; controle de janelas Wayland toplevel |
| Áudio e mídia | Volume, mudo, dispositivos e fluxos por aplicativo via PipeWire; reprodução MPRIS |
| Conectividade | Estado e busca de redes, estado do Bluetooth |
| Energia e hardware | Bateria, brilho, GPU, temperaturas e uso de rede |
| Integração desktop | Notificações, Não Perturbe, bandeja do sistema, descoberta de aplicativos e cache de imagens |
| Sessão | Detecção e inibição de inatividade, ações de sessão, screencopy, PAM, polkit e greetd |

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

A hospedagem SPP, a supervisão de plugins e a configuração Lua estão planejadas. Previsão do tempo, letras de músicas, visualizadores, gravação de tela e integrações com APIs web poderão ser desenvolvidos como plugins. Outros compositores, métricas de hardware, controles de conectividade e adaptadores de interface são objetivos posteriores.

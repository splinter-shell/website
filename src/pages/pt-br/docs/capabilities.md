---
layout: ../../../layouts/Site.astro
title: Recursos
description: Superfícies, serviços nativos e pontos de extensão planejados.
docs: true
---
# Recursos

O design do Splinter abrange os mecanismos necessários para criar um shell desktop completo. Este é o escopo planejado, com a implementação organizada pelo roteiro.

## Superfícies e interação

- Superfícies layer-shell nativas em vários monitores, conexão e desconexão dinâmica de monitores e configuração por saída.
- Reserva de bordas, sobreposições transparentes, regiões de entrada e controle de foco do teclado.
- Janelas popout, menus da bandeja, painéis animados e formas mescladas opcionais.
- Entrada de texto e suporte a métodos de entrada, bloqueio de sessão e superfícies de login.

## Serviços nativos do sistema

| Área | Recursos planejados |
| --- | --- |
| Janelas e áreas de trabalho | Áreas de trabalho, clientes, monitores e comandos Hyprland; controle de janelas Wayland toplevel |
| Áudio e mídia | Volume, mudo, dispositivos e fluxos por aplicativo via PipeWire; reprodução MPRIS |
| Conectividade | Estado e busca de redes, estado do Bluetooth |
| Energia e hardware | Bateria, brilho, CPU, memória, GPU, temperaturas e utilização |
| Integração desktop | Notificações, Não Perturbe, bandeja do sistema, descoberta de aplicativos e cache de imagens |
| Sessão | Detecção e inibição de inatividade, ações de sessão, screencopy, PAM, polkit e greetd |

## Experiência dos autores

Os autores de shells definem seu próprio layout, estilo e comportamento. As ferramentas planejadas incluem estado e comandos tipados, desenvolvimento com dados de teste, acesso a sockets nativos, recarregamento a quente e integrações frontend reutilizáveis.

Um manifesto TOML descreve o shell e suas superfícies. As configurações definidas pelo shell podem ser substituídas pelos usuários, com Lua planejado para configuração programática.

## Plugins

Recursos como previsão do tempo, letras de músicas, visualizadores, gravação de tela e integrações com APIs web podem existir em plugins independentes. A proposta do Shell Plugin Protocol explora como esses backends podem ser reutilizados em vários hosts.

## Além do escopo inicial

Integrações com outros compositores, mais adaptadores de interface, controles adicionais de conectividade e outros runtimes e recursos SPP são candidatos para desenvolvimento futuro.

---
layout: ../../../layouts/Site.astro
title: Visão geral
description: Conheça o framework Splinter para shells Wayland.
docs: true
---

# Conheça o Splinter

Splinter é um framework para criar shells desktop Wayland em TypeScript. Os autores definem a interface, as interações e a aparência. O Splinter oferece o runtime, superfícies nativas e um barramento tipado para serviços do sistema.

## O que você pode criar

O runtime já permite criar barras, OSDs e sobreposições em vários monitores. O exemplo mínimo em Svelte exibe os monitores conectados usando `store()` e `shell.monitors`. O svelte-shell, port do Caelestia, executa sua barra e seu OSD no Hyprland com dados reais dos monitores e dados simulados para os demais serviços.

Painéis, lançadores, centrais de notificações, telas de bloqueio e de login fazem parte da visão mais ampla. Outros serviços e superfícies especializadas continuam em desenvolvimento.

## Como tudo se encaixa

- **API para autores:** SDK TypeScript independente de frameworks, com integração Svelte e preset Vite funcionais.
- **Runtime:** QuickJS em um processo Rust, com superfícies layer-shell Wayland nativas.
- **Renderização:** Blitz e Vello para layout e desenho, com backends de CPU e GPU.
- **Serviços do sistema:** barramento tipado para estado, comandos e respostas, com canais de monitores e estatísticas do sistema em funcionamento.
- **Configuração:** manifestos TOML e personalização pelo usuário, com recarga em execução e futura integração Lua.
- **Extensões:** serviços de plugins supervisionados por meio da proposta Shell Plugin Protocol (SPP) estão planejados.

## Estado do projeto

O Splinter está em desenvolvimento ativo. A base do runtime funciona e a camada de serviços nativos está crescendo. A publicação dos pacotes do SDK, um modelo de shell e instruções de instalação estão previstos para uma etapa posterior.

Explore os [recursos](./capabilities/), a [arquitetura](./architecture/), a [configuração](./configuration/) e o [roteiro](./roadmap/).

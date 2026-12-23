---
layout: ../../../layouts/Site.astro
title: Visão geral
description: Conheça o framework Splinter para shells Wayland.
docs: true
---
# Conheça o Splinter

Splinter é um framework para criar shells desktop Wayland em TypeScript. Os autores de shells definem a interface, as interações, a aparência e a experiência desktop. Splinter fornece o runtime, as superfícies nativas e os serviços do sistema que tornam essas experiências possíveis.

## O que você pode criar

O framework foi projetado para oferecer suporte a barras de status, lançadores de aplicativos, painéis, centrais de notificações, indicadores na tela, sobreposições desktop, telas de bloqueio e telas de login. Combine superfícies e serviços para criar uma experiência adequada ao seu compositor e fluxo de trabalho.

## Como tudo se encaixa

- **API para autores:** um SDK TypeScript independente de frameworks e integrações de interface desenvolvidas separadamente.
- **Runtime:** QuickJS dentro de um processo Rust, com superfícies Wayland nativas.
- **Renderização:** Blitz e Vello para layout e desenho.
- **Serviços do sistema:** um barramento de mensagens tipado para estado, comandos e respostas.
- **Configuração:** manifestos TOML declarativos e ajustes pelo usuário, com scripts Lua planejados.
- **Extensões:** serviços de plugins supervisionados por meio do Shell Plugin Protocol (SPP) proposto.

## Estado do projeto

Splinter está em desenvolvimento ativo. Esta documentação descreve seu design e os recursos planejados. As instruções de instalação e a referência estável da API serão ampliadas à medida que o framework se aproximar do lançamento.

Explore os [recursos](./capabilities/), a [arquitetura](./architecture/), a [configuração](./configuration/) e o [roteiro](./roadmap/).

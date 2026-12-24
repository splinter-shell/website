---
layout: ../../../layouts/Site.astro
title: Visão geral
description: Conheça o framework Splinter para shells Wayland.
docs: true
---

# Conheça o Splinter

Splinter é um framework para criar shells desktop Wayland em TypeScript. Os autores definem a interface, as interações e a aparência. O Splinter oferece o runtime, superfícies nativas e um barramento tipado para serviços do sistema.

## O que você pode criar

O runtime permite criar barras, OSDs, sobreposições e popouts ancorados em vários monitores. O exemplo mínimo em Svelte exibe os monitores conectados usando `store()` e `shell.monitors`. No Hyprland, o svelte-shell, port do Caelestia, executa a barra, o painel e os popouts com dados reais do sistema.

Superfícies especializadas para bloqueio de sessão e login estão no roteiro.

## Como tudo se encaixa

- **API para autores:** SDK TypeScript independente de frameworks, com integração Svelte e preset Vite funcionais.
- **Runtime:** QuickJS em um processo Rust, com superfícies layer-shell Wayland nativas.
- **Renderização:** Blitz e Vello para layout e desenho, com backends de CPU e GPU.
- **Serviços do sistema:** barramento tipado para dados em tempo real e comandos, incluindo áreas de trabalho, áudio, mídia, energia e conectividade.
- **Configuração:** manifestos TOML e personalização pelo usuário, com recarga em execução e futura integração Lua.
- **Extensões:** o Splinter supervisiona serviços executáveis de plugins confiáveis por meio do seu primeiro adaptador para o Shell Plugin Protocol (SPP).

## Estado do projeto

O Splinter está em desenvolvimento ativo. Ainda estão no roteiro testes em hardware de desktop e mais integrações com o ambiente gráfico. A publicação dos pacotes do SDK, um modelo de shell e instruções de instalação estão previstos para uma etapa posterior.

Explore os [recursos](./capabilities/), a [arquitetura](./architecture/), a [configuração](./configuration/) e o [roteiro](./roadmap/).

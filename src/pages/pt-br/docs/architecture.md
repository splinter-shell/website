---
layout: ../../../layouts/Site.astro
title: Arquitetura
docs: true
---

# Arquitetura

O Splinter carrega um shell a partir de um manifesto TOML e de um bundle de interface. Cada superfície tem seu próprio documento Blitz e contexto QuickJS. A thread principal em Rust gerencia as superfícies e o broker, enquanto uma thread separada de serviços cuida da E/S assíncrona.

```text
Interface do shell / SDK TypeScript
         │
       QuickJS ── Barramento tipado ── Serviços nativos
         │
    Blitz → Vello
         │
   Superfícies Wayland
```

## Interface e renderização

O SDK TypeScript independente de frameworks oferece assinaturas, comandos e stores tipados. O renderizador personalizado do Svelte e o preset Vite funcionam, e dados simulados permitem testes no navegador sem compositor. Vello CPU é o padrão; o backend GPU opcional também funciona. Medições em um notebook favorecem CPU para barras, OSDs e superfícies estáticas, e GPU para painéis grandes animados, com custo considerável de memória. Mesmo com GPU, o painel sintético em 4K perdeu alguns quadros.

## Serviços do sistema

O broker retém o estado entre contextos de interface. Esquemas Rust geram tipos TypeScript para canais e payloads, inclusive payloads genéricos compartilhados. O socket Unix transporta envelopes JSON delimitados por quebras de linha. As estatísticas do sistema são coletadas somente enquanto há assinantes; o runtime solicita quadros quando algo muda ou é animado.

## Desenvolvimento e recuperação

Defina `SPLINTER_DEV=1` para monitorar o bundle e reconstruir cada superfície sem perder o estado do barramento. Se uma superfície falhar, seu contexto é reiniciado; após três falhas em 60 segundos, ela para e o núcleo desenha um erro. Salvar um bundle corrigido ou executar `splinter-shell ctl reload` permite tentar novamente. Os logs do tracing identificam o shell pelo `app_id`.

## Estendendo um shell

O primeiro adaptador SPP do Splinter executa serviços `exec` confiáveis sob um supervisor de processos. O barramento tipado disponibiliza estado público, comandos e eventos transitórios conforme as permissões de acesso. A configuração em Lua e outras integrações de interface estão planejadas.

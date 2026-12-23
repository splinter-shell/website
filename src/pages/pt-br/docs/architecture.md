---
layout: ../../../layouts/Site.astro
title: Arquitetura
docs: true
---
# Arquitetura

Splinter carrega um shell definido por um manifesto e um pacote de interface. O runtime cria superfícies Wayland nativas com contextos JavaScript independentes, conecta-as aos serviços do sistema e gerencia a renderização.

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

Os autores de shells controlam sua interface. O SDK é projetado independentemente dos frameworks frontend, e as integrações com renderizadores podem ser desenvolvidas separadamente. Svelte é a primeira integração em desenvolvimento.

Blitz fornece layout e estilização. Vello cuida do desenho, com renderização por CPU como padrão planejado e renderização experimental por GPU disponível para avaliação.

## Serviços do sistema

O barramento tipado transporta estado, comandos e respostas entre a interface e os serviços Rust. Esquemas Rust geram tipos TypeScript para a interface principal. O estado retido pode sobreviver a um contexto de interface, permitindo que uma superfície recriada recupere valores armazenados em cache.

O runtime é projetado em torno de atualizações orientadas a eventos. Sempre que possível, os serviços de consulta periódica são executados apenas enquanto há assinantes, e os quadros são solicitados quando algo muda ou está em animação.

## Estendendo um shell

O adaptador SPP proposto hospeda backends de plugins e autoriza o acesso ao estado público, comandos e eventos. Os serviços nativos do sistema e os serviços de plugins continuam acessíveis pelas interfaces oferecidas aos autores de shells.

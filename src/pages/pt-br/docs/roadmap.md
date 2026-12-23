---
layout: ../../../layouts/Site.astro
title: Roteiro
description: As fases planejadas de desenvolvimento do Splinter.
docs: true
---
# Roteiro

O desenvolvimento do Splinter está organizado em cinco fases. Cada uma estabelece uma base para a seguinte, com verificações de integração e uso de recursos ao longo do caminho. Este é um roteiro de design, sem datas de lançamento prometidas ou indicadores de conclusão.

## Fase 0 · Fundamentos do runtime

Superfícies nativas, conexão e desconexão dinâmica de monitores, manifestos TOML, um intermediário IPC tipado e geração de tipos TypeScript. Estabelecer o SDK para autores, integração com renderizadores, acesso por linha de comando e recarregamento em desenvolvimento.

## Fase 1 · Serviços cotidianos do sistema

Levar dados do sistema em tempo real a barras e painéis por meio de serviços de áreas de trabalho, áudio, mídia, bateria, brilho, estatísticas do sistema, rede, Bluetooth, notificações e bandeja.

## Fase 2 · Superfícies e extensibilidade

Desenvolver popouts ancorados, formas complexas de painéis, ações de sessão e controles de notificações. Implementar o adaptador e o supervisor SPP do host, com um plugin Python como primeiro exemplo completo planejado.

## Fase 3 · Experiências desktop completas

Expandir o núcleo com controles de janelas, tratamento de inatividade, screencopy, bloqueio de sessão, autenticação, descoberta de aplicativos, cache de imagens, áudio por aplicativo e métricas adicionais de hardware.

## Fase 4 · Ferramentas de lançamento

Introduzir configuração Lua, publicar pacotes do runtime e do SDK, preparar um modelo de shell e ampliar a documentação para autores.

## A longo prazo

Explorar mais integrações com frameworks de interface, suporte a outros compositores, controles mais profundos de conectividade e recursos e perfis de runtime adicionais do SPP.

O projeto busca manter o uso de memória previsível e os despertares durante a inatividade próximos de zero. O roteiro interno inclui um limite de 230 MB PSS com dois monitores para builds de lançamento usando renderização por CPU. É uma meta de desenvolvimento medida nos marcos de integração.

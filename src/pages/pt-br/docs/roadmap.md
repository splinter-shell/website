---
layout: ../../../layouts/Site.astro
title: Roteiro
description: As fases planejadas de desenvolvimento do Splinter.
docs: true
---
# Roteiro

O desenvolvimento do Splinter está organizado em cinco fases. Cada uma estabelece uma base para a seguinte, com verificações de integração e uso de recursos ao longo do caminho. Este é um roteiro de design, sem datas de lançamento prometidas ou indicadores de conclusão.

## Fase 0 · Fundamentos do runtime

A base do runtime está em funcionamento: superfícies layer-shell nativas, conexão e desconexão de monitores com ajuste de escala, carregamento e recarga TOML, IPC tipado e tipos TypeScript gerados, integração Svelte, CLI, recarga em desenvolvimento e recuperação de falhas das superfícies. A barra e o OSD do svelte-shell já rodaram no Hyprland com dados reais dos monitores e dados simulados dos demais serviços.

## Fase 1 · Serviços cotidianos do sistema

O serviço de estatísticas de CPU, memória e disco sob demanda está integrado ao runtime. Esquemas e lógica de processamento de outros serviços já existem; integrações em tempo real de áreas de trabalho, áudio, mídia, bateria, brilho, rede, Bluetooth, notificações e bandeja ainda estão planejadas.

## Fase 2 · Superfícies e extensibilidade

Desenvolver popouts ancorados, formas complexas de painéis, ações de sessão e controles de notificações. Implementar o adaptador e o supervisor SPP do host, com um plugin Python como primeiro exemplo completo planejado.

## Fase 3 · Experiências desktop completas

Ampliar o núcleo com controle de janelas, inatividade, captura de tela, bloqueio de sessão, autenticação, descoberta de aplicativos, cache de imagens, áudio por aplicativo e métricas de hardware. Esquemas de desktop e mídia, ordenação de aplicativos e interpretação de comandos já servem de base para esta etapa.

## Fase 4 · Ferramentas de lançamento

Introduzir configuração Lua, publicar pacotes do runtime e do SDK, preparar um modelo de shell e ampliar a documentação para autores.

## A longo prazo

Explorar mais integrações com frameworks de interface, suporte a outros compositores, controles mais profundos de conectividade e recursos e perfis de runtime adicionais do SPP.

O projeto busca manter o consumo de memória previsível e as ativações da CPU em repouso próximas de zero. Cada etapa tem como meta até 230 MB de PSS com dois monitores, Vello CPU e build de release (mediana dos últimos dez minutos de uma execução de vinte minutos). O resultado da medição da etapa 0 ainda está pendente.

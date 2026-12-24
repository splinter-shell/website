---
layout: ../../../layouts/Site.astro
title: Roteiro
description: As fases de desenvolvimento do Splinter e o que já funciona.
docs: true
---
# Roteiro

O desenvolvimento do Splinter está organizado em cinco fases. Cada uma estabelece uma base para a seguinte, com verificações de integração e uso de recursos ao longo do caminho. Este é um roteiro de design, sem datas de lançamento prometidas ou indicadores de conclusão.

## Fase 0 · Fundamentos do runtime

A base do runtime está em funcionamento: superfícies layer-shell nativas, conexão e desconexão de monitores com ajuste de escala, carregamento e recarga TOML, IPC tipado e tipos TypeScript gerados, integração Svelte, CLI, recarga em desenvolvimento e recuperação de falhas das superfícies. A barra e o OSD do svelte-shell já rodaram no Hyprland com dados reais dos monitores e dados simulados dos demais serviços.

## Fase 1 · Serviços cotidianos do sistema

Os serviços nativos já estão integrados ao runtime. No Hyprland, a barra e o painel do svelte-shell usam dados reais de áreas de trabalho, áudio, mídia, energia, conectividade e estatísticas do sistema. Os testes de memória e atividade em repouso passaram no notebook, e o áudio voltou após reiniciar o PipeWire. Ainda faltam testes no desktop e verificações de reinicialização do Hyprland e do Bluetooth em uma sessão real.

## Fase 2 · Superfícies e extensibilidade

Popouts ancorados, submenus da bandeja, formas de painéis mescladas, ações de sessão via logind e controles de notificações já foram implementados. Os popouts da barra e a suspensão e retomada foram testados em uma sessão real do Hyprland. Os testes dos menus usaram um item de bandeja de teste, e o encerramento da sessão foi testado com um serviço logind simulado. O primeiro adaptador SPP do Splinter supervisiona serviços executáveis confiáveis. O exemplo em Python publicou estado, respondeu a um comando e voltou a funcionar após reiniciar.

## Fase 3 · Experiências desktop completas

Ampliar o núcleo com controle de janelas, inatividade, captura de tela, bloqueio de sessão, autenticação, descoberta de aplicativos, cache de imagens, áudio por aplicativo e métricas de hardware. Esquemas de desktop e mídia, ordenação de aplicativos e interpretação de comandos já servem de base para esta etapa.

## Fase 4 · Ferramentas de lançamento

Introduzir configuração Lua, publicar pacotes do runtime e do SDK, preparar um modelo de shell e ampliar a documentação para autores.

## A longo prazo

Explorar mais integrações com frameworks de interface, suporte a outros compositores, controles mais profundos de conectividade e recursos e perfis de runtime adicionais do SPP.

## Testes de memória e atividade em repouso

A meta de cada fase é usar até 230 MB de PSS e manter os despertares da CPU em repouso próximos de zero. As compilações de release foram testadas em um notebook com Hyprland, Vello CPU e duas saídas de vídeo, uma delas virtual. O PSS é a mediana dos últimos dez minutos de uma execução de vinte minutos.

| Execução | PSS mediano |
| --- | ---: |
| Fase 0 · barra e OSD | 60,7 MiB |
| Fase 1 · serviços ativos e painel | 93,6 MiB |
| Fase 2 · shell com suporte a popouts e plugin em Python | 102,8 MiB |

As três execuções ficaram dentro da meta de memória. O total da fase 2 inclui o processo do plugin. Os popouts ficaram fechados durante a medição contínua.

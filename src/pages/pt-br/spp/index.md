---
layout: ../../../layouts/Site.astro
title: Shell Plugin Protocol
description: Uma proposta aberta de interoperabilidade para serviços de plugins de shells.
docs: true
---
# Shell Plugin Protocol

**SPP é um nome provisório para uma proposta aberta de interoperabilidade.** O rascunho atual explora um contrato compartilhado entre hosts de shells desktop e serviços de plugins.

## Um serviço, muitos frontends

Um plugin pode fornecer um backend sem interface gráfica que funciona sem modificações em hosts compatíveis. Cada shell possui seu próprio frontend e decide como integrar o serviço ao seu desktop.

## O que o protocolo abrange

- Mensagens, identidade, handshake e ciclo de vida.
- Estado retido, comandos, eventos e disponibilidade.
- Capacidades do host e perfis de runtime versionados.
- Regras explícitas de confiança e acesso.

## Estado atual

A fase de pesquisa produziu dois estudos experimentais de compatibilidade. A implementação e a validação independente são o próximo passo, começando pelo Splinter. Alguns elementos do protocolo estão especificados, enquanto outros permanecem provisórios ou adiados.

A proposta busca responsabilidade compartilhada entre implementações independentes. O nome e a governança ainda são decisões em aberto.

## Participe

Se você mantém um shell ou desenvolve plugins, seus casos de uso podem ajudar a definir o contrato. Acompanhe a [organização Splinter](https://github.com/splinter-shell) enquanto a proposta evolui.

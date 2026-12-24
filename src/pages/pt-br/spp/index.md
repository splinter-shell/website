---
layout: ../../../layouts/Site.astro
title: Shell Plugin Protocol
description: Uma proposta aberta de interoperabilidade para serviços de plugins de shells.
docs: true
---
# Shell Plugin Protocol

**Rascunho 1.2 · 21 de dezembro de 2026**

SPP é um nome provisório para uma proposta aberta de interoperabilidade. O serviço sem interface gráfica de um plugin pode rodar sem modificações em hosts que ofereçam seu runtime e as capacidades exigidas. Cada shell desenvolve seu próprio frontend e mantém o controle sobre sua arquitetura, runtime e APIs nativas.

[Leia o rascunho completo da especificação (em inglês) →](./specification/)

## O contrato comum

- **Núcleo:** mensagens JSON, identidade, negociação de capacidades, ciclo de vida, estado retido, comandos, eventos e erros. O serviço sinaliza explicitamente que está pronto, e seu estado inicial se torna visível como um snapshot.
- **Estado e disponibilidade:** o estado pertence à instância do serviço e desaparece quando ela encerra ou falha. Estado ausente significa desconhecido ou indisponível. O host informa a disponibilidade e os motivos de falha separadamente.
- **Comandos e eventos:** chamadas têm prazo e no máximo uma resposta terminal. Eventos são transitórios, com perdas observáveis em caso de sobrecarga. Comandos nunca devem ser descartados silenciosamente.
- **Acesso e confiança:** interfaces de plugins são privadas por padrão. Plugins declaram capacidades públicas ou sensíveis, e o host controla o acesso antes da entrega. O rascunho pressupõe plugins confiáveis, executados com a autoridade do usuário.

## Perfis e capacidades

A conformidade mínima proposta é o núcleo mais pelo menos um perfil de execução padronizado. O perfil `exec`, que usa JSON por linha na entrada e saída padrão, é a base recomendada para interoperabilidade. `luau@1` é um perfil provisório. O suporte a cada capacidade é declarado e negociado individualmente, de modo que a conformidade com o protocolo e a compatibilidade com determinado plugin são questões distintas.

| Estado | Escopo |
| --- | --- |
| Especificado | Envelope do núcleo, handshake, prontidão, estado, disponibilidade, comandos, ciclo de vida e modelo de acesso. `exec`, `system.log`, `system.exec@1`. |
| Provisório | Eventos e controle de sobrecarga, conexões de frontends, `luau@1`, manifesto do pacote, suíte de conformidade e host de referência. `system.fs@1`, `system.http@1`, `system.clipboard@1`, `system.open@1`, `shell.notify@1`, `shell.outputs@1`. |
| Adiado | Outras capacidades, descrições de interfaces de serviços, descoberta de provedores e consentimento, isolamento de processos, perfil de compatibilidade separado do Noctalia, nome e governança. |

## Estado atual

Dois experimentos de compatibilidade testaram cinco serviços do Noctalia sem modificações, incluindo o Bitwarden sem sessão iniciada. No segundo experimento, um armazenamento de estado dedicado à compatibilidade passou nos 10 testes de aceitação e reproduziu os 8 comportamentos registrados do Noctalia. A fase de pesquisa foi encerrada, e o perfil de compatibilidade separado foi adiado.

O Splinter já hospeda serviços `exec` confiáveis por meio de um adaptador baseado no rascunho 1.2. O exemplo em Python passou em um teste de integração sem compositor e rodou no barramento real, onde publicou estado, respondeu a um comando e reiniciou após o encerramento forçado do processo. O próximo teste de portabilidade envolve executar um serviço no host de referência e no Splinter, cada um com seu próprio frontend. A reciprocidade com o Noctalia permanece adiada.

SPP continua sendo uma proposta. A padronização exige que um segundo host independente implemente o protocolo e compartilhe sua governança. O nome, a governança e diversas decisões técnicas continuam em aberto para futuros colaboradores.

## Participe

Se você mantém um shell ou desenvolve plugins, seus casos de uso podem ajudar a definir o contrato. Acompanhe a [organização Splinter](https://github.com/splinter-shell) enquanto a proposta evolui.

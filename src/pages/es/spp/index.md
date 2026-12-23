---
layout: ../../../layouts/Site.astro
title: Shell Plugin Protocol
description: Una propuesta abierta de interoperabilidad para servicios de plugins de shells.
docs: true
---
# Shell Plugin Protocol

**SPP es un nombre provisional para una propuesta abierta de interoperabilidad.** El borrador actual explora un contrato compartido entre hosts de shells de escritorio y servicios de plugins.

## Un servicio, muchos frontends

Un plugin puede proporcionar un backend sin interfaz gráfica que se ejecuta sin modificaciones en hosts compatibles. Cada shell tiene su propio frontend y decide cómo integrar el servicio en su escritorio.

## Qué abarca el protocolo

- Mensajes, identidad, handshake y ciclo de vida.
- Estado retenido, comandos, eventos y disponibilidad.
- Capacidades del host y perfiles de runtime versionados.
- Reglas explícitas de confianza y acceso.

## Estado actual

La fase de investigación ha producido dos estudios experimentales de compatibilidad. La implementación y la validación independiente son el siguiente paso, empezando por Splinter. Algunos elementos del protocolo están especificados, mientras que otros siguen siendo provisionales o se han aplazado.

La propuesta busca una responsabilidad compartida entre implementaciones independientes. El nombre y la gobernanza siguen siendo decisiones abiertas.

## Participa

Si mantienes un shell o desarrollas plugins, tus casos de uso pueden ayudar a definir el contrato. Sigue a la [organización Splinter](https://github.com/splinter-shell) a medida que evolucione la propuesta.

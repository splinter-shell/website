---
layout: ../../../layouts/Site.astro
title: Descripción general
description: Conoce Splinter, el framework para shells Wayland.
docs: true
---
# Conoce Splinter

Splinter es un framework para crear shells de escritorio Wayland en TypeScript. Los autores de shells definen la interfaz, las interacciones, la apariencia y la experiencia de escritorio. Splinter proporciona el runtime, las superficies nativas y los servicios del sistema que hacen posibles esas experiencias.

## Qué puedes crear

El framework está diseñado para admitir barras de estado, lanzadores de aplicaciones, paneles, centros de notificaciones, indicadores en pantalla, superposiciones de escritorio, pantallas de bloqueo y pantallas de inicio de sesión. Combina superficies y servicios para crear una experiencia adaptada a tu compositor y flujo de trabajo.

## Cómo encaja todo

- **API para autores:** un SDK TypeScript independiente de frameworks e integraciones de interfaz desarrolladas por separado.
- **Runtime:** QuickJS dentro de un proceso Rust, con superficies Wayland nativas.
- **Renderizado:** Blitz y Vello para la disposición y el dibujo.
- **Servicios del sistema:** un bus de mensajes tipado para estado, comandos y respuestas.
- **Configuración:** manifiestos TOML declarativos y ajustes del usuario, con scripts Lua previstos.
- **Extensiones:** servicios de plugins supervisados mediante la propuesta Shell Plugin Protocol (SPP).

## Estado del proyecto

Splinter está en desarrollo activo. Esta documentación describe su diseño y las funcionalidades previstas. Las instrucciones de instalación y la referencia de API estable se ampliarán a medida que el framework se acerque a su lanzamiento.

Explora las [funcionalidades](./capabilities/), la [arquitectura](./architecture/), la [configuración](./configuration/) y la [hoja de ruta](./roadmap/).

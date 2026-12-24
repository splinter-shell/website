---
layout: ../../../layouts/Site.astro
title: Descripción general
description: Conoce Splinter, el framework para shells Wayland.
docs: true
---

# Conoce Splinter

Splinter es un framework para crear shells de escritorio Wayland en TypeScript. Los autores definen la interfaz, las interacciones y la apariencia. Splinter proporciona el runtime, superficies nativas y un bus tipado para los servicios del sistema.

## Qué puedes crear

El runtime permite crear barras, OSD, superposiciones y ventanas emergentes ancladas en varios monitores. El ejemplo mínimo en Svelte muestra las pantallas conectadas mediante `store()` y `shell.monitors`. En Hyprland, svelte-shell, la adaptación de Caelestia, ejecuta su barra, panel y ventanas emergentes con datos reales del sistema.

Las superficies especializadas para el bloqueo y el inicio de sesión figuran en la hoja de ruta.

## Cómo encaja todo

- **API para autores:** SDK TypeScript independiente de frameworks, con una integración Svelte y un preset de Vite funcionales.
- **Runtime:** QuickJS en un proceso Rust, con superficies layer-shell nativas de Wayland.
- **Renderizado:** Blitz y Vello para el diseño y el dibujo, con backends de CPU y GPU.
- **Servicios del sistema:** bus tipado para datos en tiempo real y comandos, incluidos espacios de trabajo, audio, multimedia, energía y conectividad.
- **Configuración:** manifiestos TOML y ajustes del usuario, con recarga en ejecución y futura integración de Lua.
- **Extensiones:** Splinter supervisa servicios ejecutables de plugins de confianza mediante su primer adaptador para el Shell Plugin Protocol (SPP).

## Estado del proyecto

Splinter está en desarrollo activo. Las pruebas en equipos de escritorio y más integraciones con el entorno gráfico figuran en la hoja de ruta. La publicación de paquetes del SDK, una plantilla de shell y las instrucciones de instalación quedan para una etapa posterior.

Explora las [funcionalidades](./capabilities/), la [arquitectura](./architecture/), la [configuración](./configuration/) y la [hoja de ruta](./roadmap/).

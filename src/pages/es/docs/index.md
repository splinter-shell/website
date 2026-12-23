---
layout: ../../../layouts/Site.astro
title: Descripción general
description: Conoce Splinter, el framework para shells Wayland.
docs: true
---

# Conoce Splinter

Splinter es un framework para crear shells de escritorio Wayland en TypeScript. Los autores definen la interfaz, las interacciones y la apariencia. Splinter proporciona el runtime, superficies nativas y un bus tipado para los servicios del sistema.

## Qué puedes crear

El runtime ya permite crear barras, OSD y superposiciones en varios monitores. El ejemplo mínimo en Svelte muestra las pantallas conectadas mediante `store()` y `shell.monitors`. svelte-shell, la adaptación de Caelestia, ejecuta su barra y su OSD en Hyprland con datos reales de los monitores y datos simulados para los demás servicios.

Los paneles, lanzadores, centros de notificaciones, pantallas de bloqueo y de inicio de sesión forman parte del diseño general. Otros servicios y superficies especializadas siguen en desarrollo.

## Cómo encaja todo

- **API para autores:** SDK TypeScript independiente de frameworks, con una integración Svelte y un preset de Vite funcionales.
- **Runtime:** QuickJS en un proceso Rust, con superficies layer-shell nativas de Wayland.
- **Renderizado:** Blitz y Vello para el diseño y el dibujo, con backends de CPU y GPU.
- **Servicios del sistema:** bus tipado para estado, comandos y respuestas, con canales activos de monitores y estadísticas del sistema.
- **Configuración:** manifiestos TOML y ajustes del usuario, con recarga en ejecución y futura integración de Lua.
- **Extensiones:** están previstos servicios de plugins supervisados mediante la propuesta Shell Plugin Protocol (SPP).

## Estado del proyecto

Splinter está en desarrollo activo. Los cimientos del runtime funcionan y la capa de servicios nativos sigue creciendo. La publicación de paquetes del SDK, una plantilla de shell y las instrucciones de instalación quedan para una etapa posterior.

Explora las [funcionalidades](./capabilities/), la [arquitectura](./architecture/), la [configuración](./configuration/) y la [hoja de ruta](./roadmap/).

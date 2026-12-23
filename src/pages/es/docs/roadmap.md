---
layout: ../../../layouts/Site.astro
title: Hoja de ruta
description: Las fases de desarrollo previstas para Splinter.
docs: true
---
# Hoja de ruta

El desarrollo de Splinter se organiza en cinco fases. Cada una establece las bases para la siguiente, con comprobaciones de integración y uso de recursos a lo largo del proceso. Esta es una hoja de ruta de diseño, sin fechas de lanzamiento prometidas ni indicadores de finalización.

## Fase 0 · Fundamentos del runtime

Superficies nativas, conexión y desconexión dinámica de monitores, manifiestos TOML, un intermediario IPC tipado y generación de tipos TypeScript. Establecer el SDK para autores, la integración con renderizadores, el acceso por línea de comandos y la recarga en desarrollo.

## Fase 1 · Servicios cotidianos del sistema

Llevar datos del sistema en tiempo real a barras y paneles mediante servicios de espacios de trabajo, audio, multimedia, batería, brillo, estadísticas del sistema, red, Bluetooth, notificaciones y bandeja.

## Fase 2 · Superficies y extensibilidad

Desarrollar ventanas emergentes ancladas, formas complejas de paneles, acciones de sesión y controles de notificaciones. Implementar el adaptador y supervisor SPP del host, con un plugin Python como primer ejemplo integral previsto.

## Fase 3 · Experiencias de escritorio completas

Ampliar el núcleo con controles de ventanas, gestión de inactividad, screencopy, bloqueo de sesión, autenticación, descubrimiento de aplicaciones, caché de imágenes, audio por aplicación y métricas adicionales de hardware.

## Fase 4 · Herramientas de lanzamiento

Introducir la configuración con Lua, publicar los paquetes del runtime y del SDK, preparar una plantilla de shell y ampliar la documentación para autores.

## A largo plazo

Explorar más integraciones con frameworks de interfaz, soporte para otros compositores, controles más completos de conectividad y capacidades y perfiles de runtime adicionales de SPP.

El proyecto busca mantener un uso de memoria predecible y un número de activaciones durante la inactividad cercano a cero. La hoja de ruta interna incluye un límite de 230 MB PSS con dos monitores para compilaciones de lanzamiento que utilizan renderizado por CPU. Es un objetivo de desarrollo que se mide en los hitos de integración.

---
layout: ../../../layouts/Site.astro
title: Hoja de ruta
description: Las fases de desarrollo de Splinter y lo que ya funciona.
docs: true
---
# Hoja de ruta

El desarrollo de Splinter se organiza en cinco fases. Cada una establece las bases para la siguiente, con comprobaciones de integración y uso de recursos a lo largo del proceso. Esta es una hoja de ruta de diseño, sin fechas de lanzamiento prometidas ni indicadores de finalización.

## Fase 0 · Fundamentos del runtime

Los cimientos del runtime funcionan: superficies layer-shell nativas, conexión y desconexión de monitores con escalado, carga y recarga TOML, IPC tipado y tipos TypeScript generados, integración Svelte, CLI, recarga durante el desarrollo y recuperación de fallos de superficies. La barra y el OSD de svelte-shell ya han funcionado en Hyprland con datos reales de los monitores y datos simulados para otros servicios.

## Fase 1 · Servicios cotidianos del sistema

Los servicios nativos ya están integrados en el runtime. En Hyprland, la barra y el panel de svelte-shell usan datos reales de espacios de trabajo, audio, multimedia, energía, conectividad y estadísticas del sistema. Las pruebas de memoria y actividad en reposo se superaron en el portátil, y el audio se recuperó tras reiniciar PipeWire. Quedan por hacer las pruebas en el equipo de escritorio y las comprobaciones de reinicio de Hyprland y Bluetooth en una sesión real.

## Fase 2 · Superficies y extensibilidad

Ya están implementadas las ventanas emergentes ancladas, los submenús de bandeja, las formas fusionadas de los paneles, las acciones de sesión mediante logind y los controles de notificaciones. Las ventanas emergentes de la barra y la suspensión y reanudación se probaron en una sesión real de Hyprland. Los menús se validaron con un elemento de bandeja de prueba y el cierre de sesión se probó con un servicio logind simulado. El primer adaptador SPP de Splinter supervisa servicios ejecutables de confianza. El ejemplo en Python publicó estado, respondió a un comando y se recuperó tras reiniciarse.

## Fase 3 · Experiencias de escritorio completas

Ampliar el núcleo con control de ventanas, inactividad, captura de pantalla, bloqueo de sesión, autenticación, descubrimiento de aplicaciones, caché de imágenes, audio por aplicación y métricas adicionales de hardware. Los esquemas de escritorio y multimedia, la ordenación de aplicaciones y el análisis de comandos ya sientan las bases para esta etapa.

## Fase 4 · Herramientas de lanzamiento

Introducir la configuración con Lua, publicar los paquetes del runtime y del SDK, preparar una plantilla de shell y ampliar la documentación para autores.

## A largo plazo

Explorar más integraciones con frameworks de interfaz, soporte para otros compositores, controles más completos de conectividad y capacidades y perfiles de runtime adicionales de SPP.

## Pruebas de memoria y actividad en reposo

Cada fase aspira a un máximo de 230 MB de PSS y a mantener las activaciones de CPU en reposo cerca de cero. Las compilaciones de release se probaron en un portátil con Hyprland, Vello CPU y dos salidas de vídeo, una de ellas virtual. El PSS es la mediana de los últimos diez minutos de una ejecución de veinte minutos.

| Ejecución | PSS mediano |
| --- | ---: |
| Fase 0 · barra y OSD | 60,7 MiB |
| Fase 1 · servicios activos y panel | 93,6 MiB |
| Fase 2 · shell con ventanas emergentes y plugin en Python | 102,8 MiB |

Las tres ejecuciones quedaron dentro del objetivo de memoria. El total de la fase 2 incluye el proceso del plugin. Las ventanas emergentes permanecieron cerradas durante la medición continua.

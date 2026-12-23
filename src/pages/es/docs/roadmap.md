---
layout: ../../../layouts/Site.astro
title: Hoja de ruta
description: Las fases de desarrollo previstas para Splinter.
docs: true
---
# Hoja de ruta

El desarrollo de Splinter se organiza en cinco fases. Cada una establece las bases para la siguiente, con comprobaciones de integración y uso de recursos a lo largo del proceso. Esta es una hoja de ruta de diseño, sin fechas de lanzamiento prometidas ni indicadores de finalización.

## Fase 0 · Fundamentos del runtime

Los cimientos del runtime funcionan: superficies layer-shell nativas, conexión y desconexión de monitores con escalado, carga y recarga TOML, IPC tipado y tipos TypeScript generados, integración Svelte, CLI, recarga durante el desarrollo y recuperación de fallos de superficies. La barra y el OSD de svelte-shell ya han funcionado en Hyprland con datos reales de los monitores y datos simulados para otros servicios.

## Fase 1 · Servicios cotidianos del sistema

El servicio de estadísticas de CPU, memoria y disco bajo demanda está integrado en el runtime. Ya existen esquemas y lógica de procesamiento de otros servicios; las integraciones en tiempo real de espacios de trabajo, audio, multimedia, batería, brillo, red, Bluetooth, notificaciones y bandeja siguen previstas.

## Fase 2 · Superficies y extensibilidad

Desarrollar ventanas emergentes ancladas, formas complejas de paneles, acciones de sesión y controles de notificaciones. Implementar el adaptador y supervisor SPP del host, con un plugin Python como primer ejemplo integral previsto.

## Fase 3 · Experiencias de escritorio completas

Ampliar el núcleo con control de ventanas, inactividad, captura de pantalla, bloqueo de sesión, autenticación, descubrimiento de aplicaciones, caché de imágenes, audio por aplicación y métricas adicionales de hardware. Los esquemas de escritorio y multimedia, la ordenación de aplicaciones y el análisis de comandos ya sientan las bases para esta etapa.

## Fase 4 · Herramientas de lanzamiento

Introducir la configuración con Lua, publicar los paquetes del runtime y del SDK, preparar una plantilla de shell y ampliar la documentación para autores.

## A largo plazo

Explorar más integraciones con frameworks de interfaz, soporte para otros compositores, controles más completos de conectividad y capacidades y perfiles de runtime adicionales de SPP.

El proyecto busca mantener un consumo de memoria predecible y las activaciones de CPU en reposo cerca de cero. Cada etapa tiene como objetivo un máximo de 230 MB de PSS con dos monitores, Vello CPU y compilación de release (mediana de los últimos diez minutos de una ejecución de veinte minutos). El resultado de la medición de la etapa 0 sigue pendiente.

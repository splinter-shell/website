---
layout: ../../../layouts/Site.astro
title: Funcionalidades
description: Superficies funcionales, servicios nativos y puntos de extensión previstos.
docs: true
---

# Funcionalidades

Los cimientos del runtime funcionan. Los servicios nativos y las superficies de escritorio especializadas se están desarrollando por etapas.

## Superficies e interacción

- Superficies layer-shell nativas en los monitores correspondientes, con conexión y desconexión de monitores y escalado fraccionario (con escala entera como alternativa).
- Reserva de espacio en los bordes, visibilidad, paso de eventos y foco de teclado; los comandos en ejecución controlan zonas exclusivas, regiones de entrada, modos de teclado y visibilidad.
- Las ventanas emergentes, los menús de bandeja, las formas de paneles fusionadas, el bloqueo de sesión y las pantallas de inicio de sesión siguen previstos.

El prototipo de entrada de texto e IME superó las pruebas iniciales, con limitaciones pendientes en deshacer, portapapeles y ocultación de contraseñas.

## Servicios nativos del sistema

El canal `shell.monitors` proporciona información en tiempo real sobre los monitores conectados. El servicio de estadísticas publica `system.cpu`, `system.memory` y `system.disk` bajo demanda.

Ya existen esquemas y lógica de procesamiento para partes de Hyprland, audio, MPRIS, energía, brillo, red, Bluetooth, notificaciones y descubrimiento de aplicaciones. Sus integraciones completas con datos reales siguen previstas.

| Área | Funcionalidades previstas |
| --- | --- |
| Ventanas y espacios de trabajo | Espacios de trabajo, clientes, monitores y comandos de Hyprland; control de ventanas Wayland toplevel |
| Audio y multimedia | Volumen, silencio, dispositivos y flujos por aplicación mediante PipeWire; reproducción MPRIS |
| Conectividad | Estado y búsqueda de redes, estado de Bluetooth |
| Energía y hardware | Batería, brillo, GPU, temperaturas y uso de red |
| Integración de escritorio | Notificaciones, No molestar, bandeja del sistema, descubrimiento de aplicaciones y caché de imágenes |
| Sesión | Detección e inhibición de inactividad, acciones de sesión, screencopy, PAM, polkit y greetd |

## Experiencia para autores

El SDK independiente de frameworks, la integración Svelte, el preset de Vite, los datos simulados tipados, el estado compartido `ui.*` y la recarga del bundle están implementados. Ejecuta un shell desde el directorio del manifiesto y consulta su bus mediante la CLI:

```sh
splinter-shell ./my-shell
splinter-shell ctl --app-id my-shell get shell.monitors
splinter-shell ctl --app-id my-shell sub shell.monitors
splinter-shell ctl --app-id my-shell cmd ui.set '{"key":"drawer","value":true}'
splinter-shell ctl --app-id my-shell reload
```

El socket admite `get`, `sub`, `cmd` y `reload`.

## Plugins y funcionalidades futuras

El alojamiento SPP, la supervisión de plugins y la configuración Lua están previstos. El tiempo, las letras de canciones, los visualizadores, la grabación de pantalla y las integraciones con APIs web podrán desarrollarse como plugins. Otros compositores, métricas de hardware, controles de conectividad y adaptadores de interfaz son objetivos posteriores.

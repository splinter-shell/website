---
layout: ../../../layouts/Site.astro
title: Funcionalidades
description: Superficies nativas y servicios del sistema para shells Wayland.
docs: true
---

# Funcionalidades

Splinter ofrece superficies Wayland nativas y servicios con datos en tiempo real para barras, paneles y otras interfaces de shell.

## Superficies e interacción

- Superficies layer-shell nativas en los monitores correspondientes, con conexión y desconexión de monitores y escalado fraccionario (con escala entera como alternativa).
- Reserva de espacio en los bordes, visibilidad, paso de eventos y foco de teclado; los comandos en ejecución controlan zonas exclusivas, regiones de entrada, modos de teclado y visibilidad.
- Ventanas emergentes ancladas para barras y menús de bandeja, con comandos `shell.popup` para abrirlas, cerrarlas, alternarlas o cambiar su tamaño. Los shells pueden reservar espacio en los bordes y usar el elemento opcional `<merged-shape>` para dibujar paneles conectados.
- El bloqueo de sesión y las pantallas de inicio de sesión figuran en la hoja de ruta.

El prototipo de entrada de texto e IME superó las pruebas iniciales, con limitaciones pendientes en deshacer, portapapeles y ocultación de contraseñas.

## Servicios nativos del sistema

El canal `shell.monitors` informa en tiempo real de las pantallas conectadas. Los siguientes servicios están integrados en el runtime. Su disponibilidad depende del compositor y de los servicios del sistema en ejecución.

| Área | Funcionalidades disponibles |
| --- | --- |
| Ventanas y espacios de trabajo | Espacios de trabajo, clientes, monitores, ventana activa y comandos de Hyprland |
| Audio y multimedia | Controles de volumen, silencio y dispositivo predeterminado mediante PipeWire, y controles de reproducción mediante MPRIS |
| Conectividad | Estado de red y búsqueda de redes Wi-Fi mediante NetworkManager, y estado y controles de dispositivos mediante BlueZ |
| Energía y hardware | Batería, perfiles de energía, brillo de pantalla y teclado, y estadísticas de CPU, memoria y disco bajo demanda |
| Integración de escritorio | Notificaciones con modo No molestar y opción de borrado, elementos de bandeja y submenús |
| Sesión | Comandos de energía y cierre de sesión mediante logind, y estado de suspensión y reanudación |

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

El primer [adaptador SPP](../../spp/) ejecuta plugins de confianza y expone sus interfaces públicas en el bus tipado. El ejemplo en Python ya se ha ejecutado en una sesión real. La configuración con Lua, más capacidades del host SPP y otros perfiles de ejecución figuran en la hoja de ruta.

Las siguientes fases abarcan el control de ventanas Wayland, la detección e inhibición de inactividad, la captura de pantalla, la autenticación, el descubrimiento de aplicaciones, la caché de imágenes, el audio por aplicación y más métricas de hardware.

---
layout: ../../../layouts/Site.astro
title: Funcionalidades
description: Superficies, servicios nativos y puntos de extensión previstos.
docs: true
---
# Funcionalidades

El diseño de Splinter abarca los mecanismos necesarios para crear un shell de escritorio completo. Este es el alcance previsto, con su implementación organizada según la hoja de ruta.

## Superficies e interacción

- Superficies layer-shell nativas en varios monitores, conexión y desconexión dinámica de monitores y configuración por salida.
- Reserva de bordes, superposiciones transparentes, regiones de entrada y control del foco del teclado.
- Ventanas emergentes, menús de la bandeja, paneles animados y formas combinadas opcionales.
- Entrada de texto y soporte para métodos de entrada, bloqueo de sesión y superficies de inicio de sesión.

## Servicios nativos del sistema

| Área | Funcionalidades previstas |
| --- | --- |
| Ventanas y espacios de trabajo | Espacios de trabajo, clientes, monitores y comandos de Hyprland; control de ventanas Wayland toplevel |
| Audio y multimedia | Volumen, silencio, dispositivos y flujos por aplicación mediante PipeWire; reproducción MPRIS |
| Conectividad | Estado y búsqueda de redes, estado de Bluetooth |
| Energía y hardware | Batería, brillo, CPU, memoria, GPU, temperaturas y uso |
| Integración de escritorio | Notificaciones, No molestar, bandeja del sistema, descubrimiento de aplicaciones y caché de imágenes |
| Sesión | Detección e inhibición de inactividad, acciones de sesión, screencopy, PAM, polkit y greetd |

## Experiencia de los autores

Los autores de shells definen su propia disposición, estilo y comportamiento. Las herramientas previstas incluyen estado y comandos tipados, desarrollo con datos de prueba, acceso a sockets nativos, recarga en caliente e integraciones frontend reutilizables.

Un manifiesto TOML describe el shell y sus superficies. Los usuarios pueden modificar los ajustes definidos por el shell, con Lua previsto para la configuración programática.

## Plugins

Funcionalidades como el pronóstico del tiempo, letras de canciones, visualizadores, grabación de pantalla e integraciones con API web pueden existir en plugins independientes. La propuesta Shell Plugin Protocol explora cómo reutilizar estos backends en varios hosts.

## Más allá del alcance inicial

Las integraciones con otros compositores, más adaptadores de interfaz, controles adicionales de conectividad y otros runtimes y capacidades de SPP son posibilidades para el desarrollo futuro.

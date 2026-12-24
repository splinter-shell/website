---
layout: ../../../layouts/Site.astro
title: Arquitectura
docs: true
---

# Arquitectura

Splinter carga un shell desde un manifiesto TOML y un bundle de interfaz. Cada superficie tiene su propio documento Blitz y contexto QuickJS. El hilo principal de Rust gestiona las superficies y el broker, mientras un hilo de servicios separado se encarga de la E/S asíncrona.

```text
Interfaz del shell / SDK TypeScript
         │
       QuickJS ── Bus tipado ── Servicios nativos
         │
    Blitz → Vello
         │
   Superficies Wayland
```

## Interfaz y renderizado

El SDK TypeScript independiente de frameworks ofrece suscripciones, comandos y stores tipados. El renderizador personalizado de Svelte y el preset de Vite funcionan, y los datos simulados permiten probar en el navegador sin compositor. Vello CPU es la opción predeterminada; el backend GPU opcional también funciona. Las mediciones en un portátil favorecen la CPU para barras, OSD y superficies estáticas, y la GPU para paneles animados grandes, con un coste considerable de memoria. Incluso con GPU, el panel sintético en 4K perdió algunos fotogramas.

## Servicios del sistema

El broker conserva el estado entre contextos de interfaz. Los esquemas Rust generan tipos TypeScript para canales y payloads, incluidos los payloads genéricos compartidos. El socket Unix transporta envoltorios JSON delimitados por saltos de línea. Las estadísticas del sistema se consultan únicamente mientras hay suscriptores; el runtime solicita fotogramas cuando algo cambia o se anima.

## Desarrollo y recuperación

Define `SPLINTER_DEV=1` para vigilar el bundle y reconstruir cada superficie conservando el estado del bus. Si una superficie falla, se reinicia su contexto; tras tres fallos en 60 segundos se detiene y el núcleo dibuja un error. Guardar un bundle corregido o ejecutar `splinter-shell ctl reload` permite reintentar. Los registros de tracing identifican el shell mediante `app_id`.

## Ampliar un shell

El primer adaptador SPP de Splinter ejecuta servicios `exec` de confianza bajo un supervisor de procesos. El bus tipado da acceso al estado público, a comandos y a eventos transitorios según los permisos. La configuración con Lua y otras integraciones de interfaz están previstas.

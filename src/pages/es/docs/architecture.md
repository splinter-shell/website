---
layout: ../../../layouts/Site.astro
title: Arquitectura
docs: true
---
# Arquitectura

Splinter carga un shell definido por un manifiesto y un paquete de interfaz. El runtime crea superficies Wayland nativas con contextos JavaScript independientes, las conecta a los servicios del sistema y gestiona el renderizado.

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

Los autores de shells controlan su interfaz. El SDK está diseñado de forma independiente de los frameworks frontend, y las integraciones con renderizadores pueden desarrollarse por separado. Svelte es la primera integración en desarrollo.

Blitz proporciona la disposición y los estilos. Vello se encarga del dibujo, con renderizado por CPU como opción predeterminada prevista y renderizado experimental por GPU disponible para su evaluación.

## Servicios del sistema

El bus tipado transporta estado, comandos y respuestas entre la interfaz y los servicios Rust. Los esquemas Rust generan tipos TypeScript para la interfaz principal. El estado retenido puede sobrevivir a un contexto de interfaz, de modo que una superficie reconstruida pueda recuperar valores almacenados en caché.

El runtime está diseñado en torno a actualizaciones orientadas a eventos. Siempre que sea posible, los servicios de consulta periódica se ejecutan solo mientras hay suscriptores, y los fotogramas se solicitan cuando algo cambia o se anima.

## Ampliar un shell

El adaptador SPP propuesto aloja backends de plugins y autoriza el acceso a su estado público, comandos y eventos. Los servicios nativos del sistema y los servicios de plugins siguen siendo accesibles mediante las interfaces ofrecidas a los autores de shells.

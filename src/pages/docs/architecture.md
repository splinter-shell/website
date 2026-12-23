---
layout: ../../layouts/Site.astro
title: Architecture
docs: true
---
# Architecture

A shell consists of a manifest and UI bundles. Splinter creates native surfaces and runs a separate JavaScript context for each surface.

```text
TypeScript / Svelte UI
         │
      QuickJS
         │
   Blitz → Vello
         │
 Wayland surfaces
```

## System services

The typed bus carries state, commands and replies between the UI and Rust services. State can outlive a UI context, so a rebuilt surface can pick up from the cached values.

The architecture aims for event-driven updates and avoids polling while services have no subscribers.

## Extending a shell

The SDK is intended to expose reusable system services independent of a particular UI framework. Svelte is the first renderer. Additional plugin services are planned through SPP.

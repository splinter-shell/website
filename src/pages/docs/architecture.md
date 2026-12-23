---
layout: ../../layouts/Site.astro
title: Architecture
docs: true
---
# Architecture

Splinter loads a shell defined by a manifest and UI bundle. The runtime creates native Wayland surfaces with independent JavaScript contexts, connects them to system services and manages rendering.

```text
Shell UI / TypeScript SDK
         │
       QuickJS ── Typed bus ── Native services
         │
    Blitz → Vello
         │
   Wayland surfaces
```

## UI and rendering

Shell authors control their UI. The SDK is designed independently of frontend frameworks, and renderer integrations can be developed separately. Svelte is the first integration in development.

Blitz provides layout and styling. Vello handles drawing, with CPU rendering as the planned default and experimental GPU rendering available for evaluation.

## System services

The typed bus carries state, commands and replies between the UI and Rust services. Rust schemas generate TypeScript types for the core interface. Retained state can outlive a UI context, so a rebuilt surface can pick up cached values.

The runtime is designed around event-driven updates. When possible, polling services run only while subscribed, and frames are requested when something changes or animates.

## Extending a shell

The proposed SPP adapter hosts plugin backends and authorizes access to their public state, commands and events. Native system services and plugin services remain accessible through the shell's author-facing interfaces.

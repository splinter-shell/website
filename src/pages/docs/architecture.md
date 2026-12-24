---
layout: ../../layouts/Site.astro
title: Architecture
docs: true
---

# Architecture

Splinter loads a shell from a TOML manifest and a UI bundle. Each surface has its own Blitz document and QuickJS context. The Rust main thread owns the surfaces and the broker, while a separate services thread handles asynchronous I/O.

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

The framework-neutral TypeScript SDK provides typed subscriptions, commands and stores. The Svelte custom renderer and Vite preset are working, and browser fixtures allow testing without a compositor. Vello CPU is the default; the opt-in GPU backend also works. Laptop measurements favor CPU for bars, OSDs and still surfaces, and GPU for large animated panels, at a substantial memory cost. Even with GPU, the synthetic 4K drawer missed some frames.

## System services

The broker retains state across UI contexts. Rust schemas generate TypeScript channel and payload types, including shared generic payloads. The Unix socket carries newline-delimited JSON envelopes. System statistics poll only while subscribed; the runtime requests frames when something changes or animates.

## Development and recovery

Set `SPLINTER_DEV=1` to watch bundle files and rebuild each surface in place while preserving bus state. If a surface crashes, its context restarts; after three crashes in 60 seconds it stops and the core draws an error. Saving a fixed bundle or running `splinter-shell ctl reload` retries stopped surfaces. Tracing logs identify the shell by `app_id`.

## Extending a shell

Splinter’s initial SPP adapter runs trusted `exec` services under a process supervisor. The typed bus exposes authorized public state, commands and transient events. Lua configuration and additional UI integrations are planned.

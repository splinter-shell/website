---
layout: ../../layouts/Site.astro
title: Overview
description: Get to know the Splinter Wayland shell framework.
docs: true
---

# Meet Splinter

Splinter is a framework for building Wayland desktop shells in TypeScript. Shell authors define the interface, interactions and appearance. Splinter provides the runtime, native surfaces and a typed bus for system services.

## What you can build

The runtime can create bars, on-screen displays, overlays and anchored popouts across monitors. The minimal Svelte example shows connected outputs using `store()` and `shell.monitors`. On Hyprland, svelte-shell, the Caelestia port, runs its bar, dashboard and popouts with live system data.

Specialized surfaces for session locks and greeters are on the roadmap.

## How it fits together

- **Author API:** a framework-neutral TypeScript SDK, with a working Svelte integration and Vite preset.
- **Runtime:** QuickJS inside a Rust process, with native Wayland layer surfaces.
- **Rendering:** Blitz and Vello for layout and drawing, with CPU and GPU backends.
- **System services:** a typed bus for live state and commands, including workspaces, audio, media, power and connectivity.
- **Configuration:** TOML manifests and user overrides, with live reload and planned Lua scripting.
- **Extensions:** Splinter supervises trusted executable plugin services through its initial Shell Plugin Protocol (SPP) adapter.

## Project status

Splinter is under active development. Desktop hardware checks and additional desktop integrations are on the roadmap. SDK packages, a shell template and installation instructions are planned for a later wave.

Explore the [capabilities](./capabilities/), [architecture](./architecture/), [configuration](./configuration/) and [roadmap](./roadmap/).

---
layout: ../../layouts/Site.astro
title: Overview
description: Get to know the Splinter Wayland shell framework.
docs: true
---

# Meet Splinter

Splinter is a framework for building Wayland desktop shells in TypeScript. Shell authors define the interface, interactions and appearance. Splinter provides the runtime, native surfaces and a typed bus for system services.

## What you can build

The runtime can create bars, on-screen displays and overlays across monitors. The minimal Svelte example shows connected outputs using `store()` and `shell.monitors`. The Caelestia port, svelte-shell, runs its bar and OSD on Hyprland with live monitor state and fixtures for the remaining services.

Dashboards, launchers, notification centers, lock screens and greeters are part of the wider design. More live system services and specialized surfaces are still in development.

## How it fits together

- **Author API:** a framework-neutral TypeScript SDK, with a working Svelte integration and Vite preset.
- **Runtime:** QuickJS inside a Rust process, with native Wayland layer surfaces.
- **Rendering:** Blitz and Vello for layout and drawing, with CPU and GPU backends.
- **System services:** a typed message bus for state, commands and replies, with live monitor and system statistics channels.
- **Configuration:** TOML manifests and user overrides, with live reload and planned Lua scripting.
- **Extensions:** supervised plugin services through the proposed Shell Plugin Protocol (SPP) are planned.

## Project status

Splinter is under active development. The runtime foundations work and the native service layer is growing. SDK packages, a shell template and installation instructions are planned for a later wave.

Explore the [capabilities](./capabilities/), [architecture](./architecture/), [configuration](./configuration/) and [roadmap](./roadmap/).

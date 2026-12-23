---
layout: ../../layouts/Site.astro
title: Overview
description: Get to know Splinter.
docs: true
---
# Meet Splinter

Splinter is a framework for building Wayland desktop shells in TypeScript. It gives shell authors the runtime, rendering and system services needed to design their own bars, drawers, launchers and other desktop surfaces.

## How it fits together

- **UI:** Svelte with a custom renderer and a TypeScript SDK.
- **Runtime:** QuickJS inside a Rust process.
- **Rendering:** Blitz and Vello on native Wayland surfaces.
- **System services:** a typed message bus for state and actions.

## Project status

The runtime is under active development. Plugin hosting is planned for Wave 2. These docs are a starting point for exploring the design as it evolves.

Follow the [GitHub organization](https://github.com/splinter-shell) for development updates.

---
layout: ../../layouts/Site.astro
title: Overview
description: Get to know the Splinter Wayland shell framework.
docs: true
---
# Meet Splinter

Splinter is a framework for building Wayland desktop shells in TypeScript. Shell authors define the interface, interactions, appearance and desktop experience. Splinter provides the runtime, native surfaces and system services that make those experiences possible.

## What you can build

The framework is designed to support status bars, application launchers, dashboards, notification centers, on-screen displays, desktop overlays, lock screens and greeters. Combine surfaces and services to create an experience suited to your compositor and workflow.

## How it fits together

- **Author API:** a framework-neutral TypeScript SDK and independently developed UI integrations.
- **Runtime:** QuickJS inside a Rust process, with native Wayland surfaces.
- **Rendering:** Blitz and Vello for layout and drawing.
- **System services:** a typed message bus for state, commands and replies.
- **Configuration:** declarative TOML manifests and user overrides, with Lua scripting planned.
- **Extensions:** supervised plugin services through the proposed Shell Plugin Protocol (SPP).

## Project status

Splinter is under active development. The documentation here describes its design and planned capabilities. Installation instructions and stable API reference will grow as the framework approaches release.

Explore the [capabilities](./capabilities/), [architecture](./architecture/), [configuration](./configuration/) and [roadmap](./roadmap/).

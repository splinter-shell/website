---
layout: ../../layouts/Site.astro
title: Roadmap
description: The planned development waves for Splinter.
docs: true
---
# Roadmap

Splinter's development is organized into five waves. Each establishes a foundation for the next, with integration and resource-usage checks along the way. This is a design roadmap, without promised release dates or completion badges.

## Wave 0 · Runtime foundations

The runtime foundations are in place: native layer surfaces, monitor hotplug and scaling, TOML loading and reload, typed IPC and generated TypeScript, the Svelte integration, CLI, development reload and surface crash recovery. The svelte-shell bar and OSD have run on Hyprland with live monitor state and fixtures for other services.

## Wave 1 · Everyday system services

The on-demand CPU, memory and disk statistics service is wired into the runtime. Schemas and pure logic for other services have landed; live workspace, audio, media, battery, brightness, network, Bluetooth, notification and tray integrations are still planned.

## Wave 2 · Surfaces and extensibility

Develop anchored popouts, complex panel shapes, session actions and notification controls. Implement the SPP host adapter and supervisor, with a Python plugin as the first planned end-to-end example.

## Wave 3 · Complete desktop experiences

Expand the core with window controls, idle handling, screencopy, session locking, authentication, application discovery, image caching, per-app audio and additional hardware metrics. Desktop and media schemas and application sorting and command parsing are groundwork for this wave.

## Wave 4 · Release tooling

Introduce Lua configuration, publish runtime and SDK packages, prepare a shell template and expand author documentation.

## Longer term

Explore more UI framework integrations, additional compositor support, deeper connectivity controls, additional SPP capabilities and runtime profiles.

The project aims to keep memory usage predictable and idle wakeups near zero. Each wave targets at most 230 MB PSS across two monitors using Vello CPU in a release build (median of the last ten minutes of a twenty-minute run). The Wave 0 gate result is still pending.

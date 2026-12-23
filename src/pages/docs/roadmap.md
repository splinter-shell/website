---
layout: ../../layouts/Site.astro
title: Roadmap
description: The planned development waves for Splinter.
docs: true
---
# Roadmap

Splinter's development is organized into five waves. Each establishes a foundation for the next, with integration and resource-usage checks along the way. This is a design roadmap, without promised release dates or completion badges.

## Wave 0 · Runtime foundations

Native surfaces, output hotplug, TOML manifests, a typed IPC broker and generated TypeScript types. Establish the author SDK, renderer integration, command-line access and development reload.

## Wave 1 · Everyday system services

Bring live system data to bars and dashboards through workspace, audio, media, battery, brightness, system statistics, network, Bluetooth, notification and tray services.

## Wave 2 · Surfaces and extensibility

Develop anchored popouts, complex panel shapes, session actions and notification controls. Implement the SPP host adapter and supervisor, with a Python plugin as the first planned end-to-end example.

## Wave 3 · Complete desktop experiences

Expand the core with window controls, idle handling, screencopy, session locking, authentication, application discovery, image caching, per-app audio and additional hardware metrics.

## Wave 4 · Release tooling

Introduce Lua configuration, publish runtime and SDK packages, prepare a shell template and expand author documentation.

## Longer term

Explore more UI framework integrations, additional compositor support, deeper connectivity controls, additional SPP capabilities and runtime profiles.

The project aims to keep memory usage predictable and idle wakeups near zero. The internal roadmap includes a two-monitor memory gate of 230 MB PSS for release builds using CPU rendering. It is a development target measured at integration milestones.

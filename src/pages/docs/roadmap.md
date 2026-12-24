---
layout: ../../layouts/Site.astro
title: Roadmap
description: Splinter’s development waves and what is working today.
docs: true
---
# Roadmap

Splinter's development is organized into five waves. Each establishes a foundation for the next, with integration and resource-usage checks along the way. This is a design roadmap, without promised release dates or completion badges.

## Wave 0 · Runtime foundations

The runtime foundations are in place: native layer surfaces, monitor hotplug and scaling, TOML loading and reload, typed IPC and generated TypeScript, the Svelte integration, CLI, development reload and surface crash recovery. The svelte-shell bar and OSD have run on Hyprland with live monitor state and fixtures for other services.

## Wave 1 · Everyday system services

The native services are wired into the runtime. On Hyprland, the svelte-shell bar and dashboard use live workspace, audio, media, power, connectivity and system data. The laptop memory and idle checks passed, and PipeWire recovered after a restart. Desktop hardware and live Hyprland and Bluetooth restart checks are still open.

## Wave 2 · Surfaces and extensibility

Anchored popouts, nested tray menus, merged panel shapes, logind session actions and notification controls are implemented. The bar popouts and suspend/resume were exercised on a live Hyprland session. Tray-menu testing used a test item, and logout was tested against a mock logind service. Splinter’s first SPP adapter supervises trusted executable services. The Python example published state, answered a command and recovered after a restart.

## Wave 3 · Complete desktop experiences

Expand the core with window controls, idle handling, screencopy, session locking, authentication, application discovery, image caching, per-app audio and additional hardware metrics. Desktop and media schemas and application sorting and command parsing are groundwork for this wave.

## Wave 4 · Release tooling

Introduce Lua configuration, publish runtime and SDK packages, prepare a shell template and expand author documentation.

## Longer term

Explore more UI framework integrations, additional compositor support, deeper connectivity controls, additional SPP capabilities and runtime profiles.

## Memory and idle checks

Each wave targets at most 230 MB PSS and near-zero idle wakeups. Laptop release builds on Hyprland with Vello CPU and two outputs, one headless, measured median PSS over the last ten minutes of a twenty-minute run.

| Run | Median PSS |
| --- | ---: |
| Wave 0 · bar and OSD | 60.7 MiB |
| Wave 1 · live services and dashboard | 93.6 MiB |
| Wave 2 · popout-enabled shell and Python plugin | 102.8 MiB |

All three runs met the memory target. The Wave 2 total includes the plugin process. Popouts were closed during the steady run.

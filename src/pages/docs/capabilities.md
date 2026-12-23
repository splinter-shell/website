---
layout: ../../layouts/Site.astro
title: Capabilities
description: Planned surfaces, native services and extension points.
docs: true
---
# Capabilities

Splinter's design covers the mechanics needed to build a complete desktop shell. This is the planned scope, with delivery organized by the roadmap.

## Surfaces and interaction

- Multi-monitor native layer-shell surfaces, output hotplug and per-output configuration.
- Edge reservation, transparent overlays, input regions and keyboard focus control.
- Popouts, tray menus, animated panels and optional merged shapes.
- Text input and input method support, session locks and greeter surfaces.

## Native system services

| Area | Planned capabilities |
| --- | --- |
| Windows and workspaces | Hyprland workspaces, clients, monitors and dispatch; Wayland toplevel control |
| Audio and media | PipeWire volume, mute, devices and per-app streams; MPRIS playback |
| Connectivity | Network status and scanning, Bluetooth state |
| Power and hardware | Battery, brightness, CPU, memory, GPU, temperatures and usage |
| Desktop integration | Notifications, Do Not Disturb, system tray, application discovery and image caching |
| Session | Idle detection, idle inhibition, session actions, screencopy, PAM, polkit and greetd |

## Author experience

Shell authors define their own layout, styling and behavior. The planned author tooling includes typed state and commands, fixture-based development, native socket access, hot reload and reusable frontend integrations.

A TOML manifest describes the shell and its surfaces. Shell-owned settings can be overridden by users, with Lua planned for programmatic configuration.

## Plugins

Features such as weather, lyrics, visualizers, screen recording and integrations with web APIs can live in independent plugins. The Shell Plugin Protocol proposal explores how these backends can be reused across multiple hosts.

## Beyond the initial scope

Additional compositor integrations, broader UI adapters, more connectivity controls and additional SPP runtimes and capabilities are candidates for later development.

---
layout: ../../layouts/Site.astro
title: Capabilities
description: Working surfaces, native services and planned extension points.
docs: true
---

# Capabilities

The runtime foundations are in place. Native system services and more specialized desktop surfaces are being developed in stages.

## Surfaces and interaction

- Native layer-shell surfaces on matching monitors, with output hotplug and fractional scaling (integer fallback).
- Edge reservation, visibility, input passthrough and keyboard focus; runtime commands control exclusive zones, input regions, keyboard modes and visibility.
- Popouts, tray menus, merged panel shapes, session locks and greeter surfaces remain planned.

The text-input and IME prototype passed its initial tests, with limitations such as undo, clipboard and password masking still to address.

## Native system services

Live `shell.monitors` reports connected outputs. The system statistics service publishes `system.cpu`, `system.memory` and `system.disk` on demand.

Schemas and pure logic are in place for parts of Hyprland, audio, MPRIS, power, brightness, networking, Bluetooth, notifications and app discovery. Their full live integrations are still planned.

| Area | Planned capabilities |
| --- | --- |
| Windows and workspaces | Hyprland workspaces, clients, monitors and dispatch; Wayland toplevel control |
| Audio and media | PipeWire volume, mute, devices and per-app streams; MPRIS playback |
| Connectivity | Network status and scanning, Bluetooth state |
| Power and hardware | Battery, brightness, GPU, temperatures and network usage |
| Desktop integration | Notifications, Do Not Disturb, system tray, application discovery and image caching |
| Session | Idle detection, idle inhibition, session actions, screencopy, PAM, polkit and greetd |

## Author experience

The framework-neutral SDK, Svelte integration, Vite preset, typed fixtures, shared `ui.*` state and bundle reload are implemented. Run a shell from its manifest directory and inspect its bus through the CLI:

```sh
splinter-shell ./my-shell
splinter-shell ctl --app-id my-shell get shell.monitors
splinter-shell ctl --app-id my-shell sub shell.monitors
splinter-shell ctl --app-id my-shell cmd ui.set '{"key":"drawer","value":true}'
splinter-shell ctl --app-id my-shell reload
```

The socket supports `get`, `sub`, `cmd` and `reload`.

## Plugins and later capabilities

SPP hosting, supervision and Lua configuration are planned. Weather, lyrics, visualizers, screen recording and web API integrations can eventually be built as plugins. Additional compositors, hardware metrics, connectivity control and UI adapters are later goals.

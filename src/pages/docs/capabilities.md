---
layout: ../../layouts/Site.astro
title: Capabilities
description: Native surfaces and live system services for Wayland shells.
docs: true
---

# Capabilities

Splinter provides native Wayland surfaces and live system services for bars, dashboards and other shell interfaces.

## Surfaces and interaction

- Native layer-shell surfaces on matching monitors, with output hotplug and fractional scaling (integer fallback).
- Edge reservation, visibility, input passthrough and keyboard focus; runtime commands control exclusive zones, input regions, keyboard modes and visibility.
- Anchored popouts for bars and tray menus, using `shell.popup` commands to open, close, toggle or resize. Shells can claim screen edges and use the opt-in `<merged-shape>` element to draw connected panels.
- Session locks and greeter surfaces are planned.

The text-input and IME prototype passed its initial tests, with limitations such as undo, clipboard and password masking still to address.

## Native system services

Live `shell.monitors` reports connected outputs. The services below are wired into the runtime. Availability depends on the compositor and system services running on the machine.

| Area | Available capabilities |
| --- | --- |
| Windows and workspaces | Hyprland workspaces, clients, monitors, active window and dispatch |
| Audio and media | PipeWire volume, mute and default device controls, plus MPRIS playback controls |
| Connectivity | NetworkManager status and Wi-Fi scans, plus BlueZ device status and controls |
| Power and hardware | Battery, power profiles, screen and keyboard brightness, plus on-demand CPU, memory and disk statistics |
| Desktop integration | Notifications with Do Not Disturb and clear controls, tray items and nested menus |
| Session | logind power and logout commands, plus suspend and resume state |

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

The initial [SPP adapter](../../spp/) runs trusted executable plugins and exposes their public interfaces on the typed bus. The Python example has run on a live shell. Lua configuration, additional SPP host capabilities and runtime profiles are planned.

Later waves cover Wayland toplevel controls, idle detection and inhibition, screencopy, authentication, app discovery, image caching, per-app audio and additional hardware metrics.

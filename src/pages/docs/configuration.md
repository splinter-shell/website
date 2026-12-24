---
layout: ../../layouts/Site.astro
title: Configuration
docs: true
---

# Configuration

A shell is a directory containing `shell.toml` and its UI bundle. The manifest requires `app_id` (lowercase letters, digits and hyphens) and `ui` (an ES module path relative to the manifest). This example follows the minimal shell:

```toml
app_id = "my-shell"
name = "My Shell"
ui = "dist/app.js"
css = ["dist/app.css"]
renderer = "cpu"

[surfaces.bar]
layer = "top"
anchor = ["top", "left", "right"]
height = 36
exclusive_zone = 36
keyboard = "none"

[settings]
show_clock = true
```

Surfaces use named tables. By default a layer surface is created on every matching output; `monitors` selects connector names, `singleton` limits it to one instance, and `order` controls creation order. `enabled = false` removes a surface, while `visible = false` starts it hidden. `input = "none"` allows pointer events to pass through.

## User overrides

The runtime merges framework defaults, the author's `shell.toml` and `$XDG_CONFIG_HOME/<app_id>/config.toml` (usually `~/.config/<app_id>/config.toml`). Tables merge by key, scalar values override, and arrays replace wholesale. Identity, `ui` and `lua` belong to the author.

```toml
# ~/.config/my-shell/config.toml
[surfaces.bar]
height = 42

[settings]
show_clock = false
```

The shell defines its own settings, exposed to the UI through `config.settings`.

## Reload

Use `splinter-shell ctl reload` or send SIGHUP to reread configuration. Settings changes are published and only changed surfaces are recreated. Invalid configuration leaves the running configuration in place and publishes `config.error`. The bundle paths, fonts, renderer and logging level require a restart when changed in the manifest. Development mode can reload bundle contents in place.

## Plugin packages

Configure a trusted SPP executable service under `[plugins.<alias>]` and set `package` to a directory containing `plugin.toml`. The path is relative to the configuration file that sets it. On reload, Splinter validates the packages before applying changes. The supervisor starts, stops or replaces affected services, or updates their private settings. Lua configuration is planned.

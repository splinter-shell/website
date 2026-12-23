---
layout: ../../layouts/Site.astro
title: Configuration
docs: true
---
# Configuration

Splinter's configuration design gives each shell its own manifest, surfaces and settings. The following is an illustrative manifest using the proposed author interface.

```toml
app_id = "my-shell"
name = "My Shell"
ui = "dist/app.js"
css = ["dist/app.css"]

[surfaces.bar]
layer = "top"
anchor = ["top", "left", "right"]
height = 36
exclusive_zone = 36
keyboard = "none"

[settings]
show_clock = true
```

## User overrides

Users can override individual fields in their shell's configuration file under the XDG config directory. Named surfaces and plugins are merged by key.

```toml
# ~/.config/my-shell/config.toml
[surfaces.bar]
height = 42

[settings]
show_clock = false
```

The framework manages general surface configuration, while each shell defines the meaning of its own settings. Programmatic Lua configuration is planned for a later development wave.

---
layout: ../../../layouts/Site.astro
title: Configuración
docs: true
---
# Configuración

El diseño de configuración de Splinter proporciona a cada shell su propio manifiesto, superficies y ajustes. A continuación, un manifiesto ilustrativo que utiliza la interfaz propuesta para autores.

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

## Ajustes del usuario

Los usuarios pueden sustituir campos individuales en el archivo de configuración del shell, ubicado en el directorio de configuración XDG. Las superficies y los plugins con nombre se combinan por clave.

```toml
# ~/.config/my-shell/config.toml
[surfaces.bar]
height = 42

[settings]
show_clock = false
```

El framework gestiona la configuración general de las superficies, mientras que cada shell define el significado de sus propios ajustes. La configuración programática con Lua está prevista para una fase posterior del desarrollo.

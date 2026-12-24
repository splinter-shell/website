---
layout: ../../../layouts/Site.astro
title: Configuración
docs: true
---

# Configuración

Un shell es un directorio con `shell.toml` y su bundle de interfaz. El manifiesto requiere `app_id` (letras minúsculas, dígitos y guiones) y `ui` (ruta de un módulo ES relativa al manifiesto). Este ejemplo sigue el shell mínimo:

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

Las superficies utilizan tablas con nombre. Por defecto se crea una superficie layer-shell en cada monitor correspondiente. `monitors` selecciona los nombres de los conectores, `singleton` limita la creación a una sola instancia y `order` determina el orden de creación. `enabled = false` elimina una superficie y `visible = false` hace que comience oculta. `input = "none"` permite que los eventos del puntero la atraviesen.

## Personalización por parte del usuario

El runtime combina los valores predeterminados del framework, el `shell.toml` del autor y `$XDG_CONFIG_HOME/<app_id>/config.toml` (normalmente `~/.config/<app_id>/config.toml`). Las tablas se fusionan por clave, los valores escalares se sobrescriben y las listas se sustituyen por completo. La identidad, `ui` y `lua` corresponden al autor.

```toml
# ~/.config/my-shell/config.toml
[surfaces.bar]
height = 42

[settings]
show_clock = false
```

Cada shell define sus propios ajustes, disponibles en la interfaz mediante `config.settings`.

## Recarga

Usa `splinter-shell ctl reload` o envía SIGHUP para volver a leer la configuración. Los cambios de ajustes se publican y solo se recrean las superficies modificadas. Una configuración inválida conserva la configuración activa y publica `config.error`. Los cambios de rutas del bundle, fuentes, renderizador y nivel de registro en el manifiesto requieren reiniciar. El modo de desarrollo permite recargar el contenido del bundle en ejecución.

## Paquetes de plugins

Configura un servicio ejecutable SPP de confianza en `[plugins.<alias>]` y usa `package` para indicar un directorio con `plugin.toml`. La ruta es relativa al archivo de configuración que la define. Al recargar, Splinter valida los paquetes antes de aplicar los cambios. El supervisor inicia, detiene o sustituye los servicios afectados, o actualiza sus ajustes privados. La configuración con Lua está prevista.

---
layout: ../../../layouts/Site.astro
title: Configuração
docs: true
---
# Configuração

O design de configuração do Splinter dá a cada shell seu próprio manifesto, superfícies e configurações. A seguir, um manifesto ilustrativo que usa a interface proposta para autores.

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

## Ajustes pelo usuário

Os usuários podem substituir campos individuais no arquivo de configuração do shell, no diretório de configuração XDG. Superfícies e plugins nomeados são combinados por chave.

```toml
# ~/.config/my-shell/config.toml
[surfaces.bar]
height = 42

[settings]
show_clock = false
```

O framework gerencia a configuração geral das superfícies, enquanto cada shell define o significado de suas próprias configurações. A configuração programática com Lua está planejada para uma fase posterior do desenvolvimento.

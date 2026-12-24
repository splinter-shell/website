---
layout: ../../../layouts/Site.astro
title: Configuração
docs: true
---

# Configuração

Um shell é um diretório com `shell.toml` e seu bundle de interface. O manifesto exige `app_id` (letras minúsculas, dígitos e hífens) e `ui` (caminho de um módulo ES relativo ao manifesto). Este exemplo segue o shell mínimo:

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

As superfícies usam tabelas nomeadas. Por padrão, uma superfície layer-shell é criada em cada monitor correspondente. `monitors` seleciona os nomes dos conectores, `singleton` limita a criação a uma instância e `order` define a ordem de criação. `enabled = false` remove a superfície e `visible = false` a inicia oculta. `input = "none"` permite que os eventos do ponteiro passem através dela.

## Personalização pelo usuário

O runtime combina os valores padrão do framework, o `shell.toml` do autor e `$XDG_CONFIG_HOME/<app_id>/config.toml` (normalmente `~/.config/<app_id>/config.toml`). Tabelas são mescladas por chave, valores escalares são sobrescritos e listas são substituídas por inteiro. A identidade, `ui` e `lua` pertencem ao autor.

```toml
# ~/.config/my-shell/config.toml
[surfaces.bar]
height = 42

[settings]
show_clock = false
```

O shell define suas próprias configurações, disponíveis na interface por meio de `config.settings`.

## Recarga

Use `splinter-shell ctl reload` ou envie SIGHUP para reler a configuração. Alterações nos ajustes são publicadas e apenas as superfícies modificadas são recriadas. Uma configuração inválida mantém a configuração em execução e publica `config.error`. Alterações nos caminhos do bundle, nas fontes, no renderizador e no nível de log do manifesto exigem reinicialização. O modo de desenvolvimento permite recarregar o conteúdo do bundle em execução.

## Pacotes de plugins

Configure um serviço executável SPP confiável em `[plugins.<alias>]` e use `package` para indicar um diretório com `plugin.toml`. O caminho é relativo ao arquivo de configuração que o define. Na recarga, o Splinter valida os pacotes antes de aplicar as mudanças. O supervisor inicia, encerra ou substitui os serviços afetados, ou atualiza suas configurações privadas. A configuração em Lua está planejada.

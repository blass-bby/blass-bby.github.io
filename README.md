# Site Bárbara Blass — v1

## Ver localmente

Precisa só do Node (já instalado). Na pasta `04_site`:

```
node serve.js
```

Abra http://localhost:5173. (Abrir o `index.html` direto pelo explorador não funciona: o navegador bloqueia a leitura do `data.json`.)

## Como editar

- **Textos, projetos, ordem, créditos, contatos:** tudo em `data.json` (PT e EN lado a lado). Não precisa mexer no HTML.
- **Ordem dos trabalhos:** a ordem do array `projects` é a ordem no site; a 1ª imagem de cada projeto é a capa.
- **Campo vazio** (`""`) não aparece no site. Ex.: Tigresa ainda não tem texto.
- **Cores e fontes:** topo de `css/style.css` (`:root` = tema escuro, `[data-theme="light"]` = tema claro).
- **Imagens:** `img/<projeto>/<arquivo>-480|960|1600.jpg`, geradas a partir de `02_organizado/`. Originais nunca são tocados.

## Páginas

| Arquivo | Conteúdo |
|---|---|
| `index.html` | frase de apresentação, faixa contínua com as capas, chamada para WhatsApp |
| `trabalhos.html` | grade com filtro (Todos / Desfiles / Editorial / Autorais) |
| `projeto.html?id=…` | ficha do projeto + galeria com tela cheia (setas, teclado, swipe) + anterior/próximo |
| `sobre.html` | retrato, bio, contato, "Trabalhou com", formação, dança |

Em todas: botão flutuante de WhatsApp (mensagem pronta em PT/EN), modo claro/escuro (segue o sistema; o botão troca e lembra), seletor PT/EN.

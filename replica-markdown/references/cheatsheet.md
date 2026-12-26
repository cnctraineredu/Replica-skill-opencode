# Markdown — Cheatsheet de referência rápida

Baseado em:
- https://github.com/mende1/guia-definitivo-de-markdown
- https://pt.wikipedia.org/wiki/Markdown
- https://tecnoblog.net/responde/o-que-e-markdown/

## Títulos
```
# h1
## h2
### h3
#### h4
##### h5
###### h6
```
(GFM: espaço obrigatório após o `#`)

## Ênfase
- `*itálico*` ou `_itálico_`
- `**negrito**` ou `__negrito__`
- `***negrito + itálico***`
- `~~tachado~~` (GFM)

## Linha horizontal
```
---
***
___
```

## Citações
```
> citação simples
>
> citação de várias linhas
>
>> citação aninhada
```

## Listas
```
1. item ordenado
2. item ordenado

- item não ordenado
* item não ordenado
+ item não ordenado

- [ ] tarefa aberta   (GFM)
- [x] tarefa concluída (GFM)
```

## Código
```
`código inline`
```
```markdown
```python
print("bloco com realce")
```
```

## Links
```
[texto](https://exemplo.com "título")
<https://exemplo.com>  (apenas URL)
[seção](#ancora)
```

## Imagens
```
![alt texto](url.jpg "título")
[![alt](img.png)](link)
```

## Tabelas
```
| Esq | Centro | Dir |
|:----|:------:|----:|
| a   | b      | c   |
```

## HTML embutido
Markdown aceita HTML diretamente: `<dl>`, `<em>`, etc.

## Emojis
```
:smile: :fire: :computer:
```

## Escape
```
\* \_ \# \{ \} \[ \] \( \) \+ \- \. \!
```

## Extensões comuns
- CommonMark: especificação de referência
- GFM (GitHub): tabelas, tachado, autolinks, listas de tarefas
- Markdown Extra: notas de rodapé, definições, abreviações

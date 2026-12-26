# replica-markdown

**Processa, valida, converte e melhora arquivos Markdown** — sempre ANTES de trabalhar no código.

Quando você enviar um arquivo `.md` ou `.markdown`, use esta skill primeiro. Só depois de analisar e normalizar o Markdown, prossiga com o código.

Lê: arquivo Markdown (`.md`, `.markdown`)
Escreve: análise de estrutura, HTML convertido, sumário (TOC), README aprimorado, relatório de lint

---

## Por que usar esta skill primeiro

Markdown não é linguagem de programação: não processa algoritmos nem executa cálculos. É uma **linguagem de marcação leve** criada por John Gruber e Aaron Swartz (2004), feita para manter o texto legível para humanos mesmo antes da conversão, e transformá-lo em HTML/PDF de forma ágil.

Um README ou documentação mal formatados quebram a compreensão do projeto. Antes de tocar em qualquer código vinculado a um `.md`:

1. Valide a sintaxe (CommonMark / GFM)
2. Converta para HTML para pré-visualizar a renderização
3. Gere um índice (TOC) navegável
4. Verifique links e imagens quebrados
5. Aplique boas práticas (hierarquia de títulos, `alt` em imagens, links descritivos)

---

## Gatilhos automáticos (disparo obrigatório)

Esta skill deve ser ativada **automaticamente, toda vez** que qualquer um dos seguintes casos ocorrer:

| Gatilho | O que fazer |
|---------|-------------|
| Usuário envia ou anexa um arquivo `.md` ou `.markdown` | Usar `/replica-markdown parse` antes de qualquer outra coisa |
| Existe um `README.md` no projeto e o trabalho envolve editar código ou documentação | Validar o README com `/replica-markdown lint` primeiro |
| O usuário pede para converter, validar ou gerar sumário de Markdown | Executar o comando correspondente |
| Antes de commitar documentação em Markdown | Rodar `/replica-markdown lint` e `/replica-markdown toc` |
| Qualquer arquivo `.md` for lido, editado ou referenciado durante o trabalho | Processar com esta skill antes de tocar no código vinculado |

**Regra de ouro:** `markdown primeiro, código depois.`  
Nunca edite código vinculado a um `.md` sem passar primeiro por esta skill.

## Como a detecção funciona

Ao receber qualquer entrada, verifique:

1. Há um anexo ou referência a arquivo com extensão `.md` ou `.markdown`? → **Disparar `/replica-markdown parse`**
2. Há um `README.md` no diretório do projeto? → **Disparar `/replica-markdown lint`**
3. O usuário menciona "markdown", "readme", "documentação .md"? → **Disparar esta skill**

Só depois da validação e normalização do Markdown, prossiga com o código.

---

## Comandos

| Comando | O que faz |
|---------|-----------|
| `/replica-markdown parse <arquivo>` | Analisa a estrutura do Markdown (títulos, listas, blocos, links, imagens) |
| `/replica-markdown lint <arquivo>` | Valida a sintaxe (CommonMark/GFM) e reporta problemas |
| `/replica-markdown convert <arquivo> [html]` | Converte Markdown para HTML (pré-visualização) |
| `/replica-markdown toc <arquivo>` | Gera sumário automático a partir dos títulos |
| `/replica-markdown readme <arquivo>` | Gera ou aprimora um README.md seguindo o padrão |
| `/replica-markdown cheat` | Exibe a tabela de referência completa da sintaxe |

---

## Sintaxe completa suportada

Toda a sintaxe abaixo é baseada nas referências enviadas:
- [Guia Definitivo de Markdown (mende1)](https://github.com/mende1/guia-definitivo-de-markdown)
- [Markdown — Wikipédia (pt)](https://pt.wikipedia.org/wiki/Markdown)
- [O que é Markdown? — Tecnoblog](https://tecnoblog.net/responde/o-que-e-markdown/)

### 1. Títulos (Headings)

Seis níveis, de `#` (mais importante/maior) a `######` (menos importante/menor). No GFM, o `#` deve ser separado do texto por um espaço.

```
# Título 1
## Título 2
### Título 3
#### Título 4
##### Título 5
###### Título 6
```

Sintaxe alternativa (subfinados):

```
Título 1
========

Subtítulo
---------
```

### 2. Ênfase

| Efeito | Sintaxe | Exemplo |
|--------|---------|---------|
| Itálico | `*` ou `_` | `*itálico*` `_itálico_` |
| Negrito | `**` ou `__` | `**negrito**` `__negrito__` |
| Negrito + itálico | `***` ou `**_` | `***negrito e itálico***` |
| Tachado (GFM) | `~~` | `~~riscado~~` |

Texto em negrito deve ser lido com força/intensidade; itálico indica ênfase.

### 3. Linha horizontal

Três hifens, três asteriscos ou três underscores:

```
---

***

___
```

### 4. Citações (blockquote)

Use `>` no início do parágrafo. Múltiplas linhas usam `>` em linhas em branco. Aninhamento com `>>`.

```
> Esta é uma citação

> Citação 1
>
>> Citação 2 aninhada
>
> *Tudo* pode ficar **bem**.
```

### 5. Listas

**Ordenadas** — número + ponto:

```
1. Primeiro
2. Segundo
   1. Item indentado (4 espaços ou tab)
3. Terceiro
```

**Não ordenadas** — `-`, `*` ou `+`:

```
- Item 1
* Item 2
+ Item 3
```

**Lista de tarefas (GFM)**:

```
- [ ] Não marcado
- [x] Concluído
```

### 6. Códigos

**Inline** — crase simples:

```
`código inline`
```

**Bloco** — três crases ``` ou três til `~~~`. Especifique a linguagem para realce de sintaxe (Pygments):

````markdown
```python
s = "Sintaxe do Python"
print(s)
```
````

Nota: dentro de blocos de código, a sintaxe Markdown não é aplicada (`**negrito**` fica literal).

### 7. Links

```
[Texto do link](https://exemplo.com "título opcional")
<https://google.com.br>  (apenas a URL)
```

Links para seções do mesmo arquivo usam âncoras: `[título](#a-sintaxe-do-markdown)`.

### 8. Imagens

```
![Texto alternativo (alt)](URL-da-imagem.jpg "título opcional")
```

Sempre preencha o `alt` para acessibilidade.

### 9. Links em imagens

```
[![Logo](url-da-imagem.png)](https://google.com.br)
```

### 10. Tabelas

Colunas delimitadas por `|`; segunda linha com hifens define o cabeçalho. Dois pontos `:` controlam o alinhamento.

```
| Esquerda | Centro | Direita |
|:---------|:------:|--------:|
| Texto    | Texto  | Texto   |
```

### 11. HTML embutido

Markdown aceita HTML diretamente:

```html
<dl>
  <dt>Lista definitiva</dt>
  <dd>Descrição</dd>
</dl>
```

### 12. Emojis

```
:nome_do_emoji:
```

Exemplo: `:smile: :fire: :computer:` → 😄 🔥 💻

### 13. Escape de caracteres

Use barra invertida `\` para exibir caracteres especiais literalmente:

```
\* não é itálico \*  \# não é título
```

Caracteres escapáveis: `\`` \* \_ {} [] () # + - . ! \ e outros.

---

## Checklist de lint (CommonMark / GFM)

Ao executar `/replica-markdown lint <arquivo>`, verifique:

- [ ] Títulos usam `# ` com espaço após o símbolo (GFM)
- [ ] Hierarquia de títulos não salta níveis (ex: `h1` → `h3` sem `h2`)
- [ ] Cada imagem tem atributo `alt` preenchido
- [ ] Links têm texto descritivo, não apenas "clique aqui"
- [ ] Listas de tarefas usam `- [ ]` / `- [x]` (GFM)
- [ ] Blocos de código declaram a linguagem (```python)
- [ ] Linhas horizontais usam `---`, `***` ou `___`
- [ ] Caracteres especiais escapados com `\` quando necessário
- [ ] Nenhuma tag HTML invalida misturada incorretamente

---

## Fluxo de trabalho recomendado (sempre que houver um `.md`)

**Exemplo prático:** o usuário envia `documentacao.md` e pede para implementar uma funcionalidade descrita nele.

1. **Recebe o arquivo `.md`** → gatilho automático ativado
2. `/replica-markdown parse documentacao.md` — mapeia a estrutura (títulos, listas, códigos, links)
3. `/replica-markdown lint documentacao.md` — valida sintaxe (CommonMark/GFM) e reporta problemas
4. `/replica-markdown toc documentacao.md` — insere/atualiza o sumário navegável
5. `/replica-markdown convert documentacao.md html` — pré-visualiza a renderização em HTML
6. **Somente então**, trabalha no código vinculado à documentação

Se pular o passo 1–5 e ir direto ao código, a regra foi violada.

---

## Saída do comando `readme`

Ao gerar/aprimorar um README.md, inclua:

1. Título do projeto (h1)
2. Descrição curta do que o projeto faz
3. Índice com links para as seções
4. Habilidades/pré-requisitos
5. Como executar (comandos)
6. Como contribuir (Fork, Pull Request)
7. Créditos e licença

---

## Referências

- https://github.com/mende1/guia-definitivo-de-markdown
- https://pt.wikipedia.org/wiki/Markdown
- https://tecnoblog.net/responde/o-que-e-markdown/
- https://commonmark.org/ (especificação CommonMark)
- https://github.github.com/gfm/ (GitHub Flavored Markdown)

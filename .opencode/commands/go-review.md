# Comando: /go-review

Revisão de código Go.

## Uso

```
/go-review
```

## O que o comando faz

Revisa código Go aplicando:
- gofmt / goimports
- go vet
- Checklist de segurança Go (sql injection, etc.)
- Boas práticas de Go (error handling, interfaces, etc.)

## Saída

- Lista de achados
- Sugestões de correção

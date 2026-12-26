# Comando: /refactor-clean

Remove código morto e limpa o código.

## Uso

```
/refactor-clean
```

## O que o comando faz

1. Identifica código não utilizado (dead code).
2. Remove imports não utilizados, funções mortas, arquivos órfãos.
3. Refatora estrutura sem mudar comportamento.
4. Verifica que testes ainda passam.
5. Commit atômico por passo.

## Saída

- Código mais limpo, sem dead code
- Testes passando
- Commits de refatoração

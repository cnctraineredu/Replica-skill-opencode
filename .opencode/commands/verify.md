# Comando: /verify

Loop de verificação: testes, tipos, lint e build.

## Uso

```
/verify
```

## O que o comando faz

1. Roda os testes do projeto.
2. Verifica tipos (TypeScript `tsc --noEmit` ou equivalente).
3. Roda o linter (ESLint, etc.).
4. Roda o build de produção.
5. Reporta qualquer falha.

## Saída

- Relatório de verificação (pass/fail por etapa)
- Lista de falhas a corrigir (se houver)

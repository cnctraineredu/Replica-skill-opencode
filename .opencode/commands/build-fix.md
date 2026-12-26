# Comando: /build-fix

Corrige erros de build e compilação.

## Uso

```
/build-fix
```

## O que o comando faz

1. Reproduz o erro (roda build/teste/lint).
2. Lê a mensagem de erro e stack trace.
3. Identifica causa raiz.
4. Aplica correção mínima.
5. Re-executa para confirmar resolução.
6. Commit da correção.

## Saída

- Erro corrigido
- Build/teste/lint passando
- Commit realizado

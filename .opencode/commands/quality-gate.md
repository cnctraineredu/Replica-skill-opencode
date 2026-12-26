# Comando: /quality-gate

Porta de qualidade antes de merge/deploy.

## Uso

```
/quality-gate
```

## O que o comando faz

1. Verifica que todos os testes passam.
2. Verifica tipos e lint.
3. Verifica que não há secrets hardcoded.
4. Verifica que a documentação está atualizada.
5. Aprova ou bloqueia o merge/deploy.

## Saída

- Resultado da porta de qualidade (APROVADO / BLOQUEADO)
- Lista de itens pendentes (se bloqueado)

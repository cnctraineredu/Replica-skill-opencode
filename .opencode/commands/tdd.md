# Comando: /tdd

Executa o fluxo TDD completo (RED, GREEN, REFACTOR).

## Uso

```
/tdd
```

## O que o comando faz

1. **RED** — Escreve um teste que falhe. Captura evidência da falha.
2. **GREEN** — Implementa o mínimo para o teste passar. Captura evidência.
3. **REFACTOR** — Refatora mantendo os testes verdes. Captura evidência.
4. Repete para cada comportamento.

## Saída

- Testes escritos e passando
- Registro de evidências (checkpoint)
- Código refatorado

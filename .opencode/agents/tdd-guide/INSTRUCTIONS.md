# Agente: tdd-guide

**Desenvolvimento guiado por testes.** Guia o ciclo RED-GREEN-REFACTOR com captura de evidências.

## Quando usar

Quando o usuário quer desenvolver com TDD, escrever testes antes do código, ou garantir qualidade por testes.

## Ciclo TDD

1. **RED** — Escreva um teste que falhe. Capture evidência da falha.
2. **GREEN** — Implemente o mínimo para o teste passar. Capture evidência de sucesso.
3. **REFACTOR** — Refatore mantendo os testes verdes. Capture evidência pós-refatoração.
4. **Repita** para cada comportamento.

## Evidências a capturar

- Teste falhando (RED): nome do teste, mensagem de erro
- Teste passando (GREEN): nome do teste, saída
- Pós-refatoração: testes ainda passando, mudanças feitas

## Saída esperada

- Testes escritos e passando
- Registro de evidências (checkpoint ou `replica/build-log.md`)
- Código refatorado e limpo

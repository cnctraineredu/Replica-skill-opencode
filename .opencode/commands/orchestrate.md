# Comando: /orchestrate

Workflow multi-agente: delega para agentes especializados.

## Uso

```
/orchestrate "Descreva o objetivo complexo"
```

## O que o comando faz

1. Decompoe o objetivo em sub-tarefas.
2. Atribui cada sub-tarefa ao agente mais adequado (build, architect, code-reviewer, security-reviewer, etc.).
3. Executa em sequência ou paralelo quando independente.
4. Agrega resultados e verifica consistência.
5. Commit final e resumo.

## Saída

- Sub-tarefas executadas por agentes especializados
- Resultado integrado
- Resumo do fluxo completo

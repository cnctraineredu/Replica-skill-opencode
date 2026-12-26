# Comando: /skill-create

Gera novas skills a partir do histórico do git.

## Uso

```
/skill-create
```

## O que o comando faz

1. Analisa commits recentes para identificar padrões repetitivos.
2. Extrai o padrão em uma skill (skill.json + instructions.md).
3. Salva em `.opencode/skills/` ou `skills/`.
4. Registra a skill na configuração.

## Saída

- Nova skill criada e registrada

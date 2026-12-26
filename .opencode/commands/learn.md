# Comando: /learn

Extrai padrões de sessões anteriores em skills reutilizáveis.

## Uso

```
/learn
```

## O que o comando faz

1. Lê o histórico da sessão atual.
2. Identifica padrões repetitivos (como o usuário resolve problemas, fluxos comuns).
3. Extrai esses padrões em uma skill no formato OpenCode (skill.json + instructions.md).
4. Salva em `.opencode/skills/` ou `skills/`.

## Saída

- Nova skill criada e registrada
- Documentação da skill

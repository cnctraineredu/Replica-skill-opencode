# Comando: /setup-pm

Configura o gerenciador de pacotes do projeto.

## Uso

```
/setup-pm
```

## O que o comando faz

1. Detecta o gerenciador de pacotes (npm, yarn, pnpm, bun).
2. Verifica se o `package.json` existe.
3. Instala dependências se necessário.
4. Configura scripts comuns (build, test, lint).

## Saída

- Gerenciador de pacotes configurado
- Dependências instaladas

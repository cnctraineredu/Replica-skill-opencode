# Comando: /code-review

Revisa mudanças de código com checklist de qualidade.

## Uso

```
/code-review
```

## O que o comando faz

Aplica o checklist do agente `code-reviewer`:
- Funcionalidade atende ao requisito
- Testes escritos e passando
- Tipos corretos
- Lint aprovado
- Sem `console.log` deixado
- Sem secrets hardcoded
- Validação de entrada
- Autorização verificada
- Tratamento de erros
- Documentação atualizada

## Saída

- Lista de achados (aprovado / pendentes / bloqueantes)
- Sugestões de correção
- Aprovação ou reprovação

# Comando: /security

Revisão de segurança do código e da configuração.

## Uso

```
/security
```

## O que o comando faz

Aplica o checklist do agente `security-reviewer`:
- Secrets apenas em env vars
- `.env*` no `.gitignore`
- Validação de entrada em todas as rotas
- Autorização checada em leitura e gravação
- Rate limits em auth/cadastro/email
- Webhooks verificam assinatura
- Dependências auditadas

## Saída

- Relatório de segurança
- Itens de ação com prioridade
- Recomendação de deploy ou bloqueio

# Skill: security-review

Revisão de segurança do código e da configuração do projeto.

## Quando ativar

Antes de deploy, quando houver suspeita de vulnerabilidades, ou periodicamente como parte do CI.

## Checklist

- Secrets apenas em variáveis de ambiente (nunca no código)
- `.env*` no `.gitignore`
- Validação de entrada em todas as rotas (server-side)
- Autorização checada em toda leitura e gravação
- Rate limits em auth, cadastro e envios de email/SMS
- Webhooks verificam assinatura
- Uploads com limite de tamanho e tipo
- Nenhum dado do usuário em URLs ou logs
- Dependências auditadas

## Saída

- Relatório de segurança (aprovado / pendentes / críticos)
- Itens de ação com prioridade

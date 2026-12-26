# Skill: api-design

Design de API REST/GraphQL consistente e bem documentada.

## Quando ativar

Quando o usuário for criar ou modificar APIs do backend.

## Princípios

1. Uma tabela por fluxo (do recon map).
2. Cada rota: método, path, o que faz, quem chama, input, output.
3. Webhooks com verificação de assinatura e idempotência.
4. Nunca confie no cliente; valide no servidor.
5. Status lives no banco, atualizado por webhooks.

## Saída

- Especificação da API (rotas, schemas, exemplos)
- Documentação de endpoints

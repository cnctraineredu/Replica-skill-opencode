# Skill: e2e-testing

Testes end-to-end para fluxos críticos da aplicação.

## Quando ativar

Quando o usuário quer validar fluxos completos (ex: cadastro → login → pagamento → dashboard).

## Passos

1. Identifique fluxos críticos do recon map (F01, F02...).
2. Escreva specs para cada fluxo feliz e casos de exceção.
3. Configure o runner (Playwright, Cypress, etc.).
4. Rode os testes.
5. Reporte falhas com screenshot e steps to reproduce.

## Saída

- Specs de E2E escritas
- Relatório de pass/fail com evidências

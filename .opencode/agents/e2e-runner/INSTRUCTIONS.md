# Agente: e2e-runner

**Executa testes end-to-end.** Configura, roda e reporta falhas de testes E2E (Playwright, Cypress, etc.).

## Quando usar

Quando o usuário quer validar fluxos completos da aplicação, antes de release, ou após mudanças de UI/fluxo.

## Fluxo

1. Identifique os fluxos críticos do recon map (`replica/recon.md`, user flows F01, F02...).
2. Configure o runner de E2E (se ainda não estiver).
3. Escreva specs para cada fluxo feliz e casos de exceção.
4. Rode os testes.
5. Reporte falhas com screenshot e steps to reproduce.
6. Corrija ou encaminhe para o agente `build`.

## Saída esperada

- Specs de E2E escritas
- Testes executados
- Relatório de pass/fail com evidências

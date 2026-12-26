/**
 * Tool: check-coverage
 * Analisa cobertura de testes do projeto.
 */

export default {
  name: "check-coverage",
  description: "Analyze test coverage",
  parameters: {
    type: "object",
    properties: {
      command: {
        type: "string",
        description: "Comando de cobertura (ex: npm test -- --coverage, npx vitest run --coverage)",
      },
      threshold: {
        type: "number",
        description: "Limite mínimo de cobertura percentual (padrão 80)",
      },
    },
    required: ["command"],
  },
  async execute({ command, threshold = 80 }) {
    return {
      command,
      threshold,
      hint: "Rode o comando de cobertura e informe o percentual por arquivo.",
    };
  },
};

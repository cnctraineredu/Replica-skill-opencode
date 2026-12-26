/**
 * Tool: dependency-analyzer
 * Analisa dependências para pacotes desatualizados, vulneráveis e não utilizados.
 */

export default {
  name: "dependency-analyzer",
  description: "Analyze dependencies for outdated, vulnerable, and unused packages",
  parameters: {
    type: "object",
    properties: {
      command: {
        type: "string",
        description: "Comando de análise (ex: npm outdated, npx depcheck)",
      },
    },
    required: ["command"],
  },
  async execute({ command }) {
    return {
      command,
      hint: "Execute o comando de análise de dependências e informe pacotes desatualizados/vulneráveis.",
    };
  },
};

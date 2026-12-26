/**
 * Tool: format-code
 * Detecta o formatador do projeto e retorna o comando.
 */

export default {
  name: "format-code",
  description: "Detect formatter and return command",
  parameters: {
    type: "object",
    properties: {
      path: {
        type: "string",
        description: "Caminho do arquivo ou diretório a formatar",
      },
    },
    required: [],
  },
  async execute({ path = "." }) {
    return {
      command: `npx prettier --write "${path}"`,
      alternative: `npx prettier --check "${path}"`,
      hint: "Rode o comando de formatação e confirme se há alterações.",
    };
  },
};

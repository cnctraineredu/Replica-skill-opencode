/**
 * Tool: lint-check
 * Detecta o linter do projeto e retorna o comando.
 */

export default {
  name: "lint-check",
  description: "Detect linter and return command",
  parameters: {
    type: "object",
    properties: {
      path: {
        type: "string",
        description: "Caminho a ser lintado",
      },
    },
    required: [],
  },
  async execute({ path = "." }) {
    return {
      command: `npx eslint "${path}"`,
      alternative: `npx eslint --fix "${path}"`,
      hint: "Rode o linter e corrija os avisos encontrados.",
    };
  },
};

/**
 * Tool: git-summary
 * Gera resumo do git: branch, status e diff.
 */

export default {
  name: "git-summary",
  description: "Generate git summary with branch, status, and diff",
  parameters: {
    type: "object",
    properties: {
      includeDiff: {
        type: "boolean",
        description: "Incluir o diff completo no resumo",
        default: false,
      },
    },
    required: [],
  },
  async execute({ includeDiff = false }) {
    const cmds = ["git branch --show-current", "git status --short"];
    if (includeDiff) cmds.push("git diff --stat");
    return {
      commands: cmds,
      hint: "Execute os comandos git e informe o resumo da branch, status e diff.",
    };
  },
};

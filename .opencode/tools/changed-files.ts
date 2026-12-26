/**
 * Tool: changed-files
 * Lista arquivos alterados na sessão como uma árvore navegável.
 */

export default {
  name: "changed-files",
  description: "List files changed in session as a navigable tree",
  parameters: {
    type: "object",
    properties: {
      since: {
        type: "string",
        description: "Referência git (ex: HEAD~1, origem/main)",
      },
    },
    required: [],
  },
  async execute({ since }) {
    const cmd = since ? `git diff --name-only ${since}` : "git diff --name-only HEAD";
    return {
      command: cmd,
      hint: "Execute o comando e informe a lista de arquivos alterados.",
    };
  },
};

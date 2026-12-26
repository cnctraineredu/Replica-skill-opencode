/**
 * Tool: run-tests
 * Executa a suíte de testes do projeto com opções configuráveis.
 */

export default {
  name: "run-tests",
  description: "Run test suite with options",
  parameters: {
    type: "object",
    properties: {
      command: {
        type: "string",
        description: "Comando de teste (ex: npm test, npx jest, npx vitest)",
      },
      path: {
        type: "string",
        description: "Caminho específico de teste (opcional)",
      },
      watch: {
        type: "boolean",
        description: "Executar em modo watch",
      },
    },
    required: ["command"],
  },
  async execute({ command, path, watch }) {
    const cmd = path ? `${command} ${path}` : command;
    const fullCmd = watch ? `${cmd} --watch` : cmd;
    // O OpenCode executa via shell; aqui retornamos o comando para o host executar
    return {
      command: fullCmd,
      hint: "Execute este comando no terminal do projeto e informe o resultado.",
    };
  },
};

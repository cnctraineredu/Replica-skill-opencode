/**
 * Tool: security-audit
 * Escaneia vulnerabilidades de segurança no código e dependências.
 */

export default {
  name: "security-audit",
  description: "Security vulnerability scan",
  parameters: {
    type: "object",
    properties: {
      path: {
        type: "string",
        description: "Caminho a ser auditado (padrão: .)",
      },
      type: {
        type: "string",
        enum: ["deps", "code", "all"],
        description: "Tipo de auditoria: dependências, código ou ambas",
        default: "all",
      },
    },
    required: [],
  },
  async execute({ path = ".", type = "all" }) {
    const cmds = [];
    if (type === "deps" || type === "all") cmds.push(`npm audit --audit-level moderate --path ${path}`);
    if (type === "code" || type === "all") cmds.push(`npx eslint --config .eslintrc.security.js ${path}`);
    return {
      commands: cmds,
      hint: "Execute os comandos de auditoria e informe vulnerabilidades encontradas.",
    };
  },
};

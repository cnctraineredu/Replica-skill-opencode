/**
 * Hook: TypeScript
 * Evento: tool.execute.after
 * Propósito: Verifica erros de tipo após execução de ferramentas.
 */

export default {
  event: "tool.execute.after",
  async run({ toolName, toolInput, toolOutput }) {
    if (toolName !== "edit" && toolName !== "write") return;
    const path = toolInput?.path || "";
    if (!path.match(/\.(ts|tsx)$/)) return;
    console.log(`[ECC Hook:TypeScript] Verifique tipos: npx tsc --noEmit "${path}"`);
  },
};

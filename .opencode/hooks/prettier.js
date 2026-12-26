/**
 * Hook: Prettier
 * Evento: file.edited
 * Propósito: Auto-formata arquivos JS/TS após edição.
 */

export default {
  event: "file.edited",
  async run({ filePath, content }) {
    if (!filePath.match(/\.(js|ts|jsx|tsx|json|md)$/)) return;
    // Sugestão de formatação (não altera automaticamente para respeitar o usuário)
    console.log(`[ECC Hook:Prettier] Arquivo editado: ${filePath}. Rode: npx prettier --write "${filePath}"`);
  },
};

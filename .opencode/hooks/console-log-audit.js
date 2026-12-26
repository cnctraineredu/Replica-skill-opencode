/**
 * Hook: Console Log Audit
 * Evento: file.edited
 * Propósito: Avisa sobre console.log deixados no código.
 */

export default {
  event: "file.edited",
  async run({ filePath, content }) {
    if (!filePath.match(/\.(js|ts|jsx|tsx)$/)) return;
    if (content && /console\.(log|debug|info|warn|error)\(/.test(content)) {
      console.log(`[ECC Hook:ConsoleLog] Atenção: console.log encontrado em ${filePath}. Remova antes de commit.`);
    }
  },
};

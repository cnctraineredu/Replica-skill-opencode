/**
 * Hook: Git Push Reminder
 * Evento: tool.execute.before
 * Propósito: Lembra de revisar antes de push.
 */

export default {
  event: "tool.execute.before",
  async run({ toolName, toolInput }) {
    if (toolName === "bash" && toolInput?.command?.includes("git push")) {
      console.log("[ECC Hook:GitPushReminder] Lembrete: revise as mudanças antes de push (use /code-review e /security).");
    }
  },
};

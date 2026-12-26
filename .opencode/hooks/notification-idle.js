/**
 * Hook: Notification
 * Evento: session.idle
 * Propósito: Notificação de área de trabalho quando a sessão fica ociosa.
 */

export default {
  event: "session.idle",
  async run({ sessionId }) {
    console.log(`[ECC Hook:Notification] Sessão ${sessionId} ociosa. Verifique o progresso antes de sair.`);
  },
};

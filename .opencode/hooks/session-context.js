/**
 * Hook: Session Context
 * Evento: session.created
 * Propósito: Carrega contexto do projeto ao iniciar sessão.
 */

export default {
  event: "session.created",
  async run({ sessionId, workingDirectory }) {
    console.log(`[ECC Hook:SessionContext] Sessão ${sessionId} iniciada em ${workingDirectory}`);
    console.log("[ECC Hook:SessionContext] Comandos disponíveis: /plan, /tdd, /code-review, /security, /verify");
  },
};

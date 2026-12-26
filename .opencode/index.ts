/**
 * OpenCode ECC Plugin - entry point.
 *
 * OpenCode 2.x discovers plugins by scanning every root-level file in the
 * plugins directory. This barrel stays a distinct-id stub so the plugin id
 * is registered once.
 *
 * The real agent/command/skill wiring lives in .opencode/opencode.json and
 * is loaded by OpenCode natively from the instructions/agent/command arrays.
 */

export const id = "opencode-ecc";
export const name = "OpenCode ECC";
export const version = "1.0.0";

export function setup() {
  // No runtime registration needed: OpenCode reads .opencode/opencode.json
  // and the skills/agents/commands folders directly.
  return {
    id,
    name,
    version,
  };
}

export default {
  id,
  name,
  version,
  setup,
};

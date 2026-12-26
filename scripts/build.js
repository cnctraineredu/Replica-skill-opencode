/**
 * Build script para o plugin OpenCode ECC.
 * OpenCode 2.x carrega TS nativamente, então este script
 * apenas valida a estrutura e prepara o pacote para publicação.
 */

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const opencodeDir = path.join(root, ".opencode");

function checkFile(file) {
  const full = path.join(opencodeDir, file);
  if (!fs.existsSync(full)) {
    console.error(`ERRO: arquivo obrigatório não encontrado: ${file}`);
    process.exit(1);
  }
  console.log(`OK: ${file}`);
}

// Arquivos obrigatórios
const required = [
  "opencode.json",
  "index.ts",
  "package.json",
  "README.md",
];

console.log("Validando estrutura do OpenCode ECC...\n");
required.forEach(checkFile);

// Verifica agentes
const agentsDir = path.join(opencodeDir, "agents");
if (fs.existsSync(agentsDir)) {
  const agents = fs.readdirSync(agentsDir);
  console.log(`\nAgentes encontrados: ${agents.length}`);
  agents.forEach((a) => console.log(`  - ${a}`));
}

// Verifica comandos
const commandsDir = path.join(opencodeDir, "commands");
if (fs.existsSync(commandsDir)) {
  const commands = fs.readdirSync(commandsDir);
  console.log(`\nComandos encontrados: ${commands.length}`);
  commands.forEach((c) => console.log(`  - ${c}`));
}

// Verifica skills
const skillsDir = path.join(opencodeDir, "skills");
if (fs.existsSync(skillsDir)) {
  const skills = fs.readdirSync(skillsDir);
  console.log(`\nSkills ECC encontradas: ${skills.length}`);
  skills.forEach((s) => console.log(`  - ${s}`));
}

console.log("\nEstrutura válida. Pronto para uso com OpenCode.");

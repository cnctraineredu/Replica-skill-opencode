# OpenCode ECC Plugin

Sistema de agentes no estilo ECC para o OpenCode: agentes especializados,
comandos slash, skills, hooks, ferramentas customizadas, memória e segurança.

## O que está aqui

| Componente | O que faz |
|------------|-----------|
| `agents/` | 26 agentes especializados (build, planner, architect, review, security, TDD, etc.) |
| `commands/` | 26 comandos slash (`/plan`, `/tdd`, `/code-review`, `/security`, etc.) |
| `skills/` | Skills reutilizáveis (TDD, revisão de segurança, compactação estratégica, verificação, API design, E2E) |
| `hooks/` | Automação em eventos do OpenCode (formatação, typecheck, notificações, etc.) |
| `tools/` | Ferramentas customizadas (run-tests, check-coverage, security-audit, git-summary, etc.) |
| `opencode.json` | Configuração que liga agentes, comandos, instruções e skills |

## Instalação

### Opção 1: Direto no repositório (recomendado)

Clone e rode o OpenCode dentro da pasta:

```bash
git clone https://github.com/cnctraineredu/Replica-skill-opencode.git
cd Replica-skill-opencode
opencode
```

OpenCode carrega automaticamente `.opencode/opencode.json` e as skills em `.opencode/skills/`.

### Opção 2: Por projeto (copiar só o necessário)

```bash
# Na raiz do seu projeto
mkdir -p .opencode
cp -r /caminho/para/Replica-skill-opencode/.opencode/* .opencode/
```

### Opção 3: Global (disponível em todos os projetos)

```bash
# Windows (PowerShell)
Copy-Item -Path ".opencode" -Destination "$env:USERPROFILE\.config\opencode\" -Recurse -Force

# Linux/macOS
cp -r .opencode ~/.config/opencode/
```

## Uso rápido

```bash
/plan "Adicionar cadastro de usuários"
/tdd
/code-review
/security
/build-fix
```

## Licença

MIT

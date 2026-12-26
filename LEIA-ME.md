# OpenCode ECC — Replica Skill Pack (Português)

Sistema de agentes no estilo **ECC** para o OpenCode: agentes, comandos slash, skills, hooks, ferramentas customizadas, verificação e segurança.

> **Clean-room always.** Reconstrói funcionalidade e padrões UX, nunca código, assets, copy ou APIs privadas do original.

---

## 📦 O que está incluído

| Componente | Qtd | O que faz |
|------------|-----|-----------|
| Agentes | 12 | build, planner, architect, code-reviewer, security-reviewer, tdd-guide, build-error-resolver, e2e-runner, doc-updater, refactor-cleaner, loop-operator, harness-optimizer |
| Comandos | 27 | /plan, /tdd, /code-review, /security, /build-fix, /e2e, /refactor-clean, /orchestrate, /learn, /checkpoint, /verify, /eval, /update-docs, /test-coverage, /skill-create, /instinct-*, /evolve, /promote, /projects, /quality-gate, /harness-audit, /setup-pm, /go-review, /rust-review, /model-route, /loop-start, /loop-status |
| Skills ECC | 6 | tdd-workflow, security-review, strategic-compact, verification-loop, api-design, e2e-testing |
| Skills Replica | 12 | replica-recon → architect → design → build → backend → test → diff → entrepreneur → brand → launch → deploy |
| Hooks | 6 | prettier, typescript-check, console-log-audit, session-context, notification-idle, git-push-reminder |
| Ferramentas | 8 | run-tests, check-coverage, security-audit, format-code, lint-check, git-summary, changed-files, dependency-analyzer |

---

## 📦 Instalação

### Opção 1: Direto no repositório (recomendado)

```bash
git clone https://github.com/cnctraineredu/Replica-skill-opencode.git
cd Replica-skill-opencode
opencode
```

O OpenCode carrega automaticamente `.opencode/opencode.json` e as skills.

### Opção 2: Por projeto (isolado)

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

### Usando os instaladores

```bash
# Windows
powershell -ExecutionPolicy Bypass -File scripts/install.ps1

# Linux/macOS
bash scripts/install.sh
```

---

## ✅ Verificação

Reinicie o OpenCode (ou `Ctrl+R` no TUI) e teste:

```
/plan "qualquer coisa"
```

Deve mostrar a descrição do comando. Se aparecer "Command not found", verifique se `.opencode/opencode.json` está no lugar certo.

---

## 🚀 Fluxo completo (Replica Skill Pack)

Execute **em ordem** — cada skill lê o que a anterior escreveu em `replica/`:

```mermaid
recon → architect → design → build → backend → test → diff → entrepreneur → brand → launch → deploy
```

### 1. Reconhecimento — `/replica-recon`

```bash
/replica-recon "clone o Calendly"
# ou com URL:
/replica-recon "https://calendly.com"
```

**Saída:** `replica/recon.md`, `replica/features.csv`, `replica/screens/`

### 2. Arquitetura — `/replica-architect`

**Lê:** `recon.md`, `features.csv`  
**Saída:** `replica/architecture.md`, `replica/schema.sql`

### 3. Design System — `/replica-design`

**Saída:** `replica/design/tokens.json`, `tokens.css`, `components.md`

### 4. Build — `/replica-build`

**Saída:** Telas construídas, `replica/build-log.md`, `replica/clone-screens/`

### 5. Backend — `/replica-backend`

**Saída:** Migrations, auth, Stripe, email, jobs, `replica/backend.md`

### 6. Testes — `/replica-test`

**Saída:** `test-plan.md`, bugs, specs em `e2e/`

### 7. Diff/Parity — `/replica-diff`

**Saída:** `parity.md`, diff images, top 5 gaps

### 8. Empreendedor — `/replica-entrepreneur`

**Saída:** `feedback.md`, `fixes.md`, novas rows em `features.csv`

### 9. Marca — `/replica-brand`

**Saída:** `brand.md`, `brand.json`, tokens atualizados, sweep limpo

### 10. Launch — `/replica-launch`

**Saída:** `landing.md`, `pricing.md`, `listing.json`, `launch-plan.md`

### 11. Deploy — `/replica-deploy`

**Saída:** `deploy.md` com checklist, DNS, live URL

---

## 🛠 Scripts Python incluídos

| Script | Skill | Função |
|--------|-------|--------|
| `contrast.py` | replica-design | WCAG AA check nos tokens de cor |
| `parity.py` | replica-diff | Feature parity score |
| `imgdiff.py` | replica-diff | Layout diff PNG (ignora cor) |
| `reviews.py` | replica-entrepreneur | Rank de reviews por tema |
| `sweep.py` | replica-brand | Busca nome/domínio/cores do original |
| `listing.py` | replica-launch | Lint App Store / Google Play |

---

## ⚖️ Regras de Ouro (Clean Room)

1. Fontes públicas + sua conta apenas. Nunca logue em conta alheia.
2. Leitura, não scraping. Velocidade humana.
3. Nenhum código fonte, nenhuma API privada do original.
4. Cheque os termos de uso.
5. Screenshots são referência, nunca vão pro clone.
6. Suas palavras. Labels, empty states, emails — tudo escrito do zero.
7. Tokens only. Zero hex/pixels hardcoded nos componentes.
8. Rebrand antes de launch. `sweep.py` deve sair limpo.
9. Nome do original NUNCA no seu nome, listing, keywords, ads.
10. Nenhuma prova falsa.

---

## 📄 Licença

MIT — mesmo do [original](https://github.com/Jakeschincariol/replica-skill).

Adaptado para OpenCode com inspiração no [ECC](https://github.com/affaan-m/ECC).

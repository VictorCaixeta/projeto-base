# Origem das skills

Cópias revisadas. Para atualizar: copiar de novo do upstream, revisar o diff (scripts principalmente) e atualizar esta tabela.

| Conjunto | Upstream | Commit | Licença |
|---|---|---|---|
| 26 skills + comandos + agentes | github.com/addyosmani/agent-skills | e997ac5 | MIT |
| 14 skills (grilling, grill-with-docs, domain-modeling, diagnosing-bugs, teach, wait-what, handoff, wizard, prototype, research, retro, improve-codebase-architecture, codebase-design, writing-for-agents) | github.com/mattpocock/skills | 1fffdf0 | MIT |
| unslop | github.com/heydamir/unslop | 620163e | CC BY 4.0 (citar Damir Sokolovsky) |
| Prompts (`docs/prompts/`) | github.com/soumatheusgomes/vibe-coding-toolkit | 7ef68dd | MIT |
| visual-ios (`catalogo/skills/visual/`) | github.com/VictorCaixeta/visual-ios | da0a0ad | MIT |
| liquid-glass (`catalogo/skills/visual/`) | github.com/bilalgursen/liquid-glass | eb79ea7 | MIT |
| Catálogo (`catalogo/skills/`) | vercel-labs/agent-skills, vercel/next.js/skills, supabase/agent-skills | 5a37a63, 4b97b5e4, c9be0e9 | MIT |

Ajustes locais: comandos sem o prefixo `agent-skills:`; `/review` renomeado para `/revisar` (evita conflito com o comando nativo); checklists compartilhados copiados para `references/shared/` de cada skill que os cita.

Ajustes de 2026-12: `debugging-and-error-recovery` (Addy) substituída por `diagnosing-bugs` (Matt) — referências atualizadas; `interview-me` deixou de responder a "grill me" (agora é o `grilling`); ADRs em `docs/adr/` (convenção do `domain-modeling`). Skills do Matt sem a pasta `agents/` (configuração do Codex).

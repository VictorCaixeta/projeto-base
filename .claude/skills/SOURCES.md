# Origem das skills

Cópias revisadas. Para atualizar: copiar de novo do upstream, revisar o diff (scripts principalmente) e atualizar esta tabela.

| Conjunto | Upstream | Commit | Licença |
|---|---|---|---|
| 26 skills + comandos + agentes | github.com/addyosmani/agent-skills | e997ac5 | MIT |
| unslop | github.com/heydamir/unslop | 620163e | CC BY 4.0 (citar Damir Sokolovsky) |
| Prompts (`docs/prompts/`) | github.com/soumatheusgomes/vibe-coding-toolkit | 7ef68dd | MIT |
| visual-ios (`catalogo/skills/visual/`) | github.com/VictorCaixeta/visual-ios | 75a00b0 | MIT |
| Catálogo (`catalogo/skills/`) | vercel-labs/agent-skills, vercel/next.js/skills, supabase/agent-skills | 5a37a63, 4b97b5e4, c9be0e9 | MIT |

Ajustes locais: comandos sem o prefixo `agent-skills:`; `/review` renomeado para `/revisar` (evita conflito com o comando nativo); checklists compartilhados copiados para `references/shared/` de cada skill que os cita.

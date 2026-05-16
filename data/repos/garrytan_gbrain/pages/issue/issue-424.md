---
title: >-
  [Bug] Link extractor silently ignores cross-references in custom schema
  directories
type: issue
slug: issue-424
createdAt: '2026-04-25T18:31:55Z'
number: 424
state: closed
labels: []
author: Sihui
assignees: []
comments: 1
created_at: '2026-04-25T18:31:55Z'
closed_at: '2026-05-10T03:35:47Z'
url: 'https://github.com/garrytan/gbrain/issues/424'
---
# [Bug] Link extractor silently ignores cross-references in custom schema directories

**State**: closed | **Labels**: none
**Author**: Sihui | **Comments**: 1

**What happened?**

The link extractor in `src/core/link-extraction.ts` uses a hardcoded directory whitelist (`DIR_PATTERN`) to identify entity references in markdown links, wikilinks, and bare slug references (`link-extraction.ts:47`):

```typescript
const DIR_PATTERN = '(?:people|companies|meetings|concepts|deal|civic|project|projects|source|media|yc|tech|finance|personal|openclaw|entities)';
```

For projects with schema directories not on this whitelist, the auto-link extraction (which `brain-ops/SKILL.md` Phase 2.5 documents as firing on every `put_page` to "automatically extract entity references and write them to the graph") **silently does nothing** — no error, no warning, no entry in `unresolved`. The `auto_links: { created: N }` response in put_page looks successful even when N is 0% (or undercounts the real reference count by 70%+).

In a brain with 5 custom schema directories not on the whitelist, only ~30% of valid cross-references were extracted on initial run. The other ~70% were silent drops — discovered only when running `gbrain backlinks <slug>` and getting `[]` for pages that visibly link to the slug.

`gbrain doctor` does flag `Entity link coverage 0%`, but that points at filesystem-walk extraction, not the deeper "your dirs aren't on the whitelist" cause. The auto-link contract on `put_page` reports success with no indication of the gap.

**What did you expect?**

Either:

(a) Auto-link to recognize any reasonable target directory by default, OR
(b) `DIR_PATTERN` to be configurable per-project (e.g., `gbrain config set link_extraction_dirs "system-design,principles,..."`), OR
(c) At minimum, the `put_page` response surface ignored references somewhere observable (e.g., `auto_links.ignored: [{slug: "...", reason: "dir-not-in-whitelist"}]`) so users see the gap instead of a silent miss.

The current whitelist already mixes "canonical gbrain dirs" with project-specific extensions (`tech`, `finance`, `personal`, `openclaw`, `entities`) — implying that supporting non-canonical schemas isn't categorically out of scope, just not currently extensible without forking.

**Steps to reproduce**

1. Init brain: `gbrain init --pglite` (or any engine).
2. Create a page in a directory that's NOT on the canonical whitelist, e.g. `system-design/foo`:

   ```bash
   echo '---' > /tmp/foo.md
   echo 'title: Foo' >> /tmp/foo.md
   echo 'type: concept' >> /tmp/foo.md
   echo '---' >> /tmp/foo.md
   echo '# Foo' >> /tmp/foo.md
   echo 'See [bar](system-design/bar) for context.' >> /tmp/foo.md

   gbrain put system-design/foo --content "$(cat /tmp/foo.md)"
   ```

3. Create the target page so the link could resolve:

   ```bash
   gbrain put system-design/bar --content $'---\ntitle: Bar\ntype: concept\n---\nBar content.'
   ```

4. Run extraction:

   ```bash
   gbrain extract links --source db
   gbrain backlinks system-design/bar
   ```

5. Observe:
   - Expected: `system-design/bar` shows one inbound link from `system-design/foo`.
   - Actual: empty backlinks. The reference is in the page body but was silently dropped because `system-design/` isn't on `DIR_PATTERN`.
   - The extract summary says `Links: created N from M pages` with no indication of the dropped references.

**Environment**

- gbrain version: `0.20.4`
- OS: macOS 26.3 (arm64) — but the bug is engine- and platform-independent
- Bun version: `1.3.13`
- Database: self-hosted Postgres (postgresql@17 via Homebrew, port 5433, pgvector 0.8.2). Also reproduced on PGLite — the bug lives in the regex layer, not in the engine.

**`gbrain doctor --json` output**

```json
{
  "schema_version": 2,
  "status": "warnings",
  "health_score": 85,
  "checks": [
    {
      "name": "resolver_health",
      "status": "warn",
      "message": "7 issue(s): 0 error(s), 7 warning(s)"
    },
    {"name": "skill_conformance", "status": "ok", "message": "29/29 skills pass"},
    {"name": "connection", "status": "ok", "message": "Connected, 522 pages"},
    {"name": "pgvector", "status": "ok", "message": "Extension installed"},
    {"name": "rls", "status": "ok", "message": "RLS enabled on 23/23 public tables"},
    {"name": "schema_version", "status": "ok", "message": "Version 24 (latest: 24)"},
    {"name": "embeddings", "status": "ok", "message": "100% coverage, 3 missing"},
    {"name": "graph_coverage", "status": "warn", "message": "Entity link coverage 0%, timeline 0%. Run: gbrain link-extract && gbrain timeline-extract"},
    {"name": "brain_score", "status": "warn", "message": "Brain score 49/100 (embed 35/35, links 4/25, timeline 0/15, orphans 0/15, dead-links 10/10)"},
    {"name": "integrity", "status": "ok", "message": "Sampled 500 pages; 2 external link(s) (no bare tweets)."},
    {"name": "jsonb_integrity", "status": "ok", "message": "All JSONB columns store objects/arrays"},
    {"name": "markdown_body_completeness", "status": "ok", "message": "No truncated bodies detected"},
    {"name": "queue_health", "status": "ok", "message": "No stalled-forever jobs; no queue over depth 10."}
  ]
}
```

(The `graph_coverage` warning above is one symptom of this issue — entity link coverage 0% even after running `extract links --source db`, because the references in custom-schema-dir pages were silently dropped.)

---

**Proposed fix**

Read the whitelist from config at runtime, falling back to the canonical default:

```typescript
async function getDirPattern(engine: BrainEngine): Promise<string> {
  const userDirs = await engine.getConfig('link_extraction_dirs');
  const canonical = ['people', 'companies', 'meetings', 'concepts', 'deal',
                     'civic', 'project', 'projects', 'source', 'media', 'yc'];
  const extra = userDirs ? userDirs.split(',').map(s => s.trim()).filter(Boolean) : [];
  const all = [...new Set([...canonical, ...extra])];
  return `(?:${all.join('|')})`;
}
```

Then `extractEntityRefs`, `extractPageLinks`, and the wikilink/qualified-wikilink regexes get the pattern as a parameter or via async lookup.

User flow becomes:

```bash
gbrain config set link_extraction_dirs "system-design,principles,ideas,topics,inbox"
gbrain extract links --source db   # picks up the custom dirs
```

**Alternative considered**

Drop `DIR_PATTERN` entirely from the link extractor (accept any `[name](dir/slug)` reference where `dir/slug` resolves to an existing page in the brain).

- Pro: zero config, no whitelist drift.
- Con: more aggressive — would catch links to any directory shape, including ones the user didn't intend as entity references (e.g. `[design doc](docs/designs/foo.md)`).

The config-based approach is safer because it keeps "what counts as a brain page reference" a deliberate user choice.

**Workaround in use**

1. Patched `~/gbrain/src/core/link-extraction.ts:47` locally to add the project's schema dirs.
2. Wrote a `post-upgrade.sh` script that re-applies the patch idempotently after every `gbrain upgrade` (since `git pull` reverts the patch).

This works but it's clearly the wrong shape — every project with a custom schema will do the same fork-and-patch dance.

**Happy to send a PR**

If the proposed approach (config-driven `DIR_PATTERN` with canonical fallback) sounds right, I can put up a PR. Want to confirm the config key name (`link_extraction_dirs`?) and whether you'd prefer the lookup to be sync-cached (loaded once at startup) or async-resolved per call.

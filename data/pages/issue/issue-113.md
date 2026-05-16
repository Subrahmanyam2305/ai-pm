---
title: 'Feature: Digital Legacy & Encrypted Access Control'
type: issue
slug: issue-113
createdAt: '2026-04-14T11:15:33Z'
number: 113
state: open
labels: []
author: garagon
assignees: []
comments: 0
created_at: '2026-04-14T11:15:33Z'
url: 'https://github.com/garrytan/gbrain/issues/113'
---
# Feature: Digital Legacy & Encrypted Access Control

**State**: open | **Labels**: none
**Author**: garagon | **Comments**: 0

## What a brain holds

gbrain is not a file store. It's structured thinking: connections between ideas, reasoning patterns, context accumulated over time that only makes sense because someone organized it a certain way. The links between pages carry meaning. The tags represent a personal taxonomy. The timeline records how understanding evolved. The graph of backlinks maps how one concept relates to another in the owner's mental model.

This is different from a folder of documents. A folder can be copied and read by anyone. A brain has implicit context that only the owner fully understands, knowledge embedded in the organization itself, and private thoughts written to think through problems, not to share.

When the owner dies or becomes unavailable, the brain dies with them. If the database is local, it disappears when the disk is formatted. If it's hosted, it stays tied to an account nobody else controls. Either way, there is no mechanism for someone else to inherit it, and no way for the owner to decide in advance what should survive and what should not.

A book can be inherited. A diary can be read. But a second brain sits in a gap: it contains both knowledge worth preserving and thoughts meant to stay private. Today gbrain treats all content the same. The owner cannot say "this page is for my heirs" or "this page dies with me."

## The problem

Access is binary. You have the token and see everything, or you don't have it and see nothing.

There is no owner in the schema. No way to designate heirs. No lifecycle policy. The `access_tokens` table has a `scopes` column (`TEXT[]`) but nothing in the codebase validates it. Every token grants access to all 30+ operations. The `--readonly` flag exists but applies server-wide, not per-token or per-page.

Content is stored in plain text. The page body, timeline, search chunks, and raw data are all readable by anyone with access to the database or its credentials. A `visibility` flag in the database would only be application-layer access control. It can be bypassed by anyone who reaches the storage directly: stolen laptop, compromised Supabase account, leaked backup. Changing a database field should not be enough to read private content. The protection needs to be cryptographic.

## Threat model

Without encryption, access control is a permission check that lives in the application layer and can be bypassed at the storage layer:

| Scenario | Today | With encryption |
|---|---|---|
| Stolen laptop | Database readable, full brain exposed | Ciphertext without the passphrase |
| Compromised Supabase | All tables readable via SQL | Content columns are ciphertext |
| Malicious heir flips visibility flags | Private pages become readable | Still encrypted with owner_key, flag change does nothing |
| Stolen admin token | Full MCP access | Can list slugs and titles but body is ciphertext |
| Leaked database backup | Complete brain dump in plain text | Dump of ciphertext + metadata |

## Proposal

### 1. Scope enforcement

The infrastructure already exists. `access_tokens` has `scopes TEXT[]`, operations have `mutating: boolean`, and the CLI (`src/commands/auth.ts`) can create, list, and revoke tokens. The missing piece is validation.

Three scope levels:
- `read`: get_page, search, list_pages, get_tags, traverse_graph, get_timeline
- `write`: put_page, delete_page, add_tag, add_link, file_upload
- `admin`: auth create/revoke, export, config

Enforcement in the MCP server dispatch, where tool calls are routed to operation handlers:

```typescript
function authorizeOp(token: AccessToken, op: Operation): boolean {
  if (!token.scopes || token.scopes.length === 0) return true;
  const requiredScope = op.mutating ? 'write' : 'read';
  return token.scopes.includes(requiredScope) || token.scopes.includes('admin');
}
```

Tokens without scopes keep working as today (full access). New tokens can be scoped: `gbrain auth create "dashboard" --scope read`.

The `mcp_request_log` table already has columns for `token_name`, `operation`, `latency_ms`, `status`, and `created_at` but nothing writes to it. Logging should be wired up at the same enforcement point. The `last_used_at` column in `access_tokens` should be updated on each request. Both are needed later for inactivity detection.

### 2. Page-level encryption at rest

Each page gets a visibility level in its frontmatter:

```yaml
---
title: Deal Flow Notes
visibility: private
---
```

Three levels:
- `private`: body encrypted with the owner's key. Only the owner can decrypt. This is the default.
- `heir`: body encrypted with a shared key that designated heirs hold. Owner and heirs can decrypt.
- `public`: stored in plain text. Anyone with a read-scoped token can access.

**What gets encrypted:**
- `pages.compiled_truth` (the main markdown content)
- `pages.timeline` (the timeline text)
- `content_chunks.chunk_text` (the chunked segments used for vector search)
- `raw_data.data` (sidecar JSONB from external sources)

**What stays in plain text:**
- `pages.slug` (needed for lookups)
- `pages.title` (needed for listing pages; the owner accepts that titles are visible metadata)
- `pages.type` (needed for filtering)
- `pages.frontmatter` (needed for visibility filtering, type/tag metadata)

**Key management:**

The owner sets a passphrase at setup (`gbrain init` or `gbrain config set-passphrase`). The passphrase is never stored. The key is derived using PBKDF2-SHA256 with 100,000 iterations and a random salt, matching the existing pattern in `src/commands/publish.ts`. On `gbrain serve` startup, the owner enters the passphrase and the derived key is held in process memory for the session. A `gbrain unlock` command allows unlocking mid-session.

For heirs: when the owner runs `gbrain config add-heir`, a separate heir_key is generated. The owner provides a passphrase for the heir (communicated out of band). The heir_key is derived from that passphrase the same way. Pages marked `visibility: heir` are encrypted with the heir_key. The heir enters their passphrase when connecting.

Encryption uses AES-256-GCM with a random 96-bit IV per page write, same as `publish.ts` already does. The salt, IV, and ciphertext are stored in the column as a structured wrapper. The 16-byte GCM auth tag prevents tampering.

**On cryptographic choices:**

This proposal uses the primitives gbrain already has (AES-256-GCM, PBKDF2-SHA256 100k iterations). These are solid and widely audited, but they represent a baseline, not the ceiling. Stronger options exist:

- **Key derivation:** Argon2id is the current recommendation (winner of the Password Hashing Competition). It's memory-hard, which makes brute-force attacks significantly more expensive than PBKDF2. The tradeoff is that Argon2 has less universal runtime support, particularly in WASM environments like PGLite.
- **Searchable encryption:** Schemes like CipherSweet or order-preserving encryption allow querying encrypted data without decrypting it. They weaken the encryption guarantees but would remove the "no search without key" limitation.
- **Key escrow / threshold schemes:** Shamir's Secret Sharing could split the heir key across multiple heirs, requiring N-of-M to reconstruct. This prevents any single heir from accessing content alone.
- **Hardware-backed keys:** Integration with platform keystores (macOS Keychain, TPM) would protect the owner key from memory dumps.

Starting with PBKDF2 + AES-256-GCM gives gbrain a real encryption layer with zero new dependencies, using code that already exists in the codebase. The door stays open to upgrade the primitives later without changing the architecture.

**Impact on search:**

This is the real tradeoff. gbrain search works two ways today:

1. **Keyword search** uses a `search_vector` tsvector column built by a Postgres trigger from plaintext `compiled_truth` and `timeline`. If those columns contain ciphertext, the trigger produces a useless tsvector.

2. **Vector search** uses OpenAI embeddings of `chunk_text` stored in `content_chunks.embedding` with an HNSW index. Embeddings cannot be generated from ciphertext.

For encrypted pages, both search methods only work when the key is active in the session. The application layer decrypts the content, builds the tsvector, and generates embeddings at write time while the key is in memory. When the owner is not in session (key not loaded), encrypted pages are not searchable. A read-only token without the passphrase can search public pages only.

This is a real limitation. But if search worked without the key, the search index itself would be a plaintext copy of the content. The content would not be protected. Accepting this tradeoff is the correct choice.

For PGLite (single-connection, single-user), this works naturally: the owner is always the one running the process, so the key is always active during use. For Postgres with remote MCP, the key lives in the MCP server's memory for the duration of the `gbrain serve` session.

### 3. Owner, heir & legacy policy

The brain needs to know who owns it and who should receive it.

```sql
CREATE TABLE IF NOT EXISTS brain_config (
  key   TEXT PRIMARY KEY,
  value JSONB NOT NULL
);
```

```bash
gbrain config set-owner --name "..." --email "..."
gbrain config add-heir --name "..." --email "..." --scope read
gbrain config set-legacy --trigger inactivity --days 90 --action transfer
```

When designating an heir, gbrain creates a read-scoped token for the heir and generates the heir_key from the heir passphrase. The heir receives:
- A read-scoped token (for MCP access)
- A passphrase (for decrypting `heir` pages, communicated by the owner out of band)

The owner can revoke an heir at any time (`gbrain config remove-heir`), which revokes their token and re-encrypts `heir` pages with a new key for remaining heirs.

The legacy policy is stored in `brain_config` and defines what happens when the dead man's switch fires.

### 4. Dead man's switch

The `mcp_request_log` table already tracks timestamps per request and `access_tokens.last_used_at` exists in the schema. These provide the data for inactivity detection.

Activation mechanisms (not mutually exclusive):
- **Inactivity timeout**: no owner interaction in X days (configurable, checked against `last_used_at` on the owner's tokens). A background check on `gbrain serve` startup or a cron evaluates the condition.
- **Periodic confirmation**: gbrain sends a notification (email via configured SMTP or webhook) asking the owner to confirm activity. No response after a grace period activates the plan.
- **Manual activation**: an heir requests access through a CLI command. A configurable grace period (default 30 days) gives the owner time to deny before activation.

Actions when triggered:
- `transfer`: heir tokens are activated. Heirs can connect and decrypt `heir` pages with their passphrase.
- `export`: automatic export of `heir` + `public` pages, encrypted with the heir's passphrase, delivered to the heir's configured email.
- `publish`: pages marked `public` are exported as plain text HTML using the existing publish flow in `src/commands/publish.ts`.
- `delete`: pages marked `private` are permanently deleted. The owner_key passphrase was never shared. This content was meant to die with the owner.
- `lock`: brain becomes permanently read-only. No further writes accepted. The brain becomes an archive.

## What already exists in the codebase

| Component | Location | Status |
|---|---|---|
| `scopes TEXT[]` column | `access_tokens` table | Exists, never validated |
| `mutating` flag on operations | `src/core/operations.ts` | Exists, used only for `--readonly` |
| `--readonly` server mode | `src/mcp/server.ts` | Working, server-wide only |
| AES-256-GCM encryption | `src/commands/publish.ts` | Working, publish-only |
| PBKDF2 key derivation (100k rounds) | `src/commands/publish.ts` | Working |
| Token create/list/revoke CLI | `src/commands/auth.ts` | Working |
| Token hash storage (SHA-256) | `src/commands/auth.ts` | Working |
| `mcp_request_log` table | `schema.sql` | Exists, nothing writes to it |
| `last_used_at` column | `access_tokens` table | Exists, never updated |
| Export to markdown | `src/commands/export.ts` | Working |
| Content stripping for publish | `src/commands/publish.ts` | Working |
| Hybrid search (keyword + vector + RRF) | `src/core/search/hybrid.ts` | Working, plaintext only |

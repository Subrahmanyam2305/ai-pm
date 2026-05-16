---
title: Add schema pack support
type: issue
slug: issue-587
createdAt: '2026-05-03T15:09:20Z'
number: 587
state: open
labels:
  - enhancement
author: pors
assignees: []
comments: 0
created_at: '2026-05-03T15:09:20Z'
url: 'https://github.com/garrytan/gbrain/issues/587'
---
# Add schema pack support

**State**: open | **Labels**: enhancement
**Author**: pors | **Comments**: 0

**What problem does this solve?**

Currently, the schema for pages is hard coded: `export type PageType = 'person' | 'company' | 'deal' | 'yc' | 'civic' | 'project' | 'concept' | 'source' | 'media' | 'writing' | 'analysis' | 'guide' | 'hardware' | 'architecture' | 'meeting' | 'note' | 'email' | 'slack' | 'calendar-event' | 'code';`

GBrain can be made useful for many other use cases, other than an "executive assistant", but this schema (and other use-case-specific code) prevents that.

**What does the solution look like?**

See below (created by my agent after we discussed it).

**Alternatives considered**

Using hard-coded types as is, but interpreting them as something else. It sort of works, but it is hacky and probably not possible for other use cases, like hardcore science agent memories.

**Detailed analysis/proposal**

Make GBrain a **schema-pack driven brain engine**, not a fixed personal-CRM ontology.

GBrain’s database is already flexible because `pages.type` is `TEXT`, `frontmatter` is JSONB, and links are typed strings. The rigidity is mostly in TypeScript, extractors, docs, and defaults. The next step is to let users define a domain schema without forking core code.

**Concrete Proposal**

Make page types configurable via a repo-local schema file, for example:

```yaml
schema:
  page_types:
    - id: paper
      directory: entities/
      title: Paper
      aliases: [publication, preprint]
    - id: claim
      directory: concepts/
    - id: method
      directory: concepts/
    - id: dataset
      directory: entities/
    - id: research_update
      directory: reports/

  relationship_types:
    - id: supports
      from: paper
      to: claim
    - id: weakens
      from: paper
      to: claim
    - id: introduces
      from: paper
      to: method
    - id: evaluates_on
      from: paper
      to: dataset

  frontmatter_links:
    - page_type: paper
      field: supports
      to: concept
      relationship: supports
    - page_type: paper
      field: benchmarks
      to: entity
      relationship: evaluates_on

  search_boosts:
    concepts/: 1.3
    entities/: 1.2
    reports/: 1.1
    sources/: 0.6
```

Then core GBrain can ship a default `personal-ops` schema pack containing the current `person/company/deal/meeting` ontology, but other users can install or define schema packs like:

- `research-state`
- `legal-case`
- `sales-crm`
- `health-record`
- `product-feedback`
- `hiring-pipeline`
- `investment-memo`
- `lab-notebook`
- `policy-intelligence`
- `software-architecture`

**Specific Hardcoded Spots To Generalize**

The main issue is not only:

```ts
export type PageType = 'person' | 'company' | ...
```

It is also the surrounding assumptions:

- `PageType` should become `string` or a generated union from config.
- `inferType()` should read directory/type mappings from schema config.
- `DIR_PATTERN` in link extraction should come from configured directories.
- `FRONTMATTER_LINK_MAP` should be loaded from schema config.
- `inferLinkType()` should support configurable relationship inference rules, with the existing person/company regexes as defaults.
- Search boosts should come from config, not fixed prefixes like `people/`, `companies/`, `meetings/`.
- Filing rules should be machine-readable and consumed consistently, not only markdown skill guidance.
- CLI/MCP tool descriptions should expose discovered schema types.

**Why This Matters**

The current ontology is excellent for an executive-assistant brain: people, companies, deals, meetings, emails, relationships. But the underlying architecture is much more powerful than that. For Paperzilla, the natural domain objects are papers, claims, methods, datasets, benchmarks, systems, evidence atoms, and research-update reports. Those should not have to masquerade as `concept`, `source`, or `analysis`.

The general design principle:

> GBrain core should manage pages, chunks, search, timeline, provenance, links, jobs, and MCP. The domain schema should be user-configurable.

**A Good Minimal Change**

1. Change `PageType` to `string` at the engine boundary.
2. Add a `schema.page_types` config.
3. Replace hardcoded directory/type inference with config lookup plus current defaults.
4. Move `FRONTMATTER_LINK_MAP` into configurable defaults.
5. Add `gbrain schema validate` to catch invalid page types, relationship types, and frontmatter links.

That would let GBrain stay opinionated out of the box while becoming useful for domains that are not personal CRM.

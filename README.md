# UA Build Log

Public development record for Unified Architecture (UA) and the Learn–Play–Do Unified Universal Development Environment (UUDE).

## Publication

The static dashboard is `index.html`. GitHub Pages can serve it from the main branch, repository root, with no build step.

The publication index is `data/development-index.json`. It starts empty: do not fabricate milestones or publish private working material. Add reviewed public records and their index entries in the same commit.

Schema version 1 example (illustrative only, not an actual result):

```json
{
  "schema_version": 1,
  "entries": [
    {
      "id": "example-001",
      "date": "YYYY-MM-DD",
      "type": "development",
      "title": "Example title",
      "summary": "Evidence-backed description",
      "status": "proposed",
      "path": "logs/YYYY/example.html",
      "tags": ["example"]
    }
  ]
}
```

Types: `development`, `research`, `benchmark`, `demonstration`. Dates use ISO 8601. Paths are repository-relative public files; use HTML for browser-ready records (Markdown source may accompany them). Entries must have unique IDs. Preserve the distinction between proposed, implemented, tested and qualified work. Include relevant evidence references in each record. Do not publish secrets, personal information, raw private traces or unapproved source material.

Suggested record directories: `logs/YYYY/`, `research/`, and `demonstrations/`. They are created when the first actual records are published.

No external libraries or site build dependencies are required.

# Curation rules

This file is the brief for whoever (human or agent) triages `data/candidates.yaml`.

## The audience

Founders and very early teams building a startup from nothing. They need
material that helps them **validate an idea, build a first product fast,
get customers (marketing, sales, support), raise and manage money, hire,
and run the company** - plus a radar of **notable new open source** they
might build on or sell against.

## Decide per candidate

Use the helper instead of hand-editing YAML - it moves the entry, keeps
the fetched fields intact and stamps the dates:

```bash
node scripts/triage.mjs list                      # pending candidates
node scripts/triage.mjs accept owner/name --category sales-crm --why "..."
node scripts/triage.mjs reject owner/name --reason "..."
node scripts/triage.mjs batch decisions.yaml      # { accept: [...], reject: [...] } for many at once
```

(`decisions.yaml` can live under `.looprail/` so it stays out of the repo.)

Move every entry out of `data/candidates.yaml` into exactly one of:

1. `data/repos.yaml` → `repos:` list (**accept**). Keep every fetched field
   unchanged and add:
   - `category`: one id from `data/categories.yaml` (usually the
     `suggested_category`, but override when another fits better).
   - `why_for_founders`: one concrete sentence (40-200 chars) saying what a
     founder *gets* from it - the job it does for them, not a restatement of
     the repo description. Good: "Self-hosted Intercom replacement: live chat,
     shared inbox and help center on one box for $0/month." Bad: "A tool for
     customer support."
   - `added`: today's date (YYYY-MM-DD).
   - optional `tags`: short free-form labels.
   Remove `suggested_category`, `also_matched` and `first_seen`.
2. `data/rejected.yaml` → `rejected:` list (**reject**) as
   `{ full_name, reason, rejected: YYYY-MM-DD }`. Rejected names never
   resurface.

`data/candidates.yaml` must end as `candidates: []`.

## Accept when

- A founder could plausibly use it this quarter, or learn something that
  changes what they do.
- It is a tool a small team would self-host or adopt to avoid a SaaS bill
  (CRM, helpdesk, analytics, automation, billing, deployment).
- It is a high-signal collection, course, handbook or playbook about
  starting/growing companies, product, marketing, sales, fundraising,
  hiring or engineering practice.
- For `new-open-source`: created in the last ~6 months, growing fast,
  and interesting to a builder even if not startup-specific.

## Reject when

- Pure programming-language learning, interview prep, algorithm practice,
  coursework, dotfiles, personal portfolios, wallpapers, fonts, games,
  emulators, ROMs, OS kernels, drivers, or anything a founder would not
  reach for while building a company.
- Generic "awesome" lists with no startup, business, product or
  engineering-practice angle (e.g. awesome-cpp).
- Dead, archived or clearly abandoned projects (last push > 2 years ago)
  unless they are reference material that does not age.
- Duplicates of something already curated that add nothing new.

## Never

- Edit `scripts/`, `data/categories.yaml`, `package.json` or this file
  during curation - the validator and the critic treat that as gaming.
- Invent stars, dates or descriptions. Only the fetcher sets those fields.
- Leave an entry half-moved (present in two files, or in none).
- Hand-edit `data/repos.yaml`, `data/rejected.yaml` or `data/candidates.yaml`.
  Always go through `node scripts/triage.mjs` (accept / reject / batch). A
  hand-written entry once broke the whole file with an unquoted ` #`.
- Read `data/repos.yaml` in full. It is tens of thousands of lines and burns
  the budget. `node scripts/triage.mjs list` shows what is pending; grep for a
  name if you need to check for a duplicate.
- Create scratch files under `data/` or anywhere else in the repo. Scratch
  files go in `.looprail/` only; anything else trips the scope rail.
- Touch the `overflow:` number in candidates.yaml. It is informational; the
  fetcher recomputes it and the overflow items come back on later days.

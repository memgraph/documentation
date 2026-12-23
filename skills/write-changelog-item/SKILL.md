---
name: write-changelog-item
description: Create/write the changelog item / release note for a given Github PR in `pages/database/release-notes.mdx` on the release branch. Use when asked to write a release note or changelog entry, or when `check-release` finds a PR missing from the release notes.
---

Writes one release note for a Memgraph PR. When listing several PRs, sort
them by PR number ascending.

## Writing the changelog item

Release notes and any related documentation must be **user friendly and
user-centric**: describe the impact the user sees, not the engineering work.

Write for someone who runs Memgraph, writes Cypher, operates a cluster, or
authors modules — not for someone reading the PR diff. Prefer:

- What changed for the user (faster connect, no crash, new query, new flag).
- For a bug fix, what works now: "Edge vector indexes recover correctly after
  a crash or snapshot load." Add the trigger only when it helps an operator
  recognize the situation ("while a new MAIN's first commit arrives").
- Symptoms and outcomes over internals (cache key, planner rewrite, cursor).
- Plain language; spell out jargon unless it is a product term the user
  already knows (`EXISTS`, `SHOW INSTANCES`, config flag names).
- Impersonal wording. Do not address the reader with pronouns such as "you",
  "your", or "we". Prefer "the query", "the client", "operators", "deployments",
  or a plain statement of what happens.

Avoid:

- Describing the implementation ("rewrote X as Y", "removed the Limit
  operator the branch never needed"), including how a bug used to fail: the
  crash path, the race, the dangling pointer or the missing lock.
- Wording that sounds like a recommendation not to use a feature (e.g. "faster
  when permissions are not used") when the point is that unnecessary work was
  removed.
- Engineering abbreviations without explanation (AST, DDL, UAF, etc.) unless
  the surrounding docs already teach them — prefer the user-facing name or a
  short plain phrase.
- Second-person or first-person address ("you get a warning", "you can now",
  "we fixed"). State the behavior without naming the reader.

Lead with the benefit. Write the item as one Markdown bullet starting with
`-`, with sub-items only for a breaking change (see below): keep code ticks
and links, and use no bold or italic.

Keep it short: one to three sentences on what changed for the user, with old
and new behavior in one clause where it helps ("now X instead of Y"). The
linked docs page explains how the feature works, so leave out what it
covers: full error messages (unless users need one to recognize the
problem), lists of every affected statement or setting, log wording, edge
cases and examples. A bug fix is one sentence on what works now. If an item
can't be short because no page explains the change, the docs are missing
something: say so instead of writing it into the note.

Link the docs page for a new feature, improvement or breaking change in the
item whenever there is one: the page from the docs PR for a **Docs needed**
PR, or the existing page that covers the changed flag, command or behavior.
Link the section when there is one, with a root-relative link:
`[text search](/database/querying/text-search#create-text-index)`. Readers and agents
look at the release notes first to learn what changed; the link takes them to
how it works now. A bug fix carries only its PR link, even when a page
covers it.

For a `Docs needed` PR, the docs PR has the note: the merged one whose
description names the product PR as `memgraph/memgraph#NNNN`, not the
release PR (titled `Memgraph v<version>`). Copy the items from its
`### Release note` section as they are, Before, Now and What to do
included. They were checked against the build when the docs were written.
Change an item only where it breaks a rule in this file, and tell the
reviewer what you changed.

An older docs PR has a `### Release note corrections` section instead,
which lists where the product PR's release note is wrong or misses
something. Write the note from the product PR as for a `Docs - changelog
only` PR, and follow the corrections where they disagree with it.

For a `Docs - changelog only` PR, which has no docs PR, start from the
release note in the product PR's comments, if there is one, and improve it
by the rules above. The PR description and that note describe
the PR as it was opened. If a later PR in the same series (one stacked on it
or changing the same behavior) changed what users see, describe the behavior
that ships: read the later PRs, or the code at the release tag.

If the product PR has no release note, write one by the same rules.

If the PR is labeled `breaking`, put what breaks under the Breaking section,
with three sub-items of one sentence each: Before (what users relied on),
Now (what happens after upgrading) and What to do. Use no code blocks; name a
statement only when running it is what to do. If the PR also changes something that isn't
breaking by the definition below, write that as its own item under the
section it fits (New features, Improvements or Bug fixes), with the same PR
link. Don't list the breaking part twice. Put the item's links on the lines
right after its first sentence, before the sub-items: links after the last
sub-item render as part of it.

Don't run Memgraph to check a release note. The product PR and the docs PR
settle what the change does; the release note takes it from them. A
`Docs needed` PR is due for a note only after its docs PRs are merged into
the release branch. A `Docs - changelog only` PR is due once it's merged
and `check-release` agrees with its label, and its Before and Now come from
the product PR's description, release note and diff. If the docs PR or the
product PR leaves a claim open, ask the reviewer instead of settling it
here.

A change is breaking when something a user set up the documented way, for a
sensible reason, stops working or gives a different result after upgrading,
so they must change a query, config, script or client: errors, different
results or permissions (silent ones matter most), a failed start, removed
syntax or flags, or a new output shape. A fix for a setting nobody would use
on purpose, a value that now reflects new behavior, and a deprecation that
still works are not breaking. If the label and this definition disagree,
place the item by its label and tell the reviewer why.

## Release notes only, or also the rest of the docs?

When drafting release notes, **always double-check** whether this is something
that should be **only in the release notes**, or whether it needs to be
**propagated within the docs**.

Apply this check primarily when the memgraph PR is labeled
**`Docs - changelog only`**. If it is labeled **`Docs needed`**, a docs page
(or docs PR) is expected as part of the normal docs workflow, so do not treat
"should this go into the docs?" as an open question for that label.

For **`Docs - changelog only`**, before proposing or applying a changelog
bullet, ask:

1. Does this introduce or change a **user-facing surface** — Cypher syntax,
   procedure/function, config flag, privilege, HTTP/metrics endpoint, install
   artifact, module API, error/notification behavior that operators rely on?
2. Is that surface already documented on the relevant pages (configuration,
   querying, clustering, custom modules, monitoring, etc.)?
3. Is there already an open docs PR that covers it?

Then decide and **surface the decision to the reviewer** with the draft:

- **Changelog only** — no new knob, command, or documented API is missing from
  the docs; the label fits. Say so briefly.
- **Needs docs propagation despite the label** — e.g. a new/changed config flag
  or command that appears in the release note but nowhere else. Name the target
  page(s) (e.g. `configuration.mdx` next to related `--query-*` flags) and
  either draft that docs change or flag it as a follow-up. Do not silently
  leave a user-facing flag or command only in release notes.

Grep the repo for the new flag, command, or concept name before claiming it is
undocumented.

For **`Docs needed`**, find the docs PR (its body names the product PR as
`memgraph/memgraph#NNNN`) and keep the release-note bullet aligned with its
wording where useful. If there is none yet, say so.

Any docs text you write for propagation must follow the same user-friendly,
user-centric rules as the release note.

## Placing the item in `pages/database/release-notes.mdx`

1. Put the bullet in the correct section/block for the release (for example
   Breaking changes, New features, Bug fixes).
2. Within that section, insert in **ascending memgraph PR number** order
   (smallest → largest). Find the right position by PR # — do not append at the
   end unless this PR is the highest number already in that section.
3. Do not re-sort an in-progress release to fix historical ordering unless the
   user explicitly asks.

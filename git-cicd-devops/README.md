# Git, CI/CD and DevOps Interview Questions and Answers

> Related: [Docker and Kubernetes](../docker-kubernetes/README.md) · [AWS](../aws/README.md) · [Security](../security/README.md) · [Testing](../testing/README.md) · [Study Guide](../study-guide/README.md)

Questions and answers for senior and lead roles on Git workflows, CI/CD pipelines and the DevOps practices a tech lead is expected to own. Topics run from Git internals and branching strategy through pipeline design, deployment strategies, infrastructure as code, observability and incident response, to AI in the pipeline and end-to-end scenarios. Examples use Node.js and AWS (Lambda, SQS, SNS, DynamoDB). Tool versions change quickly, so check the current major version of each action, orb and image before copying a sample.

## Table of Contents

- [Git Fundamentals](#git-fundamentals)
  - [1. How does Git store data internally?](#1-how-does-git-store-data-internally)
  - [2. What are the working tree, the index and HEAD?](#2-what-are-the-working-tree-the-index-and-head)
  - [3. What is the difference between merge, rebase and squash merge?](#3-what-is-the-difference-between-merge-rebase-and-squash-merge)
  - [4. What is the golden rule of rebasing?](#4-what-is-the-golden-rule-of-rebasing)
  - [5. What is the difference between git reset, git revert and git restore?](#5-what-is-the-difference-between-git-reset-git-revert-and-git-restore)
  - [6. How do you resolve a merge conflict?](#6-how-do-you-resolve-a-merge-conflict)
  - [7. What does git stash do and when do you use it?](#7-what-does-git-stash-do-and-when-do-you-use-it)
  - [8. How does .gitignore work?](#8-how-does-gitignore-work)
  - [9. What does git cherry-pick do?](#9-what-does-git-cherry-pick-do)
  - [10. What are tags and how do you use them for releases?](#10-what-are-tags-and-how-do-you-use-them-for-releases)
  - [11. What belongs in a common Git command cheat sheet?](#11-what-belongs-in-a-common-git-command-cheat-sheet)
  - [12. What is the difference between git fetch, git pull and git clone?](#12-what-is-the-difference-between-git-fetch-git-pull-and-git-clone)
- [Git Day-to-Day Workflows](#git-day-to-day-workflows)
  - [13. How do you recover lost commits with git reflog?](#13-how-do-you-recover-lost-commits-with-git-reflog)
  - [14. How does interactive rebase work and what is it used for?](#14-how-does-interactive-rebase-work-and-what-is-it-used-for)
  - [15. How do you use git bisect to find the commit that broke something?](#15-how-do-you-use-git-bisect-to-find-the-commit-that-broke-something)
  - [16. Compare trunk-based development, GitHub Flow, GitFlow and release branches.](#16-compare-trunk-based-development-github-flow-gitflow-and-release-branches)
  - [17. What are Conventional Commits and Semantic Versioning?](#17-what-are-conventional-commits-and-semantic-versioning)
  - [18. How do you automate releases with semantic-release or Changesets?](#18-how-do-you-automate-releases-with-semantic-release-or-changesets)
  - [19. What makes a good pull request and good code review?](#19-what-makes-a-good-pull-request-and-good-code-review)
  - [20. How do branch protection, rulesets, CODEOWNERS and merge queues work?](#20-how-do-branch-protection-rulesets-codeowners-and-merge-queues-work)
  - [21. What are Git hooks, and how do Husky and lint-staged fit in?](#21-what-are-git-hooks-and-how-do-husky-and-lint-staged-fit-in)
  - [22. Why and how do you sign commits?](#22-why-and-how-do-you-sign-commits)
  - [23. A secret was committed by mistake. What do you do?](#23-a-secret-was-committed-by-mistake-what-do-you-do)
  - [24. How do you handle large files with Git LFS?](#24-how-do-you-handle-large-files-with-git-lfs)
- [Advanced Git and Repository Strategy](#advanced-git-and-repository-strategy)
  - [25. When do you choose submodules, a monorepo or multiple repos?](#25-when-do-you-choose-submodules-a-monorepo-or-multiple-repos)
  - [26. How do monorepo tools (Turborepo, Nx, pnpm workspaces) speed up builds?](#26-how-do-monorepo-tools-turborepo-nx-pnpm-workspaces-speed-up-builds)
  - [27. You force-pushed over a teammate's work. What now?](#27-you-force-pushed-over-a-teammates-work-what-now)
  - [28. What are git worktree, rerere and partial clones, and when are they useful in CI and daily work?](#28-what-are-git-worktree-rerere-and-partial-clones-and-when-are-they-useful-in-ci-and-daily-work)
- [CI/CD Concepts and Pipelines](#cicd-concepts-and-pipelines)
  - [29. What is the difference between continuous integration, continuous delivery and continuous deployment?](#29-what-is-the-difference-between-continuous-integration-continuous-delivery-and-continuous-deployment)
  - [30. What stages does a typical pipeline have, and in what order?](#30-what-stages-does-a-typical-pipeline-have-and-in-what-order)
  - [31. How do you speed up a pipeline with caching and parallelism?](#31-how-do-you-speed-up-a-pipeline-with-caching-and-parallelism)
  - [32. How do you deal with flaky tests and unreliable pipelines?](#32-how-do-you-deal-with-flaky-tests-and-unreliable-pipelines)
  - [33. How do you manage secrets in CI/CD?](#33-how-do-you-manage-secrets-in-cicd)
  - [34. How do you manage build artifacts?](#34-how-do-you-manage-build-artifacts)
  - [35. How do environments and promotion work?](#35-how-do-environments-and-promotion-work)
  - [36. What are the main deployment strategies?](#36-what-are-the-main-deployment-strategies)
  - [37. How do rollbacks work and how do you keep database migrations compatible with them?](#37-how-do-rollbacks-work-and-how-do-you-keep-database-migrations-compatible-with-them)
  - [38. What is Infrastructure as Code and when do you use Terraform, CloudFormation, CDK, SAM or Serverless Framework?](#38-what-is-infrastructure-as-code-and-when-do-you-use-terraform-cloudformation-cdk-sam-or-serverless-framework)
  - [39. What is GitOps, and how do Argo CD and Flux work?](#39-what-is-gitops-and-how-do-argo-cd-and-flux-work)
  - [40. How do GitHub Actions, CircleCI, Jenkins, GitLab CI and AWS CodePipeline compare?](#40-how-do-github-actions-circleci-jenkins-gitlab-ci-and-aws-codepipeline-compare)
  - [41. What are the core CircleCI concepts: orbs, executors, workflows, caching, test splitting and contexts?](#41-what-are-the-core-circleci-concepts-orbs-executors-workflows-caching-test-splitting-and-contexts)
  - [42. What does a CircleCI config look like for a Node app?](#42-what-does-a-circleci-config-look-like-for-a-node-app)
  - [43. What does a GitHub Actions workflow look like for a Node app?](#43-what-does-a-github-actions-workflow-look-like-for-a-node-app)
  - [44. How do you give a pipeline AWS access with OIDC instead of long-lived keys?](#44-how-do-you-give-a-pipeline-aws-access-with-oidc-instead-of-long-lived-keys)
- [DevOps Practices for Leads](#devops-practices-for-leads)
  - [45. How do you build a production Docker image for a Node.js app?](#45-how-do-you-build-a-production-docker-image-for-a-nodejs-app)
  - [46. What is the Twelve-Factor App and how does it apply today?](#46-what-is-the-twelve-factor-app-and-how-does-it-apply-today)
  - [47. What are the pillars of observability and what do you alert on?](#47-what-are-the-pillars-of-observability-and-what-do-you-alert-on)
  - [48. What are SLIs, SLOs, SLAs and error budgets?](#48-what-are-slis-slos-slas-and-error-budgets)
  - [49. How do you run incident response, on-call and postmortems?](#49-how-do-you-run-incident-response-on-call-and-postmortems)
  - [50. What are the DORA metrics and how do you improve them?](#50-what-are-the-dora-metrics-and-how-do-you-improve-them)
  - [51. What FinOps basics should an engineering lead know on AWS?](#51-what-finops-basics-should-an-engineering-lead-know-on-aws)
  - [52. What deployment concerns are specific to AWS Lambda?](#52-what-deployment-concerns-are-specific-to-aws-lambda)
  - [53. How do you provision DynamoDB, SQS and SNS with IaC?](#53-how-do-you-provision-dynamodb-sqs-and-sns-with-iac)
  - [54. When do you use AWS Secrets Manager and when Parameter Store?](#54-when-do-you-use-aws-secrets-manager-and-when-parameter-store)
  - [55. How do you secure the software supply chain in a Node project?](#55-how-do-you-secure-the-software-supply-chain-in-a-node-project)
  - [56. How do you manage releases for a product with multiple teams?](#56-how-do-you-manage-releases-for-a-product-with-multiple-teams)
- [AI in the Pipeline](#ai-in-the-pipeline)
  - [57. How can AI tools help in CI/CD and code review?](#57-how-can-ai-tools-help-in-cicd-and-code-review)
  - [58. What risks and guardrails apply when using AI in the pipeline?](#58-what-risks-and-guardrails-apply-when-using-ai-in-the-pipeline)
- [Scenario Questions](#scenario-questions)
  - [59. The build is red on main. What do you do?](#59-the-build-is-red-on-main-what-do-you-do)
  - [60. A deployment caused an outage. Walk through the rollback.](#60-a-deployment-caused-an-outage-walk-through-the-rollback)
  - [61. How would you reduce a 30-minute pipeline to 10 minutes?](#61-how-would-you-reduce-a-30-minute-pipeline-to-10-minutes)
  - [62. How would you design CI/CD for a monorepo with 5 services and a React app?](#62-how-would-you-design-cicd-for-a-monorepo-with-5-services-and-a-react-app)
  - [63. How do you run a zero-downtime database migration?](#63-how-do-you-run-a-zero-downtime-database-migration)

## Git Fundamentals

### 1. How does Git store data internally?

Git is a content-addressable object store with a small set of object types, all stored under `.git/objects` and named by a hash of their content (SHA-1 by default, SHA-256 optionally).

- **Blob**: file contents, with no name.
- **Tree**: a directory listing that maps names to blobs and other trees.
- **Commit**: points to one root tree, zero or more parent commits, author, committer and message.
- **Tag (annotated)**: a named, optionally signed pointer to another object.

Commits link to their parents, so history is a directed acyclic graph (DAG). Branches and tags are not copies of files. They are refs: small files under `.git/refs` holding a commit hash. Identical content is stored once, and Git periodically packs loose objects into delta-compressed packfiles (`git gc`).

```bash
git cat-file -t HEAD          # commit
git cat-file -p HEAD          # tree, parent, author, message
git cat-file -p HEAD^{tree}   # entries in the root tree
```

Why it matters: changing any commit changes its hash and the hash of every descendant. That is why rebase "rewrites" history by creating new commits.

### 2. What are the working tree, the index and HEAD?

- **Working tree**: the files on disk that you edit.
- **Index (staging area)**: the proposed next commit, stored in `.git/index`. `git add` copies file content into it.
- **HEAD**: a pointer to the current branch (a symbolic ref), which in turn points to the latest commit. In "detached HEAD" state, HEAD points directly at a commit.

`git diff` compares working tree to index. `git diff --staged` compares index to HEAD. `git commit` writes the index as a new tree and commit, then moves the current branch to it.

### 3. What is the difference between merge, rebase and squash merge?

| Strategy | Result | History | Use when |
| --- | --- | --- | --- |
| Merge commit | New commit with two parents | Non-linear, preserves true timeline and branch context | Long-lived branches, you want a record of the integration |
| Rebase (then fast-forward) | Your commits replayed on the new base | Linear, original commits get new hashes | Updating a private feature branch, keeping a linear main |
| Squash merge | All branch commits collapsed into one commit on main | Linear, one commit per PR | Messy WIP commits, one PR equals one change, easy revert |

Trade-offs: squash makes `git revert` of a whole PR trivial and keeps `main` readable, but loses per-commit granularity and makes `git bisect` less precise for large PRs. Rebase keeps granularity but needs force-push on the branch. Merge never rewrites history but produces noisy graphs. Pick one default per repo and enforce it in the repository settings.

### 4. What is the golden rule of rebasing?

Never rebase commits that other people have based work on, meaning commits already pushed to a shared branch. Rebasing creates new commits with new hashes. Anyone who has the old commits now has diverged history and must reconcile it.

Rebasing your own unshared feature branch is safe. After rebasing a branch you already pushed (and only you use), push with `git push --force-with-lease`, which refuses to overwrite remote commits you have not seen.

### 5. What is the difference between git reset, git revert and git restore?

- `git revert <commit>` creates a new commit that undoes a previous one. It is safe on shared branches because history is not rewritten.
- `git reset` moves the current branch pointer. It rewrites history and belongs on local, unpushed work.
- `git restore` changes files only (working tree or index). It does not move branches.

| Command | Branch pointer | Index | Working tree |
| --- | --- | --- | --- |
| `git reset --soft <c>` | Moves | Unchanged | Unchanged |
| `git reset --mixed <c>` (default) | Moves | Reset to `<c>` | Unchanged |
| `git reset --hard <c>` | Moves | Reset | Reset (changes lost) |
| `git restore <file>` | Unchanged | Unchanged | File restored from index |
| `git restore --staged <file>` | Unchanged | File restored from HEAD | Unchanged |

To undo a merge commit on a shared branch: `git revert -m 1 <merge-sha>`. Note that re-merging the same branch later will not bring back the reverted changes unless you revert the revert.

### 6. How do you resolve a merge conflict?

1. Run `git status` to list conflicted files.
2. Open each file and edit the region between `<<<<<<<`, `=======` and `>>>>>>>` to the intended final content. Understand both sides first. Use `git log --merge -p <file>` or `git blame` when the intent is unclear.
3. `git add <file>` to mark it resolved.
4. Continue with `git merge --continue` or `git rebase --continue`. Abort with `--abort` if you are lost.
5. Run tests and the build before pushing. A clean textual merge can still be semantically broken.

Helpful settings: `git config merge.conflictstyle zdiff3` shows the common ancestor inside the markers. `git config rerere.enabled true` records resolutions and reuses them when the same conflict reappears, for example during repeated rebases.

### 7. What does git stash do and when do you use it?

`git stash` saves uncommitted changes (tracked files by default) onto a stack and restores a clean working tree, so you can switch context quickly.

```bash
git stash push -m "wip: login form" -u   # -u includes untracked files
git stash list
git stash pop                            # apply and drop
git stash apply stash@{1}                # apply and keep
git stash branch fix/login stash@{0}     # new branch from the stash
```

Prefer a WIP commit on a branch for anything you want to keep for more than a few hours. Stashes are easy to forget and are not pushed.

### 8. How does .gitignore work?

`.gitignore` lists patterns of untracked files Git should not track (`node_modules/`, `dist/`, `.env`, `coverage/`). Key facts:

- It only affects untracked files. If a file is already tracked, run `git rm --cached <file>` first.
- Patterns are relative to the file's location. `!pattern` re-includes, `**/` matches nested directories.
- Personal ignores go in `.git/info/exclude` or a global file (`core.excludesFile`).
- Commit `.env.example`, never `.env`. Debug with `git check-ignore -v <path>`.

### 9. What does git cherry-pick do?

It applies the changes of one or more existing commits onto the current branch as new commits (new hashes).

```bash
git cherry-pick <sha>            # one commit
git cherry-pick A^..B            # range, inclusive
git cherry-pick -x <sha>         # record the original sha in the message
git cherry-pick -m 1 <merge>     # pick a merge commit, relative to parent 1
```

Typical uses: backporting a hotfix to a release branch and rescuing one commit from an abandoned branch. Overuse causes duplicate commits and confusing merges later. Prefer merging or rebasing whole branches when possible.

### 10. What are tags and how do you use them for releases?

A tag is a fixed name for a commit. A **lightweight** tag is just a ref. An **annotated** tag (`git tag -a v1.4.0 -m "Release 1.4.0"`) is an object with tagger, date and message, and can be signed (`-s`). Use annotated tags for releases.

Tags are not pushed by default: use `git push origin v1.4.0` or `git push --follow-tags`. Release tooling usually hangs off tag pushes (a pipeline builds, publishes and creates a GitHub Release from the tag). Treat release tags as immutable. Moving a published tag breaks reproducibility for anyone who already fetched it.

### 11. What belongs in a common Git command cheat sheet?

| Task | Command |
| --- | --- |
| Clone only recent history | `git clone --depth 1 <url>` |
| See what changed | `git status -sb`, `git diff`, `git diff --staged` |
| Compact history graph | `git log --oneline --graph --decorate --all` |
| Who changed this line | `git blame -L 10,20 <file>` |
| Amend last commit message | `git commit --amend` |
| Fix a typo into an earlier commit | `git commit --fixup <sha>` then `git rebase -i --autosquash <base>` |
| Update branch on top of main | `git fetch origin && git rebase origin/main` |
| Safe force push | `git push --force-with-lease` |
| Delete branch locally and remotely | `git branch -d x` and `git push origin --delete x` |
| Prune stale remote branches | `git fetch --prune` |
| Find lost commits | `git reflog` |
| Search history for a string | `git log -S"text"` (pickaxe), `git log -G"regex"` |
| Multiple checkouts, one repo | `git worktree add ../hotfix hotfix/1.2` |
| Unstage a file | `git restore --staged <file>` |
| Discard local edits to a file | `git restore <file>` |

### 12. What is the difference between git fetch, git pull and git clone?

- `git clone` copies a repository and sets up `origin` and a tracking branch.
- `git fetch` downloads new objects and updates remote-tracking refs such as `origin/main`. It never touches your working tree.
- `git pull` is `git fetch` plus a merge (or a rebase with `--rebase` or `pull.rebase=true`).

Fetch first and inspect with `git log HEAD..origin/main` when you want control. Setting `pull.ff=only` avoids accidental merge commits.

## Git Day-to-Day Workflows

### 13. How do you recover lost commits with git reflog?

The reflog records every position HEAD and each branch tip has had locally, typically for 90 days (reachable entries) and 30 days (unreachable ones). After a bad `reset --hard`, a deleted branch or a botched rebase, the old commits still exist.

```bash
git reflog                        # find the entry, e.g. HEAD@{4}
git branch rescue HEAD@{4}        # or: git reset --hard HEAD@{4}
git fsck --lost-found             # dangling commits not in reflog
```

Limits: the reflog is local only and does not help with uncommitted work that was never added or stashed. Files that were staged but never committed can sometimes be found with `git fsck --lost-found` as dangling blobs.

### 14. How does interactive rebase work and what is it used for?

`git rebase -i <base>` opens a todo list of commits you can reorder and edit with commands: `pick`, `reword`, `edit` (stop to amend), `squash` and `fixup` (combine with previous), `drop`, and `exec` (run a command after each commit, such as the test suite).

Use it to clean a branch before review: squash "fix typo" commits, rewrite messages, split a large commit (`edit`, then `git reset HEAD^` and re-commit in pieces). Use `git commit --fixup` with `--autosquash` to automate it. Only do this on unshared commits, or on a branch where reviewers know you will force-push.

### 15. How do you use git bisect to find the commit that broke something?

Bisect does a binary search through history.

```bash
git bisect start
git bisect bad                 # current commit is broken
git bisect good v1.3.0         # last known good tag
# Git checks out a middle commit; test it, then mark good or bad.
git bisect run npm test        # or automate with a script (exit 0 good, 1-127 bad, 125 skip)
git bisect reset
```

With N commits it needs about log2(N) steps. It works best with small, buildable commits, which is another argument for disciplined commit hygiene.

### 16. Compare trunk-based development, GitHub Flow, GitFlow and release branches.

| Model | How it works | Strengths | Weaknesses |
| --- | --- | --- | --- |
| Trunk-based | Everyone merges small changes to `main` at least daily, short-lived branches (under a day or two), unfinished work behind feature flags | Fast integration, fewer conflicts, fits continuous delivery, correlates with high DORA scores | Needs strong tests, flags and discipline |
| GitHub Flow | Branch from `main`, open PR, review, merge, deploy | Simple, good for web apps deploying often | Weak support for multiple supported versions |
| GitFlow | Long-lived `develop` and `main`, plus feature, release and hotfix branches | Explicit release stabilization, multiple versions in the field | Heavy, large merges, slow feedback, poor fit for CD |
| Release branches | Trunk plus a `release/x.y` branch cut for stabilization and backports | Supports mobile apps, on-premise or SDK versions | Backport overhead |

For a SaaS web or serverless product, recommend trunk-based or GitHub Flow with feature flags. Recommend release branches only when you must support multiple versions concurrently. Say so with reasons, because "we use GitFlow" is often a legacy answer.

### 17. What are Conventional Commits and Semantic Versioning?

**Conventional Commits** is a message format: `type(scope): description`, with optional body and footer. Common types: `feat`, `fix`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`. A `!` after the type or a `BREAKING CHANGE:` footer marks a breaking change.

```text
feat(orders): add idempotency key to create order
fix(auth): refresh token before expiry

BREAKING CHANGE: /v1/login now requires a client_id
```

**Semantic Versioning** is `MAJOR.MINOR.PATCH`. Breaking change increments MAJOR, backwards-compatible feature increments MINOR, backwards-compatible fix increments PATCH. The two combine: `fix` maps to PATCH, `feat` to MINOR, breaking to MAJOR. This lets tools compute the next version and generate a changelog. Enforce the format with commitlint in a `commit-msg` hook and in CI (for squash merges, validate the PR title instead).

### 18. How do you automate releases with semantic-release or Changesets?

- **semantic-release** reads commits since the last tag, decides the next version from Conventional Commits, publishes to npm, creates the Git tag and GitHub Release, and writes release notes. Fully automatic on every merge to `main`. It needs a clean commit convention.
- **Changesets** makes the contributor add a small markdown file (`npx changeset`) describing the change and the bump level. A bot opens a "Version Packages" PR that aggregates them. Merging it publishes. It suits monorepos with multiple independently versioned packages and gives humans control over release notes.

Choose semantic-release for single packages with disciplined commits. Choose Changesets for monorepos or when release notes need editorial review. For deployed services (not libraries), a version is often just the commit SHA plus a build number, and tags are optional.

### 19. What makes a good pull request and good code review?

Authors:

- Keep PRs small (a few hundred changed lines or fewer) and focused on one concern. Large PRs get shallow reviews.
- Write a description with the why, what changed, how it was tested, risk and rollback plan, and screenshots for UI. Link the ticket.
- Self-review the diff first. Run checks locally. Mark drafts as draft.
- Separate refactors from behavior changes.

Reviewers:

- Review within an agreed time (for example one business day). Comment on behavior, correctness, security, test coverage, and naming. Leave style to linters and formatters.
- Distinguish blocking issues from suggestions ("nit:" prefix). Ask questions rather than issuing orders. Approve when the change is a net improvement, not when it is perfect.

As a lead, measure PR cycle time and size, and use a PR template to make this the default.

### 20. How do branch protection, rulesets, CODEOWNERS and merge queues work?

- **Branch protection / rulesets** (GitHub) block direct pushes and force pushes to `main`, require PRs, a number of approvals, passing status checks, up-to-date branches, resolved conversations, linear history and signed commits. Apply them to admins too.
- **CODEOWNERS** (`.github/CODEOWNERS`) maps paths to people or teams. With "require review from code owners", changes to `infra/` or `payments/` need their owners to approve.

```text
# .github/CODEOWNERS
*                    @acme/engineering
/infra/              @acme/platform
/services/payments/  @acme/payments-team
```

- **Merge queue** serializes merges: each PR is tested against the latest `main` plus the PRs ahead of it, which prevents "green PR, red main" from semantic conflicts. Your CI workflow must also trigger on the `merge_group` event.

### 21. What are Git hooks, and how do Husky and lint-staged fit in?

Hooks are scripts in `.git/hooks` that run on events (`pre-commit`, `commit-msg`, `pre-push`). They are not versioned or cloned by default. **Husky** installs hooks from a versioned `.husky/` folder through `core.hooksPath` when `npm install` runs (the `prepare` script). **lint-staged** runs commands only on staged files, so the hook stays fast.

```json
{
  "scripts": { "prepare": "husky" },
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.{json,md,yml}": "prettier --write"
  }
}
```

```bash
# .husky/pre-commit
npx lint-staged
# .husky/commit-msg
npx --no -- commitlint --edit "$1"
```

Hooks are a convenience, not a control: anyone can bypass them with `--no-verify`. The same checks must run in CI, which is the enforced gate.

### 22. Why and how do you sign commits?

Author and committer names in Git are plain text and can be forged. Signing proves a commit came from the holder of a key. Options are GPG, SSH keys (simplest today) and Sigstore gitsign (keyless, OIDC-based).

```bash
git config --global gpg.format ssh
git config --global user.signingkey ~/.ssh/id_ed25519.pub
git config --global commit.gpgsign true
```

Upload the public key to GitHub as a "signing key" and enable "Require signed commits" in branch protection if your compliance needs it. Note that squash merges done in the GitHub UI are signed by GitHub, so the rule still passes.

### 23. A secret was committed by mistake. What do you do?

Order matters:

1. **Rotate or revoke the secret immediately.** Assume it is compromised the moment it was pushed, even if you delete it in the next commit, because forks, clones, CI logs and caches may hold it.
2. Check usage logs (for AWS: CloudTrail) for misuse during the exposure window.
3. Remove it from history if needed with `git filter-repo --replace-text expressions.txt` (preferred over the deprecated `filter-branch`) or BFG Repo-Cleaner. Then force-push all branches and tags, and ask collaborators to re-clone. Ask the host to purge cached views and open PR refs (GitHub support).
4. Prevent recurrence: secret scanning with push protection, a pre-commit scanner such as gitleaks, `.env` in `.gitignore`, and secrets held in a vault.

History rewriting is cleanup, not a fix. Rotation is the fix.

### 24. How do you handle large files with Git LFS?

Git stores every version of every file forever, so large binaries (design files, datasets, videos) bloat the repository and slow clones. **Git LFS** replaces such files in the repository with small pointer files and stores the content on a separate LFS server.

```bash
git lfs install
git lfs track "*.psd"        # writes to .gitattributes
git add .gitattributes
```

To migrate existing history use `git lfs migrate import --include="*.psd"`, which rewrites history. Alternatives: keep binaries out of Git (S3 plus a manifest), or use partial clone (`--filter=blob:none`) to speed up clones. Check the hosting provider's LFS storage and bandwidth quotas and cost.

## Advanced Git and Repository Strategy

### 25. When do you choose submodules, a monorepo or multiple repos?

| Option | Good for | Costs |
| --- | --- | --- |
| Multiple repos (polyrepo) | Independent teams, independent release cycles, clear ownership and access control | Cross-repo changes need several PRs and coordinated versioning, duplicated tooling |
| Monorepo | Shared code, atomic cross-service changes, one toolchain, easy refactors | Needs tooling for build speed and affected-only CI, access control is coarser, repo size |
| Submodules | Pinning an external repo at an exact commit | Easy to forget `git submodule update --init --recursive`, detached HEAD confusion, extra CI steps |

Avoid submodules for internal shared code. Publish an internal package (npm registry) or move to a monorepo. Submodules are fine for vendored third-party code that rarely changes.

### 26. How do monorepo tools (Turborepo, Nx, pnpm workspaces) speed up builds?

- **pnpm workspaces** (or npm/yarn workspaces) link local packages and install dependencies once with a single lockfile.
- **Turborepo** and **Nx** build a task graph from package dependencies, run independent tasks in parallel, and cache task outputs keyed by a hash of inputs (source, dependencies, env, config). Unchanged packages restore from cache instead of rebuilding. A **remote cache** shares this across developers and CI.
- **Affected-only runs** (`nx affected -t test`, `turbo run test --filter=...[origin/main]`) run tasks only for projects changed relative to the base branch and their dependents.

```bash
pnpm turbo run lint test build --filter="...[origin/main]"
```

Pitfalls: inputs missing from the cache key (undeclared env variables) cause stale cache hits, and shallow clones (`fetch-depth: 1`) break the "changed since main" computation. Fetch enough history or use the base SHA explicitly.

### 27. You force-pushed over a teammate's work. What now?

Stay calm. Nothing is deleted yet, because the old commits still exist.

1. Tell the team immediately and ask them not to pull or push to that branch.
2. Find the lost commit SHA: the teammate's local clone usually still has it (`git reflog`, or their `origin/branch` before they fetch). On GitHub use the PR timeline ("force-pushed" event shows the old SHA), the Activity view of the repository, or the Events API.
3. Restore: `git push origin <old-sha>:refs/heads/branch-name` to put the branch back, or create a new branch from the old SHA and cherry-pick or merge the missing commits.
4. Prevent it: protect shared branches, and use `--force-with-lease` instead of `--force`. For protected branches, disable force pushes entirely.
5. Run a blameless review: why was it possible?

### 28. What are git worktree, rerere and partial clones, and when are they useful in CI and daily work?

- `git worktree add ../hotfix release/1.2` checks out a second branch into another directory sharing one object store, which avoids stashing to review or hotfix.
- `rerere` ("reuse recorded resolution") replays earlier conflict resolutions, useful when you repeatedly rebase a long branch.
- **Shallow clone** (`--depth 1`) fetches no history and is fast for build-only CI, but breaks tag-based versioning, `git describe` and changelog generation. **Partial clone** (`--filter=blob:none`) keeps history but fetches file contents lazily and is a better compromise for large repositories.


## CI/CD Concepts and Pipelines

### 29. What is the difference between continuous integration, continuous delivery and continuous deployment?

- **Continuous integration (CI)**: developers merge small changes to the main branch frequently, and every change is built and tested automatically. The goal is fast feedback and an always-green main branch.
- **Continuous delivery**: every change that passes the pipeline is releasable and can be deployed to production at any time, with a manual approval step.
- **Continuous deployment**: every change that passes the pipeline is deployed to production automatically, with no human gate. It needs strong automated tests, observability, feature flags and fast rollback.

Most teams practice continuous delivery and move to continuous deployment per service as confidence grows.

### 30. What stages does a typical pipeline have, and in what order?

```text
install -> lint + typecheck -> unit tests -> build -> integration/contract tests
        -> security scans (SAST, dependency audit, secrets, container scan)
        -> package/publish artifact -> deploy staging -> smoke/E2E -> approve -> deploy prod -> verify
```

Principles: run the cheapest, fastest checks first so failures surface early. Run independent jobs in parallel (lint, typecheck and unit tests do not depend on each other). Build the artifact once and promote the same artifact through environments. Keep PR pipelines fast (target under 10 minutes) and move slow suites (full E2E, load tests) to merge or nightly runs.

### 31. How do you speed up a pipeline with caching and parallelism?

- **Dependency caching**: key on the lockfile hash (`package-lock.json`, `pnpm-lock.yaml`). Cache the package manager store, not `node_modules`, for portability. Use `npm ci`, not `npm install`.
- **Build caching**: Docker layer cache (BuildKit cache mounts or registry cache), TypeScript incremental builds, Turborepo/Nx remote cache.
- **Parallel jobs**: split by concern (lint, unit, integration) and split large test suites across machines by timing data.
- **Affected-only execution** in monorepos.
- **Right-size runners**: a larger runner that halves test time is often cheaper than developer waiting time.
- **Cancel superseded runs** on the same branch (`concurrency` in GitHub Actions, auto-cancel in CircleCI).
- Avoid redundant work: do not run the same install in every job when you can persist a workspace (CircleCI) or artifact.

Measure first. Look at the per-step duration and attack the longest critical path.

### 32. How do you deal with flaky tests and unreliable pipelines?

A flaky test passes and fails on the same code. Flakiness destroys trust and teaches people to click "re-run".

1. **Detect**: track failure rate per test with test analytics (CircleCI Test Insights, GitHub or third-party tools). Re-run once in CI and report anything that passed on retry as flaky.
2. **Quarantine**: move the flaky test to a non-blocking job, open a ticket with an owner and a deadline. Do not leave it quarantined indefinitely.
3. **Fix root causes**: shared state between tests, time and randomness, unmocked network, race conditions and missing `await`, test order dependence, resource limits on shared runners, and fixed `sleep` waits instead of polling for conditions.
4. **Isolate**: use per-test databases or containers (Testcontainers), unique data per test, and pinned dependency and tool versions.
5. Distinguish **infrastructure flakiness** (runner outage, registry timeout) from test flakiness. Add retries with backoff only to network steps such as dependency download.

### 33. How do you manage secrets in CI/CD?

- Do not commit secrets, and do not bake them into images or build logs. CI platforms mask known secret values in logs, but transformed values (base64, JSON fragments) can leak.
- Prefer **short-lived credentials**: OIDC federation to AWS instead of stored access keys (see the OIDC question below).
- Scope secrets narrowly: per environment (GitHub Environments, CircleCI contexts with restricted groups), least privilege, and only to jobs that need them. Production secrets should not be available to PR builds from forks.
- Pull runtime secrets from AWS Secrets Manager or Parameter Store at deploy or run time, not as CI variables copied into function configuration in plain text.
- Rotate on a schedule and on staff changes, and scan repositories and logs for leaks.
- Treat third-party actions and orbs as code that can read your secrets: pin versions (commit SHA for actions) and review them.

### 34. How do you manage build artifacts?

Build once, deploy many times. The same immutable artifact (container image, Lambda zip, npm package) goes to dev, staging and production, with configuration injected per environment. Rebuilding for each environment risks shipping something different from what was tested.

Store artifacts in a registry (ECR, GitHub Packages, npm registry, Artifactory, S3) tagged with the Git SHA (and a semantic version for releases). Never rely on mutable tags such as `latest` for deployment. Deploy by digest where possible. Define retention and lifecycle rules to control storage cost, and record provenance (which commit and pipeline built it) and an SBOM.

### 35. How do environments and promotion work?

Typical chain: `dev` (auto deploy on merge) -> `staging` (production-like, runs smoke and E2E tests) -> `production` (approval or automatic). The artifact is promoted through the chain, not rebuilt.

Keep environments as similar as possible (same IaC, different parameters and sizes), keep configuration outside the artifact, use separate AWS accounts for prod and non-prod (AWS Organizations) for blast-radius and permission isolation, and use protected environments with required reviewers and deployment windows for production. Ephemeral per-PR preview environments are valuable for front ends and for testing infrastructure changes, but control their cost with automatic teardown.

### 36. What are the main deployment strategies?

| Strategy | How | Pros | Cons |
| --- | --- | --- | --- |
| Recreate | Stop old, start new | Simple | Downtime |
| Rolling | Replace instances gradually | No extra capacity needed, no downtime | Two versions run together, slower rollback |
| Blue-green | Full new environment next to the old, switch traffic | Instant switch and instant rollback | Double capacity during the switch, database compatibility still needed |
| Canary | Send a small percentage of traffic to the new version, watch metrics, increase | Limits blast radius, real-traffic validation | Needs traffic shaping and good metrics, automated analysis |
| Feature flags | Deploy code turned off, enable per user or percentage at runtime | Decouples deploy from release, instant kill switch | Flag debt, more code paths to test |
| Dark launch / shadow | Run new code on real traffic without exposing results, or mirror requests | Validates performance and correctness safely | Needs duplicate load capacity, side effects must be avoided |

On AWS: Lambda aliases with weighted routing plus CodeDeploy give canary and linear shifts. ECS and Kubernetes support rolling and blue-green. API Gateway has canary stages. CloudFront and Route 53 weighted records can shift traffic. Combine strategies: deploy with canary, and release features with flags. Delete flags after rollout.

### 37. How do rollbacks work and how do you keep database migrations compatible with them?

Rollback options, fastest first: turn off the feature flag, shift traffic back (blue-green or alias), redeploy the previous artifact, or roll forward with a hotfix. Rollback must be rehearsed and automated, not invented during an incident.

Code can roll back easily, but data cannot. Use **expand and contract** (parallel change) so that old and new code both work with the schema at every step:

1. **Expand**: add the new column, table or index in a backward-compatible way (nullable or with a default). Old code ignores it.
2. **Migrate**: deploy code that writes to both old and new, and backfill existing data in batches.
3. **Switch**: deploy code that reads from the new structure.
4. **Contract**: after a safe period, remove the old column or table in a later release.

Never combine a destructive schema change and the code that needs it in one deploy. Avoid renaming or dropping columns in a single step, adding NOT NULL columns without defaults on large tables, and long locking operations. For DynamoDB (schemaless), the equivalent is versioned item formats and readers that tolerate both versions.

### 38. What is Infrastructure as Code and when do you use Terraform, CloudFormation, CDK, SAM or Serverless Framework?

IaC defines infrastructure in versioned files that are reviewed, tested and applied by a pipeline. It gives repeatability, review, drift detection and disaster recovery.

| Tool | Notes | Choose when |
| --- | --- | --- |
| Terraform / OpenTofu | Declarative HCL, multi-cloud, large provider ecosystem, explicit state file (use a remote backend with locking) | Multi-cloud or many non-AWS resources, platform team standardization |
| CloudFormation | AWS-native YAML/JSON, state managed by AWS, rollback on failure | AWS-only, want no state management, compliance mandates AWS-native |
| AWS CDK | Write CloudFormation in TypeScript or other languages, with constructs and loops | AWS-only, TypeScript team, complex or reusable infrastructure patterns |
| AWS SAM | CloudFormation extension with short syntax for Lambda, API Gateway, DynamoDB, SQS, plus `sam local` and `sam sync` | Serverless-focused apps on AWS |
| Serverless Framework | Third-party serverless tool with plugins, now commercial licensing for larger organizations (v4); check current terms | Existing projects, multi-cloud function deployment |

A reasonable senior answer: SAM or CDK for application stacks owned by the service team, Terraform for shared platform and networking, and one approach per stack to avoid mixed ownership. Always run a plan or change set review (`terraform plan`, `cdk diff`, change sets) in the PR, and restrict who can apply to production.

### 39. What is GitOps, and how do Argo CD and Flux work?

GitOps uses Git as the single source of truth for the desired state of a system, and an in-cluster agent continuously reconciles the live state to match. Deploying is a merge to a config repository; rollback is a `git revert`.

- **Argo CD** has a UI, application and project model, sync waves, and multi-cluster support.
- **Flux** is a set of controllers (source, kustomize, helm) driven by custom resources, with a lighter UI story.

Benefits: pull-based (the cluster credentials never leave the cluster), full audit trail, drift detection and self-healing. Challenges: secrets handling (Sealed Secrets, External Secrets Operator, SOPS), image tag updates (Argo CD Image Updater, Flux image automation), and separating application from config repositories. It applies best to Kubernetes. For Lambda and serverless, a regular pipeline running SAM or CDK deploys is the usual choice. See [Docker and Kubernetes](../docker-kubernetes/README.md) for cluster depth.

### 40. How do GitHub Actions, CircleCI, Jenkins, GitLab CI and AWS CodePipeline compare?

| Tool | Strengths | Weaknesses | Fits |
| --- | --- | --- | --- |
| GitHub Actions | Native to GitHub, huge marketplace, OIDC, easy PR integration, matrix builds | Marketplace actions are a supply-chain risk, minutes cost for private repos | Teams on GitHub, default choice |
| CircleCI | Fast, strong caching, test splitting and insights, orbs, Docker layer features, flexible resource classes | Separate vendor and bill, config complexity grows, past security incident means secrets rotation discipline matters | Teams that need performance tuning and test analytics |
| Jenkins | Self-hosted, extremely flexible, thousands of plugins | Maintenance burden, plugin security and upgrades, controller scaling, Groovy pipelines | Legacy or on-premise, special requirements |
| GitLab CI | Integrated with GitLab (SCM, registry, security scans), good pipeline model (DAG, child pipelines) | Tied to GitLab | Teams on GitLab |
| AWS CodePipeline | Native AWS integration, IAM-based, CodeDeploy and CloudFormation integrations | Less flexible, slower to evolve, weaker developer experience | AWS-centric deployment orchestration, compliance inside AWS |

Selection criteria: where the code lives, build speed needs, security model (OIDC, self-hosted runners), cost model, ecosystem, and team familiarity. Pipelines as code (YAML in the repo) is the real requirement; tools are replaceable.

### 41. What are the core CircleCI concepts: orbs, executors, workflows, caching, test splitting and contexts?

- **Config**: `.circleci/config.yml`, version 2.1 enables reusable config.
- **Jobs and steps**: a job runs a list of steps on an executor. `commands` are reusable step groups.
- **Executors**: the environment for a job: `docker` (cimg/* convenience images), `machine` (full VM, needed for some Docker-in-Docker cases), `macos`, plus **resource classes** for CPU and memory.
- **Workflows**: orchestrate jobs with `requires` (dependency graph), `filters` (branches and tags), approval jobs (`type: approval`), schedules, and fan-out/fan-in.
- **Orbs**: shareable packages of jobs, commands and executors (for example `circleci/node` and `circleci/aws-cli`). Pin versions, and prefer certified orbs.
- **Caching**: `save_cache` and `restore_cache` with keys such as `v1-deps-{{ checksum "package-lock.json" }}`. Workspaces (`persist_to_workspace` and `attach_workspace`) pass build output between jobs in one workflow. Artifacts store files for download.
- **Parallelism and test splitting**: `parallelism: N` runs N containers; `circleci tests split --split-by=timings` distributes test files using historical timing data stored from `store_test_results`.
- **Contexts**: named sets of environment variables shared across projects, with security groups to restrict who can use them (for example a `production` context).
- **Dynamic config / path filtering**: the `path-filtering` orb and setup workflows run only the pipelines relevant to changed paths in a monorepo.

### 42. What does a CircleCI config look like for a Node app?

```yaml
version: 2.1

orbs:
  node: circleci/node@7

executors:
  node-22:
    docker:
      - image: cimg/node:22.12
    resource_class: medium

commands:
  setup:
    steps:
      - checkout
      - node/install-packages:
          pkg-manager: npm   # restores and saves cache keyed on package-lock.json

jobs:
  lint-and-typecheck:
    executor: node-22
    steps:
      - setup
      - run: npm run lint
      - run: npm run typecheck

  test:
    executor: node-22
    parallelism: 4
    steps:
      - setup
      - run:
          name: Run tests split by timings
          command: |
            TESTFILES=$(circleci tests glob "src/**/*.test.js" | circleci tests split --split-by=timings)
            npx jest --ci --reporters=default --reporters=jest-junit $TESTFILES
          environment:
            JEST_JUNIT_OUTPUT_DIR: ./test-results
      - store_test_results:
          path: ./test-results

  build:
    executor: node-22
    steps:
      - setup
      - run: npm run build
      - persist_to_workspace:
          root: .
          paths: [dist]

  deploy-prod:
    executor: node-22
    steps:
      - checkout
      - attach_workspace:
          at: .
      - run: ./scripts/deploy.sh production   # credentials come from the context

workflows:
  ci:
    jobs:
      - lint-and-typecheck
      - test
      - build:
          requires: [lint-and-typecheck, test]
      - hold-for-approval:
          type: approval
          requires: [build]
          filters:
            branches:
              only: main
      - deploy-prod:
          context: aws-production
          requires: [hold-for-approval]
          filters:
            branches:
              only: main
```

Notes: the `node` orb handles install and cache. For AWS access, prefer CircleCI OIDC tokens with an IAM role over stored keys. CircleCI has been steering new configs to its "Functions" feature, and the node orb continues to be maintained for existing pipelines. Pin the orb version in production configs and verify the current major.

### 43. What does a GitHub Actions workflow look like for a Node app?

```yaml
name: CI

on:
  pull_request:
  push:
    branches: [main]
  merge_group:

permissions:
  contents: read

concurrency:
  group: ci-${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: ${{ github.event_name == 'pull_request' }}

jobs:
  verify:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    strategy:
      matrix:
        node-version: [20, 22]
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v6
        with:
          node-version: ${{ matrix.node-version }}
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test -- --ci
      - run: npm run build

  deploy:
    needs: verify
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production
    permissions:
      id-token: write   # required for OIDC
      contents: read
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v6
        with:
          node-version: 22
          cache: npm
      - uses: aws-actions/configure-aws-credentials@v5
        with:
          role-to-assume: arn:aws:iam::123456789012:role/github-deploy-prod
          aws-region: eu-west-1
      - run: npm ci
      - run: npx sam build && npx sam deploy --no-confirm-changeset --no-fail-on-empty-changeset
```

Key points: least-privilege `permissions`, `concurrency` to cancel superseded runs, a protected `production` environment with required reviewers, and OIDC instead of access keys. For higher assurance, pin third-party actions to a full commit SHA and let Dependabot update them.

### 44. How do you give a pipeline AWS access with OIDC instead of long-lived keys?

Long-lived IAM user keys stored as CI secrets can leak and rarely get rotated. With OIDC federation, the CI provider issues a short-lived signed token for each job. AWS verifies it against an IAM OIDC identity provider and lets the job assume a role through `sts:AssumeRoleWithWebIdentity`, returning temporary credentials.

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": { "Federated": "arn:aws:iam::123456789012:oidc-provider/token.actions.githubusercontent.com" },
    "Action": "sts:AssumeRoleWithWebIdentity",
    "Condition": {
      "StringEquals": { "token.actions.githubusercontent.com:aud": "sts.amazonaws.com" },
      "StringLike":   { "token.actions.githubusercontent.com:sub": "repo:acme/orders-service:ref:refs/heads/main" }
    }
  }]
}
```

The trust policy condition on `sub` is the control that matters. Restrict it to the exact repository and branch or environment, otherwise any repository in the organization (or any fork) could assume the role. Give the role only the permissions the deploy needs, use separate roles for each environment and account, and set a short session duration. CircleCI and GitLab support the same pattern with their own issuers.

## DevOps Practices for Leads

### 45. How do you build a production Docker image for a Node.js app?

Use a multi-stage build, a small base image, a non-root user, production-only dependencies, a health check, and a proper init process.

```dockerfile
# syntax=docker/dockerfile:1
FROM node:22-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

FROM deps AS build
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22-slim AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --chown=node:node package.json ./
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD node -e "fetch('http://localhost:3000/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "dist/server.js"]
```

Add a `.dockerignore` (`node_modules`, `.git`, `.env`). Run node directly (not via `npm start`) so signals reach the process and handle `SIGTERM` for graceful shutdown. Use an init (`docker run --init` or Kubernetes' process handling) if you spawn children. Scan images in CI. See [Docker and Kubernetes](../docker-kubernetes/README.md) for details.

### 46. What is the Twelve-Factor App and how does it apply today?

Twelve principles for portable, scalable services. The ones that matter most in interviews:

- **Config in the environment**: no environment-specific values in code or images. Validate config at startup (for example with zod or envalid) and fail fast.
- **One codebase, many deploys**, **explicit dependencies** (lockfile), and **build, release, run** as separate stages (immutable releases).
- **Stateless processes**: store state in backing services (DynamoDB, Redis, S3), not local disk or memory, so any instance can be replaced.
- **Disposability**: fast startup and graceful shutdown.
- **Logs as event streams**: write structured JSON to stdout and let the platform ship it.
- **Dev/prod parity**, **admin tasks as one-off processes** (migrations as a job, not at app startup in every instance).

Serverless maps well: Lambda is stateless and config lives in environment variables and Parameter Store.

### 47. What are the pillars of observability and what do you alert on?

- **Logs**: structured JSON with a correlation or request ID, log levels, and no secrets or personal data. In AWS, CloudWatch Logs with Logs Insights, or a shipped backend.
- **Metrics**: numeric time series. Use the RED method for services (rate, errors, duration) and USE for resources (utilization, saturation, errors). Track percentiles (p95, p99), not averages.
- **Traces**: follow a request across services and queues (OpenTelemetry, AWS X-Ray). Propagate trace context through SQS and SNS message attributes.
- **Alerts**: alert on symptoms users feel (error rate, latency, failed jobs, queue age, DLQ depth) rather than causes (CPU at 80 percent). Every alert needs an owner and a runbook, and should be actionable. Page only for things that need a human now.

Observability lets you ask new questions about unknown failures, while monitoring watches for known failure modes. High-cardinality data and good instrumentation matter more than the tool brand.

### 48. What are SLIs, SLOs, SLAs and error budgets?

- **SLI** (indicator): a measured quantity, such as the share of requests under 300 ms and non-5xx.
- **SLO** (objective): the internal target for the SLI, for example 99.9 percent over 30 days.
- **SLA** (agreement): a contractual commitment with consequences (credits), usually looser than the SLO.
- **Error budget**: 100 percent minus the SLO. At 99.9 percent over 30 days that is about 43 minutes of allowed failure.

The budget makes reliability a shared product decision. While budget remains, ship features at the normal pace. When it is spent, slow releases and prioritize reliability work. Use burn-rate alerts (alerting on how fast budget is consumed over short and long windows) to catch issues early without noisy threshold alerts.

### 49. How do you run incident response, on-call and postmortems?

**During an incident**: declare it, assign an incident commander (coordinates, does not debug), a communications lead (status page and stakeholders) and responders. Mitigate first (rollback, flag off, scale, fail over), investigate later. Keep a timeline in a shared channel. Communicate on a fixed cadence.

**On-call**: a rotation of enough people (at least five to six for sustainability), documented runbooks, a clear escalation path, severity definitions, compensation or time off, and a limit on pages per shift. Treat alert noise as a bug.

**Postmortem**: blameless, written within days, covering impact, timeline, detection, root causes and contributing factors (the five whys, but beware of one "root cause"), what went well, and action items with owners and dates. Track action items to completion. Share them widely, since the point is organizational learning.

### 50. What are the DORA metrics and how do you improve them?

| Metric | Measures | How to improve |
| --- | --- | --- |
| Deployment frequency | How often you deploy to production | Small batches, trunk-based development, automation |
| Lead time for changes | Commit to running in production | Faster CI, smaller PRs, quick reviews, no manual gates |
| Change failure rate | Share of deployments causing failure that needs remediation | Better tests, canary releases, feature flags |
| Failed deployment recovery time (formerly MTTR) | Time to restore service after a failed deploy | Fast rollback, observability, runbooks |

Newer DORA reports also look at rework rate and overall delivery stability. Use the metrics to improve the system, not to rank teams or individuals, because that invites gaming. Collect them from Git and deployment events automatically.

### 51. What FinOps basics should an engineering lead know on AWS?

- **Visibility**: tag every resource (team, service, environment), use Cost Explorer, Cost and Usage Reports and budgets with alerts, and show each team its own costs.
- **Right-size and shut down**: remove idle resources, schedule non-production environments off-hours, choose Graviton instances, and set log retention (CloudWatch Logs is a common surprise).
- **Pricing models**: Savings Plans or Reserved capacity for steady load, Spot for fault-tolerant work, DynamoDB on-demand for spiky traffic and provisioned with auto scaling for steady traffic.
- **Serverless**: Lambda cost scales with memory times duration. Tune memory (the AWS Lambda Power Tuning tool), avoid long polling waste, batch SQS messages.
- **Data transfer**: NAT gateway data processing and cross-AZ or cross-region traffic are common hidden costs. Use VPC endpoints for S3 and DynamoDB.
- **CI cost**: cache, cancel redundant runs, right-size runners, set artifact retention.

See [AWS](../aws/README.md) for service-level detail.

### 52. What deployment concerns are specific to AWS Lambda?

- **Packaging**: zip (up to 250 MB unzipped including layers) or container image (up to 10 GB). Bundle with esbuild, tree-shake, exclude the AWS SDK v3 if the runtime provides it, and keep packages small for faster cold starts.
- **Cold starts**: reduce by small bundles, lazy-initializing heavy clients outside the handler only when reused, avoiding VPC attachment unless needed, more memory (which also gives more CPU), and provisioned concurrency or SnapStart where applicable (SnapStart availability depends on the runtime; check current docs).
- **Versions and aliases**: publishing a version freezes code and configuration. An alias (`live`) points at a version and supports weighted traffic for canary releases (CodeDeploy with SAM `DeploymentPreference`). Roll back by repointing the alias.
- **Config**: environment variables for non-secrets, Parameter Store or Secrets Manager for secrets, with caching to avoid calling on every invocation.
- **IaC**: define function, role, event sources, log group with retention, alarms and DLQ in the same template.
- **Operational**: set reserved or maximum concurrency to protect downstream systems, use idempotent handlers (events are delivered at least once), partial batch responses for SQS, and structured logging with Powertools for AWS Lambda.

### 53. How do you provision DynamoDB, SQS and SNS with IaC?

Define them in the same template as the services that use them, with explicit settings that are easy to get wrong in the console.

```yaml
# template.yaml (AWS SAM)
AWSTemplateFormatVersion: "2010-09-09"
Transform: AWS::Serverless-2016-10-31

Resources:
  OrdersTable:
    Type: AWS::DynamoDB::Table
    DeletionPolicy: Retain
    Properties:
      BillingMode: PAY_PER_REQUEST
      AttributeDefinitions:
        - { AttributeName: pk, AttributeType: S }
        - { AttributeName: sk, AttributeType: S }
      KeySchema:
        - { AttributeName: pk, KeyType: HASH }
        - { AttributeName: sk, KeyType: RANGE }
      PointInTimeRecoverySpecification:
        PointInTimeRecoveryEnabled: true

  OrdersDlq:
    Type: AWS::SQS::Queue
    Properties:
      MessageRetentionPeriod: 1209600

  OrdersQueue:
    Type: AWS::SQS::Queue
    Properties:
      VisibilityTimeout: 180      # at least 6x the function timeout
      RedrivePolicy:
        deadLetterTargetArn: !GetAtt OrdersDlq.Arn
        maxReceiveCount: 5

  OrderEvents:
    Type: AWS::SNS::Topic

  OrderEventsToQueue:
    Type: AWS::SNS::Subscription
    Properties:
      TopicArn: !Ref OrderEvents
      Protocol: sqs
      Endpoint: !GetAtt OrdersQueue.Arn
      RawMessageDelivery: true

  OrdersQueuePolicy:
    Type: AWS::SQS::QueuePolicy
    Properties:
      Queues: [!Ref OrdersQueue]
      PolicyDocument:
        Statement:
          - Effect: Allow
            Principal: { Service: sns.amazonaws.com }
            Action: sqs:SendMessage
            Resource: !GetAtt OrdersQueue.Arn
            Condition:
              ArnEquals: { "aws:SourceArn": !Ref OrderEvents }

  ProcessOrderFunction:
    Type: AWS::Serverless::Function
    Properties:
      Runtime: nodejs22.x
      Handler: index.handler
      CodeUri: src/
      Timeout: 30
      AutoPublishAlias: live
      Policies:
        - DynamoDBCrudPolicy: { TableName: !Ref OrdersTable }
      Environment:
        Variables:
          TABLE_NAME: !Ref OrdersTable
      Events:
        Queue:
          Type: SQS
          Properties:
            Queue: !GetAtt OrdersQueue.Arn
            BatchSize: 10
            FunctionResponseTypes: [ReportBatchItemFailures]
```

Points to mention: a dead-letter queue on every queue, visibility timeout larger than the consumer timeout, `Retain` and point-in-time recovery on stateful tables, least-privilege policies generated per function, and an SQS queue policy letting SNS publish. Do not rename logical IDs of stateful resources, because CloudFormation will replace them. See [AWS](../aws/README.md).

### 54. When do you use AWS Secrets Manager and when Parameter Store?

| Aspect | Secrets Manager | SSM Parameter Store |
| --- | --- | --- |
| Primary use | Credentials and API keys, especially rotating ones | Configuration values and simple secrets |
| Rotation | Built-in rotation (Lambda-based, native for RDS) | None built in |
| Cost | Charged per secret per month plus API calls | Standard tier free, advanced tier paid |
| Size | Up to 64 KB | 4 KB standard, 8 KB advanced |
| Cross-account and replication | Supported, multi-region replication | Limited |

Use Secrets Manager for database credentials and third-party keys that rotate, and Parameter Store (`SecureString`) for feature configuration and cheap secrets. In both cases, grant access by IAM role to the specific ARN, cache values in the function or process for a short TTL, and never put the secret value in the CloudFormation template or environment variables as plain text. Use dynamic references (`{{resolve:secretsmanager:...}}`) or have the application fetch at runtime.

### 55. How do you secure the software supply chain in a Node project?

- **Lockfiles and `npm ci`** for reproducible installs. Review lockfile diffs in PRs.
- **Automated updates**: Dependabot or Renovate for dependencies and GitHub Actions, with grouped PRs and auto-merge only for patch updates that pass CI.
- **Vulnerability scanning**: `npm audit`, GitHub dependency review on PRs, container scans (Trivy, Grype), and triage by reachability and severity rather than raw counts.
- **Install-time risk**: consider `--ignore-scripts` in CI where possible, use pnpm's `onlyBuiltDependencies` allowlist, set a minimum release age for new versions, and guard against typosquatting and dependency confusion (scoped packages, registry configuration).
- **Provenance**: publish with `npm publish --provenance` from CI (or npm trusted publishing with OIDC) so consumers can verify which commit and workflow built a package. Verify with `npm audit signatures`.
- **SBOM**: generate CycloneDX or SPDX files (`npm sbom`, Syft) and attach them to releases.
- **Pipeline hardening**: pin actions by SHA, minimal token permissions, protected branches, and no secrets for fork PRs. Use build attestations (SLSA) for higher assurance.

The September 2025 npm ecosystem attacks (compromised maintainer accounts and self-propagating malware) are a good example to cite: they argue for phishing-resistant MFA, short-lived tokens, and delayed adoption of brand-new releases. See [Security](../security/README.md).

### 56. How do you manage releases for a product with multiple teams?

- **Decouple deploy from release** with feature flags so teams ship independently and product decides exposure.
- **Independent deployability**: each service has its own pipeline and versioned, backward-compatible APIs and events (contract tests with Pact or schema registries prevent breaking consumers).
- **Shared cadence only when needed**: for coordinated launches use a release calendar, a flag-based launch checklist, and a release captain role. Avoid a global "release train" with a code freeze unless regulation forces it.
- **Visibility**: a single deployment dashboard or changelog, release notes generated from Conventional Commits or Changesets, and deployment markers in observability tools.
- **Environment and test strategy**: shared staging is a bottleneck, so prefer ephemeral environments and contract tests over a full-system E2E suite.
- **Governance**: CODEOWNERS, required checks, change windows for risky systems, and a clear rollback owner.

## AI in the Pipeline

### 57. How can AI tools help in CI/CD and code review?

- **Code review assistants** (GitHub Copilot code review and similar bots) leave first-pass comments on bugs, missing tests, and risky patterns before humans look.
- **Fixing failing checks**: an assistant reads the failing CI log and the diff, proposes a fix for lint errors, type errors, a broken test or a dependency update, and opens a commit or a suggestion on the PR.
- **PR descriptions and release notes**: summarize the diff, list risks and test steps, and draft changelog entries from commits.
- **Test generation and triage**: suggest tests for changed code, cluster failures, and flag likely flaky tests.
- **Incident support**: summarize logs and timelines, and draft postmortems.

A good workflow: the engineer stays the author. The AI proposes, a human reads the full diff, CI re-runs, and a human reviewer approves. Treat AI-generated PR descriptions as drafts and check that they match what the code actually does.

### 58. What risks and guardrails apply when using AI in the pipeline?

| Risk | Guardrail |
| --- | --- |
| Wrong or subtly insecure code, "fixes" that make tests pass by weakening them | Mandatory human review, never auto-merge AI changes, review test diffs especially, keep coverage and required checks unchanged |
| Secret and data leakage to third-party models | Do not send secrets, customer data or proprietary code to unapproved services. Use approved enterprise tools with data retention terms, scrub logs |
| Prompt injection through PR text, issues, code comments or logs | Treat repository content as untrusted input. Give agents least-privilege tokens, no deploy or secret access, read-only by default |
| Excess permissions on bots | Scoped GitHub app or token, no write to protected branches, required approvals from humans |
| License and IP contamination | Use tools with duplicate-code filtering, run license scanning, follow company policy |
| Over-trust and skill erosion | Make the author accountable for every line, include AI use in the team working agreement |
| Cost and noise | Limit scope (changed files), tune bot comments so they do not become ignored noise |

State the principle plainly: AI can raise the speed of the pipeline, but accountability and the merge decision stay with people, and the existing gates (tests, scans, protected branches) remain the safety net.


## Scenario Questions

### 59. The build is red on main. What do you do?

1. **Stop the bleeding**: announce in the team channel that main is red and ask people to hold merges (or let the merge queue pause). A red main blocks everyone and hides new failures.
2. **Triage in minutes**: open the failing job. Is it a real failure, a flaky test (does re-running pass?), or infrastructure (registry down, expired token, runner issue)? Check what merged since the last green run (`git log <last-green>..main`).
3. **Fix forward or revert**: if the cause is a recent commit and the fix is not obvious within about 15 minutes, revert it (`git revert <sha>`) and restore green. Reverting is not blame, it is the fastest way to unblock the team. The author re-lands a corrected change.
4. **If flaky**: quarantine the test with a ticket and owner, do not just re-run.
5. **Follow up**: find why the PR was green but main red (stale base, missing merge queue, tests not required, environment differences). Add a merge queue or "require up-to-date branch" and make the fix systemic.

Set an explicit team rule: whoever broke main fixes or reverts it first.

### 60. A deployment caused an outage. Walk through the rollback.

1. **Detect and declare**: alerts or customer reports trigger an incident. Assign a commander and open a channel. Recent deploys are the first suspect, so check the deployment markers on dashboards.
2. **Mitigate before diagnosing**: pick the fastest safe option.
   - Feature flag: turn it off.
   - Lambda or blue-green: repoint the alias or traffic to the previous version.
   - Container service: redeploy the previous image digest.
   - Canary: halt and shift traffic back (automatic with CloudWatch alarms in CodeDeploy).
3. **Check data**: did the release run a migration or write data in a new format? If the schema change was expand-only, rolling back code is safe. If not, a rollback may need a forward fix instead.
4. **Verify recovery**: watch error rate, latency, queue depth and DLQ, and run smoke tests. Drain or redrive messages that failed (SQS DLQ redrive) and check for duplicates because consumers must be idempotent.
5. **Communicate**: status page and stakeholders at a fixed cadence.
6. **Postmortem**: blameless, with action items, for example canary with automatic rollback, a missing test, a missing alarm, or a slow rollback procedure.

The answer interviewers want: rollback is a rehearsed, automated, ideally one-click path, and you mitigate first, investigate second.

### 61. How would you reduce a 30-minute pipeline to 10 minutes?

1. **Measure**: get a per-step timeline and find the critical path. Do not guess.
2. **Parallelize**: run lint, typecheck, unit tests and build as separate parallel jobs. Split the slowest test job across N machines by timing data.
3. **Cache**: dependency cache keyed on the lockfile, build caches (TypeScript incremental, Turborepo or Nx remote cache), Docker layer cache with a good Dockerfile order (dependencies before source).
4. **Do less**: run only affected projects in a monorepo, skip jobs by changed paths (docs-only changes), and run slow E2E and security scans after merge or nightly while keeping a fast subset on PRs.
5. **Speed up the tests themselves**: remove sleeps, mock slow external calls, share setup, use in-memory or containerized local DBs reused across tests, run tests in a faster runner (Vitest or Jest with SWC instead of ts-jest type checking, with typecheck as a separate job).
6. **Better hardware and network**: larger runner class, a registry mirror close to the runners, and shallow clones when history is not needed.
7. **Stop waste**: cancel superseded runs, and remove duplicate installs between jobs.
8. **Guard the result**: track pipeline duration as a metric with a budget and alert when it regresses.

Report the expected gain for each step, because the point is prioritizing by impact.

### 62. How would you design CI/CD for a monorepo with 5 services and a React app?

**Repository**: pnpm workspaces with `apps/web` (React), `services/*` (Node or Lambda services), and `packages/*` (shared types, UI, config). Turborepo or Nx for the task graph and remote cache.

**Pipeline on PR**:

- Compute affected projects against `origin/main` (needs enough Git history).
- In parallel: lint, typecheck, unit tests for affected projects, with remote cache.
- Contract tests for changed service APIs and events, since services deploy independently.
- Build only affected artifacts. IaC `diff` or plan posted as a PR comment.
- Optional preview environment for the React app (for example per-PR hosting with a unique URL) and ephemeral backend stacks when needed.

**Pipeline on merge to main**:

- Build each affected service once, publish artifacts tagged with the Git SHA. Deploy to staging, run smoke and E2E tests, then promote to production with approval or automatically per service.
- Each service has its own deploy job and its own IaC stack, so a failure in one does not block others. Deploy shared package changes by rebuilding all dependents.
- React app: build with environment-agnostic config, upload to S3, invalidate CloudFront, use content-hashed assets and a short cache time for `index.html`.
- Use canary or aliases for Lambdas, and feature flags for cross-service changes.

**Cross-cutting**: CODEOWNERS per directory, OIDC roles per service and environment, Changesets for shared packages, Dependabot or Renovate with grouped updates, and a dashboard of deploy frequency and failure rate per service. Mention trade-offs: one large pipeline is simpler but slower, so use dynamic config or path filters to generate only the needed jobs.

### 63. How do you run a zero-downtime database migration?

Use the expand and contract pattern and treat the deploy as several small, independently reversible releases. Example: rename `users.fullname` to `users.full_name`, or split a column.

1. **Expand**: add the new column as nullable (online, no long lock). Release 1 is schema only.
2. **Dual write**: deploy code that writes both columns and still reads the old one. Old instances running at the same time stay compatible.
3. **Backfill**: copy existing data in small batches with throttling, idempotently and resumably, watching replication lag and load.
4. **Verify**: compare counts and checksums, and add a metric for rows where the values differ.
5. **Switch reads**: deploy code that reads the new column, ideally behind a flag so it is reversible.
6. **Stop writing the old column**, wait through a full release and rollback window.
7. **Contract**: drop the old column in a later release.

Database-specific cautions for PostgreSQL: use `CREATE INDEX CONCURRENTLY`, add constraints as `NOT VALID` and then `VALIDATE CONSTRAINT`, avoid table rewrites, and set `lock_timeout` so a migration fails fast instead of queuing behind long transactions and blocking traffic. Run migrations as a separate pipeline step before the app deploy (not in every app instance at startup), take a backup or snapshot first, and test the migration against production-sized data. For DynamoDB, use versioned item schemas, tolerant readers, and a background job (Scan with segments or a Step Functions map) to migrate items.

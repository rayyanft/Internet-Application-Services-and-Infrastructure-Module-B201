# Prerequisite 1: Git and GitHub Basics

> **Estimated study time:** ~1.5–2 hours

Git is a distributed Version Control System (VCS) that records the history of code changes. GitHub (or GitLab) hosts Git repositories online for backup and team collaboration. Think of Git like save checkpoints in a game—you can always roll back if a change breaks something.

## Learning Outcomes

- Configure Git identity and initialize a local repository.
- Follow the daily Git workflow: `status` → `add` → `commit` → `log`.
- Create a `.gitignore` file so `node_modules/`, `.env` files, and secrets are never committed.
- Understand basic branching and syncing with a remote repository (`push`/`pull`).

## Basic Git Workflow

```mermaid
flowchart LR
    WD["Working Directory (Edited files)"] -->|"git add"| SA["Staging Area (Prepared changes)"]
    SA -->|"git commit"| LR["Local Repository (Commit history)"]
    LR -->|"git push"| RR["Remote Repository (GitHub)"]
    RR -->|"git pull"| WD
```

## Essential Commands

| Command | Purpose |
| --- | --- |
| `git config --global user.name "Your Name"` | Set commit author name. |
| `git config --global user.email "email@example.com"` | Set commit author email. |
| `git init` | Initialize a new Git repository in the current folder. |
| `git status` | Inspect modified, untracked, and staged files. |
| `git add <file>` / `git add .` | Stage changes for the next commit. |
| `git commit -m "clear message"` | Record a snapshot with a descriptive message. |
| `git log --oneline` | View compact commit history. |
| `git checkout -b feature-name` | Create and switch to a new branch safely. |

## Recommended `.gitignore`

Create a `.gitignore` file in your project root before your first commit:

```gitignore
# Dependencies (reinstall via package.json)
node_modules/

# Secrets & environment variables
.env
.env.local

# Local databases & OS artifacts
*.db
*.sqlite
.DS_Store
```

> **Security Rule:** Never commit passwords, API keys, tokens, or SSH private keys. If a secret is accidentally pushed, rotate/revoke it immediately—deleting the file in a later commit does not remove it from Git history.

## Hands-on Steps

1. Install Git from [git-scm.com](https://git-scm.com/) and verify with `git --version`.
2. Create a folder `git-practice`, navigate into it, and run `git init`.
3. Add a `.gitignore` using the template above and a `README.md` describing your practice project.
4. Run `git status`, `git add .`, and `git commit -m "docs: add README and gitignore"`.
5. Create a branch `git checkout -b practice-branch`, edit `README.md`, and commit again.
6. Run `git log --oneline` to inspect your commit history.

## Module Assignment

Create a local repository with at least 3 meaningful commits, a `.gitignore` excluding `.env` and `node_modules/`, and a `.env.example` containing placeholder keys without real secrets (e.g., `PORT=3000`). Submit the output of `git status` and `git log --oneline`.

## References

- [Git Documentation](https://git-scm.com/doc)
- [Pro Git Book (Free)](https://git-scm.com/book/en/v2)
- [GitHub Docs: Ignoring files](https://docs.github.com/en/get-started/getting-started-with-git/ignoring-files)

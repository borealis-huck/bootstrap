---
name: bootstrap-huck
description: Creates a new {Podlet | Layout | Plain} Huck project
allowed-tools: Read, Write, Edit, Grep, Glob, Bash
allowed-paths: ./references/**
version: 0.0.1
license: MIT
---

## When to use

When creating a new Huck project, either in an existing monorepo or as a standalone repository.

## Steps

1. **Gather user input** - Ask the user for:
    - Project type: Podlet, Layout, or Plain
        Do NOT ask the user this question if they specified it in the prompt - e.g. if they asked for a "new Huck Podlet"
    - Project name (suggest ONE name, but allow custom input)
    - Destination folder (offer current folder or a new folder based on project name)
    - Package manager: `npm` or `pnpm` (only these two options)
    - Client framework: React or Lit (default is Lit). Only applicable for Podlet and Layout projects, not Plain.
        Do NOT ask this if the user already specified it - e.g. if they asked for a "new Huck Podlet with React"
    - Include deployment files? (yes/no) - GitHub Actions workflows and Dockerfile for CI/CD

2. **Scaffold the project**
   - Copy the appropriate scaffold files from `./references/{type}/scaffold/` to the destination folder

3. **Apply common configuration**
   - Follow `./references/common/DIRECTIONS.md` to configure package.json and install dependencies

4. **Apply type-specific configuration**
   - Follow `./references/{type}/DIRECTIONS.md` for any additional setup

5. **(Optional) Add React client framework**
   - If the user chose React as the client framework (Podlet or Layout only), follow `./references/client-react/DIRECTIONS.md`
   - This replaces the default Lit-based client with React, including scaffold files, dependency installation, and config updates

6. **(Optional) Add deployment files**
   - If the user chose to include deployment files, copy contents from `./references/deploy/` to the destination folder
   - This includes GitHub Actions workflows (`.github/workflows/`) and a `Dockerfile`

7. **Install dependencies**
   - Run the package manager install command

## References

- ./references/common/DIRECTIONS.md -- Common steps for all Huck projects
- ./references/podlet/DIRECTIONS.md -- For bootstrapping a new Huck Podlet
- ./references/layout/DIRECTIONS.md -- For bootstrapping a new Huck Layout
- ./references/plain/DIRECTIONS.md -- For bootstrapping a plain Huck project (neither Podlet nor Layout)
- ./references/client-react/DIRECTIONS.md -- Optional add-on: replaces Lit with React for client-side rendering (Podlet or Layout)
- ./references/deploy/ -- Optional deployment files (GitHub Actions workflows and Dockerfile)

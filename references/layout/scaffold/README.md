# Welcome to your new app

To get started, clone the repository and run `npm install`.

```sh
git clone git@github.schibsted.io:my-org/my-huck-layout.git
cd my-huck-layout
npm install
```

You should run `npm run docs` or read the markdown documentation in [`docs/`](./docs/README.md).

Run `npm run dev` to start the development server. You might want to look at the [list of of known issues](https://github.schibsted.io/nmp-web/self-service/issues/132).

Some setup tasks for you:

- [ ] Run `npm install` and commit the generated lockfile.
  ```sh
  npm install
  git add .
  git commit -m "Generated lock file"
  ```
- [ ] Set up translations sync
  - [ ] Ask for a Crowdin project ID in [#nmp-i18n](https://sch-chat.slack.com/archives/C04N6H2L0LS).
  - [ ] Add that project ID as a [GitHub Repository variable](https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/store-information-in-variables#creating-configuration-variables-for-a-repository) named `CROWDIN_PROJECT_ID`.
  - [ ] Rename `.github/workflows/crowdin.yml.disabled` to `.github/workflows/crowdin.yml`.
- [ ] Turn on deploys to production when ready by renaming `.fiaas/<brand>-prod.yml.disabled` to `.fiaas/<brand>-prod.yml`.

---

# my-huck-layout

A Huck Layout application.

## Documentation

Run `npm run docs` or [read it on Backstage](https://backstage.nmp.tech/docs/default/Component/my-huck-layout).

- [Getting started](./docs/README.md)
- [Development](./docs/development.md)
- [Configuration](./docs/configuration.md)
- [Images](./docs/images.md)
- [Architecture](./docs/architecture.md)
- [Debugging](./docs/debugging.md)
- [Deployment](./docs/deployment.md)
- [Monitoring](./docs/monitoring.md)

## Run scripts

[Run scripts](https://docs.npmjs.com/cli/v7/commands/npm-run-script) are commands run from the root of the project, from a terminal:

| Command                  | Action                                                                                                                                                      |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm install`            | Installs dependencies                                                                                                                                       |
| `npm run build`          | Builds client and server for production                                                                                                                     |
| `npm start`              | Starts the server in production mode                                                                                                                        |
| `npm run dev`            | Starts local dev server at `local.<brand>.<tld>:8080`, ex. [local.tori.fi:8080](http://local.tori.fi:8080) with automatic restart when server files change. |
| `npm run docs`           | Starts a limited local Backstage instance to preview the TechDocs in `docs/`                                                                                |
| `npm test`               | Runs unit tests                                                                                                                                             |
| `npm run lint`           | Does a check with [ESLint](./.eslintrc)                                                                                                                     |
| `npm run l10n:extract`   | When you add or remove strings from source code (see [Localization](#localization-l10n))                                                                    |

You can view all configured _run scripts_ by running: `npm run`

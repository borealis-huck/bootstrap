## What to do

- Set the `name` field in `package.json` to the project's name.
- Set the `engines.node` field in `package.json` to current Node LTS (e.g. `24`).
- Set the `packageManager` field in `package.json` to the chosen package manager, use the latest version available.
- Copy everything in the `scaffold` directory to the destination folder.
- For all dependencies, pin the version to the latest available. This means you need to install the dependency first, then read the version from `package.json` and set it accordingly.
- Install the following dependencies
    - `@nmp-js/huck`
- Install the following devDependencies
    - `vite`

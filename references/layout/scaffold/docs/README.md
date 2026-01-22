# Getting started

Welcome to your Huck Layout application.

To get started, clone the repository and run `npm install`.

```sh
git clone git@github.schibsted.io:my-org/my-huck-layout.git
cd my-huck-layout
npm install
```

This assumes you have a current version of [Node Long term support (LTS)](https://nodejs.org/en) and [access to Artifactory](https://pages.github.schibsted.io/nmp-web/borealis-docs/recipes/artifactory/).

## Project structure

Here is a brids-eye view of the project structure. 
There is more detailed information in [development](./development.md) and [debugging](./debugging.md).

```
/
├── .fiaas/                        # FIAAS deployment configuration files
├── .github/                       # workflows that run on pull requests and merges to main
├── build/                         # output from server build
├── huck.config.js                 # main entrypoint for all Huck applications.
├── locale/                        # translation files
│   ├── <lang>.po
│   └── <lang>.mjs
├── public/
│   ├── assets/                    # output from client build, gets uploaded to Eik
│   └── images/                    # place any infrequently changing static assets here such as images
├── clent/
│   └── components/                # where you can put web components
│   │   └── confetti.ts            # sample Web Component
│   └── main.ts                    # entrypoint for client-side scripts
└── package.json
```

## Runtime environments

Your application is deployed to URLs like:

- https://dev.blocket.se/my-huck-layout/
- https://www.blocket.se/my-huck-layout/
- https://dev.dba.dk/my-huck-layout/
- https://www.dba.dk/my-huck-layout/
- https://dev.finn.no/my-huck-layout/
- https://www.finn.no/my-huck-layout/
- https://dev.tori.fi/my-huck-layout/
- https://www.tori.fi/my-huck-layout/

## Related documentation

These other documentation sites are handy as reference material.

- [Astro content guide](https://www.astro-contentguide.com/)
- [Backstage documentation overview](https://backstage.nmp.tech/docs/)
- [Borealis](https://pages.github.schibsted.io/nmp-web/borealis-docs/)
- [Warp design system](https://pages.github.schibsted.io/warp-ds/docs/)

# Getting started

Welcome to your Borealis Layout application.

To get started, clone the repository and run `npm install`.

```sh
git clone git@github.schibsted.io:my-org/my-layout.git
cd my-layout
npm install
```

This assumes you have a current version of [Node Long term support (LTS)](https://nodejs.org/en) and [access to Artifactory](https://pages.github.schibsted.io/nmp-web/borealis-docs/recipes/artifactory/).

## Project structure

Here is a brids-eye view of the project structure. You can read more about the [architecture](./architecture.md)
or dive straight in to [development](./development.md) and [debugging](./debugging.md).

```
/
├── .fiaas/                        # FIAAS deployment configuration files
├── .github/                       # workflows that run on pull requests and merges to main
├── build/                         # output from server build
├── config/                        # all configuration files for hosts and environments goes here
│   └── <brand>
│       └── <environment>.json
├── locale/                        # translation files
│   ├── <lang>.po
│   └── <lang>.mjs
├── public/
│   ├── assets/                    # output from client build, gets uploaded to Eik
│   └── images/                    # place any infrequently changing static assets here such as images
├── src/
│   ├── client/                    # client side resources
│   │   └── components/            # where you can put web components
│   │   │   └── confetti.ts   # sample Web Component
│   │   └── client.ts         # entrypoint for client-side scripts
│   ├── server/
│   │   └── config.ts         # configuration schema definition
│   │   └── index.ts          # entrypoint for the server
│   │   └── server.ts         # where your server is created and configured
│   │   └── server.test.ts    # tests for server side components.
└── package.json
```

## Runtime environments

The layout is deployed to URLs like:

- https://dev.blocket.se/my-layout/
- https://www.blocket.se/my-layout/
- https://dev.dba.dk/my-layout/
- https://www.dba.dk/my-layout/
- https://dev.finn.no/my-layout/
- https://www.finn.no/my-layout/
- https://dev.tori.fi/my-layout/
- https://www.tori.fi/my-layout/

## Related documentation

These other documentation sites are handy as reference material.

- [Astro content guide](https://www.astro-contentguide.com/)
- [Backstage documentation overview](https://backstage.nmp.tech/docs/)
- [Borealis](https://pages.github.schibsted.io/nmp-web/borealis-docs/)
- [Warp design system](https://pages.github.schibsted.io/warp-ds/docs/)

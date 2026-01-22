# Application architecture

This application was generated using a [Borealis project starter](https://pages.github.schibsted.io/nmp-web/borealis-docs/why-borealis/project-starters/).

The server architecture resembles [other Borealis applications](https://pages.github.schibsted.io/nmp-web/borealis-docs/why-borealis/principles/).

## Islands architecture

The frontend is based on [Islands architecture](https://www.patterns.dev/vanilla/islands-architecture/).

In islands architecture the page is a "sea" of static HTML that JavaScript never [hydrates](https://react.dev/reference/react-dom/client/hydrateRoot) in the browser,
with small "islands" of interactivity where it's needed.

### Micro frontends <3 Islands architecture

In a micro frontend application this has the benefit that a podlet's content can be rendered on the server,
and then never be touched by JavaScript once on the client. This is good for performance, and makes podlets
much less likely to break because of a rerender.

### Each island is its own app

When running in the browser, each island is its own small app.

#### Share data between islands

Islands can still share data and messages to each other, even with reactive updates!

Check out [`@podium/store`](https://github.com/podium-lib/store?tab=readme-ov-file#podiumstore) (based on `nanostores`)
and the examples on [podium-lib.io](https://podium-lib.io/docs/guides/client-side-communication).

For reactive updates in Lit components, see [`@nanostores/lit`](https://github.com/nanostores/nanostores?tab=readme-ov-file#lit).

### How an island works in this app

In the `src/client/` directory you will find:

- The entrypoint `client.ts` which is bundled by esbuild.
- Islands in the form of web components.

The server renders the web components, including any attributes it might need in the browser.

Once the web component script is loaded and run by the browser, the component is hydrated and
interactive. Because of how web components work, you don't need to do anything specific.
Once the script is loaded it just works ✨

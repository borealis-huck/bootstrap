# Images

Images get published separately from code since they tend to change
less frequently. By versioning separately we make better use of browser
caches and save on storage.

The details are mostly handled for you by `@borealis/vite` and the
`finn/frontend-artifacts` action on GitHub Actions. Read on to see
how to use images in your code.

## Responsive images

For [responsive images](https://developer.mozilla.org/en-US/docs/Web/HTML/Responsive_images)
`@borealis/app` uses the [responsive-image](https://responsive-image.dev/)
suite of tools as well as the `@borealis/image` module.

Import an image with the `?responsive` query parameter
and render it with the image component for your view library.

```ts
// Fully responsive image.
import imageData from "./image.jpg?responsive";
```

The example above is fully responsive.
For images with a fixed size you can specify the width in the import string,
as well as on the image component.

```ts
// Set a 320px width, and include its 2x size for high pixel density displays.
import imageData from "./image.jpg?w=320;640&responsive";
```

!!! note

    	The `responsive` keyword must come last in TypeScript for
    	the types to work correctly, otherwise the compiler will complain
    	that it can't find the module (TS2307).

### Lit

```tsx
import { eik } from "@borealis/image";
import WarpElement from "@warp-ds/elements-core";
import "@responsive-image/wc";
import { html } from "lit";
import imageData from "./image.jpg?responsive";

export class MyComponent extends WarpElement {
    render() {
        return html`<responsive-image src="${eik(imageData)}" width="320" loading="eager" decoding="sync"></responsive-image>`;
    }
}
```

## Non-responsive images

For images where responsiveness is overkill
you can [use Vite's static asset handling](https://vite.dev/guide/assets.html).

You need to use the `eik` function when using the imported image
so it can get mapped correctly to the current brand's asset server.

```ts
import { html, type HtmlRenderFunction } from "@borealis/app";
import { eik } from "@borealis/image";
import imageUrl from "./image.jpg";

export const render: HtmlRenderFunction = async () => {
	return html`<img src="${eik(imageUrl)}"></img>`;
};
```

## Other static assets

For non-image assets you have a couple of options depending on your needs.

| Scenario                                                                                                         | Preferred solution                                                                                                |
| ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Stable URL with a finite cache time (f. ex. `robots.txt`).                                                       | Use [static-assets](https://github.schibsted.io/finn/static-assets#readme) and refer to the file by its pathname. |
| File sizes above [the Eik size limit](https://github.schibsted.io/finn/eik-server/blob/master/index.js#L47-L52). | [Reach out on Slack](https://sch-chat.slack.com/archives/C046FG51K).                                              |
| Other.                                                                                                           | Use [Vite's static asset handling](https://vite.dev/guide/assets.html) to upload the asset to Eik.                |



## TypeScript configuration

The ResponsiveImage plugin works on image imports that ends with the `responsive` query parameter.
To make TypeScript accept such imports you need this in a file called `types/responsive-image.d.ts`:

```ts
// file: types/responsive-image.d.ts

// To make TS understand ResponsiveImage imports we have to tag them using a `responsive` query parameter, that has to come *last*!
// We cannot use something like `*.jpg*` that works with queries, as TS only supports a single wildcard.
// See https://github.com/microsoft/TypeScript/issues/38638
declare module "*responsive" {
	import { ImageData } from "@responsive-image/core";
	const value: ImageData;
	export default value;
}
```

## Server-side setup

The main function you will be using is `eik`, exported from `@borealis/image`.

Before you can use that function, however, you must run `configure`
so the `eik` function knows how to generate the correct links.

```ts
import { configure, clientConfig } from "@borealis/image/server";
import { eik, type ImageData } from "@borealis/image";
import imageData from "./image.jpg?responsive"; // note the ?responsive query parameter here

// By default this reads from eik-image.json in the current working directory,
// but you can give it a path to a different config if you'd like to.
await configure();

app.get(layout.pathname(), (req, res) => {
	const imageData: ImageData = eik(imageData);

	res.podiumSend(
		`your layout/podlet HTML`,
		// In order for client-side code to work properly we must
		// include some configuration in the document, produced
		// by the clientConfig function.
		//
		// Markup in podiumSend's second argument goes in `<head>`.
		// The ID passed to `clientConfig` must be the same as
		// when calling the client-side version of `configure`.
		clientConfig("my-application"),
	);
});
```

## Client-side setup

Client-side configuration happens in `src/client/client.ts`:

```ts
import { configure } from "@borealis/image/client";
import "./components/confetti.js";

const applicationName = "my-huck-layout";
configure(applicationName);
```

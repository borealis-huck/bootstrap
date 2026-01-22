# Development

To start the development server, run

```sh
npm run dev
```

If you need HTTPS on localhost, set `HTTPS=true` or change the `https` [configuration](./configuration.md). You'll need to ignore any browser warnings about untrustworthy connections.

```sh
# DO NOT USE IN PRODUCTION!
HTTPS=true npm run dev
```

The console should print clickable links you can use to open the layout in your browser.

## Hostnames

If you haven't already, it's recommended you set up a hosts file to alias for example `local.finn.no` to localhost.

- On macOS and Linux this is usually done in the file `/etc/hosts`.
- On Windows you may find the hosts file on `C:\Windows\System32\drivers\etc\hosts`.

```
# Add these entries to your hosts file
127.0.0.1	local.blocket.se
127.0.0.1	local.dba.dk
127.0.0.1	local.finn.no
127.0.0.1	local.tori.fi
```

## Routes

This layout is an [Express](https://expressjs.com/)-based [Layout](https://pages.github.schibsted.io/nmp-web/borealis-docs/layouts/layouts/) server.
The development server is set up to automatically restart when you save changes.

To add new routes, first add a route handler to `src/server.ts`.
You might want to copy an existing route handler and tweak some key variables.

### Route handler

```js
// Use layout.pathname() as a base for other routes
app.get(layout.pathname() + "/other-route", async (req, res) => {
	const incoming = res.locals.podium;
	const locale = res.locals.locale;
	i18n.activate(locale);

	// Double-check you fetch only the podlets you need.
	const [header, broadcast, consents, footer] = await Promise.all([
		headerPodlet.fetch(incoming),
		broadcastPodlet.fetch(incoming),
		consentsPodlet.fetch(incoming, {
			query: {
				userAgent: req.header("User-Agent"),
				notLoggedInUserId: req.cookies && req.cookies.USERID,
			},
		}),
		footerPodlet.fetch(incoming),
	]);

	incoming.podlets = [header, broadcast, consents, footer];

	incoming.view = /** @type {import("@finn-no/html-template).TemplateOptions} */ ({
		// Remember to give this new route a proper title and description.
		title: i18n.t({ id: "other-page.title", message: "My Layout" }),
		description: i18n.t({ id: "other-page.description", message: "A Borealis Layout application" }),
	});

	// Here you can for example pass data you got from an API in as props.
	const props = {};
	const html = renderOtherPage(props);

	// Finally send back the response with the header, your application and the footer!
	res.podiumSend(`${header}${broadcast}
		${html}
		${consents}${footer}`);
});
```

Once you have a route handler, it's time to create a module that will render our page contents.

### Page render function

Create `src/server/pages/other-page.ts` and add the page contents inside a `render` function.

You can structure your page contents in other modules as you like.

- You can break a large page up into smaller functions that return HTML as strings.
- Or you can use Lit for everything, and have some components be server-side only (not included in `src/client/client.ts`).
- Or you can use some other server-side [templating engines](https://expressjs.com/en/guide/using-template-engines.html).

```jsx
import { i18n } from "@lingui/core";
import { render as ssr } from "@lit-labs/ssr";
import { html } from "lit";

// Remember to import any web components you want to render on the server.
import "../../client/components/confetti.js";

export default function render(props) {
	const component = [...ssr(html`<pop-confetti></pop-confetti>`)].join("");
	return `
		<main>
			Other page content.

			${component}
		</main>
	`;
}
```

However you generate your HTML, now you should be able to visit this new route in your browser and see the page you just added.

### Data fetching

Data fetching should be done in the route handler, not in Lit components.
Fetch data at the same time as you fetch podlets, then pass in the data as props
to the page render function.

```js
const [data, ...podlets] = await Promise.all([
	// Fetch data as you fetch podlets to do as little network waiting as possible.
	fetch("http://my-service/api/foo.json").then((res) => res.json()),
	headerPodlet.fetch(incoming),
	footerPodlet.fetch(incoming),
]);

// Pass in data to the page's `render` function using props.
const props = {
	data,
};
const html = renderIndex(props);
```

```jsx
// The `props` object gets passed to the render function.
export default function render({ data }) {
	return `
		<main>
			Page content
		</main>
	`;
}
```

### APIs

You can add APIs that get called from the browser.
They work as other Express routes do, only they typically return JSON.

```js
app.get(layout.pathname() + "/api", async (request, response) => {
	const result = await doWork();
	response.json(result);
});
```

See the [Borealis docs on API routes](https://pages.github.schibsted.io/nmp-web/borealis-docs/layouts/api-routes/) for other examples.

### Ingress

[FIAAS HTTP ingresses](https://backstage.nmp.tech/docs/default/component/techdocs-aurora-infra/troubleshooting/http-ingress/) control which URLs are routed to what apps.

As long as you use `layout.pathname()` as the base for routes you don't need to worry about it, the ingress is already configured.
However, if you're adding additional "root" routes, check the linked documentation to make sure the ingresses work across brands (slightly different syntaxes).
The ingress is configured in the individual files in `.fiaas/` (one per brand and environment).

## Manage translations

Translations are synced between the layout and Crowdin, the company's translation management system, using GitHub Actions. This workflow is found in `.github/workflows/crowdin.yml`.

We use [Lingui](https://pages.github.schibsted.io/nmp-web/borealis-docs/localization/lingui/) to use these translations in application code.

### Adding new strings

Add the "developer English" string to your code using the [`i18n.t` function](https://lingui.dev/ref/core#i18n.t).

Once you've added the Englishs tring, run the extract step. Commit the updated `.po` files.

```sh
npm run i10n:extract
```

The `.po` file will be synced to Crowdin, translated, and you'll get a pull request with the translations
and [compiled JavaScript](https://lingui.dev/ref/cli#compile). Review and merge the PR, and you're done!

The [Borealis documentation](https://pages.github.schibsted.io/nmp-web/borealis-docs/localization/localization/)
has more on how this works.

## Secrets and variables

See [Configuration](./configuration.md).

## Testing

We use [Vitest](https://vitest.dev/) as our test runner and framework.

Run all tests with `npm test`.

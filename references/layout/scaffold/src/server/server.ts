import { getValues } from "@borealis/aurora";
import { BorealisLayout, type BorealisLayoutOptions } from "@borealis/layout-express";
import { clientConfig } from "@borealis/image/server";
import { i18n } from "@lingui/core";
import Layout, { html } from "@podium/layout";
import express from "express";
import type { Logger } from "pino";
import promClient from "prom-client";
import { messages as da } from "../../locales/da.mjs";
import { messages as en } from "../../locales/en.mjs";
import { messages as fi } from "../../locales/fi.mjs";
import { messages as nb } from "../../locales/nb.mjs";
import { messages as sv } from "../../locales/sv.mjs";
import { configureEik } from "./eik.js";
import { render } from "./render.js";
import config from "./config.js";

type ServerOptions = {
	development: boolean;
	logger: Logger;
	login?: BorealisLayoutOptions["login"];
};

/**
 *
 * This is the web server of your Layout application.
 * It is configured with the minimum requirements for a Borealis Layout.
 *
 * See the [documentation](https://pages.github.schibsted.io/nmp-web/borealis-docs/layouts/layouts/) to learn more.
 */
export async function createServer(opts: ServerOptions) {
	const { development, logger, login } = opts;
	const { env = "local" } = getValues();
	const grace = config.get("grace");
	const port = config.get("port");

	const pathname = `/${config.get("name")}`;
	const applicationName = config.get("name") as string;

	const layout = new Layout({
		name: applicationName,
		pathname,
		logger,
	});

	// We need to load all languages to make them available on the incoming request.
	const translations = { da, en, fi, nb, sv };
	i18n.load(translations);

	// A Layout can be configured to load Podlets, for our application we want to add the
	// common header & footer templates. First we need to register them with the Layout.
	const headerPodlet = layout.client.register({
		name: "header",
		uri: config.get("podlets.header"),
	});

	const broadcastPodlet = layout.client.register({
		uri: config.get("podlets.broadcast"),
		name: "broadcast",
	});

	const consentsPodlet = layout.client.register({
		uri: config.get("podlets.consents"),
		name: "consents",
	});

	const footerPodlet = layout.client.register({
		name: "footer",
		uri: config.get("podlets.footer"),
	});

	const options = {
		express: {
			v5: true,
		},
		grace,
		https: undefined as object | undefined,
		login,
		metrics: {
			client: promClient,
		},
		port,
		tracking: {
			applicationName,
			percentage: config.get("tracking.percentage"),
		},
	};

	// The server can be run in HTTPS mode by setting the `https` key in the config to true or using HTTPS=true npm start.
	if (development && config.get("https")) {
		const selfsigned = await import("selfsigned");
		const PEMS = selfsigned.generate([{ name: "commonName", value: config.get("name") as string }], { days: 365 });
		options.https = { credentials: { key: PEMS.private, cert: PEMS.cert } };
	}

	const app = express();
	const viteDevServer = !development
		? undefined
		: await import("vite").then((vite) =>
				vite.createServer({
					server: { middlewareMode: true },
					appType: "custom",
				}),
			);

	if (viteDevServer) {
		logger.warn("Running with Vite dev server. This is not intended for production!");
		layout.css({ value: "__uno.css" });
		app.use(viteDevServer.middlewares);
	}

	const borealisLayout = new BorealisLayout(app, layout, env, options);
	app.use(await borealisLayout.middleware());

	// Prefetch and cache the registered podlet's manifest
	await layout.client.refreshManifests();

	// Configure links to client-side JavaScript and CSS
	await configureEik({
		layout,
		development,
	});

	// This registers the "pathname" for the layout as a route on your server.
	app.get(layout.pathname(), async (req, res) => {
		const incoming = res.locals.podium;
		const locale = res.locals.locale;

		// Activate the correct language for the request
		i18n.activate(locale);

		// Earlier we registered the header & footer podlets with the layout,
		// now we need to fetch their content so we can add it to the response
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

		incoming.view = {
			locale,
			// Here we use the i18n library to get the translated values in
			title: i18n.t({ id: "page.title", message: "Borealis Layout" }),
			description: i18n.t({ id: "page.description", message: "A Borealis Layout application" }),
		};

		// Here you can for example pass data you got from an API in as props.
		const props = {
			name: "World",
		};
		const content = await render(req, res, layout, viteDevServer, "index", props);

		res.podiumSend(
			html`<div data-await-elements="pop-confetti">${header}${broadcast}${content}${consents}${footer}</div>`,

			// Include serialized configuration for the eik image function when running on the client.
			// This second arg to podiumSend ends up in `<head>`, you can use it with other markup too
			// (such as meta tags, https://pages.github.schibsted.io/nmp-web/borealis-docs/layouts/metadata/)
			clientConfig(applicationName),
		);
	});

	// Stub for consents podlet scripts on localhost
	if (development) {
		app.get(`/sourcepoint/*"0"`, async (req, res) => {
			res
				.setHeader("Content-Type", "application/javascript")
				.send(
					"console.info('[layout] Consents podlet stubbed on localhost. To test consents popup, proxy to for instance dev.finn.no/sourcepoint/v4.js');",
				);
		});
	}

	// This is an example of how you can add an API route to your server.
	// server.app.get(`${layout.pathname()}/api`, async (req, res) => {
	// 	// See https://podium-lib.io/docs/api/layout#escape for a method to escape HTML from user input
	// 	res.json({
	// 		hello: 'world',
	// 	});
	// });

	return { server: app, layout: borealisLayout };
}

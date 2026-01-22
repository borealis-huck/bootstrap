import { render as ssr } from "@lit-labs/ssr";
import { collectResultSync } from "@lit-labs/ssr/lib/render-result.js";
import Layout, { DangerouslyIncludeUnescapedHTML } from "@podium/layout";
import type { Request, Response } from "express";
import type { ViteDevServer } from "vite";
import config from "./config.js";

export async function render(
	req: Request,
	res: Response,
	layout: Layout,
	viteDevServer: ViteDevServer | undefined,
	page: string,
	props: unknown,
) {
	const rootElement = `<div id="${config.get("name")}-root"><!--ssr-content--></div>`;

	let renderFunc;
	let template;

	// Do server-side rendering differently depending on whether we're on
	// localhost using Vite's dev server, or in production using built JavaScript.
	if (viteDevServer) {
		const url = req.originalUrl.replace(layout.pathname(), "");
		template = await viteDevServer.transformIndexHtml(url, rootElement);
		({ render: renderFunc } = await viteDevServer.ssrLoadModule(`./src/server/pages/${page}.ts`));
	} else {
		template = rootElement;
		({ render: renderFunc } = await import(`./pages/${page}.ts`));
	}

	const result = collectResultSync(ssr(renderFunc(props)));

	// render the page to a string.
	const html = template.replace("<!--ssr-content-->", result);

	// We use Podium's DangerouslyIncludeUnescapedHTML here to bypass its XSS protection
	// since Lit ships its own. We trust the result of a Lit render to sanitize user input.
	return new DangerouslyIncludeUnescapedHTML({ __content: html });
}

import { i18n } from "@lingui/core";
import { eik } from "@borealis/image";
import { html } from "lit";
import heartGif from "../../assets/heart.gif";

type RenderProps = {
	name: string;
};

/**
 * Example render function for server-side rendering.
 *
 * You can use this as a starting point for your own render function with nested components,
 * use strings to make static HTML.
 *
 * @see https://lit.dev/docs/ssr/server-usage/
 */
export function render(props: RenderProps) {
	return html`
	<main class="page-container pb-56 mt-40">

		<h1>${i18n.t({ id: "page.main-heading", message: "Welcome to your Borealis layout" })}</h1>

		<div class="flex flex-col gap-24 mt-40">
			<pop-confetti
				button-label="${i18n.t({
					id: "sayhello.confetti",
					message: "Pop confetti",
					comment: "Label for the confetti button",
				})}"
				message="${i18n.t({
					id: "sayhello.message",
					message: "Hello, {message}!",
					values: { message: props.name },
					comment: "Greeting shown below the main heading",
				})}"
			></pop-confetti>

			<p>
				${i18n.t({ id: "page.suggested-next-steps", message: "The README has some suggestions and instructions for next steps, for example:" })}
			</p>
			<ol class="list-decimal marker:s-text-current px-40">
				<li>
					${i18n.t({ id: "page.suggested-next-steps.explore", message: "Explore the project structure" })}
				</li>
				<li>
					${i18n.t({ id: "page.suggested-next-steps.translations", message: "Configure your project to get translations" })}
				</li>
			</ol>

			<p>${i18n.t({ id: "page.docs-links", message: "After that, these links can be handy:" })}</p>
			<ul class="list-disc marker:s-text-current px-40">
				<li>
					<a href="https://pages.github.schibsted.io/nmp-web/borealis-docs/">
						${i18n.t({ id: "page.docs-links.borealis", message: "The Borealis docs" })}
					</a>
				</li>
				<li>
					<a href="https://pages.github.schibsted.io/warp-ds/docs/">
						${i18n.t({ id: "page.docs-links.warp", message: "The Warp design system docs" })}
					</a>
				</li>
				<li>
					<a href="https://www.astro-contentguide.com/">
						${i18n.t({ id: "page.docs-links.astro", message: "The Astro content guidelines" })}
					</a>
				</li>
				<li>
					<a href="https://backstage.nmp.tech/docs/">
						${i18n.t({ id: "page.docs-links.backstage", message: "The documentation overview on Backstage" })}
					</a>
				</li>
			</ul>

			<p>
				${i18n.t({ id: "page.signed-web-platform", message: "Love from the Web platform team 💜" })}
			</p>
		</div>
		<img
			class="my-32"
			alt="${i18n.t({ id: "page.signed-web-platform.alt", message: "Clip of Richard Walker from the Web platform team making a heart with his hands" })}"
			src="${eik(heartGif)}"
		></img>

	</main>`;
}

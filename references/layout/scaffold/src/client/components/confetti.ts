import { eik } from "@borealis/image";
import "@responsive-image/wc";
import { css, html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import vendPizza from "../../assets/pizza.jpg?w=320;640&responsive";

let audio: HTMLAudioElement;
if (typeof window !== "undefined") {
	audio = new Audio();
	audio.src = "https://www.myinstants.com/media/sounds/1gift-confetti.mp3";
}

/**
 * Sample Web Component which extends WarpElement, ensuring Shadow DOM isolation of CSS.
 *
 * @see https://lit.dev/docs/components/overview/
 * @see https://lit.dev/docs/ssr/authoring/
 * @see https://pages.github.schibsted.io/warp-ds/docs/get-started/developers/web/custom-components/
 * @see https://pages.github.schibsted.io/nmp-web/borealis-docs/podlets/podlet-isolation/
 */
export class PopConfetti extends LitElement {
	static styles = [
		css`
			.my-css {
				/* Component styles which are not available outside this component */
			}

			/* The line below is where the injected CSS goes, removing it means you get no CSS from the design system */
			@unocss-placeholder;
		`,
	];

	@property({ attribute: "button-label", type: String })
	accessor buttonLabel = "";

	@property({ type: String })
	accessor message = "";

	_tada() {
		if (audio) {
			audio.load();
			audio.play();
		}
		alert("🎉");
	}

	render() {
		return html`
			<div class="my-css flex flex-col gap-12">
				<!-- This image is immediately visible in the viewport, so should be eagerly loaded and processed -->
				<responsive-image .src=${eik(vendPizza)} width="320" loading="eager" decoding="sync"></responsive-image>
				<p>${this.message}</p>
				<div>
					<w-button @click="${this._tada}"> ${this.buttonLabel} </w-button>
				</div>
			</div>
		`;
	}
}

if (!customElements.get("pop-confetti")) {
	customElements.define("pop-confetti", PopConfetti);
}

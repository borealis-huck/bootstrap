import { configure } from "@borealis/image/server";
import type Layout from "@podium/layout";
import Eik from "@borealis/eik-client";
import path from "node:path";
import { glob } from "node:fs/promises";

let eik: Eik;

type ConfigureOptions = {
	layout: Layout;
	development: boolean;
};

/**
 * Creates Eik clients, then automatically set up links to
 * JavaScript and CSS based on the file system.
 *
 * An Eik client's job is to return different URLs depending on
 * whether the app is running on localhost (returns URLs to the
 * local development server) or not (returns URLs pointing to
 * the Eik asset server).
 */
export async function configureEik({ layout, development }: ConfigureOptions): Promise<void> {
	// Set up an Eik client for JavaScript and CSS.
	eik = new Eik();
	await eik.load();

	// configure the Eik image function
	await configure();

	if (development) {
		layout.js({
			value: "/src/client/client.ts",
			prefix: false,
			type: "module",
		});
	} else {
		// Read the /public/assets/ directory recursively and
		// add all JS and CSS files automatically.
		const cwd = process.cwd();
		const root = path.join(path.join(cwd, "public", "assets"));
		const assets = glob(`${root}/**/*.{js,css}`);

		for await (const asset of assets) {
			const file = asset.replace(root, "");
			if (file.endsWith(".js")) {
				layout.js({ ...eik.file(file), type: "module" });
			} else if (file.endsWith(".css")) {
				layout.css(eik.file(file));
			}
		}
	}
}

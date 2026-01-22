import type { LinguiConfig } from "@lingui/conf";

/**
 * This configuration is used by the Lingui library.
 * Read more here  https://pages.github.schibsted.io/nmp-web/borealis-docs/localization/lingui/
 */
const config: LinguiConfig = {
	catalogs: [
		{
			path: "locales/{locale}",
			include: ["src"],
		},
	],
	compileNamespace: "es",
	format: "po",
	locales: ["en", "fi", "nb", "da", "sv"], // NMP language locals
	sourceLocale: "en", // This should always be en, changing it will cause havoc in the translation system.
};

export default config;

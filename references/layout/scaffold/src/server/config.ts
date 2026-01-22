import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import convict from "convict";
import convictFormatWithValidator from "convict-format-with-validator";
import { getValues } from "@borealis/aurora";

/**
 * The config module sets up the application configuration.
 * First declaring the schema and then importing files from the `/config` directory for different hosts and environments.
 *
 * It is our recomendation to always have `production` configuration settings as the default and provide overrides for others environments.
 * This is the convention this project follows.
 *
 * Configuration override files are in the `config` directory.
 */
convict.addFormats(convictFormatWithValidator);

const cwd = process.cwd();

let pack = {};
try {
	pack = JSON.parse(readFileSync(join(cwd, "./package.json"), "utf-8"));
} catch (error) {
	/* empty */
	console.error(error);
}
const conf = convict({
	// @ts-expect-error: expected
	name: pack.name,
	development: {
		doc: "Application run in development mode",
		default: false,
		format: Boolean,
		env: "DEVELOPMENT",
	},
	port: {
		doc: "Server HTTP port",
		format: "port",
		default: 8080,
		env: "PORT",
		arg: "port",
	},
	grace: {
		doc: "Grace period to allow connections to finish before shutdown",
		default: 5000,
		format: "nat",
	},
	tracking: {
		percentage: {
			doc: "Percent of requests to include TrackJS. This number should never be 100 in production environments.",
			format: Number,
			default: 5,
		},
	},
	logLevel: {
		format: ["trace", "debug", "info", "warn", "error", "fatal"],
		default: "info",
		env: "LOG_LEVEL",
		arg: "log-level",
	},
	// Podlet URL configuration to make moving between environments easier.
	podlets: {
		header: {
			doc: "Header podlet",
			format: "url",
			default: "http://header/manifest.json",
		},
		broadcast: {
			doc: "Podlet for site-wide announcements",
			format: "url",
			default: "http://broadcast-podlet/manifest.json",
		},
		consents: {
			doc: "Podlet loading Sourcepoint consent management script (cookie popup)",
			format: "url",
			default: "http://consent-frontend-gdpr-popup-podlet/manifest.json",
		},
		footer: {
			doc: "Footer podlet",
			format: "url",
			default: "http://footer/manifest.json",
		},
	},
	https: {
		doc: "Whether the server should use HTTPS. Defaults to false. Only used in development.",
		default: false,
		format: Boolean,
		env: "HTTPS",
		arg: "https",
	},
});

// Load and validate configuration depending on the brand and the environment
const { brand = "blocket", env = "local" } = getValues();
if (existsSync(`${cwd}/config/${brand.toLowerCase()}/${env}.json`)) {
	conf.loadFile(`${cwd}/config/${brand.toLowerCase()}/${env}.json`);
}
conf.validate();

// Export merged configuration to the application
export default conf;

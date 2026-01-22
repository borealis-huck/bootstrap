import { pino } from "pino";
import { createServer } from "./server.js";
import config from "./config.js";

/**
 * Main entrypoint for your application.
 * It does not contain much, as all the action is in the server.js module.
 * It is split like this to make it easier to unit test your server.
 */
const logger = pino({
	timestamp: pino.stdTimeFunctions.isoTime,
	level: config.get("logLevel"),
});

try {
	// process was passed the --development flag
	const development = config.get("development") || process.argv.includes("--development");
	const { layout } = await createServer({ logger, development });

	const proto = config.get("https") ? "https" : "http";
	const port = config.get("port");
	const path = layout.layout.pathname();
	if (development) {
		console.log(`

  Server running

    - ${proto}://local.blocket.se:${port}${path}
    - ${proto}://local.dba.dk:${port}${path}
    - ${proto}://local.finn.no:${port}${path}
    - ${proto}://local.tori.fi:${port}${path}
    - ${proto}://localhost:${port}${path}

  To see the server's log output, change or remove "-L error" in package.json

`);
	}

	layout.start();
} catch (e) {
	logger.error(e, "Uncaught error in layout");
}

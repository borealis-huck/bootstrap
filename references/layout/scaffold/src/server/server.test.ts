import { describe, test, afterAll, assert } from "vitest";
import { pino } from "pino";
import supertest from "supertest";
import { LoginHelper } from "@borealis/login-test-utils";
import { createServer } from "./server.js";
import config from "./config.js";

const appName = config.get("name") as string;

describe(appName, async () => {
	const helper = new LoginHelper();
	const { server, layout } = await createServer({
		development: true,
		logger: pino({
			level: "silent",
		}),
		login: helper.getLoginConfig(),
	});
	await layout.start();

	afterAll(() => layout.stop());

	test(`answers on /${appName}`, async () => {
		const response = await supertest(server).get(`/${appName}`);
		assert.strictEqual(response.statusCode, 200);
	});

	test("has health ready checks", async () => {
		const responseReady = await supertest(server).get("/_/ready");
		assert.strictEqual(responseReady.statusCode, 204);

		const responseHealth = await supertest(server).get("/_/health");
		assert.strictEqual(responseHealth.statusCode, 204);
	});

	test("has metrics enabled", async () => {
		const responseReady = await supertest(server).get("/_/metrics");
		assert.strictEqual(responseReady.statusCode, 200);
	});

	test("Server Side Renders pop-confetti component", async () => {
		const response = await supertest(server).get(`/${appName}`);
		assert.strictEqual(response.statusCode, 200);
		assert.match(response.text, /<pop-confetti/);
	});

	test("mounts JavaScript into the document", async () => {
		const response = await supertest(server).get(`/${appName}`);
		assert.strictEqual(response.statusCode, 200);
		// We look for the .ts file, as the tests are run in development mode where Vite enables .ts files
		assert.match(response.text, /client\.ts/);
	});
});

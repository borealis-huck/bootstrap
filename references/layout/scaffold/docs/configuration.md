# Configuring

The defalt configuration is in `src/server/config.ts`.

Using [convict](https://www.npmjs.com/package/convict) the configuration
file reads overrides per brand and environment from the `config/` directory.
Variables can be configured per brand and per environment (local, dev, prod).

## Per brand

Each brand has its own subdirectory in `config/`, for example `config/blocket/`.

## Per environment

Each environment has its own JSON file in the brand subdirectory.

- `local.json`
- `dev.json`
- `prod.json`

If a file does not exist for the brand + environment it uses the default configuration for all values.

## Setting secrets

Secrets such as API keys should not be included in Git.

### Secrets in staging and production

Refer to the documentation for [Aurora](https://backstage.nmp.tech/docs/default/component/techdocs-aurora-infra/getting-started/managing-secrets/) and the [FINN](https://schibstedio.atlassian.net/wiki/spaces/FI/pages/62361852/Vault+-+Managing+secrets)
environments to learn how to create and manage secrets.

A thing to note is that the naming the secret is quite strict.

- Aurora: the name of the secret MUST equal the name of the app (e.g. `my-huck-layout`). The secret itself is a JSON which can contain multiple key/value pairs.
- FINN: the names of the secrets MUST begin with the name of the app (e.g. `my-huck-layout-`).

If your app deploys both to Aurora and to FINN, the keys in the Aurora secret should match the secret names used in FINN.

```JSON
{
  "my-huck-layout-super-secret": "changeme"
}
```

### Reading secrets

The secrets are available inside the Docker container because of `secrets_in_environment: true` in the FIAAS configuration.

- On Aurora, the key/value pairs of the secret JSON are available on `process.env`.
- On FINN, the secrets are available as files on disk as `/var/run/secrets/fiaas/<secret name>` (the file has the secret value).

This utility function helps you read the secret from both these locations.

```js
function getSecret(name) {
	// Read the secret from process.env for Aurora, localhost.
	if (process.env[name]) {
		return process.env[name];
	}

	// Read the secret that was mounted by `secrets_in_environment: true`.
	const path = `/var/run/secrets/fiaas/${name}`;
	const value = readFileSync(path, {
		encoding: "utf8",
	});
	return value;
}

const value = getSecret("my-huck-layout-super-secret");
```

### Secrets on localhost

If you need secrets on localhost, prefer using the
[built-in support for `.env` files in Node](https://nodejs.org/dist/v20.18.1/docs/api/cli.html#--env-fileconfig),
or [`dotenv`](https://www.npmjs.com/package/dotenv) if that doesn't work for you.

```sh
node --env-file=.env
```

Now you can list secrets in `.env` like this:

```
# .env
my-huck-layout-super-secret=changeme
```

The `.env` file should not be included in Git.

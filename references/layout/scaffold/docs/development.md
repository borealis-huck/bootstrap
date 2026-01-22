# Development

To start the development server, run

```sh
npm run dev
```

The console should print clickable links you can use to open the application in your browser.

## Hostnames

If you haven't already, it's recommended you set up a hosts file to alias for example `local.finn.no` to localhost.

- On macOS and Linux this is usually done in the file `/etc/hosts`.
- On Windows you may find the hosts file on `C:\Windows\System32\drivers\etc\hosts`.

```
# Add these entries to your hosts file
127.0.0.1	local.blocket.se
127.0.0.1	local.dba.dk
127.0.0.1	local.finn.no
127.0.0.1	local.tori.fi
```

### Ingress

[FIAAS HTTP ingresses](https://backstage.nmp.tech/docs/default/component/techdocs-aurora-infra/troubleshooting/http-ingress/) control which URLs are routed to what apps.

As long as you use `layout.pathname()` as the base for routes you don't need to worry about it, the ingress is already configured.
However, if you're adding additional "root" routes, check the linked documentation to make sure the ingresses work across brands (slightly different syntaxes).
The ingress is configured in the individual files in `.fiaas/` (one per brand and environment).

## Manage translations

Translations are synced between your application and Crowdin, the company's translation management system, using GitHub Actions. This workflow is found in `.github/workflows/crowdin.yml`.

We use [Lingui](https://pages.github.schibsted.io/nmp-web/borealis-docs/localization/lingui/) to use these translations in application code.

### Adding new strings

Add the "developer English" string to your code using the [`i18n.t` function](https://lingui.dev/ref/core#i18n.t).

Once you've added the Englishs tring, run the extract step. Commit the updated `.po` files.

```sh
npm run i10n:extract
```

The `.po` file will be synced to Crowdin, translated, and you'll get a pull request with the translations
and [compiled JavaScript](https://lingui.dev/ref/cli#compile). Review and merge the PR, and you're done!

The [Borealis documentation](https://pages.github.schibsted.io/nmp-web/borealis-docs/localization/localization/)
has more on how this works.

## Secrets and variables

See [Configuration](./configuration.md).

## Testing

We use [Vitest](https://vitest.dev/) as our test runner and framework.

Run all tests with `npm test`.

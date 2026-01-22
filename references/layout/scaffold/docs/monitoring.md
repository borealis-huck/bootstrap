# Logs and monitoring

We use [Elastic search](https://www.elastic.co/elasticsearch) (except Tori, which uses the Google Cloud console) to view logs, and [Grafana](https://grafana.com/) for monitoring metrics.

## Logs

| Aurora                                                    | FINN                      |
| --------------------------------------------------------- | ------------------------- |
| [Development][aurlog] (choose log source for brand + env) | [Development][finndevlog] |
| [Production][aurlog] (choose log source for brand + env)  | [Production][finnprodlog] |

For Tori, see [Tori Logging](https://backstage.nmp.tech/docs/default/component/techdocs-aurora-infra/operational/logging-tori/).

The [TechDocs aurora infrastructure docs](https://backstage.nmp.tech/docs/default/component/techdocs-aurora-infra/operational/logging-central/) explain how to find and search through logs.

Logs are retained for seven days. You can [opt in to longer or shorter retention](https://backstage.nmp.tech/docs/default/component/techdocs-aurora-infra/operational/logging-developer-guide/#retention) if you like, both for all logs and individual log lines.

### How to log things

We use [Pino](https://getpino.io/) for logging.

You configure the log level using the `logLevel` attribute of huck.config, the `--log-level` CLI flag, or the `LOG_LEVEL` environment variable.

## Monitoring

| Aurora                                                      | FINN                       |
| ----------------------------------------------------------- | -------------------------- |
| [Development][aurgraf] (choose data source for brand + env) | [Development][finndevgraf] |
| [Production][aurgraf] (choose data source for brand + env)  | [Production][finnprodgraf] |

The [TechDocs aurora infrastructure docs](https://backstage.nmp.tech/docs/default/component/techdocs-aurora-infra/operational/monitoring/) explain how to use Grafana.

### How to add your own metrics

See [Custom metrics in your application](https://pages.github.schibsted.io/nmp-web/borealis-docs/recipes/custom-metrics/) in the Borealis docs.

[aurlog]: https://logs.nmp.tech/app/discover

[aurgraf]: https://grafana.nmp.tech/d/a15652be-17bb-46ba-b7d3-9279baff9753/kubernetes-applications

[finndevlog]: https://kibana.obs.dev.finn.no/app/discover
[finnprodlog]: https://kibana.obs.prod.finn.no/app/discover

[finndevgraf]: https://grafana.finntech.no/d/000000619/kubernetes-applications
[finnprodgraf]: https://grafana.finntech.no/d/000000619/kubernetes-applications

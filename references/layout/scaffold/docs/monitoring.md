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

You configure the log level in `src/server/config.ts` or the `config/` directory (see [configuration](./configuration.md) for details).

## Monitoring

| Aurora                                                      | FINN                       |
| ----------------------------------------------------------- | -------------------------- |
| [Development][aurgraf] (choose data source for brand + env) | [Development][finndevgraf] |
| [Production][aurgraf] (choose data source for brand + env)  | [Production][finnprodgraf] |

The [TechDocs aurora infrastructure docs](https://backstage.nmp.tech/docs/default/component/techdocs-aurora-infra/operational/monitoring/) explain how to use Grafana.

### How to add your own metrics

See [Custom metrics in your application](https://pages.github.schibsted.io/nmp-web/borealis-docs/recipes/custom-metrics/) in the Borealis docs.

[aurlog]: https://logs.nmp.tech/app/discover#/?_a=(columns:!(),filters:!(),index:dba-dev,interval:auto,query:(language:kuery,query:'kubernetes.labels.app:(%22my-layout%22)%20and%20kubernetes.namespace_name:(%22my-namespace%22)'),sort:!(!('@timestamp',desc)))&\_g=(filters:!(),refreshInterval:(pause:!t,value:60000),time:(from:now-15m,to:now))

[aurgraf]: https://grafana.nmp.tech/d/a15652be-17bb-46ba-b7d3-9279baff9753/kubernetes-applications?orgId=1&refresh=1m&var-datasource=bdn2h0v2w37cwd&var-interval=$__auto_interval_interval&var-env=blocket-dev&var-owner=All&var-application=my-layout&var-namespace=my-namespace&var-frontend=All&var-code=All

[finndevlog]: https://kibana.obs.dev.finn.no/app/discover#/?_g=(filters:!(),refreshInterval:(pause:!t,value:0),time:(from:now-15m,to:now))&_a=(columns:!(message),filters:!(),index:'30907c50-abe4-11ea-a90d-b37452ff2398',interval:auto,query:(language:lucene,query:'finn_app:%22my-layout%22'),sort:!(!('@timestamp',desc)))
[finnprodlog]: https://kibana.obs.prod.finn.no/app/discover#/?_g=(filters:!(),refreshInterval:(pause:!t,value:0),time:(from:now-15m,to:now))&_a=(columns:!(message),filters:!(),index:'30907c50-abe4-11ea-a90d-b37452ff2398',interval:auto,query:(language:lucene,query:'finn_app:%22my-layout%22'),sort:!(!('@timestamp',desc)))

[finndevgraf]: https://grafana.finntech.no/d/000000619/kubernetes-applications?orgId=1&var-datasource=kub-prom-finn-fiaas-dev-gke01&var-interval=$__auto_interval_interval&var-owner=All&var-application=my-layout&var-lbdatasource=legacy-prometheus-prod&var-server=All&var-lb=.%2Ak8slb.%2A&var-code=All&var-esdatasource=&from=now-24h&to=now&var-backend=my_layout-backend
[finnprodgraf]: https://grafana.finntech.no/d/000000619/kubernetes-applications?orgId=1&var-datasource=kub-prom-finn-fiaas-prod-gke01&var-interval=$\__auto_interval_interval&var-owner=All&var-application=my-layout&var-lbdatasource=legacy-prometheus-prod&var-server=All&var-lb=.%2Ak8slb.%2A&var-code=All&var-esdatasource=&from=now-24h&to=now&var-backend=my_layout-backend

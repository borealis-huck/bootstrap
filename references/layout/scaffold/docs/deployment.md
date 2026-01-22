# Deploying the application

The app automatically builds and deploys on merges to the `main` branch using GitHub Actions (`.github/workflows/build.yml`).

You can tweak when to deploy if you like, for instance:

- [require manual approvals for deploys to production](https://docs.github.com/en/actions/managing-workflow-runs-and-deployments/managing-deployments/reviewing-deployments)
- have a timeout between deploys to staging and production so you have time to discover potential problems
- change what triggers a deploy, for instance require manual releases

The deploy trigger is configured in `.github/workflows/deploy.yml`.

To turn off automatic deploys, remove these lines.

```diff
on:
-  workflow_run:
-    workflows: [Build and push Docker image]
-    types:
-      - completed

  # Lets you run a manual deploy via the GitHub UI without pushing a new commit.
  # See Manually running a workflow[1] in the GitHub docs for how to do this.
  #
  # [1]: https://docs.github.com/en/actions/managing-workflow-runs-and-deployments/managing-workflow-runs/manually-running-a-workflow
  workflow_dispatch:
    inputs:
      hash:
        description: "Which hash (Git tag from the build-step) to use - e.g. 2e3ec7a.111"
        required: true
        type: string
```

Deploys are now manual. See [Rollbacks](#rollbacks) to learn how to deploy this way.

## Rollbacks

Something went wrong? Here's how to quickly revert a deploy using GitHub Actions.

1. Go to the [Actions tab on GitHub](https://github.schibsted.io/my-org/my-layout/actions/).
2. Find the `Deploy` workflow in the list to the left.
3. Click on the deploy you want to roll back _to_ (the last known working version).
4. In the top right, click `Re-run jobs` and `Re-run all jobs`.

### Manual deploys

If you know the [Git tag](https://github.schibsted.io/my-org/my-layout/tags/):

1. Go to the [Actions tab on GitHub](https://github.schibsted.io/my-org/my-layout/actions/).
2. Find the `Deploy` workflow in the list to the left. You should see a banner "This workflow has a workflow_dispatch event trigger." and a `Run workflow` button.
3. Click the `Run workflow` button.
4. Enter the Git tag and click the green `Run workflow` button in the popup.

## Debugging deploys

See [Techdocs Aurora Infrastructure](https://backstage.nmp.tech/docs/default/component/techdocs-aurora-infra/getting-started/fiaas-with-github-actions/) for more information on how to debug errors during deployment.

If the error is related to `ingress`, see [Development > Routing > Ingress](./development.md#ingress).

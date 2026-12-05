After pushing your changes to git, open the Base44 dashboard and publish the app:

`bash

base44 dashboard open

This repo syncs to Base44 through git, so publish from the dashboard rather than `base44 deploy` a CLI deploy ships your local tree directly, bypassing the sync, and the deployed state silently diverges from the repo.

## Docs & Support

GitHub integration: [https://docs.base44.com /developers/app-code/local-development /github](https://docs.base44.com/developers/app -code/local-development/github)

Local development: [https://docs.base44.com /developers/backend/overview/local-dev/local -development-overview](https://docs.base44.com /developers/backend/overview/local-dev/local -development-overview)

Support: [https://app.base44.com/support](https: //app.base44.com/support)
# Ubuntu deployment CLI

This lockfile installs Vercel’s official native Linux x64 CLI 68.5.0 for the GitHub-hosted Ubuntu runner. It is the same platform binary selected by the upstream `vercel` launcher. It avoids installing the unused JavaScript fallback for other operating systems.

```sh
npm ci --prefix tools/vercel --ignore-scripts
tools/vercel/node_modules/@vercel/vc-native-linux-x64/bin/vercel --version
```

The CLI is intentionally separate from website dependencies; normal local development does not need it. `npm run security:check` audits both complete lockfiles. npm cannot audit dependencies compiled into the vendor’s binary, so a clean npm audit is not a claim that all software is vulnerability-free.

The workflow adds its bin directory to PATH and uses the same prebuilt, tested-artifact release process. Authentication uses `VERCEL_TOKEN` from the existing protected Actions secret, never a token committed here.

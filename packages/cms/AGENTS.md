# CMS contributions

Read the repository instructions and the [developer guide](docs/development.md) before you change the package. Check each public operation against the [usage guide](docs/usage.md) and the consumer examples.

Keep the CMS independent of the website. Applications supply content, parse documents and render pages. Keep site routes, design assets, private identifiers and application data out of this package.

Define package metadata in the repository's Projen configuration. Use the public package import in examples. After a public API change, check an installed archive in a clean consumer and run both examples there.

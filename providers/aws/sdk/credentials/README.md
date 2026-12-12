# @nomoss/aws-credentials

Use this package when a Node application needs to read an AWS shared profile, use IAM Identity Center, assume a role, or discover workload credentials. Clients in the same Effect runtime can share a credential session through the same Layer.

Provide `awsClientConfigLayer` to supply profile settings and signing credentials together. Supply the Effect HTTP client that credential exchanges and metadata requests use. For example, a shared profile can obtain credentials through Effect's `FetchHttpClient.layer`.

```sh
npm install @nomoss/aws-sdk@dev @nomoss/aws-credentials@dev effect@4.2.1
```

See the [credential selection guide](https://github.com/Tradedal/nomoss/tree/dev/providers/aws/sdk#how-the-node-credential-package-chooses-credentials-and-a-region) for profile precedence and workload settings.

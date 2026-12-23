# @nomoss/aws-credentials

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

A Node.js application that uses temporary AWS credentials needs fresh keys when the session expires. This package obtains credentials from a shared profile, IAM Identity Center, an assumed role or the environment where the application runs. When several AWS clients use the same Effect Layer, they can share one session.

## Profile configuration

For a shared profile on Node.js 24 or later, install the credential package alongside the SDK. The profile determines which account and role your application uses.

```sh
npm install @nomoss/aws-sdk @nomoss/aws-credentials effect@4.2.1
```

Set `AWS_PROFILE` to the profile name and select a region in the profile or through `AWS_REGION`. Supply `FetchHttpClient.layer` to `awsClientConfigLayer` for token exchanges and metadata requests. Provide that configuration Layer to `awsClientFetchLayer` from `@nomoss/aws-sdk`.

If both a profile and environment keys are available, the [profile selection rules](../README.md#credential-and-region-selection-in-nodejs) determine which credentials sign the request.

## License

[MIT](LICENSE)

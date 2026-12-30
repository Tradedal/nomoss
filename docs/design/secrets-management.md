# Deployment secrets

The [Stripe client](../../src/providers/stripe/client/stripeClientConfig.ts) reads `Config.Redacted("STRIPE_API_KEY")`. On your Mac, supply that setting from Keychain. In CI, the same client can use a secret supplied by the runner or read it from AWS Secrets Manager.

The [secret configuration Layer](../../src/core/secrets.ts) resolves the selected keys once when it starts. A selected key takes precedence over the shell. If any lookup fails, provider setup stops even when a shell variable has the same name. Other settings still come from the application's existing Effect configuration.

## Use a Stripe key from macOS Keychain

In Keychain Access, open or create the dedicated keychain at `~/Library/Keychains/nomoss.keychain-db`. Select that keychain and add a generic password with the item name `billing` and account `stripe`. Enter the Stripe key in the password field.

The [Keychain service](../../src/core/keychain.ts) gives the configuration Layer a single operation to read a redacted password by service and account. Supply `macOSKeychainLayer` once to the local deployment. It asks macOS to unlock the Nomoss keychain through [Apple's security tool](https://github.com/apple-oss-distributions/Security/blob/main/SecurityTool/macOS/keychain_unlock.c). macOS handles the password prompt. If you cancel or the keychain cannot open, setup stops with `KeychainUnavailable`. The reader searches only that keychain. A missing, denied or empty item fails with `KeychainSecretUnavailable`.

```ts
import { NodeServices } from "@effect/platform-node";
import { providers } from "@nomoss/stripe-provider";
import { Layer } from "effect";
import { macOSKeychainLayer, readKeychainSecret, secretConfigLayer } from "nomoss/core";

const billing = providers().pipe(
  Layer.provide(secretConfigLayer({
    STRIPE_API_KEY: readKeychainSecret({ service: "billing", account: "stripe" }),
  })),
  Layer.provide(macOSKeychainLayer),
  Layer.provide(NodeServices.layer),
);
```

### Control how long the keychain stays unlocked

Set the [macOS lock policy](https://github.com/apple-oss-distributions/Security/blob/main/SecurityTool/macOS/security.c#L155-L161) once. This example locks the keychain when the Mac sleeps or after 30 minutes of inactivity. The second command displays the saved settings.

```sh
/usr/bin/security set-keychain-settings -lut 1800 "$HOME/Library/Keychains/nomoss.keychain-db"
/usr/bin/security show-keychain-info "$HOME/Library/Keychains/nomoss.keychain-db"
```

Subsequent deployments can reuse the unlocked keychain. macOS still checks each item's access permissions. To end the session early, run:

```sh
/usr/bin/security lock-keychain "$HOME/Library/Keychains/nomoss.keychain-db"
```

The lock applies to future reads. A provider that already holds an API key can continue to use it. Revoke the key at its issuer to stop that access.

## Use a CI secret

If the runner supplies `STRIPE_API_KEY`, call `providers()` directly. The default Stripe configuration reads the key from the process. The runner needs no access to your Mac.

## Use a Stripe key from AWS Secrets Manager

Store the key as the entire text value of a secret. Copy its full ARN into the deployment configuration. Grant the deployment role permission to call `secretsmanager:GetSecretValue` for that secret. Configure the [AWS client](../../providers/aws/sdk/README.md) for the same region.

```ts
import { awsClientConfigLayer } from "@nomoss/aws-credentials";
import { readSecretString } from "@nomoss/aws-provider";
import { awsClientFetchLayer } from "@nomoss/aws-sdk";
import { providers } from "@nomoss/stripe-provider";
import { Layer } from "effect";
import { FetchHttpClient } from "effect/http";
import { secretConfigLayer } from "nomoss/core";

const aws = awsClientFetchLayer.pipe(
  Layer.provide(awsClientConfigLayer),
  Layer.provide(FetchHttpClient.layer),
);
const billing = providers().pipe(
  Layer.provide(secretConfigLayer({
    STRIPE_API_KEY: readSecretString("arn:aws:secretsmanager:us-east-1:111122223333:secret:billing-AbCdEf"),
  })),
  Layer.provide(aws),
);
```

The [Secrets Manager reader](../../providers/aws/secretsManager.ts) requests the current version and checks that the returned ARN matches the requested ARN. It rejects binary secrets. Both readers reject empty values.

## Rotate a key

Issue a replacement key in Stripe. Update the same Keychain item or save a new current version in Secrets Manager. Start a fresh deployment and confirm that Stripe accepts the replacement before revoking the old key. A running provider keeps the key it acquired at startup.

The [Stripe client](../../src/providers/stripe/client/stripeClient.ts) uses the credential for authentication. Keep it out of resource declarations and stack outputs. The [state secret service](../../src/core/state/stateSecretService.ts) handles values that Nomoss needs to recover resources after an interrupted update. Provider credentials do not need that recovery path.

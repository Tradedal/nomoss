# Resource operations and ownership

Nomoss needs to identify the same provider object across deployments, even after its declaration disappears. The logical ID identifies the declaration within a stack. The provider identifier in saved state tells Nomoss which object to read, change or remove. Each resource policy defines how to confirm those actions and what to retain if a request fails.

## Resource creation

The [resource mapping](resource-mapping.md) selects the response that represents the new object and the fields that identify it on later requests. Dependent resources can use its outputs once the provider confirms creation and Nomoss validates those outputs.

A provider can reject a request before it creates the resource. If the rejection proves that no object exists, Nomoss can release the attempt and accept a corrected declaration. An uncertain outcome or a saved provider ID requires the stack to retain the attempt for [recovery or teardown](resource-lifecycle.md#plan-execution-and-recovery).

### Credentials in saved resource requests

Nomoss needs the original request to resume an interrupted deployment. For an IAM server certificate with a private key or a Secrets Manager secret with `SecretString` or `GenerateSecretString`, the default local store rejects the request before it writes the protected input. With [the macOS Keychain](resource-lifecycle.md#secrets-across-runs), state holds a reference that Nomoss can resolve on retry.

IAM user declarations cover group membership and permissions. Console login profiles remain separate. SAML provider declarations accept public metadata and exclude private keys.

## Read a resource by its saved identifier

When a stack reconciles its state, the provider decides whether Nomoss can safely forget a resource. A read must distinguish a missing object from a failed request. For Stripe, a 404 confirms absence. A deleted-customer response also qualifies after validation and an identity check. A failed authorization check, transport error or invalid response leaves the saved record available for retry. A successful read must also respect [output retention rules](resource-mapping.md#output-selection-and-retention) for fields the provider returns only once.

## Resource updates

An update targets the saved object. If the provider changes its identity during an update, the policy must identify the new object to confirm. The last applied identity remains available until the change succeeds.

When a declaration drops a property, the provider may interpret omission as a request to preserve its value. The policy needs a reset rule to clear it. Without a reset rule, Nomoss rejects that change before it sends the request. Generated Stripe updates currently use the read identity mapping. `StripeResourcePolicy` returns `ResourceCommandUnsupported` if the schema drops a changed field or the application omits a saved property. Other identity mappings and constant update values still require support. A constant must agree with the saved identity.

### Recover from an interrupted update

A trust document that fails validation before an IAM write can be corrected on the next apply. Once AWS may have accepted a change, Nomoss retains the attempted request alongside the confirmed configuration. The stack accepts a retry with the same values or a removal. A different update could erase the information the stack needs to undo a partial change.

For example, an [IAM role update](aws-resource-lifecycle-management.md#iam-role-updates) can attach a managed policy before confirmation fails. If the stack subsequently removes the role, the saved request identifies that attachment. A retry can use it again if the first removal fails. IAM also requires an administrator to detach any policies outside the stack before the role can be deleted.

## Resource deletion

After a declaration disappears, the provider has only saved state to identify the object or the entries the stack owns in a shared object. Unrelated entries must survive removal. For native AWS resources, the shared lifecycle first reads the object. Confirmed absence completes removal. A failed read or identity mismatch preserves the record. After a successful delete request, the lifecycle waits for a read to confirm absence.

For Stripe, discovery selects HTTP DELETE by default. `Product`, `Price` and `BillingPortalConfiguration` use a configured POST with `active: false`. The [price removal rule](../../tools/stripe/openapi-source.json) also releases its lookup key. Each additional operation requires a saved identity mapping and any constant values the provider expects.

A failed removal stays in the plan until a later apply or teardown completes it. The stack can accept the declaration again after removal succeeds.

## Resource replacement

If the plan creates the replacement first, you can set `retainOnDelete: true` in the same change to keep the original resource. Look for `create then release` in the plan. After dependent resources switch to the replacement, Nomoss stops managing the original and leaves it in your account. The stack still manages the replacement. If the plan must remove the original first, the saved retention setting applies.

The policy determines which changes require replacement and whether the old and new objects can coexist. A Stripe price must release its lookup key before the replacement can reuse it. Webhook rotation can create the successor first. In that case dependent requests must switch to the new identity before the stack removes the old instance. A failed dependent request leaves the predecessor under management.

When a reference supplies an immutable input, a plan may show a possible replacement. Apply compares the resolved value with the saved one. If the value is unchanged, the provider can update mutable properties on the existing instance. See [replacement and teardown](resource-lifecycle.md#replacement-and-teardown) for how retries distinguish instances.

## Adoption of existing AWS resources

Adoption associates a logical ID with a live AWS object after the provider verifies its identity. The state store records the claim and prevents another stack in the same store from claiming the same object. The adoption method determines what happens at teardown.

<a id="adopt-an-existing-aws-resource-by-arn"></a>

### AWS resource adoption by ARN

For [queues, topics and repositories](../operations/aws-resource-adoption.md#aws-resource-adoption-by-arn), the ARN identifies the service, partition, account, region and resource. Once the live object matches, the stack applies its ordinary lifecycle rules. A saved `retainOnDelete: true` releases the claim on removal and leaves the object in AWS.

<a id="adopt-a-public-hosted-zone"></a>

### Public hosted zone adoption

A [direct zone claim](../operations/aws-resource-adoption.md#public-hosted-zone-adoption) requires the zone ID and account. Nomoss verifies the declared zone properties and adds ownership tags. The zone remains subject to normal deletion rules.

<a id="register-a-domain-and-adopt-its-public-hosted-zone"></a>

### Domain registration and hosted zone adoption

For a [domain purchase](../operations/aws-resource-adoption.md#domain-registration-and-hosted-zone-adoption), the stack requires `Authorization: "register-domain"` on `AWSRegisteredDomain`. The registrar delegation identifies the public zone for that domain. A stack that adopts the zone through `adoptRegisteredDomainHostedZone` retains the registration, zone, ownership tags and default records on teardown. The same stack and logical ID can reclaim the zone later.

<a id="adopt-an-existing-record-set"></a>

### Record set adoption

A [record set](../operations/aws-resource-adoption.md#record-set-adoption) has its own lifecycle within the zone. Its identity includes the zone ID, fully qualified name, type and, for a routed variant, the set identifier. The stack can claim a matching record without a DNS change.

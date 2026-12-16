# Resource lifecycle operations

The resource lifecycle contract defines how Nomoss turns a declaration into a validated provider request. The corrected provider specification governs requests and responses. A reviewed hint supplies a lifecycle decision the provider leaves open, such as whether removal deletes or deactivates the object.

## Create a resource

Once the declaration's dependencies resolve, Nomoss validates the creation request, calls the provider, and saves the returned identity and outputs only after they pass validation. A hint selects the intended operation and response model when discovery finds several candidates. Output aliases preserve names already in saved records.

### Credentials in saved resource requests

Set `NOMOSS_STATE_SECRET_STORE=macos-keychain` before deploying an IAM server certificate with a private key or a Secrets Manager secret with `SecretString` or `GenerateSecretString`. Nomoss saves a Keychain reference in the stack state and reads the protected input again when it resumes the deployment. The default local store rejects protected inputs before writing the request.

IAM users support group membership and permissions. Configure console login profiles separately. For SAML providers, supply public metadata and manage private keys separately.

## Adopt an existing AWS resource by ARN

Use [adoptQueue, adoptTopic or adoptRepository](../../providers/aws/management/adoption.ts) inside a stack to take over management of an existing resource. Supply its ARN and a logical ID. The helper returns the same resource entity as a generated declaration. Pass that entity to dependent resources and read its outputs in the stack's output callback.

```ts
import { adoptQueue } from "@nomoss/aws-provider/adoption";
import { Effect } from "effect";
import { ResourceStackOperations } from "nomoss/core";

const jobs = Effect.gen(function* () {
  const stacks = yield* ResourceStackOperations;
  return yield* stacks.Stack("workers", Effect.gen(function* () {
    const queue = yield* adoptQueue({
      logicalId: "Jobs",
      arn: "arn:aws:sqs:us-east-1:123456789012:jobs",
    });
    return () => ({ queueUrl: queue.QueueUrl });
  }));
});
```

On first apply, Nomoss checks the AWS account, partition, region and service. It reads the resource and checks its identity against the ARN and claims in the state store. SQS supplies the queue URL, SNS confirms the topic ARN and ECR supplies the repository name, ARN and URI. A failed read stops the operation. Keep the same logical ID and ARN for subsequent runs. Reconciliation refreshes outputs from AWS.

After adoption, updates and removal follow the same rules as for a resource the stack created. SQS queues and ECR repositories support updates and deletion. An unsupported operation stops the run and preserves ownership. To keep a resource in AWS when removing its declaration or destroying the stack, set `retainOnDelete: true` alongside `logicalId` and apply the stack before removal.

To support another service, declare its generated resource and call [requireAdoption](../../src/core/stack/resourceStackOperations.ts) with its key, the output fields that identify the object, and an Effect that reads the live outputs. Bind the native read through the stack's existing AWS client. Return only the outputs the declaration needs, using the generated output names. The stack checks the selection on every read and compares the saved primary identifier during reconciliation. This path requires no create, update or delete policy.

## Adopt a public hosted zone

After declaring an existing Route 53 zone inside `Stack`, call `requireAdoption` with the declaration key and the AWS account and hosted zone IDs. Supply the delegation set ID when the zone uses a reusable set that must stay in place. The plan marks the action as adoption. Apply checks the account, zone name, supplied delegation set, and any declared comment and tags before claiming the zone.

```ts
yield* stacks.requireAdoption(zone.key, {
  account: "123456789012",
  hostedZoneId: "Z0123456789EXAMPLE",
  delegationSetId: "N0123456789EXAMPLE",
});
```

Nomoss refuses an existing claim by another stack. A successful claim adds only its ownership tags and saves the existing zone ID and name servers. Keep the adoption selection in the declaration for later applies. Run a new plan after adoption to confirm that the declaration requires no changes. Teardown still follows the resource's normal deletion rules.

## Register a domain and adopt its public hosted zone

Use a separate acquisition program when you have authorized a purchase. `DomainAcquisition.layer` from `@nomoss/aws-provider` uses the same AWS client as `awsServiceResourceCommandLayer` and needs access to the filesystem. Run every purchase for the commercial AWS account from the same working directory and configure the client for `us-east-1`. Pass `authorization: "register-domain"`, the account and domain, and a `RegisterDomainRequest` with the approved term, maximum price and currency, and an explicit auto renewal setting. Supply contact details through the program's private configuration. The stack runtime refuses acquisition.

Nomoss writes an entry under `.nomoss/route53-domains` before it submits the purchase once. Keep the journal when the program stops, including after a network failure. `readReceipt` returns the AWS operation ID when Nomoss saved the reply. If the receipt is missing, check Route 53 Domains operation history in the selected AWS account for the registration and use the operation ID from that history. A recorded submission blocks another request for the same domain in that directory.

Call `DomainRegistrations.readOperation` to check the operation ID, registered name, and status. When the status is `SUBMITTED` or `IN_PROGRESS`, check again after AWS processes the request or follow the action in `statusFlag`. `waitForHostedZone` takes the confirmed operation ID and looks for the public zone whose name servers match the live registrar delegation. It waits for the zone to appear and fails if several public zones match. For an existing domain, supply its account and name without an operation ID. Use `DomainRegistrations.read` to inspect its delegation, expiration time, and auto renewal setting.

Pass the selected account, domain name, and hosted zone ID to `adoptRegisteredDomainHostedZone` from `@nomoss/aws-provider/adoption` inside a stack configured for `us-east-1`. For a new registration, include the operation ID. The stack checks the registrar delegation again before adding ownership tags. The resulting `AWSHostedZone` entity supplies the existing ID to DNS record declarations. Keep the selection in the stack. Teardown releases the saved zone record and preserves the registration, hosted zone, and DNS records that AWS creates with the zone. DNS records declared separately follow their own lifecycle. The ownership tags remain on the retained zone and allow the same stack and logical ID to adopt it again.

## Adopt an existing record set

Release the record from its previous deployment with the DNS record retained. Declare the record with its current values, then call `requireAdoption` with its AWS account, hosted zone ID, fully qualified name, and record type. Include `setIdentifier` for a routed variant, such as one member of a weighted group.

```ts
yield* stacks.requireAdoption(mail.key, {
  account: "123456789012",
  hostedZoneId: "Z0123456789EXAMPLE",
  name: "example.com.",
  type: "MX",
});
```

Adoption reads the record and saves its identity when the live values and routing settings match. It makes no DNS changes. Use the same state store for stacks that share a hosted zone and run one writer at a time. Nomoss checks that store for another owner before applying the claim. Keep the adoption selection in the declaration and run a new plan after adoption. An unchanged record needs no provider action.

Include the alias target's DNS name, hosted zone ID, and target health setting on alias declarations. Use TTL and resource values on ordinary records. Nomoss can manage every Route 53 record type through the record set policy. Route 53 records created by Traffic Flow belong to the traffic policy instance and follow its own lifecycle. When removing a hosted zone, AWS deletes its default SOA and NS records with the zone.

## Read a saved resource

A read uses the saved identity. Nomoss verifies the returned object before it refreshes its outputs. For a creation-only output such as a webhook signing secret, the resource retains the saved value if the read omits it. A failed read leaves the identity and outputs available for retry.

Stripe treats HTTP 404 as confirmed absence. A Customer hint also permits a deleted-customer response after the policy validates it and matches its identity to the saved object. If authorization, transport, or validation fails, the stack retains ownership.

## Update a resource

An update targets the saved object. Its mapping specifies which output supplies each identity parameter, even if the names differ. Nomoss validates the complete request and any required constants. If a declaration drops a property, the policy defines how to clear the provider value. Without such a rule, the change fails before mutation.

For a native resource that changes identity during an update, the policy supplies the new identity to confirm. Nomoss retains the last applied identity until the update succeeds. If a later action fails, Nomoss keeps the resources that completed so the next plan can resume without removing a prerequisite that an updated resource now uses.

If Nomoss rejects an IAM trust document while preparing an update, the role keeps its previous configuration. Correct the document and run apply again to update the same role.

If Nomoss cannot establish that a failed update left the provider unchanged, it keeps the request along with the last confirmed configuration. Retry with the same values or remove the resource. Nomoss blocks a different update because replacing the saved request could make it forget changes it needs to clean up during removal.

Generated Stripe updates currently use the same identity mapping as reads. StripeResourcePolicy returns ResourceCommandUnsupported if the update schema discards a changed field or the declaration drops a saved property. Other identity mappings, constant update values, and provider-specific property resets remain outstanding. A constant that conflicts with the saved identity is invalid.

## Remove a resource

Removal uses the saved identity. Nomoss releases ownership only after the provider call succeeds. When HTTP DELETE does not express the intended action, a hint selects the operation and any constants its request requires.

The shared lifecycle for native AWS policies reads the object before it lets the policy issue a delete request. Confirmed absence completes removal. A failed lookup or an identity mismatch leaves the saved record available for retry. After a delete request succeeds, the lifecycle waits for a read to confirm absence before it reports success.

If removal fails, complete it before applying a declaration that keeps the same resource. Leave the resource out of the declaration to retry its removal with apply, or run destroy to finish tearing down the stack. When a replacement already has a saved successor, apply can resume that replacement and finish removing the predecessor.

An AWS IAM role update can attach a managed policy before Nomoss confirms the change. When you remove the role, Nomoss uses the saved role identity to find it and the interrupted request to identify any policy the update attached. IAM requires that attachment to be removed before it will delete the role. If deletion fails, the next run can use the same request to finish the removal. IAM also requires you to detach policies that were added outside Nomoss before it will delete the role.

A resource that manages part of a shared provider object removes the entries it owns and preserves unrelated entries. Its management definition identifies those entries and defines how to confirm their removal.

Product and BillingPortalConfiguration use a hint to select POST with active: false for removal. Discovery selects HTTP DELETE by default. Support for each additional removal operation requires an identity mapping and request values the shared service can execute when the declaration disappears.

## Replace a resource

The plan identifies changes that require replacement. When the strategy creates the successor first, the stack confirms it and uses its identity in dependent requests. After those requests complete, the stack removes the replaced instances in reverse dependency order. A failed dependent request leaves the predecessors owned for recovery.

When an earlier action can change an immutable input through a reference, the plan shows that replacement may be required. Apply compares the resolved input with its saved value. If the immutable input is unchanged, the stack can apply changes to mutable properties on the existing instance.

Where the provider leaves replacement behavior unspecified, hints identify the triggering properties and execution order. The reviewed plan shows that order. Price releases its lookup key when it retires the previous price, then creates its successor. Webhook rotation creates the successor first.

Each owned instance has its own lifecycle record and protected outputs. A completed removal remains on record until the operation finishes so a retry can skip it. When the provider confirms that it rejected a create request before creating anything, the stack can release that attempt and accept a corrected declaration. If the outcome is uncertain or the stack has saved a provider identity, it retains the record for retry or teardown.

## Validate and execute generated operations

Generated configuration preserves the provider operation's input, output, and failure types. Effect infers service dependencies and errors from the application Layer graph. The schema compiler checks mappings and constants, and the runtime validates the completed request.

The management definition selects the operations and mappings for each supported change. A provider rule that needs its own decisions or sequence can call a typed operation within the shared lifecycle. An integration case follows the managed object and its saved identity through a change, then checks the outputs that dependents receive and the result of recovery or removal. See the [resource management development guide](../development/effect-native-development.md#develop-resource-management).

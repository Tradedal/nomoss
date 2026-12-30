# Adopt an existing AWS resource

Adoption gives a stack control over an object that already exists in AWS. Release the object from its previous stack with retention enabled before the new stack claims it. Decide whether the new stack should delete it on teardown. The choice depends on [how the stack acquires ownership](../design/resource-operations.md#adoption-of-existing-aws-resources).

## AWS resource adoption by ARN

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

After adoption, updates and removal follow the same rules as for a resource the stack created. SQS queues and ECR repositories support updates and deletion. An unsupported operation stops the run and preserves ownership. To keep a resource in AWS after you remove its declaration or delete the stack, set `retainOnDelete: true` alongside `logicalId` and apply the stack before removal.

## Public hosted zone adoption

After you declare an existing Route 53 zone inside `Stack`, call `requireAdoption` with the declaration key and the AWS account and hosted zone IDs. Supply the delegation set ID when the zone uses a reusable set that must stay in place. The plan marks the action as adoption. Apply checks the account, zone name, supplied delegation set, and any declared comment and tags before it claims the zone.

```ts
yield* stacks.requireAdoption(zone.key, {
  account: "123456789012",
  hostedZoneId: "Z0123456789EXAMPLE",
  delegationSetId: "N0123456789EXAMPLE",
});
```

Nomoss refuses an existing claim by another stack. A successful claim adds only its ownership tags and saves the existing zone ID and name servers. Keep the adoption selection in the declaration for later applies. Run a new plan after adoption to confirm that the declaration requires no changes. Teardown still follows the resource's normal deletion rules.

## Domain registration and hosted zone adoption

For a domain already registered with Route 53 Domains, call `DomainRegistrations.read` with the account and domain name to inspect the delegation, expiration date and renewal setting. Skip to [zone selection](#select-the-zone-by-its-name-servers).

### Register from a standalone program

`DomainAcquisition.layer` from `@nomoss/aws-provider` uses the same AWS client as `awsServiceResourceCommandLayer` and needs access to the filesystem. Run every purchase for the commercial AWS account from the same working directory and configure the client for `us-east-1`. Pass `authorization: "register-domain"`, the account and domain, and a `RegisterDomainRequest` with the approved term, maximum price and currency, and an explicit auto renewal setting. Supply contact details through the program's private configuration. The stack runtime refuses calls to `DomainAcquisition.acquire`.

### Recover the registration operation ID

For a stack purchase, keep the stack state. If AWS reports a pending registration, run `create` again after AWS finishes. Nomoss checks the saved operation ID. If the reply was lost, Nomoss blocks another submission. Check Route 53 Domains operation history in the selected account before taking further action.

For a standalone purchase, Nomoss writes an entry under `.nomoss/route53-domains` before it submits the purchase once. Keep the journal when the program stops, including after a network failure. `readReceipt` returns the AWS operation ID when Nomoss saved the reply. If the receipt is missing, check Route 53 Domains operation history in the selected AWS account for the registration and use the operation ID from that history. A recorded submission blocks another request for the same domain in that directory.

Call `DomainRegistrations.readOperation` to check the operation ID, registered name, and status. When the status is `SUBMITTED` or `IN_PROGRESS`, check again after AWS processes the request or follow the action in `statusFlag`.

### Select the zone by its name servers

Call `waitForHostedZone` with the account and domain name. Include the confirmed operation ID for a new registration. The call waits for a public zone whose name servers match the registrar delegation and fails if several zones match.

Pass the selected account, domain name, and hosted zone ID to `adoptRegisteredDomainHostedZone` from `@nomoss/aws-provider/adoption` inside a stack configured for `us-east-1`. For a new registration, include the operation ID. The stack checks the registrar delegation again before it adds ownership tags. The resulting `AWSHostedZone` entity supplies the existing ID to DNS record declarations. Keep the selection in the stack. Teardown releases the saved zone record and preserves the registration, hosted zone, and DNS records that AWS creates with the zone. DNS records declared separately follow their own lifecycle. The ownership tags remain on the retained zone and allow the same stack and logical ID to adopt it again.

## Record set adoption

Release the record from its previous deployment with the DNS record retained. Declare the record with its current values, then call `requireAdoption` with its AWS account, hosted zone ID, fully qualified name, and record type. Include `setIdentifier` for a routed variant, such as one member of a weighted group.

```ts
yield* stacks.requireAdoption(mail.key, {
  account: "123456789012",
  hostedZoneId: "Z0123456789EXAMPLE",
  name: "example.com.",
  type: "MX",
});
```

Adoption reads the record and saves its identity when the live values and routing settings match. It makes no DNS changes. Use the same state store for stacks that share a hosted zone and run one writer at a time. Nomoss checks that store for another owner before it applies the claim. Keep the adoption selection in the declaration and run a new plan after adoption. An unchanged record needs no provider action.

Include the alias target's DNS name, hosted zone ID, and target health setting on alias declarations. Use TTL and resource values on ordinary records. Nomoss can manage every Route 53 record type through the record set policy. Route 53 records created by Traffic Flow belong to the traffic policy instance and follow its own lifecycle. When AWS deletes a hosted zone, it deletes the default SOA and NS records too.

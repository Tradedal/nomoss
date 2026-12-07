# Resource API maturity and stability

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

## Scope statement

Known provider values must remain ordinary typed resource data maintained by lifecycle operations. Catalog-wide provider management and compatibility remain unfinished.

## Direction

Resource declarations remain composable Effects. Applications pass related resource entities in properties and read applied provider values as ordinary typed properties. Lifecycle operations restore and publish those values through shared state. Property access performs no persistence I/O.

Relationship inputs must validate the allowed resource types. Provider metadata defines which applied values supply each request. Preserve relationships across providers, inside objects and arrays, and when a request needs several source values.

Preserve saved output names, resource and dispatch identities, canonical schemas, and supported lifecycle behavior. Unsupported operations must fail before mutation. General import and credential replacement remain separate work.

Declarations, execution, and output consumers must share one Layer graph and ResourceModel. Let service composition infer errors and dependencies, and correct type errors in that composition. Follow the [Effect development contract](../docs/development/effect-native-development.md) for service APIs and lifetimes.

Generate from the complete corrected provider source. Determine resource support from source contracts and reviewed annotations. Use native Effect schema compilation and TypeScript AST emission, preserving CodeDocument.Type and CodeDocument.runtime. AWS operations use generated Smithy contracts through the internal client, with Cloud Control managing Registry resources.

Run one bounded generation process at a time. Prepare input candidates outside src before replacing published inputs, and compile the complete entity input set together because it shares schema names. Regenerate command registration separately when needed. Keep full client generation outside the iteration loop.

Keep deleted APIs absent. Preserve DESIGN_Q and REVIEW_Q annotations under their existing review conditions.

## Completed work

- [x] A billing stack can connect products, prices, and nested portal settings, and use the same stack to manage Stripe test clocks. Nomoss resolves each upstream ID before sending the dependent request.

- [x] Stripe resources and the six existing AWS declarations expose typed applied values. Preparing a stack restores its own saved outputs. Replacement publishes new values, failed updates retain the last applied values, and removal clears them. Webhook signing secrets survive reconciliation because creation saves the values Stripe omits from later reads.

- [x] Billing applications export product, price, portal, and webhook IDs after apply. Teardown removes the generated file. Coupons retain identity across name changes and are deleted when removed from declarations. Teardown saves each successful removal so retries handle only resources still recorded as managed.

- [x] The AWS declaration manifest generates the registry that loads policies by saved resource type. The RAM resource share policy reads source associations through the dedicated AWS operation and keeps the share ARN in stack state. The checked-in RAM client and management registry were regenerated from the pinned sources.

## Tasks

### AWS resources

Generated AWS declarations already accept typed entity references, including [S3 Bucket destination inputs](../providers/aws/generated/resources/s3/bucket.ts). The [AWS generation tracker](dev-attempts_aws-smithy-resource-generation.md#encryption-and-notification-delivery) owns the remaining KMS, queue policy, and topic policy relationships. The [management repair tracker](dev-attempts_aws-resource-management-repair.md#tasks) owns native apply and removal. Cloud Control work remains on hold.

### Stripe resources

A billing stack should be able to manage related resources using their typed entities and saved provider identities. Several generated declarations still need complete request mappings.

- [ ] Let relationships obtain every request value the dependent resource needs. The generator currently leaves unresolved inputs as scalar fields and selects one saved output for generated mappings. Record the source for each mapping and keep unresolved relationships separate from unsupported lifecycle actions. The [mapping tracker](dev-attempts_resource-mapping.md) owns source-resolution defects.
- [ ] Let stacks manage nested resources and resources with provider-specific retirement rules. A saved identity may need a parent ID or several request fields. Some resources retire through deactivation or a request with fixed body values. Derive operation and replacement rules from reviewed provider sources, including the identity used for updates, property removal, and replacement order. Keep a concrete explanation for operations the source cannot resolve.

### Drift detection

The plan should show when a live change affects a setting the stack owns. Provider defaults, fields used only in requests, and secrets retained from creation need distinct treatment.

- [ ] Derive comparable managed properties from canonical schemas and use them in update and replacement decisions. Keep provider-owned and read-only values from creating spurious changes.

### Deployment recovery (low priority)

A resumed deploy should reuse successful work and restore the same typed outputs to dependent resources.

- [ ] After a Stripe price replacement succeeds and a dependent action fails, resume using the new price in nested portal settings and exported application IDs. The stack must retain the new identity and avoid creating another replacement.
- [ ] Restore saved relationships, provider identities, output names, request mappings, and retained secrets after a process restart. Use canonical state schemas for compatibility. Get a separate decision for any change that requires state migration.

### Provider clients and generation

A generated resource can offer a lifecycle action once the client can send that operation's modeled request and interpret its reply. Failed generation should leave the last working client set available.

- [ ] Preserve path, query, and body values in their modeled locations. Support the defined encodings, optional bodies, and empty replies. The [shared client tracker](dev-attempts_shared-client-generator.md) owns the transport changes. Catalog entries should retain the reason an operation is unavailable.
- [ ] Keep the previous complete Stripe module set if preparation or publication fails. Applications need the set of client and schema imports to remain usable without manual repair.

## Local dev handoff

The integrated resource workflows passed the project type check and 67 focused tests. Scoped Biome lint passed, and generation verified the pinned RAM model and AWS declaration inputs.

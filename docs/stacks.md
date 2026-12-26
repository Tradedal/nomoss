# Stacks, resource dependencies and outputs

A stack declares the resources Nomoss manages together and the values it returns after deployment. A declaration can refer to another resource before the provider assigns its identifier. Nomoss uses that reference to decide which resource to create first and which value to pass to the next request.

<a id="relationships-and-request-values"></a>

## Declare a resource dependency

Pass a resource directly when the [provider mapping](design/resource-mapping.md) identifies the output an input requires. In the [workflow stack](../examples/state-machine/application.ts), `RoleArn: executionRole` tells Nomoss to supply the IAM role’s Amazon Resource Name (ARN) to Step Functions.

TypeScript checks the resource type when you write the declaration. A queue also has an ARN, but Step Functions needs a role it can assume. At deployment time Nomoss checks that the reference points to a registered resource of the permitted type.

Nomoss records the relationship in a directed graph. The planner can now put the role first. During apply, Nomoss saves the role's validated outputs, substitutes its ARN in the workflow request and validates the complete request before it calls Step Functions. If creation fails or the ARN is missing, Nomoss reports the failure and skips the workflow. [Independent resources](design/resource-lifecycle.md#plan-execution-and-recovery) can still finish.

A provider can also declare an explicit prerequisite when an operation must wait for a resource even if it needs none of that resource's outputs. Both kinds of dependency determine execution order.

<a id="values-for-dependent-requests"></a>

## Use resource outputs as inputs to other resources

Select an output explicitly when different inputs need different values from one resource. In the [Items API](../examples/items-api/index.ts), the Lambda function reads the DynamoDB table name from `table.output("TableName")`. Its access policy uses `table.output("Arn")` to identify the same table.

TypeScript checks the output name and the type accepted by the destination. Nomoss saves the reference separately from the last value it supplied. If the table changes identity, the next apply can supply the new name and ARN.

<a id="stripe-entity-relationships"></a>

### Reference Stripe products and prices

The [Stripe price declaration](../examples/stripe-billing/application.ts) requires a product entity in `product`. A scalar ID or selected output fails validation there. Both prices refer to the same product, so Nomoss supplies its ID to both requests. The portal then depends on both prices through `products: [{ product: membership, prices: [monthly, annual] }]`.

## How Nomoss prepares a deployment plan

Each time an application prepares a stack, Nomoss records its resources and dependencies in a new graph. Failed or interrupted preparation discards partial registrations. Each successful preparation captures its own immutable graph, so a second stack leaves the first one available for review.

The planner compares that graph with saved state. It can propose both the role and the workflow while their provider IDs are still unknown. See [resource lifecycle](design/resource-lifecycle.md) for how Nomoss applies the plan and recovers after interruption.

### Application Layer composition

Keep the same [Effect services](development/effect-native-development.md#service-dependencies-and-lifetimes) in scope through preparation, review and execution. The `ResourceStackOperations` instance that prepared the stack owns its schema registry and applied values. Call `planPrepared` to inspect the plan in code or `renderPlan` to print it. Pass the returned plan to `applyPrepared` once in that scope.

<a id="output-values-after-apply"></a>

## Read stack outputs after deployment

Return a callback from the stack declaration to expose values that the provider assigns at deployment. The [queue program](../providers/aws/README.md#first-project) returns `() => ({ queueUrl: queue.QueueUrl })`. After `stacks.apply(stack)` succeeds, the caller can read `result.outputs.queueUrl` from the result.

The callback reads `queue.QueueUrl` synchronously from the entity's applied record in memory. An unchanged apply returns the same URL. A successful replacement makes the new URL available through the same entity. A failed update leaves the last applied value available.

### Read an output from a separate deployment

Suppose an `api` stack creates a Lambda function URL and a separate `website` stack needs that URL for its configuration. You can deploy the website whenever its content changes, even if the API stays the same.

Deploy `api` first. Nomoss saves the URL under the resource's logical ID, `ApiUrl`. In the website declaration, run the following Effect to read `FunctionUrl` from that saved record. The website needs access to the API stack's state. It does not need to redeploy the API.

```ts
import { AWSUrlOutputsSchema, AWSUrlResourceSchema } from "@nomoss/aws-provider/resources/lambda/url";
import { Effect } from "effect";
import { ResourceStateStore } from "nomoss/core";

const functionUrl = Effect.gen(function* () {
  const store = yield* ResourceStateStore;
  const read = yield* store.loadOutputs("api");
  return yield* read("ApiUrl", AWSUrlResourceSchema, AWSUrlOutputsSchema, "FunctionUrl");
});
```

With local storage, pass the API project's root directory to `localState` if you run the website deployment from another directory. Nomoss looks for the saved stack under `.nomoss/state` in that project.

The reader returned by `loadOutputs("api")` sees the values saved at the time of the call. If an API deployment replaces the URL, prepare the website again to read the new value. Import both schemas from the same resource module. If `ApiUrl` identifies a different resource type, the read fails with `ResourceEntityTypeMismatch`.

### Deploy dependent AWS stacks together

When you deploy both stacks in one command, the website must wait for the API to save its URL. Use `awsStackLayer` from `@nomoss/aws-provider` for each stack and pass the API layer to `Layer.provide` on the website layer.

```ts
const api = awsStackLayer(apiStack, "deploy");
const website = awsStackLayer(websiteStack, "deploy").pipe(
  Layer.provide(api),
);

const deploy = Layer.build(website).pipe(Effect.scoped);
```

Supply the state and asset services that the declarations require. When you run `deploy`, Nomoss prepares the website plan after the API deployment succeeds. If the API deployment fails, the website deployment never starts. If several stacks need the API, pass the same `api` layer to each so Effect deploys it once.

To preview both plans, use `"diff"` on both layers. The website preview reads the last saved URL. It cannot show a URL that AWS has yet to assign.

### Missing resource outputs

Nomoss throws `ResourceOutputResolutionMissing` if you read an output before the stack is ready, if the resource has no applied record or if the optional field is absent. The error names the resource and field. A missing required field or another schema violation produces `SchemaError`.

If the callback throws, `ResourceStackOutputFailed` carries the cause. The infrastructure changes are already saved. Correct the callback or refresh the provider values with `stacks.reconcile(stack)`. Reconciliation updates state. Prepare and apply the stack again to evaluate the callback and obtain the result.

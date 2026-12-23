# Resource lifecycle

A deployment can stop after the provider accepts a request but before Nomoss receives the result. To resume safely, Nomoss tracks each resource separately. It can reuse the outputs of completed operations while the provider checks the outcome of an unfinished request.

## Saved resource state and deployment attempts

Nomoss records each attempt separately from the last successful change. A versioned [resource record](../../src/core/state/resourceState.ts) identifies the managed object and retains the requested properties, observed state and validated outputs. The lifecycle status and any tagged failure distinguish an unfinished operation from a completed one. A saved reference retains the source identity, type and [request mapping](../stacks.md#values-for-dependent-requests) so the next request can use the current source values.

`EnvironmentState` groups resources and completed runs by environment. `ResourceStateStore` uses Effect's `KeyValueStore` schemas to validate reads and encode writes. The local store keeps one JSON file per stack in `.nomoss/state`. Tests can supply an in-memory store through the same service. [Compatibility across fresh runtimes](../../attempts/dev-attempts_unified-resource-generation.md) remains under review for saved relationships.

## Deployment plans and state reconciliation

The planner compares each declaration with the last confirmed state. For example, a deployment can stop after AWS creates the [execution role](../../examples/state-machine/README.md) for a Step Functions workflow but before Nomoss receives a response for the state machine. If the role still matches its declaration, Nomoss can reuse its Amazon Resource Name (ARN). A change to the role’s properties may require an update or replacement.

If someone deletes the role in AWS, the saved record can still show the role as present. Use `reconcile` to check for changes made outside Nomoss. For a stack with completed operations, `reconcile` asks the provider to read each applied object that still has a matching declaration. A `ResourceObservation` distinguishes a present object from confirmed absence. A failed read leaves the saved identity intact. Confirmed absence releases the record, so the next plan proposes creation. An unfinished operation blocks reconciliation with `ResourceOperationInProgress`. Resume that operation first.

When you remove a declaration, Nomoss retains the saved record for [deletion](resource-operations.md#resource-deletion). The next plan includes that removal. Explicit teardown plans removal of all managed objects from saved state, even when the current declaration cannot run.

## How providers confirm a change

The planner expresses a change as a [`PlanDecision`](../../src/core/resource/lifecycle.ts). For an update, the provider receives both the desired declaration and the last applied resource. The [IAM attachment example](aws-resource-lifecycle-management.md#iam-role-updates) shows why the provider needs both to decide what it owns.

The provider and type in the resource schema select a registered management definition. Saved metadata lets the stack find that definition after the declaration disappears. A missing definition or operation produces a tagged failure. Each definition specifies the provider calls, the evidence of ownership and the observation that confirms success. [Shared lifecycle services](../development/effect-native-development.md#resource-management-development) call typed provider methods for decisions specific to a resource. Core validates the returned `ResourceCommandResult` against the action it requested before it saves the result.

For AWS, the saved identifier must refer to the intended account and region. To adopt an existing object, the stack needs an external identifier and an [adoption policy](resource-operations.md#aws-resource-adoption-by-arn). A matching name or tag establishes ownership only where that policy accepts it. An existing object with no accepted proof of ownership produces an import conflict.

## Plan execution and recovery

The CLI and embedded applications execute a plan against the graph and state snapshot used for review. If a lifecycle record changes before execution, `ResourcePlanInvalidated` stops the run before any provider change. Prepare a fresh plan after a failure or interruption.

During apply, a resource waits for its prerequisites to finish and their outputs to pass validation before it takes a concurrency slot. Independent creations and updates can run together. If the workflow fails, Nomoss saves the cause and skips work that depends on the workflow. Independent actions can still finish and save their IDs and outputs before apply returns the error. Removals run sequentially in reverse dependency order.

Local work stops when you interrupt the Effect. AWS can still finish a request it already accepted. Check the saved attempt and the provider's current result before you retry. Cancellation of accepted work requires a provider operation that supports it. Each policy defines which checkpoints, generated names and identifiers to retain when a later read cannot recover them.

Check `state list` and the provider’s current records before you [resume the deployment](../cli/stack-commands.md#resume-an-interrupted-deployment). In the workflow example, AWS may already have created the state machine. The saved role means the stack can resume with `update`. If no resource completed creation, retry `create`.

<details>
<summary>Execution order for a reviewed plan</summary>

```mermaid
---
config:
  theme: base
  look: classic
  fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
  themeVariables:
    background: "#fafafa"
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    textColor: "#1e40af"
    lineColor: "#757575"
    edgeLabelBackground: "#fafafa"
  themeCSS: |
    .node *, .edgePath * { filter: none !important; box-shadow: none !important; }
---
flowchart TB
  Application["Declare resources,<br/>relationships and local assets"] --> Graph["Register schemas<br/>and capture the resource graph"]
  Graph --> Planning["Prepare local assets<br/>and select resource actions"]
  State[("Saved resource state")] --> Planning
  Planning --> Review["Review the plan"]
  Review --> Apply["Check that saved state still matches<br/>and execute by dependency order"]
  Apply --> Resolve["Resolve relationship values<br/>and validate each request"]
  Resolve --> Required{"Provider work required?"}
  Required -->|"yes"| Policy["Run the registered resource policy<br/>through its provider client"]
  Policy --> Confirm["Confirm the provider result<br/>and validate returned outputs"]
  Required -->|"unchanged update"| Retain["Retain the saved provider instance"]
  Confirm --> Persist["Save the completed action"]
  Retain --> Persist
  Persist --> State
  Persist --> Events["Publish the actual execution outcome"]
  Events --> Progress["Render progress<br/>and accumulate completed outcomes"]
  Persist -->|"after all actions finish"| Outputs["Evaluate application outputs"]
  Progress --> Summary["Drain progress events<br/>and print duration and resource totals"]
  Outputs --> Summary

  classDef default fill:#eff6ff,stroke:#1d4ed8,color:#172554,stroke-width:1px
  classDef data fill:#ecfdf5,stroke:#022c22,color:#022c22,stroke-width:1px
  classDef decision fill:#fffbeb,stroke:#451a03,color:#451a03,stroke-width:1px
  classDef failure fill:#fef2f2,stroke:#450a0a,color:#450a0a,stroke-width:1px
  class Application,State,Outputs,Summary data
  class Review,Required decision
  linkStyle default stroke:#757575,stroke-width:2.5px
```

</details>

### Replacement and teardown

When both instances can coexist, Nomoss can create a successor before it removes the original. A failure between those actions can leave both under the same logical ID. Each instance keeps its generation, status and protected outputs. Older records default to generation zero so existing identities and secret references remain valid.

Recovery skips completed removals and retains their records until the operation finishes. Teardown accounts for every instance the stack still owns. See [resource replacement](resource-operations.md#resource-replacement) for the rules that determine the order.

<a id="secrets-across-runs"></a>

## Secrets in stack state

A provider may return a secret only once. Stripe returns a webhook signing secret at creation. An application still needs it to verify signatures after later reads omit it. Resource schemas annotate protected outputs so the configured secret service retains them across runs.

`NOMOSS_STATE_SECRET_STORE=macos-keychain` selects the macOS login Keychain. For each annotated value, saved state contains a `NomossStateSecretRef` that names the macos-keychain store and identifies the secret by stack, logical resource ID, and output key. A state read restores the value in memory before its next use. The default configuration stores values in local state.

A Keychain entry uses service `com.nomoss.state` and the account identity in its reference. To migrate an existing value, create its entry and write that reference to state. Keep the secret out of repository files, command output, shell history, and CI variables.

The login Keychain is for local development. CI and shared deployments require the state-secret service and secret store selected for that environment.

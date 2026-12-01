# Resource lifecycle operations

The resource lifecycle contract defines how Nomoss turns a declaration into a validated provider request. The corrected provider specification governs requests and responses. A reviewed hint supplies a lifecycle decision the provider leaves open, such as whether removal deletes or deactivates the object.

## Create a resource

Once the declaration's dependencies resolve, Nomoss validates the creation request, calls the provider, and saves the returned identity and outputs only after they pass validation. A hint selects the intended operation and response model when discovery finds several candidates. Output aliases preserve names already in saved records.

## Read a saved resource

A read uses the saved identity. Nomoss verifies the returned object before it refreshes its outputs. For a creation-only output such as a webhook signing secret, the resource retains the saved value if the read omits it. A failed read leaves the identity and outputs available for retry.

Stripe treats HTTP 404 as confirmed absence. A Customer hint also permits a deleted-customer response after the policy validates it and matches its identity to the saved object. If authorization, transport, or validation fails, the stack retains ownership.

## Update a resource

An update targets the saved object. Its mapping specifies which output supplies each identity parameter, even if the names differ. Nomoss validates the complete request and any required constants. If a declaration drops a property, the policy defines how to clear the provider value. Without such a rule, the change fails before mutation.

Generated Stripe updates currently use the same identity mapping as reads. StripeResourcePolicy returns ResourceCommandUnsupported if the update schema discards a changed field or the declaration drops a saved property. Other identity mappings, constant update values, and provider-specific property resets remain outstanding. A constant that conflicts with the saved identity is invalid.

## Remove a resource

Removal uses the saved identity. Nomoss releases ownership only after the provider call succeeds. When HTTP DELETE does not express the intended action, a hint selects the operation and any constants its request requires.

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

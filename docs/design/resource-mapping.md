# Provider resource mappings

A provider mapping tells Nomoss which value to save from a creation response and where to send it on later requests. For example, Stripe returns `id` when it creates a product. Nomoss saves that value as `ProductId`. A price request needs it in the `product` field, while a product lookup needs it in the URL.

## Resource identifiers in API requests

For a Stripe customer, `POST /v1/customers` returns `id` and `GET /v1/customers/{customer}` reads that customer. Nomoss exposes the value as `CustomerId`. The mapping sends it in the `customer` path parameter. For a product, the path parameter is `id`. The mapping includes both location and name because a header and path parameter can share a name and impose different constraints.

To read a bank account, Stripe needs the ID of its parent account as well. Creation uses `/v1/accounts/{account}/external_accounts`. A later read appends `/{id}` and still needs the parent account. The mapping supplies both path parameters. If the response omits `account`, Nomoss validates the saved parent ID against the original input schema. A read also needs a source for each required body field or constant. The [catalog](../../tools/codegen/resourceCatalogs.ts) records missing inputs and their source locations.

A read without an applied identity fails with `ResourceReadIdentityMissing`. Invalid saved values stop the request locally. A response that identifies another object produces `ResourceIdentityMismatch` and leaves the previous record intact.

<a id="relationship-targets"></a>

## Map resource references to API parameters

For [the membership example](../stacks.md#stripe-entity-relationships), the price input accepts the product entity because discovery connects the input path with the product in Stripe's response schema. The compiler uses that relationship for TypeScript and runtime validation. A customer cannot stand in for the product even if both provider IDs are strings.

Some inputs accept several resource types. For `Payout.destination`, the target determines whether the request receives `BankAccountId` or `CardId`. Stripe's expansion metadata identifies possible targets inside nested objects and arrays. When the input and response paths differ, a [reviewed hint](../../tools/stripe/README.md#resource-relationships) can connect the input to the allowed models. An unresolved target retains its value schema. The Stripe compiler currently selects one saved output per target.

A creation response can also have alternatives. For `external_account`, the `responseSchema` hint selects `bank_account` for a bank account and `card` for a card. If Stripe returns a card for a bank account declaration, Nomoss rejects the response and saves none of its outputs.

## Output selection and retention

A saved identifier must exist in every response the declaration accepts. An `allOf` model must satisfy every constituent schema. With `anyOf` or `oneOf`, the identifier must occur in each accepted alternative or the declaration must restrict responses to one specific model. An alias and its underlying model describe the same resource. Inherited constraints belong to that declaration.

Generated outputs currently cover required top-level fields and fields with a retention rule. If several branches define the selected field, preparation fails because the generator cannot preserve their combined constraints. An optional field needs an explicit rule for absence.

Nomoss saves the secret Stripe returns at webhook creation as `WebhookSigningSecret`. Stripe can omit it on later reads. Once Nomoss verifies the response identity, it uses a new value if supplied or retains the saved secret. Output validation fails if neither exists. The [state secret service](resource-lifecycle.md#secrets-across-runs) determines where the retained value lives.

### Local file outputs

A local file uses its registered Effect schema. For `BillingConfigurationExport`, the writer receives a document with resolved resource values. The declaration maps `outputPath` to `OutputPath` so later reads and removal locate that file.

## Compatibility across provider revisions

Saved records depend on stable registration names and published output names across provider revisions. An identity normally uses the resource name followed by `Id`. Source titles and service namespaces distinguish versioned resources. A reviewed alias can name a selected response field or parent parameter. Unused aliases and naming conflicts stop publication.

Older records can omit field metadata. Nomoss validates those records against the current contract, so a change in the meaning of a saved identity or output requires an explicit migration decision.

// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^\\d{12}$", "u"),
);

const IndexingPercentage = Schema.Number.annotate({
  description:
    "Determines the percentage of traces indexed from CloudWatch Logs to X-Ray",
}).check(
  Schema.isFinite(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(100).annotate({
    expected: "a value less than or equal to 100",
    identifier: "IndexingPercentage",
  }),
);

const ResourceInputProperties = Schema.Struct({
  IndexingPercentage: Schema.optionalKey(IndexingPercentage),
});

const AccountId = Schema.String.annotate({
  description:
    "User account id, used as the primary identifier for the resource",
}).check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^\\d{12}$",
    identifier: "AccountId",
  }),
);

export type AWSTransactionSearchConfigProps =
  typeof AWSTransactionSearchConfigPropsSchema.Type;

export const AWSTransactionSearchConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "xray",
    resource: "transactionsearchconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AccountId"],
  });

export const AWSTransactionSearchConfigPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTransactionSearchConfigResourceSchema,
);

export type AWSTransactionSearchConfigOutputs =
  typeof AWSTransactionSearchConfigOutputsSchema.Type;

export const AWSTransactionSearchConfigOutputsSchema = Schema.Struct({
  AccountId: Schema.optionalKey(AccountId),
});

export type AWSTransactionSearchConfigRequest =
  typeof AWSTransactionSearchConfigRequestSchema.Type;

export const AWSTransactionSearchConfigRequestSchema = ResourceInputProperties;

/**
 * The AWSTransactionSearchConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransactionSearchConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("xray"),
  resource: Schema.tag("transactionsearchconfig"),
});

/**
 * The AWSTransactionSearchConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransactionSearchConfigResource<
  Props = AWSTransactionSearchConfigProps,
> extends ResourceDeclaration<
  typeof AWSTransactionSearchConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(
        AWSTransactionSearchConfigOutputsSchema.fields.AccountId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSTransactionSearchConfigOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransactionSearchConfigOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransactionSearchConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransactionSearchConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTransactionSearchConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransactionSearchConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransactionSearchConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransactionSearchConfigResource(fields);
}

/**
 * The AWSTransactionSearchConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransactionSearchConfig = Effect.fn(
  "AWSTransactionSearchConfig",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransactionSearchConfigProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTransactionSearchConfigPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransactionSearchConfigResourceTypeSchema,
    {
      propsSchema: AWSTransactionSearchConfigPropsSchema,
      requestSchema: AWSTransactionSearchConfigRequestSchema,
      outputsSchema: AWSTransactionSearchConfigOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransactionSearchConfigResource =
    createAWSTransactionSearchConfigDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

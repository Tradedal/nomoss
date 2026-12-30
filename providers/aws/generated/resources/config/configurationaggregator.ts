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
  new globalThis.RegExp("[\\w\\-]+", "u"),
);

const AccountAggregationSource = Schema.Struct({
  AllAwsRegions: Schema.optionalKey(Schema.Boolean),
  AwsRegions: Schema.optionalKey(Schema.Array(Schema.String)),
  AccountIds: Schema.Array(Schema.String),
}).annotate({ identifier: "AccountAggregationSource" });

const OrganizationAggregationSource = Schema.Struct({
  AllAwsRegions: Schema.optionalKey(Schema.Boolean),
  AwsRegions: Schema.optionalKey(Schema.Array(Schema.String)),
  RoleArn: Schema.String,
}).annotate({ identifier: "OrganizationAggregationSource" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  AccountAggregationSources: Schema.optionalKey(
    Schema.Array(AccountAggregationSource),
  ),
  ConfigurationAggregatorName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the aggregator.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  OrganizationAggregationSource: Schema.optionalKey(
    OrganizationAggregationSource,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags for the configuration aggregator." })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSConfigurationAggregatorProps =
  typeof AWSConfigurationAggregatorPropsSchema.Type;

export const AWSConfigurationAggregatorResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "config",
    resource: "configurationaggregator",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ConfigurationAggregatorName"]],
    },
    primaryIdentifier: ["/properties/ConfigurationAggregatorName"],
  });

export const AWSConfigurationAggregatorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConfigurationAggregatorResourceSchema,
);

export type AWSConfigurationAggregatorOutputs =
  typeof AWSConfigurationAggregatorOutputsSchema.Type;

export const AWSConfigurationAggregatorOutputsSchema = Schema.Struct({
  ConfigurationAggregatorArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the aggregator.",
    }),
  ),
  ConfigurationAggregatorName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the aggregator.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
});

export type AWSConfigurationAggregatorRequest =
  typeof AWSConfigurationAggregatorRequestSchema.Type;

export const AWSConfigurationAggregatorRequestSchema = ResourceInputProperties;

/**
 * The AWSConfigurationAggregatorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfigurationAggregatorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("config"),
  resource: Schema.tag("configurationaggregator"),
});

/**
 * The AWSConfigurationAggregatorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfigurationAggregatorResource<
  Props = AWSConfigurationAggregatorProps,
> extends ResourceDeclaration<
  typeof AWSConfigurationAggregatorResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConfigurationAggregatorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfigurationAggregatorArn() {
    return this.readOutput(
      "ConfigurationAggregatorArn",
      Schema.requiredKey(
        AWSConfigurationAggregatorOutputsSchema.fields
          .ConfigurationAggregatorArn,
      ),
    );
  }
  /**
   * The ConfigurationAggregatorName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfigurationAggregatorName() {
    return this.readOutput(
      "ConfigurationAggregatorName",
      Schema.requiredKey(
        AWSConfigurationAggregatorOutputsSchema.fields
          .ConfigurationAggregatorName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSConfigurationAggregatorOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSConfigurationAggregatorOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSConfigurationAggregatorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfigurationAggregatorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConfigurationAggregatorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfigurationAggregatorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfigurationAggregatorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfigurationAggregatorResource(fields);
}

/**
 * The AWSConfigurationAggregator function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfigurationAggregator = Effect.fn(
  "AWSConfigurationAggregator",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConfigurationAggregatorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSConfigurationAggregatorPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConfigurationAggregatorResourceTypeSchema,
    {
      propsSchema: AWSConfigurationAggregatorPropsSchema,
      requestSchema: AWSConfigurationAggregatorRequestSchema,
      outputsSchema: AWSConfigurationAggregatorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConfigurationAggregatorResource =
    createAWSConfigurationAggregatorDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

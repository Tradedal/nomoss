// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const TopicRuleDestinationStatus = Schema.Literals([
  "ENABLED",
  "IN_PROGRESS",
  "DISABLED",
]).annotate({ identifier: "TopicRuleDestinationStatus" });

const HttpUrlDestinationSummary = Schema.Struct({
  ConfirmationUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HttpUrlDestinationSummary" });

const VpcDestinationProperties = Schema.Struct({
  SubnetIds: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  SecurityGroups: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  VpcId: Schema.optionalKey(Schema.String),
  RoleArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "VpcDestinationProperties" });

const ResourceInputProperties = Schema.Struct({
  Status: Schema.optionalKey(TopicRuleDestinationStatus),
  HttpUrlProperties: Schema.optionalKey(HttpUrlDestinationSummary),
  VpcProperties: Schema.optionalKey(VpcDestinationProperties),
});

export type AWSTopicRuleDestinationProps =
  typeof AWSTopicRuleDestinationPropsSchema.Type;

export const AWSTopicRuleDestinationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iot",
    resource: "topicruledestination",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["HttpUrlProperties"], ["VpcProperties"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSTopicRuleDestinationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTopicRuleDestinationResourceSchema,
);

export type AWSTopicRuleDestinationOutputs =
  typeof AWSTopicRuleDestinationOutputsSchema.Type;

export const AWSTopicRuleDestinationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "Amazon Resource Name (ARN)." }),
  ),
  StatusReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The reasoning for the current status of the TopicRuleDestination.",
    }),
  ),
});

export type AWSTopicRuleDestinationRequest =
  typeof AWSTopicRuleDestinationRequestSchema.Type;

export const AWSTopicRuleDestinationRequestSchema = ResourceInputProperties;

/**
 * The AWSTopicRuleDestinationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTopicRuleDestinationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("topicruledestination"),
});

/**
 * The AWSTopicRuleDestinationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTopicRuleDestinationResource<
  Props = AWSTopicRuleDestinationProps,
> extends ResourceDeclaration<
  typeof AWSTopicRuleDestinationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSTopicRuleDestinationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The StatusReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusReason() {
    return this.readOutput(
      "StatusReason",
      Schema.requiredKey(
        AWSTopicRuleDestinationOutputsSchema.fields.StatusReason,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTopicRuleDestinationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSTopicRuleDestinationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTopicRuleDestinationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTopicRuleDestinationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTopicRuleDestinationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTopicRuleDestinationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTopicRuleDestinationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTopicRuleDestinationResource(fields);
}

/**
 * The AWSTopicRuleDestination function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTopicRuleDestination = Effect.fn("AWSTopicRuleDestination")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTopicRuleDestinationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSTopicRuleDestinationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTopicRuleDestinationResourceTypeSchema,
      {
        propsSchema: AWSTopicRuleDestinationPropsSchema,
        requestSchema: AWSTopicRuleDestinationRequestSchema,
        outputsSchema: AWSTopicRuleDestinationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTopicRuleDestinationResource =
      createAWSTopicRuleDestinationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

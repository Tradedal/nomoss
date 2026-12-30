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
  AuthorizedAccountId: Schema.String.annotate({
    description:
      "The 12-digit account ID of the account authorized to aggregate data.",
  }).check(resourcePattern_1),
  AuthorizedAwsRegion: Schema.String.annotate({
    description: "The region authorized to collect aggregated data.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags for the AggregationAuthorization." })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSAggregationAuthorizationProps =
  typeof AWSAggregationAuthorizationPropsSchema.Type;

export const AWSAggregationAuthorizationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "config",
    resource: "aggregationauthorization",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AuthorizedAccountId"], ["AuthorizedAwsRegion"]],
    },
    primaryIdentifier: [
      "/properties/AuthorizedAccountId",
      "/properties/AuthorizedAwsRegion",
    ],
  });

export const AWSAggregationAuthorizationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAggregationAuthorizationResourceSchema,
);

export type AWSAggregationAuthorizationOutputs =
  typeof AWSAggregationAuthorizationOutputsSchema.Type;

export const AWSAggregationAuthorizationOutputsSchema = Schema.Struct({
  AggregationAuthorizationArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the AggregationAuthorization.",
    }),
  ),
  AuthorizedAccountId: Schema.String.annotate({
    description:
      "The 12-digit account ID of the account authorized to aggregate data.",
  }).check(resourcePattern_1),
  AuthorizedAwsRegion: Schema.String.annotate({
    description: "The region authorized to collect aggregated data.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
});

export type AWSAggregationAuthorizationRequest =
  typeof AWSAggregationAuthorizationRequestSchema.Type;

export const AWSAggregationAuthorizationRequestSchema = ResourceInputProperties;

/**
 * The AWSAggregationAuthorizationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAggregationAuthorizationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("config"),
  resource: Schema.tag("aggregationauthorization"),
});

/**
 * The AWSAggregationAuthorizationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAggregationAuthorizationResource<
  Props = AWSAggregationAuthorizationProps,
> extends ResourceDeclaration<
  typeof AWSAggregationAuthorizationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AggregationAuthorizationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AggregationAuthorizationArn() {
    return this.readOutput(
      "AggregationAuthorizationArn",
      Schema.requiredKey(
        AWSAggregationAuthorizationOutputsSchema.fields
          .AggregationAuthorizationArn,
      ),
    );
  }
  /**
   * The AuthorizedAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AuthorizedAccountId() {
    return this.readOutput(
      "AuthorizedAccountId",
      AWSAggregationAuthorizationOutputsSchema.fields.AuthorizedAccountId,
    );
  }
  /**
   * The AuthorizedAwsRegion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AuthorizedAwsRegion() {
    return this.readOutput(
      "AuthorizedAwsRegion",
      AWSAggregationAuthorizationOutputsSchema.fields.AuthorizedAwsRegion,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSAggregationAuthorizationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSAggregationAuthorizationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAggregationAuthorizationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAggregationAuthorizationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAggregationAuthorizationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAggregationAuthorizationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAggregationAuthorizationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAggregationAuthorizationResource(fields);
}

/**
 * The AWSAggregationAuthorization function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAggregationAuthorization = Effect.fn(
  "AWSAggregationAuthorization",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAggregationAuthorizationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSAggregationAuthorizationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAggregationAuthorizationResourceTypeSchema,
    {
      propsSchema: AWSAggregationAuthorizationPropsSchema,
      requestSchema: AWSAggregationAuthorizationRequestSchema,
      outputsSchema: AWSAggregationAuthorizationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAggregationAuthorizationResource =
    createAWSAggregationAuthorizationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag key." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The tag value." }).check(
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description:
    "Specifies a tag. For more information, see [Resource tags](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Any tags to assign to the internet gateway.",
    }),
  ),
});

export type AWSInternetGatewayProps = typeof AWSInternetGatewayPropsSchema.Type;

export const AWSInternetGatewayResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "internetgateway",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/InternetGatewayId"],
  });

export const AWSInternetGatewayPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSInternetGatewayResourceSchema,
);

export type AWSInternetGatewayOutputs =
  typeof AWSInternetGatewayOutputsSchema.Type;

export const AWSInternetGatewayOutputsSchema = Schema.Struct({
  InternetGatewayId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});

export type AWSInternetGatewayRequest =
  typeof AWSInternetGatewayRequestSchema.Type;

export const AWSInternetGatewayRequestSchema = ResourceInputProperties;

/**
 * The AWSInternetGatewayResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInternetGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("internetgateway"),
});

/**
 * The AWSInternetGatewayResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInternetGatewayResource<
  Props = AWSInternetGatewayProps,
> extends ResourceDeclaration<
  typeof AWSInternetGatewayResourceTypeSchema.Type,
  Props
> {
  /**
   * The InternetGatewayId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InternetGatewayId() {
    return this.readOutput(
      "InternetGatewayId",
      Schema.requiredKey(
        AWSInternetGatewayOutputsSchema.fields.InternetGatewayId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInternetGatewayOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSInternetGatewayOutputsSchema.fields, name);
  }
}

/**
 * The createAWSInternetGatewayDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInternetGatewayDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInternetGatewayResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInternetGatewayResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInternetGatewayResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInternetGatewayResource(fields);
}

/**
 * The AWSInternetGateway function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInternetGateway = Effect.fn("AWSInternetGateway")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSInternetGatewayProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSInternetGatewayPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSInternetGatewayResourceTypeSchema,
      {
        propsSchema: AWSInternetGatewayPropsSchema,
        requestSchema: AWSInternetGatewayRequestSchema,
        outputsSchema: AWSInternetGatewayOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSInternetGatewayResource =
      createAWSInternetGatewayDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

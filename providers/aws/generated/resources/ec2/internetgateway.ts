// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSInternetGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("internetgateway"),
});

/**
 * The AWSInternetGatewayResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSInternetGatewayResource<
  Props = AWSInternetGatewayProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ec2";
  readonly resource: "internetgateway";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "ec2",
        resource: "internetgateway",
      },
    });
  }
  /**
   * The InternetGatewayId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get InternetGatewayId(): Required<AWSInternetGatewayOutputs>["InternetGatewayId"] {
    const value: Required<AWSInternetGatewayOutputs>["InternetGatewayId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "InternetGatewayId",
        Schema.requiredKey(
          AWSInternetGatewayOutputsSchema.fields.InternetGatewayId,
        ),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSInternetGatewayOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSInternetGatewayOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSInternetGatewayDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSInternetGatewayDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInternetGatewayResource<Props> {
  const resource: AWSInternetGatewayResource<Props> =
    new AWSInternetGatewayResource<Props>(key, props, binding);
  return resource;
}

export const AWSInternetGateway = Effect.fn("AWSInternetGateway")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSInternetGatewayProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSInternetGatewayPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSInternetGatewayResourceTypeSchema, {
      propsSchema: AWSInternetGatewayPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSInternetGatewayRequestSchema,
      outputsSchema: AWSInternetGatewayOutputsSchema,
      props,
    });
    const resource: AWSInternetGatewayResource =
      createAWSInternetGatewayDeclaration(key, props, declaration.outputs);
    return resource;
  },
);

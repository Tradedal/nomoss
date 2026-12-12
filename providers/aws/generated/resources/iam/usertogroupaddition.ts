// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSUserToGroupAdditionProps =
  typeof AWSUserToGroupAdditionPropsSchema.Type;

export const AWSUserToGroupAdditionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iam",
    resource: "usertogroupaddition",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSUserToGroupAdditionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    GroupName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("group"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["GroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
    Users: Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iam"),
              resource: Schema.Literal("user"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["UserName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    ),
  }),
  AWSUserToGroupAdditionResourceSchema,
);

export type AWSUserToGroupAdditionOutputs =
  typeof AWSUserToGroupAdditionOutputsSchema.Type;

export const AWSUserToGroupAdditionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSUserToGroupAdditionRequest =
  typeof AWSUserToGroupAdditionRequestSchema.Type;

export const AWSUserToGroupAdditionRequestSchema = Schema.Struct({
  GroupName: Schema.String,
  Users: Schema.Array(Schema.String),
});

export const AWSUserToGroupAdditionResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("iam"),
  resource: Schema.Literal("usertogroupaddition"),
});

/**
 * The AWSUserToGroupAdditionResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSUserToGroupAdditionResource<
  Props = AWSUserToGroupAdditionProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "iam";
  readonly resource: "usertogroupaddition";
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
        service: "iam",
        resource: "usertogroupaddition",
      },
    });
  }
  /**
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Id(): Required<AWSUserToGroupAdditionOutputs>["Id"] {
    const value: Required<AWSUserToGroupAdditionOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSUserToGroupAdditionOutputsSchema.fields.Id),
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
  output<Name extends keyof typeof AWSUserToGroupAdditionOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSUserToGroupAdditionOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSUserToGroupAdditionDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSUserToGroupAdditionDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserToGroupAdditionResource<Props> {
  const resource: AWSUserToGroupAdditionResource<Props> =
    new AWSUserToGroupAdditionResource<Props>(key, props, binding);
  return resource;
}

export const AWSUserToGroupAddition = Effect.fn("AWSUserToGroupAddition")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSUserToGroupAdditionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSUserToGroupAdditionPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(
      AWSUserToGroupAdditionResourceTypeSchema,
      {
        propsSchema: AWSUserToGroupAdditionPropsSchema,
        retainOnDelete: input.retainOnDelete,
        requestSchema: AWSUserToGroupAdditionRequestSchema,
        outputsSchema: AWSUserToGroupAdditionOutputsSchema,
        props,
      },
    );
    const resource: AWSUserToGroupAdditionResource =
      createAWSUserToGroupAdditionDeclaration(key, props, declaration.outputs);
    return resource;
  },
);

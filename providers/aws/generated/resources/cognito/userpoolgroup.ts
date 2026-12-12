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

export type AWSUserPoolGroupProps = typeof AWSUserPoolGroupPropsSchema.Type;

export const AWSUserPoolGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "userpoolgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["UserPoolId"], ["GroupName"]],
    },
    primaryIdentifier: ["/properties/UserPoolId", "/properties/GroupName"],
  });

export const AWSUserPoolGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(2048)),
    ),
    GroupName: Schema.optionalKey(Schema.String),
    Precedence: Schema.optionalKey(
      Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
    ),
    RoleArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iam"),
              resource: Schema.Literal("role"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    ),
    UserPoolId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cognito"),
            resource: Schema.Literal("userpool"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["UserPoolId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  }),
  AWSUserPoolGroupResourceSchema,
);

export type AWSUserPoolGroupOutputs = typeof AWSUserPoolGroupOutputsSchema.Type;

export const AWSUserPoolGroupOutputsSchema = Schema.Struct({
  UserPoolId: Schema.String,
  GroupName: Schema.optionalKey(Schema.String),
});

export type AWSUserPoolGroupRequest = typeof AWSUserPoolGroupRequestSchema.Type;

export const AWSUserPoolGroupRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048)),
  ),
  GroupName: Schema.optionalKey(Schema.String),
  Precedence: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
  RoleArn: Schema.optionalKey(Schema.String),
  UserPoolId: Schema.String,
});

export const AWSUserPoolGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cognito"),
  resource: Schema.Literal("userpoolgroup"),
});

/**
 * The AWSUserPoolGroupResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSUserPoolGroupResource<
  Props = AWSUserPoolGroupProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cognito";
  readonly resource: "userpoolgroup";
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
        service: "cognito",
        resource: "userpoolgroup",
      },
    });
  }
  /**
   * The UserPoolId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get UserPoolId(): Required<AWSUserPoolGroupOutputs>["UserPoolId"] {
    const value: Required<AWSUserPoolGroupOutputs>["UserPoolId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "UserPoolId",
        AWSUserPoolGroupOutputsSchema.fields.UserPoolId,
      );
    return value;
  }
  /**
   * The GroupName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get GroupName(): Required<AWSUserPoolGroupOutputs>["GroupName"] {
    const value: Required<AWSUserPoolGroupOutputs>["GroupName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "GroupName",
        Schema.requiredKey(AWSUserPoolGroupOutputsSchema.fields.GroupName),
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
  output<Name extends keyof typeof AWSUserPoolGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSUserPoolGroupOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSUserPoolGroupDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSUserPoolGroupDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolGroupResource<Props> {
  const resource: AWSUserPoolGroupResource<Props> =
    new AWSUserPoolGroupResource<Props>(key, props, binding);
  return resource;
}

export const AWSUserPoolGroup = Effect.fn("AWSUserPoolGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSUserPoolGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSUserPoolGroupPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSUserPoolGroupResourceTypeSchema, {
      propsSchema: AWSUserPoolGroupPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSUserPoolGroupRequestSchema,
      outputsSchema: AWSUserPoolGroupOutputsSchema,
      props,
    });
    const resource: AWSUserPoolGroupResource =
      createAWSUserPoolGroupDeclaration(key, props, declaration.outputs);
    return resource;
  },
);

// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

/**
 * The AWSUserPoolGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserPoolGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cognito"),
  resource: Schema.tag("userpoolgroup"),
});

/**
 * The AWSUserPoolGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserPoolGroupResource<
  Props = AWSUserPoolGroupProps,
> extends ResourceDeclaration<
  typeof AWSUserPoolGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The UserPoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId() {
    return this.readOutput(
      "UserPoolId",
      AWSUserPoolGroupOutputsSchema.fields.UserPoolId,
    );
  }
  /**
   * The GroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GroupName() {
    return this.readOutput(
      "GroupName",
      Schema.requiredKey(AWSUserPoolGroupOutputsSchema.fields.GroupName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUserPoolGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSUserPoolGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSUserPoolGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserPoolGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSUserPoolGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserPoolGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserPoolGroupResource(fields);
}

/**
 * The AWSUserPoolGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserPoolGroup = Effect.fn("AWSUserPoolGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSUserPoolGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSUserPoolGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSUserPoolGroupResourceTypeSchema,
      {
        propsSchema: AWSUserPoolGroupPropsSchema,
        requestSchema: AWSUserPoolGroupRequestSchema,
        outputsSchema: AWSUserPoolGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSUserPoolGroupResource =
      createAWSUserPoolGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

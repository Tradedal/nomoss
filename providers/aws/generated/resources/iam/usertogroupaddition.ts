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

/**
 * The AWSUserToGroupAdditionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserToGroupAdditionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iam"),
  resource: Schema.tag("usertogroupaddition"),
});

/**
 * The AWSUserToGroupAdditionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserToGroupAdditionResource<
  Props = AWSUserToGroupAdditionProps,
> extends ResourceDeclaration<
  typeof AWSUserToGroupAdditionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSUserToGroupAdditionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUserToGroupAdditionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSUserToGroupAdditionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSUserToGroupAdditionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserToGroupAdditionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSUserToGroupAdditionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserToGroupAdditionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserToGroupAdditionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserToGroupAdditionResource(fields);
}

/**
 * The AWSUserToGroupAddition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserToGroupAddition = Effect.fn("AWSUserToGroupAddition")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSUserToGroupAdditionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSUserToGroupAdditionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSUserToGroupAdditionResourceTypeSchema,
      {
        propsSchema: AWSUserToGroupAdditionPropsSchema,
        requestSchema: AWSUserToGroupAdditionRequestSchema,
        outputsSchema: AWSUserToGroupAdditionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSUserToGroupAdditionResource =
      createAWSUserToGroupAdditionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

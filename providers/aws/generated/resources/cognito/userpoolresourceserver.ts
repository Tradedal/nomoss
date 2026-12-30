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

const ResourceServerScopeType = Schema.Struct({
  ScopeDescription: Schema.String,
  ScopeName: Schema.String,
}).annotate({ identifier: "ResourceServerScopeType" });

const ResourceInputItems = Schema.Array(ResourceServerScopeType);

export type AWSUserPoolResourceServerProps =
  typeof AWSUserPoolResourceServerPropsSchema.Type;

export const AWSUserPoolResourceServerResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "userpoolresourceserver",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["UserPoolId"], ["Identifier"]],
    },
    primaryIdentifier: ["/properties/UserPoolId", "/properties/Identifier"],
  });

export const AWSUserPoolResourceServerPropsSchema = annotateResourceSchema(
  Schema.Struct({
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
    Identifier: Schema.String,
    Name: Schema.String,
    Scopes: Schema.optionalKey(ResourceInputItems),
  }),
  AWSUserPoolResourceServerResourceSchema,
);

export type AWSUserPoolResourceServerOutputs =
  typeof AWSUserPoolResourceServerOutputsSchema.Type;

export const AWSUserPoolResourceServerOutputsSchema = Schema.Struct({
  UserPoolId: Schema.String,
  Identifier: Schema.String,
});

export type AWSUserPoolResourceServerRequest =
  typeof AWSUserPoolResourceServerRequestSchema.Type;

export const AWSUserPoolResourceServerRequestSchema = Schema.Struct({
  UserPoolId: Schema.String,
  Identifier: Schema.String,
  Name: Schema.String,
  Scopes: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSUserPoolResourceServerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserPoolResourceServerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cognito"),
  resource: Schema.tag("userpoolresourceserver"),
});

/**
 * The AWSUserPoolResourceServerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserPoolResourceServerResource<
  Props = AWSUserPoolResourceServerProps,
> extends ResourceDeclaration<
  typeof AWSUserPoolResourceServerResourceTypeSchema.Type,
  Props
> {
  /**
   * The UserPoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId() {
    return this.readOutput(
      "UserPoolId",
      AWSUserPoolResourceServerOutputsSchema.fields.UserPoolId,
    );
  }
  /**
   * The Identifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Identifier() {
    return this.readOutput(
      "Identifier",
      AWSUserPoolResourceServerOutputsSchema.fields.Identifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSUserPoolResourceServerOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSUserPoolResourceServerOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSUserPoolResourceServerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserPoolResourceServerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSUserPoolResourceServerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolResourceServerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserPoolResourceServerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserPoolResourceServerResource(fields);
}

/**
 * The AWSUserPoolResourceServer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserPoolResourceServer = Effect.fn("AWSUserPoolResourceServer")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSUserPoolResourceServerProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSUserPoolResourceServerPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSUserPoolResourceServerResourceTypeSchema,
      {
        propsSchema: AWSUserPoolResourceServerPropsSchema,
        requestSchema: AWSUserPoolResourceServerRequestSchema,
        outputsSchema: AWSUserPoolResourceServerOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSUserPoolResourceServerResource =
      createAWSUserPoolResourceServerDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

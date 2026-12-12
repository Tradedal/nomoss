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

export const AWSUserPoolResourceServerResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cognito"),
  resource: Schema.Literal("userpoolresourceserver"),
});

/**
 * The AWSUserPoolResourceServerResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSUserPoolResourceServerResource<
  Props = AWSUserPoolResourceServerProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cognito";
  readonly resource: "userpoolresourceserver";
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
        resource: "userpoolresourceserver",
      },
    });
  }
  /**
   * The UserPoolId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get UserPoolId(): Required<AWSUserPoolResourceServerOutputs>["UserPoolId"] {
    const value: Required<AWSUserPoolResourceServerOutputs>["UserPoolId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "UserPoolId",
        AWSUserPoolResourceServerOutputsSchema.fields.UserPoolId,
      );
    return value;
  }
  /**
   * The Identifier getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Identifier(): Required<AWSUserPoolResourceServerOutputs>["Identifier"] {
    const value: Required<AWSUserPoolResourceServerOutputs>["Identifier"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Identifier",
        AWSUserPoolResourceServerOutputsSchema.fields.Identifier,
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
  output<
    Name extends keyof typeof AWSUserPoolResourceServerOutputsSchema.fields,
  >(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSUserPoolResourceServerOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSUserPoolResourceServerDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSUserPoolResourceServerDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolResourceServerResource<Props> {
  const resource: AWSUserPoolResourceServerResource<Props> =
    new AWSUserPoolResourceServerResource<Props>(key, props, binding);
  return resource;
}

export const AWSUserPoolResourceServer = Effect.fn("AWSUserPoolResourceServer")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSUserPoolResourceServerProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(
      AWSUserPoolResourceServerPropsSchema,
    )(input.props);
    yield* declaration.registerEntity(
      AWSUserPoolResourceServerResourceTypeSchema,
      {
        propsSchema: AWSUserPoolResourceServerPropsSchema,
        retainOnDelete: input.retainOnDelete,
        requestSchema: AWSUserPoolResourceServerRequestSchema,
        outputsSchema: AWSUserPoolResourceServerOutputsSchema,
        props,
      },
    );
    const resource: AWSUserPoolResourceServerResource =
      createAWSUserPoolResourceServerDeclaration(
        key,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

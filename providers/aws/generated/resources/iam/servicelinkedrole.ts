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

const ResourceInputProperties = Schema.Struct({
  CustomSuffix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A string that you provide, which is combined with the service-provided prefix to form the complete role name.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description of the role." }),
  ),
  AWSServiceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The service principal for the AWS service to which this role is attached.",
    }),
  ),
});

export type AWSServiceLinkedRoleProps =
  typeof AWSServiceLinkedRolePropsSchema.Type;

export const AWSServiceLinkedRoleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iam",
    resource: "servicelinkedrole",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["CustomSuffix"], ["AWSServiceName"]],
    },
    primaryIdentifier: ["/properties/RoleName"],
  });

export const AWSServiceLinkedRolePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSServiceLinkedRoleResourceSchema,
);

export type AWSServiceLinkedRoleOutputs =
  typeof AWSServiceLinkedRoleOutputsSchema.Type;

export const AWSServiceLinkedRoleOutputsSchema = Schema.Struct({
  RoleName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the role." }),
  ),
});

export type AWSServiceLinkedRoleRequest =
  typeof AWSServiceLinkedRoleRequestSchema.Type;

export const AWSServiceLinkedRoleRequestSchema = ResourceInputProperties;

export const AWSServiceLinkedRoleResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("iam"),
  resource: Schema.Literal("servicelinkedrole"),
});

/**
 * The AWSServiceLinkedRoleResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSServiceLinkedRoleResource<
  Props = AWSServiceLinkedRoleProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "iam";
  readonly resource: "servicelinkedrole";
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
        resource: "servicelinkedrole",
      },
    });
  }
  /**
   * The RoleName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RoleName(): Required<AWSServiceLinkedRoleOutputs>["RoleName"] {
    const value: Required<AWSServiceLinkedRoleOutputs>["RoleName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RoleName",
        Schema.requiredKey(AWSServiceLinkedRoleOutputsSchema.fields.RoleName),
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
  output<Name extends keyof typeof AWSServiceLinkedRoleOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSServiceLinkedRoleOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSServiceLinkedRoleDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSServiceLinkedRoleDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServiceLinkedRoleResource<Props> {
  const resource: AWSServiceLinkedRoleResource<Props> =
    new AWSServiceLinkedRoleResource<Props>(key, props, binding);
  return resource;
}

export const AWSServiceLinkedRole = Effect.fn("AWSServiceLinkedRole")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSServiceLinkedRoleProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSServiceLinkedRolePropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSServiceLinkedRoleResourceTypeSchema, {
      propsSchema: AWSServiceLinkedRolePropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSServiceLinkedRoleRequestSchema,
      outputsSchema: AWSServiceLinkedRoleOutputsSchema,
      props,
    });
    const resource: AWSServiceLinkedRoleResource =
      createAWSServiceLinkedRoleDeclaration(key, props, declaration.outputs);
    return resource;
  },
);

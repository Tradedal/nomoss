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

/**
 * The AWSServiceLinkedRoleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServiceLinkedRoleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iam"),
  resource: Schema.tag("servicelinkedrole"),
});

/**
 * The AWSServiceLinkedRoleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServiceLinkedRoleResource<
  Props = AWSServiceLinkedRoleProps,
> extends ResourceDeclaration<
  typeof AWSServiceLinkedRoleResourceTypeSchema.Type,
  Props
> {
  /**
   * The RoleName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RoleName() {
    return this.readOutput(
      "RoleName",
      Schema.requiredKey(AWSServiceLinkedRoleOutputsSchema.fields.RoleName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSServiceLinkedRoleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSServiceLinkedRoleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSServiceLinkedRoleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServiceLinkedRoleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSServiceLinkedRoleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServiceLinkedRoleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServiceLinkedRoleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServiceLinkedRoleResource(fields);
}

/**
 * The AWSServiceLinkedRole function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSServiceLinkedRole = Effect.fn("AWSServiceLinkedRole")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSServiceLinkedRoleProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSServiceLinkedRolePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSServiceLinkedRoleResourceTypeSchema,
      {
        propsSchema: AWSServiceLinkedRolePropsSchema,
        requestSchema: AWSServiceLinkedRoleRequestSchema,
        outputsSchema: AWSServiceLinkedRoleOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSServiceLinkedRoleResource =
      createAWSServiceLinkedRoleDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

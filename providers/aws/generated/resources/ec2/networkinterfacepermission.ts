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
  AwsAccountId: Schema.String,
  NetworkInterfaceId: Schema.String,
  Permission: Schema.String,
});

export type AWSNetworkInterfacePermissionProps =
  typeof AWSNetworkInterfacePermissionPropsSchema.Type;

export const AWSNetworkInterfacePermissionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "networkinterfacepermission",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AwsAccountId"], ["Permission"], ["NetworkInterfaceId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSNetworkInterfacePermissionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSNetworkInterfacePermissionResourceSchema,
);

export type AWSNetworkInterfacePermissionOutputs =
  typeof AWSNetworkInterfacePermissionOutputsSchema.Type;

export const AWSNetworkInterfacePermissionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSNetworkInterfacePermissionRequest =
  typeof AWSNetworkInterfacePermissionRequestSchema.Type;

export const AWSNetworkInterfacePermissionRequestSchema =
  ResourceInputProperties;

/**
 * The AWSNetworkInterfacePermissionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNetworkInterfacePermissionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("networkinterfacepermission"),
});

/**
 * The AWSNetworkInterfacePermissionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNetworkInterfacePermissionResource<
  Props = AWSNetworkInterfacePermissionProps,
> extends ResourceDeclaration<
  typeof AWSNetworkInterfacePermissionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSNetworkInterfacePermissionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSNetworkInterfacePermissionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSNetworkInterfacePermissionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSNetworkInterfacePermissionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNetworkInterfacePermissionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSNetworkInterfacePermissionResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNetworkInterfacePermissionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNetworkInterfacePermissionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNetworkInterfacePermissionResource(fields);
}

/**
 * The AWSNetworkInterfacePermission function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNetworkInterfacePermission = Effect.fn(
  "AWSNetworkInterfacePermission",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNetworkInterfacePermissionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSNetworkInterfacePermissionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSNetworkInterfacePermissionResourceTypeSchema,
    {
      propsSchema: AWSNetworkInterfacePermissionPropsSchema,
      requestSchema: AWSNetworkInterfacePermissionRequestSchema,
      outputsSchema: AWSNetworkInterfacePermissionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSNetworkInterfacePermissionResource =
    createAWSNetworkInterfacePermissionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

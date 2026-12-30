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

const ResourceInputItems = Schema.Array(Schema.String);

export type AWSVPCEndpointServicePermissionsProps =
  typeof AWSVPCEndpointServicePermissionsPropsSchema.Type;

export const AWSVPCEndpointServicePermissionsResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "vpcendpointservicepermissions",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ServiceId"]],
    },
    primaryIdentifier: ["/properties/ServiceId"],
  });

export const AWSVPCEndpointServicePermissionsPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      AllowedPrincipals: Schema.optionalKey(ResourceInputItems),
      ServiceId: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("vpcendpointservice"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["ServiceId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    }),
    AWSVPCEndpointServicePermissionsResourceSchema,
  );

export type AWSVPCEndpointServicePermissionsOutputs =
  typeof AWSVPCEndpointServicePermissionsOutputsSchema.Type;

export const AWSVPCEndpointServicePermissionsOutputsSchema = Schema.Struct({
  ServiceId: Schema.String,
});

export type AWSVPCEndpointServicePermissionsRequest =
  typeof AWSVPCEndpointServicePermissionsRequestSchema.Type;

export const AWSVPCEndpointServicePermissionsRequestSchema = Schema.Struct({
  AllowedPrincipals: Schema.optionalKey(ResourceInputItems),
  ServiceId: Schema.String,
});

/**
 * The AWSVPCEndpointServicePermissionsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVPCEndpointServicePermissionsResourceTypeSchema = Schema.Struct(
  {
    provider: Schema.tag("aws"),
    service: Schema.tag("ec2"),
    resource: Schema.tag("vpcendpointservicepermissions"),
  },
);

/**
 * The AWSVPCEndpointServicePermissionsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVPCEndpointServicePermissionsResource<
  Props = AWSVPCEndpointServicePermissionsProps,
> extends ResourceDeclaration<
  typeof AWSVPCEndpointServicePermissionsResourceTypeSchema.Type,
  Props
> {
  /**
   * The ServiceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceId() {
    return this.readOutput(
      "ServiceId",
      AWSVPCEndpointServicePermissionsOutputsSchema.fields.ServiceId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSVPCEndpointServicePermissionsOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSVPCEndpointServicePermissionsOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSVPCEndpointServicePermissionsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVPCEndpointServicePermissionsDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSVPCEndpointServicePermissionsResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPCEndpointServicePermissionsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVPCEndpointServicePermissionsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVPCEndpointServicePermissionsResource(fields);
}

/**
 * The AWSVPCEndpointServicePermissions function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVPCEndpointServicePermissions = Effect.fn(
  "AWSVPCEndpointServicePermissions",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVPCEndpointServicePermissionsProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSVPCEndpointServicePermissionsPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVPCEndpointServicePermissionsResourceTypeSchema,
    {
      propsSchema: AWSVPCEndpointServicePermissionsPropsSchema,
      requestSchema: AWSVPCEndpointServicePermissionsRequestSchema,
      outputsSchema: AWSVPCEndpointServicePermissionsOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVPCEndpointServicePermissionsResource =
    createAWSVPCEndpointServicePermissionsDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

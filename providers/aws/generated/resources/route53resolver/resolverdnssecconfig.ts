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
  ResourceId: Schema.optionalKey(
    Schema.String.annotate({ description: "ResourceId" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
    ),
  ),
});

export type AWSResolverDNSSECConfigProps =
  typeof AWSResolverDNSSECConfigPropsSchema.Type;

export const AWSResolverDNSSECConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53resolver",
    resource: "resolverdnssecconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSResolverDNSSECConfigPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSResolverDNSSECConfigResourceSchema,
);

export type AWSResolverDNSSECConfigOutputs =
  typeof AWSResolverDNSSECConfigOutputsSchema.Type;

export const AWSResolverDNSSECConfigOutputsSchema = Schema.Struct({
  OwnerId: Schema.optionalKey(
    Schema.String.annotate({ description: "AccountId" }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(32),
    ),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "Id" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
    ),
  ),
  ValidationStatus: Schema.optionalKey(
    Schema.Literals(["ENABLING", "ENABLED", "DISABLING", "DISABLED"]).annotate({
      description:
        "ResolverDNSSECValidationStatus, possible values are ENABLING, ENABLED, DISABLING AND DISABLED.",
    }),
  ),
});

export type AWSResolverDNSSECConfigRequest =
  typeof AWSResolverDNSSECConfigRequestSchema.Type;

export const AWSResolverDNSSECConfigRequestSchema = ResourceInputProperties;

/**
 * The AWSResolverDNSSECConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResolverDNSSECConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53resolver"),
  resource: Schema.tag("resolverdnssecconfig"),
});

/**
 * The AWSResolverDNSSECConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResolverDNSSECConfigResource<
  Props = AWSResolverDNSSECConfigProps,
> extends ResourceDeclaration<
  typeof AWSResolverDNSSECConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The OwnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerId() {
    return this.readOutput(
      "OwnerId",
      Schema.requiredKey(AWSResolverDNSSECConfigOutputsSchema.fields.OwnerId),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSResolverDNSSECConfigOutputsSchema.fields.Id),
    );
  }
  /**
   * The ValidationStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ValidationStatus() {
    return this.readOutput(
      "ValidationStatus",
      Schema.requiredKey(
        AWSResolverDNSSECConfigOutputsSchema.fields.ValidationStatus,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResolverDNSSECConfigOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSResolverDNSSECConfigOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSResolverDNSSECConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResolverDNSSECConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResolverDNSSECConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResolverDNSSECConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResolverDNSSECConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResolverDNSSECConfigResource(fields);
}

/**
 * The AWSResolverDNSSECConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResolverDNSSECConfig = Effect.fn("AWSResolverDNSSECConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSResolverDNSSECConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSResolverDNSSECConfigPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSResolverDNSSECConfigResourceTypeSchema,
      {
        propsSchema: AWSResolverDNSSECConfigPropsSchema,
        requestSchema: AWSResolverDNSSECConfigRequestSchema,
        outputsSchema: AWSResolverDNSSECConfigOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSResolverDNSSECConfigResource =
      createAWSResolverDNSSECConfigDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

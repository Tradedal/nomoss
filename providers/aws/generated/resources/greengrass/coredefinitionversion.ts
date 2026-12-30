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

const Core = Schema.Struct({
  SyncShadow: Schema.optionalKey(Schema.Boolean),
  ThingArn: Schema.String,
  Id: Schema.String,
  CertificateArn: Schema.String,
}).annotate({ identifier: "Core" });

const ResourceInputProperties = Schema.Struct({
  Cores: Schema.Array(Core),
  CoreDefinitionId: Schema.String,
});

export type AWSCoreDefinitionVersionProps =
  typeof AWSCoreDefinitionVersionPropsSchema.Type;

export const AWSCoreDefinitionVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "greengrass",
    resource: "coredefinitionversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Cores"], ["CoreDefinitionId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSCoreDefinitionVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCoreDefinitionVersionResourceSchema,
);

export type AWSCoreDefinitionVersionOutputs =
  typeof AWSCoreDefinitionVersionOutputsSchema.Type;

export const AWSCoreDefinitionVersionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSCoreDefinitionVersionRequest =
  typeof AWSCoreDefinitionVersionRequestSchema.Type;

export const AWSCoreDefinitionVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSCoreDefinitionVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCoreDefinitionVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("greengrass"),
  resource: Schema.tag("coredefinitionversion"),
});

/**
 * The AWSCoreDefinitionVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCoreDefinitionVersionResource<
  Props = AWSCoreDefinitionVersionProps,
> extends ResourceDeclaration<
  typeof AWSCoreDefinitionVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSCoreDefinitionVersionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSCoreDefinitionVersionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCoreDefinitionVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCoreDefinitionVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCoreDefinitionVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCoreDefinitionVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCoreDefinitionVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCoreDefinitionVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCoreDefinitionVersionResource(fields);
}

/**
 * The AWSCoreDefinitionVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCoreDefinitionVersion = Effect.fn("AWSCoreDefinitionVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCoreDefinitionVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSCoreDefinitionVersionPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCoreDefinitionVersionResourceTypeSchema,
      {
        propsSchema: AWSCoreDefinitionVersionPropsSchema,
        requestSchema: AWSCoreDefinitionVersionRequestSchema,
        outputsSchema: AWSCoreDefinitionVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCoreDefinitionVersionResource =
      createAWSCoreDefinitionVersionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

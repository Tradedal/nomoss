// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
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

const CoreDefinitionVersion = Schema.Struct({
  Cores: Schema.Array(Core),
}).annotate({ identifier: "CoreDefinitionVersion" });

export type AWSCoreDefinitionProps = typeof AWSCoreDefinitionPropsSchema.Type;

export const AWSCoreDefinitionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "greengrass",
    resource: "coredefinition",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InitialVersion"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSCoreDefinitionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String,
    InitialVersion: Schema.optionalKey(CoreDefinitionVersion),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
  }),
  AWSCoreDefinitionResourceSchema,
);

export type AWSCoreDefinitionOutputs =
  typeof AWSCoreDefinitionOutputsSchema.Type;

export const AWSCoreDefinitionOutputsSchema = Schema.Struct({
  LatestVersionArn: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSCoreDefinitionRequest =
  typeof AWSCoreDefinitionRequestSchema.Type;

export const AWSCoreDefinitionRequestSchema = Schema.Struct({
  Name: Schema.String,
  InitialVersion: Schema.optionalKey(CoreDefinitionVersion),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
});

/**
 * The AWSCoreDefinitionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCoreDefinitionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("greengrass"),
  resource: Schema.tag("coredefinition"),
});

/**
 * The AWSCoreDefinitionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCoreDefinitionResource<
  Props = AWSCoreDefinitionProps,
> extends ResourceDeclaration<
  typeof AWSCoreDefinitionResourceTypeSchema.Type,
  Props
> {
  /**
   * The LatestVersionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LatestVersionArn() {
    return this.readOutput(
      "LatestVersionArn",
      Schema.requiredKey(
        AWSCoreDefinitionOutputsSchema.fields.LatestVersionArn,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCoreDefinitionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSCoreDefinitionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCoreDefinitionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCoreDefinitionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCoreDefinitionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCoreDefinitionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCoreDefinitionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCoreDefinitionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCoreDefinitionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCoreDefinitionResource(fields);
}

/**
 * The AWSCoreDefinition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCoreDefinition = Effect.fn("AWSCoreDefinition")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCoreDefinitionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCoreDefinitionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCoreDefinitionResourceTypeSchema,
      {
        propsSchema: AWSCoreDefinitionPropsSchema,
        requestSchema: AWSCoreDefinitionRequestSchema,
        outputsSchema: AWSCoreDefinitionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCoreDefinitionResource =
      createAWSCoreDefinitionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

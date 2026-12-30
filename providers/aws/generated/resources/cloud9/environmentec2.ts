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

const Repository = Schema.Struct({
  RepositoryUrl: Schema.String,
  PathComponent: Schema.String,
}).annotate({ identifier: "Repository" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Repositories: Schema.optionalKey(Schema.Array(Repository)),
  OwnerArn: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  ConnectionType: Schema.optionalKey(Schema.String),
  AutomaticStopTimeMinutes: Schema.optionalKey(Schema.Int),
  ImageId: Schema.String,
  SubnetId: Schema.optionalKey(Schema.String),
  InstanceType: Schema.String,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  Name: Schema.optionalKey(Schema.String),
});

export type AWSEnvironmentEC2Props = typeof AWSEnvironmentEC2PropsSchema.Type;

export const AWSEnvironmentEC2ResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloud9",
    resource: "environmentec2",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["AutomaticStopTimeMinutes"],
        ["OwnerArn"],
        ["ConnectionType"],
        ["InstanceType"],
        ["ImageId"],
        ["SubnetId"],
        ["Repositories"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSEnvironmentEC2PropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEnvironmentEC2ResourceSchema,
);

export type AWSEnvironmentEC2Outputs =
  typeof AWSEnvironmentEC2OutputsSchema.Type;

export const AWSEnvironmentEC2OutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSEnvironmentEC2Request =
  typeof AWSEnvironmentEC2RequestSchema.Type;

export const AWSEnvironmentEC2RequestSchema = ResourceInputProperties;

/**
 * The AWSEnvironmentEC2ResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEnvironmentEC2ResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloud9"),
  resource: Schema.tag("environmentec2"),
});

/**
 * The AWSEnvironmentEC2Resource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEnvironmentEC2Resource<
  Props = AWSEnvironmentEC2Props,
> extends ResourceDeclaration<
  typeof AWSEnvironmentEC2ResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSEnvironmentEC2OutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSEnvironmentEC2OutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEnvironmentEC2OutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEnvironmentEC2OutputsSchema.fields, name);
  }
}

/**
 * The createAWSEnvironmentEC2Declaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEnvironmentEC2Declaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEnvironmentEC2ResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEnvironmentEC2Resource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEnvironmentEC2ResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEnvironmentEC2Resource(fields);
}

/**
 * The AWSEnvironmentEC2 function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEnvironmentEC2 = Effect.fn("AWSEnvironmentEC2")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEnvironmentEC2Props;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEnvironmentEC2PropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEnvironmentEC2ResourceTypeSchema,
      {
        propsSchema: AWSEnvironmentEC2PropsSchema,
        requestSchema: AWSEnvironmentEC2RequestSchema,
        outputsSchema: AWSEnvironmentEC2OutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEnvironmentEC2Resource =
      createAWSEnvironmentEC2Declaration(entity, props, declaration.outputs);
    return resource;
  },
);

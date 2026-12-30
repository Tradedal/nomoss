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

const AccelerationSettings = Schema.Struct({ Mode: Schema.String }).annotate({
  identifier: "AccelerationSettings",
});

const HopDestination = Schema.Struct({
  WaitMinutes: Schema.optionalKey(Schema.Int),
  Queue: Schema.optionalKey(Schema.String),
  Priority: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "HopDestination" });

const ResourceInputItems = Schema.Array(HopDestination);

export type AWSJobTemplateProps = typeof AWSJobTemplatePropsSchema.Type;

export const AWSJobTemplateResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "mediaconvert",
    resource: "jobtemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSJobTemplatePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Category: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(Schema.String),
    AccelerationSettings: Schema.optionalKey(AccelerationSettings),
    Priority: Schema.optionalKey(Schema.Int),
    StatusUpdateInterval: Schema.optionalKey(Schema.String),
    SettingsJson: Schema.Record(Schema.String, ResourceInputJsonSchema),
    Queue: Schema.optionalKey(Schema.String),
    HopDestinations: Schema.optionalKey(ResourceInputItems),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    Name: Schema.optionalKey(Schema.String),
  }),
  AWSJobTemplateResourceSchema,
);

export type AWSJobTemplateOutputs = typeof AWSJobTemplateOutputsSchema.Type;

export const AWSJobTemplateOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSJobTemplateRequest = typeof AWSJobTemplateRequestSchema.Type;

export const AWSJobTemplateRequestSchema = Schema.Struct({
  Category: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  AccelerationSettings: Schema.optionalKey(AccelerationSettings),
  Priority: Schema.optionalKey(Schema.Int),
  StatusUpdateInterval: Schema.optionalKey(Schema.String),
  SettingsJson: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
  Queue: Schema.optionalKey(Schema.String),
  HopDestinations: Schema.optionalKey(ResourceInputItems),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
});

/**
 * The AWSJobTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSJobTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediaconvert"),
  resource: Schema.tag("jobtemplate"),
});

/**
 * The AWSJobTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSJobTemplateResource<
  Props = AWSJobTemplateProps,
> extends ResourceDeclaration<
  typeof AWSJobTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSJobTemplateOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSJobTemplateOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSJobTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSJobTemplateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSJobTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSJobTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSJobTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSJobTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSJobTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSJobTemplateResource(fields);
}

/**
 * The AWSJobTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSJobTemplate = Effect.fn("AWSJobTemplate")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSJobTemplateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSJobTemplatePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSJobTemplateResourceTypeSchema,
    {
      propsSchema: AWSJobTemplatePropsSchema,
      requestSchema: AWSJobTemplateRequestSchema,
      outputsSchema: AWSJobTemplateOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSJobTemplateResource = createAWSJobTemplateDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

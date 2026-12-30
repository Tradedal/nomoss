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

const QuietTime = Schema.Struct({
  Start: Schema.String,
  End: Schema.String,
}).annotate({ identifier: "QuietTime" });

const Limits = Schema.Struct({
  Daily: Schema.optionalKey(Schema.Int),
  MaximumDuration: Schema.optionalKey(Schema.Int),
  Total: Schema.optionalKey(Schema.Int),
  MessagesPerSecond: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "Limits" });

const CampaignHook = Schema.Struct({
  Mode: Schema.optionalKey(Schema.String),
  WebUrl: Schema.optionalKey(Schema.String),
  LambdaFunctionName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CampaignHook" });

const ResourceInputProperties = Schema.Struct({
  QuietTime: Schema.optionalKey(QuietTime),
  Limits: Schema.optionalKey(Limits),
  ApplicationId: Schema.String,
  CampaignHook: Schema.optionalKey(CampaignHook),
  CloudWatchMetricsEnabled: Schema.optionalKey(Schema.Boolean),
});

export type AWSApplicationSettingsProps =
  typeof AWSApplicationSettingsPropsSchema.Type;

export const AWSApplicationSettingsResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "pinpoint",
    resource: "applicationsettings",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSApplicationSettingsPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApplicationSettingsResourceSchema,
);

export type AWSApplicationSettingsOutputs =
  typeof AWSApplicationSettingsOutputsSchema.Type;

export const AWSApplicationSettingsOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSApplicationSettingsRequest =
  typeof AWSApplicationSettingsRequestSchema.Type;

export const AWSApplicationSettingsRequestSchema = ResourceInputProperties;

/**
 * The AWSApplicationSettingsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationSettingsResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("applicationsettings"),
});

/**
 * The AWSApplicationSettingsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationSettingsResource<
  Props = AWSApplicationSettingsProps,
> extends ResourceDeclaration<
  typeof AWSApplicationSettingsResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSApplicationSettingsOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApplicationSettingsOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSApplicationSettingsOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSApplicationSettingsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationSettingsDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationSettingsResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationSettingsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationSettingsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationSettingsResource(fields);
}

/**
 * The AWSApplicationSettings function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplicationSettings = Effect.fn("AWSApplicationSettings")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSApplicationSettingsProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSApplicationSettingsPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSApplicationSettingsResourceTypeSchema,
      {
        propsSchema: AWSApplicationSettingsPropsSchema,
        requestSchema: AWSApplicationSettingsRequestSchema,
        outputsSchema: AWSApplicationSettingsOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSApplicationSettingsResource =
      createAWSApplicationSettingsDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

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

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const VolumeTypeValues = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "VolumeTypeValues",
});

const Exclusions = Schema.Struct({
  ExcludeTags: Schema.optionalKey(Schema.Array(Tag)),
  ExcludeVolumeTypes: Schema.optionalKey(Schema.Array(VolumeTypeValues)),
  ExcludeBootVolumes: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Exclusions" });

const CrossRegionCopyTarget = Schema.Struct({
  TargetRegion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CrossRegionCopyTarget" });

const ShareRule = Schema.Struct({
  TargetAccounts: Schema.optionalKey(Schema.Array(Schema.String)),
  UnshareIntervalUnit: Schema.optionalKey(Schema.String),
  UnshareInterval: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "ShareRule" });

const DeprecateRule = Schema.Struct({
  IntervalUnit: Schema.optionalKey(Schema.String),
  Count: Schema.optionalKey(Schema.Int),
  Interval: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "DeprecateRule" });

const Script = Schema.Struct({
  ExecutionHandlerService: Schema.optionalKey(Schema.String),
  ExecutionTimeout: Schema.optionalKey(Schema.Int),
  Stages: Schema.optionalKey(Schema.Array(Schema.String)),
  ExecutionHandler: Schema.optionalKey(Schema.String),
  MaximumRetryCount: Schema.optionalKey(Schema.Int),
  ExecuteOperationOnScriptFailure: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Script" });

const CreateRule = Schema.Struct({
  IntervalUnit: Schema.optionalKey(Schema.String),
  Scripts: Schema.optionalKey(Schema.Array(Script)),
  Times: Schema.optionalKey(Schema.Array(Schema.String)),
  CronExpression: Schema.optionalKey(Schema.String),
  Interval: Schema.optionalKey(Schema.Int),
  Location: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CreateRule" });

const FastRestoreRule = Schema.Struct({
  IntervalUnit: Schema.optionalKey(Schema.String),
  Count: Schema.optionalKey(Schema.Int),
  AvailabilityZoneIds: Schema.optionalKey(Schema.Array(Schema.String)),
  AvailabilityZones: Schema.optionalKey(Schema.Array(Schema.String)),
  Interval: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "FastRestoreRule" });

const RetentionArchiveTier = Schema.Struct({
  IntervalUnit: Schema.optionalKey(Schema.String),
  Count: Schema.optionalKey(Schema.Int),
  Interval: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "RetentionArchiveTier" });

const ArchiveRetainRule = Schema.Struct({
  RetentionArchiveTier: RetentionArchiveTier,
}).annotate({ identifier: "ArchiveRetainRule" });

const ArchiveRule = Schema.Struct({ RetainRule: ArchiveRetainRule }).annotate({
  identifier: "ArchiveRule",
});

const RetainRule = Schema.Struct({
  IntervalUnit: Schema.optionalKey(Schema.String),
  Count: Schema.optionalKey(Schema.Int),
  Interval: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "RetainRule" });

const CrossRegionCopyDeprecateRule = Schema.Struct({
  IntervalUnit: Schema.String,
  Interval: Schema.Int,
}).annotate({ identifier: "CrossRegionCopyDeprecateRule" });

const CrossRegionCopyRetainRule = Schema.Struct({
  IntervalUnit: Schema.String,
  Interval: Schema.Int,
}).annotate({ identifier: "CrossRegionCopyRetainRule" });

const CrossRegionCopyRule = Schema.Struct({
  TargetRegion: Schema.optionalKey(Schema.String),
  Target: Schema.optionalKey(Schema.String),
  DeprecateRule: Schema.optionalKey(CrossRegionCopyDeprecateRule),
  Encrypted: Schema.Boolean,
  CmkArn: Schema.optionalKey(Schema.String),
  RetainRule: Schema.optionalKey(CrossRegionCopyRetainRule),
  CopyTags: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "CrossRegionCopyRule" });

const Schedule = Schema.Struct({
  ShareRules: Schema.optionalKey(Schema.Array(ShareRule)),
  DeprecateRule: Schema.optionalKey(DeprecateRule),
  TagsToAdd: Schema.optionalKey(Schema.Array(Tag)),
  CreateRule: Schema.optionalKey(CreateRule),
  VariableTags: Schema.optionalKey(Schema.Array(Tag)),
  FastRestoreRule: Schema.optionalKey(FastRestoreRule),
  ArchiveRule: Schema.optionalKey(ArchiveRule),
  RetainRule: Schema.optionalKey(RetainRule),
  CrossRegionCopyRules: Schema.optionalKey(Schema.Array(CrossRegionCopyRule)),
  Name: Schema.optionalKey(Schema.String),
  CopyTags: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Schedule" });

const Parameters = Schema.Struct({
  ExcludeBootVolume: Schema.optionalKey(Schema.Boolean),
  NoReboot: Schema.optionalKey(Schema.Boolean),
  ExcludeDataVolumeTags: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "Parameters" });

const EncryptionConfiguration = Schema.Struct({
  Encrypted: Schema.Boolean,
  CmkArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EncryptionConfiguration" });

const CrossRegionCopyAction = Schema.Struct({
  Target: Schema.String,
  EncryptionConfiguration: EncryptionConfiguration,
  RetainRule: Schema.optionalKey(CrossRegionCopyRetainRule),
}).annotate({ identifier: "CrossRegionCopyAction" });

const Action = Schema.Struct({
  CrossRegionCopy: Schema.Array(CrossRegionCopyAction),
  Name: Schema.String,
}).annotate({ identifier: "Action" });

const EventParameters = Schema.Struct({
  DescriptionRegex: Schema.optionalKey(Schema.String),
  EventType: Schema.String,
  SnapshotOwner: Schema.Array(Schema.String),
}).annotate({ identifier: "EventParameters" });

const EventSource = Schema.Struct({
  Type: Schema.String,
  Parameters: Schema.optionalKey(EventParameters),
}).annotate({ identifier: "EventSource" });

const PolicyDetails = Schema.Struct({
  PolicyLanguage: Schema.optionalKey(Schema.String),
  ResourceTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  Schedules: Schema.optionalKey(Schema.Array(Schedule)),
  PolicyType: Schema.optionalKey(Schema.String),
  CreateInterval: Schema.optionalKey(Schema.Int),
  Parameters: Schema.optionalKey(Parameters),
  ExtendDeletion: Schema.optionalKey(Schema.Boolean),
  Exclusions: Schema.optionalKey(Exclusions),
  Actions: Schema.optionalKey(Schema.Array(Action)),
  ResourceType: Schema.optionalKey(Schema.String),
  RetainInterval: Schema.optionalKey(Schema.Int),
  EventSource: Schema.optionalKey(EventSource),
  CrossRegionCopyTargets: Schema.optionalKey(
    Schema.Array(CrossRegionCopyTarget),
  ),
  TargetTags: Schema.optionalKey(Schema.Array(Tag)),
  ResourceLocations: Schema.optionalKey(Schema.Array(Schema.String)),
  CopyTags: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "PolicyDetails" });

const ResourceInputProperties = Schema.Struct({
  CreateInterval: Schema.optionalKey(Schema.Int),
  Description: Schema.optionalKey(Schema.String),
  ExtendDeletion: Schema.optionalKey(Schema.Boolean),
  Exclusions: Schema.optionalKey(Exclusions),
  RetainInterval: Schema.optionalKey(Schema.Int),
  ExecutionRoleArn: Schema.optionalKey(Schema.String),
  DefaultPolicy: Schema.optionalKey(Schema.String),
  State: Schema.optionalKey(Schema.String),
  CrossRegionCopyTargets: Schema.optionalKey(
    Schema.Array(CrossRegionCopyTarget),
  ),
  PolicyDetails: Schema.optionalKey(PolicyDetails),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  CopyTags: Schema.optionalKey(Schema.Boolean),
});

export type AWSLifecyclePolicyProps = typeof AWSLifecyclePolicyPropsSchema.Type;

export const AWSLifecyclePolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "dlm",
    resource: "lifecyclepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSLifecyclePolicyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLifecyclePolicyResourceSchema,
);

export type AWSLifecyclePolicyOutputs =
  typeof AWSLifecyclePolicyOutputsSchema.Type;

export const AWSLifecyclePolicyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSLifecyclePolicyRequest =
  typeof AWSLifecyclePolicyRequestSchema.Type;

export const AWSLifecyclePolicyRequestSchema = ResourceInputProperties;

/**
 * The AWSLifecyclePolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLifecyclePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("dlm"),
  resource: Schema.tag("lifecyclepolicy"),
});

/**
 * The AWSLifecyclePolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLifecyclePolicyResource<
  Props = AWSLifecyclePolicyProps,
> extends ResourceDeclaration<
  typeof AWSLifecyclePolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSLifecyclePolicyOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSLifecyclePolicyOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLifecyclePolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLifecyclePolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLifecyclePolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLifecyclePolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLifecyclePolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLifecyclePolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLifecyclePolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLifecyclePolicyResource(fields);
}

/**
 * The AWSLifecyclePolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLifecyclePolicy = Effect.fn("AWSLifecyclePolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLifecyclePolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSLifecyclePolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLifecyclePolicyResourceTypeSchema,
      {
        propsSchema: AWSLifecyclePolicyPropsSchema,
        requestSchema: AWSLifecyclePolicyRequestSchema,
        outputsSchema: AWSLifecyclePolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLifecyclePolicyResource =
      createAWSLifecyclePolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

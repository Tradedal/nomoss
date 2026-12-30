// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:storage-configuration\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:ivs:[a-z0-9-]+:[0-9]+:stage\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const ParticipantRecordingHlsConfiguration = Schema.Struct({
  TargetSegmentDurationSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Defines the target duration for recorded segments generated when recording a stage participant. Segments may have durations longer than the specified value when needed to ensure each segment begins with a keyframe. Default: 6.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
}).annotate({
  description:
    "An object representing a configuration of participant HLS recordings for individual participant recording.",
  identifier: "ParticipantRecordingHlsConfiguration",
});

const HlsConfiguration = Schema.Struct({
  ParticipantRecordingHlsConfiguration: Schema.optionalKey(
    ParticipantRecordingHlsConfiguration,
  ),
}).annotate({
  description: "HLS configuration object for individual participant recording.",
  identifier: "HlsConfiguration",
});

const ThumbnailConfiguration = Schema.Struct({
  ParticipantThumbnailConfiguration: Schema.optionalKey(
    Schema.Struct({
      RecordingMode: Schema.optionalKey(
        Schema.Literals(["INTERVAL", "DISABLED"]).annotate({
          description: "Thumbnail recording mode. Default: DISABLED.",
        }),
      ),
      Storage: Schema.optionalKey(
        Schema.Array(Schema.Literals(["SEQUENTIAL", "LATEST"]))
          .annotate({
            description:
              "Indicates the format in which thumbnails are recorded. SEQUENTIAL records all generated thumbnails in a serial manner, to the media/thumbnails/high directory. LATEST saves the latest thumbnail in media/latest_thumbnail/high/thumb.jpg and overwrites it at the interval specified by targetIntervalSeconds. You can enable both SEQUENTIAL and LATEST. Default: SEQUENTIAL.",
          })
          .check(
            Schema.isMinLength(0),
            Schema.isMaxLength(2),
            Schema.isUnique(),
          ),
      ),
      TargetIntervalSeconds: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The targeted thumbnail-generation interval in seconds. This is configurable only if recordingMode is INTERVAL. Default: 60.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(86400),
        ),
      ),
    }).annotate({
      description:
        "An object representing a configuration of thumbnails for recorded video from an individual participant.",
    }),
  ),
}).annotate({
  description:
    "A complex type that allows you to enable/disable the recording of thumbnails for individual participant recording and modify the interval at which thumbnails are generated for the live session.",
  identifier: "ThumbnailConfiguration",
});

const AutoParticipantRecordingConfiguration = Schema.Struct({
  StorageConfigurationArn: Schema.String.annotate({
    description:
      "ARN of the StorageConfiguration resource to use for individual participant recording.",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_1),
  MediaTypes: Schema.optionalKey(
    Schema.Array(Schema.Literals(["AUDIO_VIDEO", "AUDIO_ONLY"]))
      .annotate({
        description: "Types of media to be recorded. Default: AUDIO_VIDEO.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(1), Schema.isUnique()),
  ),
  HlsConfiguration: Schema.optionalKey(HlsConfiguration),
  RecordingReconnectWindowSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "If a stage publisher disconnects and then reconnects within the specified interval, the multiple recordings will be considered a single recording and merged together. The default value is 0, which disables merging.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(300),
    ),
  ),
  ThumbnailConfiguration: Schema.optionalKey(ThumbnailConfiguration),
}).annotate({
  description:
    "Configuration object for individual participant recording, to attach to the new stage.",
  identifier: "AutoParticipantRecordingConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Stage name" }).check(
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  AutoParticipantRecordingConfiguration: Schema.optionalKey(
    AutoParticipantRecordingConfiguration,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSStageProps = typeof AWSStagePropsSchema.Type;

export const AWSStageResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ivs",
  resource: "stage",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSStagePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSStageResourceSchema,
);

export type AWSStageOutputs = typeof AWSStageOutputsSchema.Type;

export const AWSStageOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Stage ARN is automatically generated on creation and assigned as the unique identifier.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_3),
  ),
  ActiveSessionId: Schema.optionalKey(
    Schema.String.annotate({
      description: "ID of the active session within the stage.",
    }).check(Schema.isMaxCodePoints(128)),
  ),
});

export type AWSStageRequest = typeof AWSStageRequestSchema.Type;

export const AWSStageRequestSchema = ResourceInputProperties;

/**
 * The AWSStageResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStageResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ivs"),
  resource: Schema.tag("stage"),
});

/**
 * The AWSStageResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStageResource<
  Props = AWSStageProps,
> extends ResourceDeclaration<typeof AWSStageResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSStageOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ActiveSessionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ActiveSessionId() {
    return this.readOutput(
      "ActiveSessionId",
      Schema.requiredKey(AWSStageOutputsSchema.fields.ActiveSessionId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStageOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSStageOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStageDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStageDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSStageResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStageResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStageResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStageResource(fields);
}

/**
 * The AWSStage function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStage = Effect.fn("AWSStage")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSStageProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSStagePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSStageResourceTypeSchema, {
    propsSchema: AWSStagePropsSchema,
    requestSchema: AWSStageRequestSchema,
    outputsSchema: AWSStageOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSStageResource = createAWSStageDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

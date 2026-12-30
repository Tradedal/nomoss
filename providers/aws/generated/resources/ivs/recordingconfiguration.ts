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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9-.]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const S3DestinationConfiguration = Schema.Struct({
  BucketName: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("s3"),
          resource: Schema.Literal("bucket"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["BucketName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(63),
      resourcePattern_1,
    ),
  ]),
}).annotate({
  description: "Recording S3 Destination Configuration.",
  identifier: "S3DestinationConfiguration",
});

const DestinationConfiguration = Schema.Struct({
  S3: Schema.optionalKey(S3DestinationConfiguration),
}).annotate({
  description: "Recording Destination Configuration.",
  identifier: "DestinationConfiguration",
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

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "A list of key-value pairs that contain metadata for the asset model.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const ThumbnailConfiguration = Schema.Struct({
  RecordingMode: Schema.optionalKey(
    Schema.Literals(["INTERVAL", "DISABLED"]).annotate({
      description:
        "Thumbnail Recording Mode, which determines whether thumbnails are recorded at an interval or are disabled.",
    }),
  ),
  TargetIntervalSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Target Interval Seconds defines the interval at which thumbnails are recorded. This field is required if RecordingMode is INTERVAL.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(60),
    ),
  ),
  Resolution: Schema.optionalKey(
    Schema.Literals(["FULL_HD", "HD", "SD", "LOWEST_RESOLUTION"]).annotate({
      description:
        "Resolution indicates the desired resolution of recorded thumbnails.",
    }),
  ),
  Storage: Schema.optionalKey(
    Schema.Array(Schema.Literals(["SEQUENTIAL", "LATEST"]))
      .annotate({
        description:
          "Storage indicates the format in which thumbnails are recorded.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(2), Schema.isUnique()),
  ),
}).annotate({
  description: "Recording Thumbnail Configuration.",
  identifier: "ThumbnailConfiguration",
});

const RenditionConfiguration = Schema.Struct({
  RenditionSelection: Schema.optionalKey(
    Schema.Literals(["ALL", "NONE", "CUSTOM"]).annotate({
      description:
        "Resolution Selection indicates which set of renditions are recorded for a stream.",
    }),
  ),
  Renditions: Schema.optionalKey(
    Schema.Array(Schema.Literals(["FULL_HD", "HD", "SD", "LOWEST_RESOLUTION"]))
      .annotate({
        description:
          "Renditions indicates which renditions are recorded for a stream.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(4), Schema.isUnique()),
  ),
}).annotate({
  description:
    "Rendition Configuration describes which renditions should be recorded for a stream.",
  identifier: "RenditionConfiguration",
});

const S3DestinationConfiguration_1 = Schema.Struct({
  BucketName: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
    resourcePattern_1,
  ),
}).annotate({
  description: "Recording S3 Destination Configuration.",
  identifier: "S3DestinationConfiguration_1",
});

const DestinationConfiguration_1 = Schema.Struct({
  S3: Schema.optionalKey(S3DestinationConfiguration_1),
}).annotate({
  description: "Recording Destination Configuration.",
  identifier: "DestinationConfiguration_1",
});

export type AWSRecordingConfigurationProps =
  typeof AWSRecordingConfigurationPropsSchema.Type;

export const AWSRecordingConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ivs",
    resource: "recordingconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["DestinationConfiguration"],
        ["DestinationConfiguration", "S3"],
        ["DestinationConfiguration", "S3", "BucketName"],
        ["RecordingReconnectWindowSeconds"],
        ["ThumbnailConfiguration"],
        ["ThumbnailConfiguration", "RecordingMode"],
        ["ThumbnailConfiguration", "TargetIntervalSeconds"],
        ["ThumbnailConfiguration", "Storage"],
        ["ThumbnailConfiguration", "Resolution"],
        ["RenditionConfiguration"],
        ["RenditionConfiguration", "RenditionSelection"],
        ["RenditionConfiguration", "Renditions"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSRecordingConfigurationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "Recording Configuration Name.",
      }).check(Schema.isMaxCodePoints(128), resourcePattern_2),
    ),
    RecordingReconnectWindowSeconds: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Recording Reconnect Window Seconds. (0 means disabled)",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(300),
      ),
    ),
    DestinationConfiguration: DestinationConfiguration,
    Tags: Schema.optionalKey(ResourceInputItems),
    ThumbnailConfiguration: Schema.optionalKey(ThumbnailConfiguration),
    RenditionConfiguration: Schema.optionalKey(RenditionConfiguration),
  }),
  AWSRecordingConfigurationResourceSchema,
);

export type AWSRecordingConfigurationOutputs =
  typeof AWSRecordingConfigurationOutputsSchema.Type;

export const AWSRecordingConfigurationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Recording Configuration ARN is automatically generated on creation and assigned as the unique identifier.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_3),
  ),
  State: Schema.optionalKey(
    Schema.Literals(["CREATING", "CREATE_FAILED", "ACTIVE"]).annotate({
      description: "Recording Configuration State.",
    }),
  ),
});

export type AWSRecordingConfigurationRequest =
  typeof AWSRecordingConfigurationRequestSchema.Type;

export const AWSRecordingConfigurationRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Recording Configuration Name.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_2),
  ),
  RecordingReconnectWindowSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Recording Reconnect Window Seconds. (0 means disabled)",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(300),
    ),
  ),
  DestinationConfiguration: DestinationConfiguration_1,
  Tags: Schema.optionalKey(ResourceInputItems),
  ThumbnailConfiguration: Schema.optionalKey(ThumbnailConfiguration),
  RenditionConfiguration: Schema.optionalKey(RenditionConfiguration),
});

/**
 * The AWSRecordingConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRecordingConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ivs"),
  resource: Schema.tag("recordingconfiguration"),
});

/**
 * The AWSRecordingConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRecordingConfigurationResource<
  Props = AWSRecordingConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSRecordingConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRecordingConfigurationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSRecordingConfigurationOutputsSchema.fields.State),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSRecordingConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSRecordingConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSRecordingConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRecordingConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRecordingConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRecordingConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRecordingConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRecordingConfigurationResource(fields);
}

/**
 * The AWSRecordingConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRecordingConfiguration = Effect.fn("AWSRecordingConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRecordingConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSRecordingConfigurationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRecordingConfigurationResourceTypeSchema,
      {
        propsSchema: AWSRecordingConfigurationPropsSchema,
        requestSchema: AWSRecordingConfigurationRequestSchema,
        outputsSchema: AWSRecordingConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRecordingConfigurationResource =
      createAWSRecordingConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

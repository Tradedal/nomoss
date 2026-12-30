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
    "(^arn:([a-z\\d-]+):kinesisvideo:([a-z\\d-]+):\\d{12}:.+$)",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\.\\-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "(^arn:([a-z\\d-]+):kinesis:([a-z\\d-]+):\\d{12}:.+$)",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z0-9+\\-=\\._:\\/@]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9+\\-=\\._:\\/@]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_.\\-]+", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("arn:aws(-[\\w]+)*:iam::[0-9]{12}:role\\/.*", "u"),
);

const KinesisVideoStream = Schema.Struct({
  Arn: Schema.String.annotate({
    description:
      "ARN of the Kinesis Video Stream that streams the source video.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_1),
}).annotate({
  description: "The Kinesis Video Stream that streams the source video.",
  identifier: "KinesisVideoStream",
});

const FaceSearchSettings = Schema.Struct({
  CollectionId: Schema.String.annotate({
    description:
      "The ID of a collection that contains faces that you want to search for.",
  }).check(Schema.isMaxCodePoints(255), resourcePattern_2),
  FaceMatchThreshold: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Minimum face match confidence score percentage that must be met to return a result for a recognized face. The default is 80. 0 is the lowest confidence. 100 is the highest confidence. Values between 0 and 100 are accepted.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
}).annotate({
  description:
    "Face search settings to use on a streaming video. Note that either FaceSearchSettings or ConnectedHomeSettings should be set. Not both",
  identifier: "FaceSearchSettings",
});

const Labels = Schema.Array(
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
)
  .annotate({
    description:
      "List of labels that need to be detected in the video stream. Current supported values are PERSON, PET, PACKAGE, ALL.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Labels",
    }),
  );

const ConnectedHomeSettings = Schema.Struct({
  Labels: Labels,
  MinConfidence: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Minimum object class match confidence score that must be met to return a result for a recognized object.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
}).annotate({
  description:
    "Connected home settings to use on a streaming video. Note that either ConnectedHomeSettings or FaceSearchSettings should be set. Not both",
  identifier: "ConnectedHomeSettings",
});

const KinesisDataStream = Schema.Struct({
  Arn: Schema.String.annotate({
    description: "ARN of the Kinesis Data Stream stream.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_3),
}).annotate({
  description:
    "The Amazon Kinesis Data Stream stream to which the Amazon Rekognition stream processor streams the analysis results, as part of face search feature.",
  identifier: "KinesisDataStream",
});

const S3Destination = Schema.Struct({
  BucketName: Schema.String.annotate({
    description: "Name of the S3 bucket.",
  }).check(Schema.isMaxCodePoints(63)),
  ObjectKeyPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The object key prefix path where the results will be stored. Default is no prefix path",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description:
    "The S3 location in customer's account where inference output & artifacts are stored, as part of connected home feature.",
  identifier: "S3Destination",
});

const NotificationChannel = Schema.Struct({
  Arn: Schema.String.annotate({ description: "ARN of the SNS topic." }).check(
    Schema.isMaxCodePoints(2048),
  ),
}).annotate({
  description:
    "The ARN of the SNS notification channel where events of interests are published, as part of connected home feature.",
  identifier: "NotificationChannel",
});

const DataSharingPreference = Schema.Struct({
  OptIn: Schema.Boolean.annotate({
    description: "Flag to enable data-sharing",
  }),
}).annotate({
  description:
    "Indicates whether Rekognition is allowed to store the video stream data for model-training.",
  identifier: "DataSharingPreference",
});

const Point = Schema.Struct({
  X: Schema.Number.annotate({
    description: "The X coordinate of the point.",
  }).check(Schema.isFinite()),
  Y: Schema.Number.annotate({
    description: "The Y coordinate of the point.",
  }).check(Schema.isFinite()),
}).annotate({
  description: "An (X, Y) cartesian coordinate denoting a point on the frame",
  identifier: "Point",
});

const Polygon = Schema.Array(Point)
  .annotate({
    description:
      "A polygon showing a region of interest. Note that the ordering of the Point entries matter in defining the polygon",
  })
  .check(
    Schema.isMinLength(3),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Polygon",
    }),
  );

const BoundingBox = Schema.Struct({
  Height: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ),
  Width: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ),
  Left: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ),
  Top: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ),
}).annotate({
  description:
    "A bounding box denoting a region of interest in the frame to be analyzed.",
  identifier: "BoundingBox",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_5),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the stream processor. It's an identifier you assign to the stream processor. You can use it to manage the stream processor.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_6,
    ),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The KMS key that is used by Rekognition to encrypt any intermediate customer metadata and store in the customer's S3 bucket.",
    }),
  ),
  RoleArn: Schema.String.annotate({
    description:
      "ARN of the IAM role that allows access to the stream processor, and provides Rekognition read permissions for KVS stream and write permissions to S3 bucket and SNS topic.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_7),
  KinesisVideoStream: KinesisVideoStream,
  FaceSearchSettings: Schema.optionalKey(FaceSearchSettings),
  ConnectedHomeSettings: Schema.optionalKey(ConnectedHomeSettings),
  KinesisDataStream: Schema.optionalKey(KinesisDataStream),
  S3Destination: Schema.optionalKey(S3Destination),
  NotificationChannel: Schema.optionalKey(NotificationChannel),
  DataSharingPreference: Schema.optionalKey(DataSharingPreference),
  PolygonRegionsOfInterest: Schema.optionalKey(
    Schema.Array(Polygon)
      .annotate({
        description:
          "The PolygonRegionsOfInterest specifies a set of polygon areas of interest in the video frames to analyze, as part of connected home feature. Each polygon is in turn, an ordered list of Point",
      })
      .check(Schema.isMinLength(0), Schema.isUnique()),
  ),
  BoundingBoxRegionsOfInterest: Schema.optionalKey(
    Schema.Array(BoundingBox)
      .annotate({
        description:
          "The BoundingBoxRegionsOfInterest specifies an array of bounding boxes of interest in the video frames to analyze, as part of connected home feature. If an object is partially in a region of interest, Rekognition will tag it as detected if the overlap of the object with the region-of-interest is greater than 20%.",
      })
      .check(Schema.isMinLength(0), Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

const Arn = Schema.String.annotate({
  description: "The ARN of the stream processor",
}).check(
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "Arn",
  }),
);

export type AWSStreamProcessorProps = typeof AWSStreamProcessorPropsSchema.Type;

export const AWSStreamProcessorResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "rekognition",
    resource: "streamprocessor",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["Name"],
        ["KmsKeyId"],
        ["RoleArn"],
        ["KinesisVideoStream"],
        ["ConnectedHomeSettings"],
        ["FaceSearchSettings"],
        ["KinesisDataStream"],
        ["S3Destination"],
        ["NotificationChannel"],
        ["BoundingBoxRegionsOfInterest"],
        ["PolygonRegionsOfInterest"],
        ["DataSharingPreference"],
      ],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSStreamProcessorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSStreamProcessorResourceSchema,
);

export type AWSStreamProcessorOutputs =
  typeof AWSStreamProcessorOutputsSchema.Type;

export const AWSStreamProcessorOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description: "Current status of the stream processor.",
    }),
  ),
  StatusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: "Detailed status message about the stream processor.",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the stream processor. It's an identifier you assign to the stream processor. You can use it to manage the stream processor.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_6,
    ),
  ),
});

export type AWSStreamProcessorRequest =
  typeof AWSStreamProcessorRequestSchema.Type;

export const AWSStreamProcessorRequestSchema = ResourceInputProperties;

/**
 * The AWSStreamProcessorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStreamProcessorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rekognition"),
  resource: Schema.tag("streamprocessor"),
});

/**
 * The AWSStreamProcessorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStreamProcessorResource<
  Props = AWSStreamProcessorProps,
> extends ResourceDeclaration<
  typeof AWSStreamProcessorResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSStreamProcessorOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSStreamProcessorOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusMessage() {
    return this.readOutput(
      "StatusMessage",
      Schema.requiredKey(AWSStreamProcessorOutputsSchema.fields.StatusMessage),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSStreamProcessorOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStreamProcessorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSStreamProcessorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStreamProcessorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStreamProcessorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStreamProcessorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStreamProcessorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStreamProcessorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStreamProcessorResource(fields);
}

/**
 * The AWSStreamProcessor function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStreamProcessor = Effect.fn("AWSStreamProcessor")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSStreamProcessorProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSStreamProcessorPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSStreamProcessorResourceTypeSchema,
      {
        propsSchema: AWSStreamProcessorPropsSchema,
        requestSchema: AWSStreamProcessorRequestSchema,
        outputsSchema: AWSStreamProcessorOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSStreamProcessorResource =
      createAWSStreamProcessorDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

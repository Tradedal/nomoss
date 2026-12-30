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
    "^(?!aws:.*)([\\p{L}\\p{Z}\\p{N}_.:=+\\/\\-@%]*)$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:=+\\/\\-@%]*)$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^([0-2]\\d{3})-(0[0-9]|1[0-2])-([0-2]\\d|3[01])T([01]\\d|2[0-4]):([0-5]\\d):([0-6]\\d)((\\.\\d{3})?)Z$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "(?=^.{3,63}$)(?!^(\\d+\\.)+\\d+$)(^(([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])\\.)*([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])$)",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^(op-[a-f0-9]{17}|\\d{12}|ec2)$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[^:]+:s3-outposts:[a-zA-Z0-9\\-]+:\\d{12}:outpost\\/[^:]+\\/bucket\\/[^:]+$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
    resourcePattern_1,
  ),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
    resourcePattern_2,
  ),
}).annotate({ identifier: "Tag" });

const AbortIncompleteMultipartUpload = Schema.Struct({
  DaysAfterInitiation: Schema.Number.annotate({
    description:
      "Specifies the number of days after which Amazon S3Outposts aborts an incomplete multipart upload.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
}).annotate({
  description:
    "Specifies the days since the initiation of an incomplete multipart upload that Amazon S3Outposts will wait before permanently removing all parts of the upload.",
  identifier: "AbortIncompleteMultipartUpload",
});

const Iso8601UTC = Schema.String.annotate({
  description:
    "The date value in ISO 8601 format. The timezone is always UTC. (YYYY-MM-DDThh:mm:ssZ)",
}).check(
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^([0-2]\\d{3})-(0[0-9]|1[0-2])-([0-2]\\d|3[01])T([01]\\d|2[0-4]):([0-5]\\d):([0-6]\\d)((\\.\\d{3})?)Z$",
    identifier: "iso8601UTC",
  }),
);

const FilterPrefix = Schema.String.annotate({
  description:
    "Prefix identifies one or more objects to which the rule applies.",
  identifier: "FilterPrefix",
});

const FilterTag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
    resourcePattern_2,
  ),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
    resourcePattern_2,
  ),
}).annotate({
  description:
    "Tag used to identify a subset of objects for an Amazon S3Outposts bucket.",
  identifier: "FilterTag",
});

const FilterAndOperator = Schema.Union(
  [
    Schema.Struct({
      Prefix: Schema.optionalKey(FilterPrefix),
      Tags: Schema.Array(FilterTag)
        .annotate({
          description:
            "All of these tags must exist in the object's tag set in order for the rule to apply.",
        })
        .check(Schema.isMinLength(1), Schema.isUnique()),
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "FilterAndOperator" });

const Rule = Schema.Union([
  Schema.Struct({
    Status: Schema.Literals(["Enabled", "Disabled"]),
    Id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Unique identifier for the lifecycle rule. The value can't be longer than 255 characters.",
      }).check(Schema.isMaxCodePoints(255)),
    ),
    AbortIncompleteMultipartUpload: AbortIncompleteMultipartUpload,
    ExpirationDate: Schema.optionalKey(Iso8601UTC),
    ExpirationInDays: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Indicates the number of days after creation when objects are deleted from Amazon S3Outposts.",
      }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    ),
    Filter: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Struct({
            Prefix: FilterPrefix,
            Tag: Schema.optionalKey(FilterTag),
            AndOperator: Schema.optionalKey(FilterAndOperator),
          }).annotate({
            description: "The container for the filter of the lifecycle rule.",
          }),
          Schema.Struct({
            Prefix: Schema.optionalKey(FilterPrefix),
            Tag: FilterTag,
            AndOperator: Schema.optionalKey(FilterAndOperator),
          }).annotate({
            description: "The container for the filter of the lifecycle rule.",
          }),
          Schema.Struct({
            Prefix: Schema.optionalKey(FilterPrefix),
            Tag: Schema.optionalKey(FilterTag),
            AndOperator: FilterAndOperator,
          }).annotate({
            description: "The container for the filter of the lifecycle rule.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
  }).annotate({
    description:
      "Specifies lifecycle rules for an Amazon S3Outposts bucket. You must specify at least one of the following: AbortIncompleteMultipartUpload, ExpirationDate, ExpirationInDays.",
  }),
  Schema.Struct({
    Status: Schema.Literals(["Enabled", "Disabled"]),
    Id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Unique identifier for the lifecycle rule. The value can't be longer than 255 characters.",
      }).check(Schema.isMaxCodePoints(255)),
    ),
    AbortIncompleteMultipartUpload: Schema.optionalKey(
      AbortIncompleteMultipartUpload,
    ),
    ExpirationDate: Iso8601UTC,
    ExpirationInDays: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Indicates the number of days after creation when objects are deleted from Amazon S3Outposts.",
      }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    ),
    Filter: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Struct({
            Prefix: FilterPrefix,
            Tag: Schema.optionalKey(FilterTag),
            AndOperator: Schema.optionalKey(FilterAndOperator),
          }).annotate({
            description: "The container for the filter of the lifecycle rule.",
          }),
          Schema.Struct({
            Prefix: Schema.optionalKey(FilterPrefix),
            Tag: FilterTag,
            AndOperator: Schema.optionalKey(FilterAndOperator),
          }).annotate({
            description: "The container for the filter of the lifecycle rule.",
          }),
          Schema.Struct({
            Prefix: Schema.optionalKey(FilterPrefix),
            Tag: Schema.optionalKey(FilterTag),
            AndOperator: FilterAndOperator,
          }).annotate({
            description: "The container for the filter of the lifecycle rule.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
  }).annotate({
    description:
      "Specifies lifecycle rules for an Amazon S3Outposts bucket. You must specify at least one of the following: AbortIncompleteMultipartUpload, ExpirationDate, ExpirationInDays.",
  }),
  Schema.Struct({
    Status: Schema.Literals(["Enabled", "Disabled"]),
    Id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Unique identifier for the lifecycle rule. The value can't be longer than 255 characters.",
      }).check(Schema.isMaxCodePoints(255)),
    ),
    AbortIncompleteMultipartUpload: Schema.optionalKey(
      AbortIncompleteMultipartUpload,
    ),
    ExpirationDate: Schema.optionalKey(Iso8601UTC),
    ExpirationInDays: Schema.Number.annotate({
      description:
        "Indicates the number of days after creation when objects are deleted from Amazon S3Outposts.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    Filter: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Struct({
            Prefix: FilterPrefix,
            Tag: Schema.optionalKey(FilterTag),
            AndOperator: Schema.optionalKey(FilterAndOperator),
          }).annotate({
            description: "The container for the filter of the lifecycle rule.",
          }),
          Schema.Struct({
            Prefix: Schema.optionalKey(FilterPrefix),
            Tag: FilterTag,
            AndOperator: Schema.optionalKey(FilterAndOperator),
          }).annotate({
            description: "The container for the filter of the lifecycle rule.",
          }),
          Schema.Struct({
            Prefix: Schema.optionalKey(FilterPrefix),
            Tag: Schema.optionalKey(FilterTag),
            AndOperator: FilterAndOperator,
          }).annotate({
            description: "The container for the filter of the lifecycle rule.",
          }),
        ],
        { mode: "oneOf" },
      ),
    ),
  }).annotate({
    description:
      "Specifies lifecycle rules for an Amazon S3Outposts bucket. You must specify at least one of the following: AbortIncompleteMultipartUpload, ExpirationDate, ExpirationInDays.",
  }),
]).annotate({ identifier: "Rule" });

const LifecycleConfiguration = Schema.Struct({
  Rules: Schema.Array(Rule)
    .annotate({
      description:
        "A list of lifecycle rules for individual objects in an Amazon S3Outposts bucket.",
    })
    .check(Schema.isUnique()),
}).annotate({ identifier: "LifecycleConfiguration" });

const ResourceInputProperties = Schema.Struct({
  BucketName: Schema.String.annotate({
    description: "A name for the bucket.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
    resourcePattern_4,
  ),
  OutpostId: Schema.String.annotate({
    description: "The id of the customer outpost on which the bucket resides.",
  }).check(resourcePattern_5),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "An arbitrary set of tags (key-value pairs) for this S3Outposts bucket.",
      })
      .check(Schema.isUnique()),
  ),
  LifecycleConfiguration: Schema.optionalKey(LifecycleConfiguration),
});

export type AWSBucketProps = typeof AWSBucketPropsSchema.Type;

export const AWSBucketResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "s3outposts",
  resource: "bucket",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["BucketName"], ["OutpostId"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSBucketPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSBucketResourceSchema,
);

export type AWSBucketOutputs = typeof AWSBucketOutputsSchema.Type;

export const AWSBucketOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the specified bucket.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
});

export type AWSBucketRequest = typeof AWSBucketRequestSchema.Type;

export const AWSBucketRequestSchema = ResourceInputProperties;

/**
 * The AWSBucketResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBucketResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3outposts"),
  resource: Schema.tag("bucket"),
});

/**
 * The AWSBucketResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBucketResource<
  Props = AWSBucketProps,
> extends ResourceDeclaration<typeof AWSBucketResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSBucketOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBucketOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSBucketOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBucketDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBucketDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSBucketResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBucketResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBucketResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBucketResource(fields);
}

/**
 * The AWSBucket function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBucket = Effect.fn("AWSBucket")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBucketProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBucketPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBucketResourceTypeSchema,
    {
      propsSchema: AWSBucketPropsSchema,
      requestSchema: AWSBucketRequestSchema,
      outputsSchema: AWSBucketOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBucketResource = createAWSBucketDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

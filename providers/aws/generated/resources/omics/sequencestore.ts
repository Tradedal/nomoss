// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:([^:\\n]*):([^:\\n]*):([^:\\n]*):([0-9]{12}):([^:\\n]*)",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^$|^s3:\\/\\/([a-z0-9][a-z0-9-.]{1,61}[a-z0-9])\\/?((.{1,800})\\/)?$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\p{L}||\\p{M}||\\p{Z}||\\p{S}||\\p{N}||\\p{P}]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^$|^s3:\\/\\/([a-z0-9][a-z0-9-.]{1,61}[a-z0-9])\\/?((.{1,1024})\\/)?$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^arn:.+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^arn:[^:]*:s3:[^:]*:[^:]*:accesspoint\\/.*$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^s3:\\/\\/([a-z0-9][a-z0-9-.]{1,61}[a-z0-9])\\/(.{1,1024})$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]+$", "u"),
);

const ETagAlgorithmFamily = Schema.Literals([
  "MD5up",
  "SHA256up",
  "SHA512up",
]).annotate({ identifier: "ETagAlgorithmFamily" });

const ResourceInputItems = Schema.Array(
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
)
  .annotate({
    description:
      "The tags keys to propagate to the S3 objects associated with read sets in the sequence store.",
  })
  .check(Schema.isMinLength(0), Schema.isMaxLength(50));

const EncryptionType = Schema.Literal("KMS").annotate({
  identifier: "EncryptionType",
});

const SseConfig = Schema.Struct({
  Type: EncryptionType,
  KeyArn: Schema.optionalKey(
    Schema.String.annotate({ description: "An encryption key ARN." }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
}).annotate({
  description: "Server-side encryption (SSE) settings for a store.",
  identifier: "SseConfig",
});

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "TagMap" });

const SequenceStoreStatus = Schema.Literals([
  "CREATING",
  "ACTIVE",
  "UPDATING",
  "DELETING",
  "FAILED",
]).annotate({ identifier: "SequenceStoreStatus" });

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.check(Schema.isMaxCodePoints(256)),
).annotate({ identifier: "TagMap_1" });

export type AWSSequenceStoreProps = typeof AWSSequenceStorePropsSchema.Type;

export const AWSSequenceStoreResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "omics",
    resource: "sequencestore",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ETagAlgorithmFamily"], ["SseConfig"]],
    },
    primaryIdentifier: ["/properties/SequenceStoreId"],
  });

export const AWSSequenceStorePropsSchema = annotateResourceSchema(
  Schema.Struct({
    AccessLogLocation: Schema.optionalKey(
      Schema.String.annotate({
        description: "Location of the access logs.",
      }).check(resourcePattern_3),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A description for the store.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_4,
      ),
    ),
    ETagAlgorithmFamily: Schema.optionalKey(ETagAlgorithmFamily),
    FallbackLocation: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An S3 location that is used to store files that have failed a direct upload.",
      }).check(resourcePattern_5),
    ),
    Name: Schema.String.annotate({
      description: "A name for the store.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_4,
    ),
    PropagatedSetLevelTags: Schema.optionalKey(ResourceInputItems),
    S3AccessPolicy: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description: "The resource policy that controls S3 access on the store",
      }),
    ),
    SseConfig: Schema.optionalKey(SseConfig),
    Tags: Schema.optionalKey(TagMap),
  }),
  AWSSequenceStoreResourceSchema,
);

export type AWSSequenceStoreOutputs = typeof AWSSequenceStoreOutputsSchema.Type;

export const AWSSequenceStoreOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The store's ARN." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_6,
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "When the store was created.",
      format: "date-time",
    }),
  ),
  S3AccessPointArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This is ARN of the access point associated with the S3 bucket storing read sets.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_7,
    ),
  ),
  S3Uri: Schema.optionalKey(
    Schema.String.annotate({
      description: "The S3 URI of the sequence store.",
    }).check(resourcePattern_8),
  ),
  SequenceStoreId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(36),
      resourcePattern_9,
    ),
  ),
  Status: Schema.optionalKey(SequenceStoreStatus),
  StatusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: "The status message of the sequence store.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_4,
    ),
  ),
  UpdateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The last-updated time of the sequence store.",
      format: "date-time",
    }),
  ),
});

export type AWSSequenceStoreRequest = typeof AWSSequenceStoreRequestSchema.Type;

export const AWSSequenceStoreRequestSchema = Schema.Struct({
  AccessLogLocation: Schema.optionalKey(
    Schema.String.annotate({
      description: "Location of the access logs.",
    }).check(resourcePattern_3),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description for the store.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_4,
    ),
  ),
  ETagAlgorithmFamily: Schema.optionalKey(ETagAlgorithmFamily),
  FallbackLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An S3 location that is used to store files that have failed a direct upload.",
    }).check(resourcePattern_5),
  ),
  Name: Schema.String.annotate({ description: "A name for the store." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_4,
  ),
  PropagatedSetLevelTags: Schema.optionalKey(ResourceInputItems),
  S3AccessPolicy: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description: "The resource policy that controls S3 access on the store",
    }),
  ),
  SseConfig: Schema.optionalKey(SseConfig),
  Tags: Schema.optionalKey(TagMap_1),
});

/**
 * The AWSSequenceStoreResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSequenceStoreResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("omics"),
  resource: Schema.tag("sequencestore"),
});

/**
 * The AWSSequenceStoreResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSequenceStoreResource<
  Props = AWSSequenceStoreProps,
> extends ResourceDeclaration<
  typeof AWSSequenceStoreResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSequenceStoreOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSSequenceStoreOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The S3AccessPointArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get S3AccessPointArn() {
    return this.readOutput(
      "S3AccessPointArn",
      Schema.requiredKey(AWSSequenceStoreOutputsSchema.fields.S3AccessPointArn),
    );
  }
  /**
   * The S3Uri getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get S3Uri() {
    return this.readOutput(
      "S3Uri",
      Schema.requiredKey(AWSSequenceStoreOutputsSchema.fields.S3Uri),
    );
  }
  /**
   * The SequenceStoreId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SequenceStoreId() {
    return this.readOutput(
      "SequenceStoreId",
      Schema.requiredKey(AWSSequenceStoreOutputsSchema.fields.SequenceStoreId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSSequenceStoreOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusMessage() {
    return this.readOutput(
      "StatusMessage",
      Schema.requiredKey(AWSSequenceStoreOutputsSchema.fields.StatusMessage),
    );
  }
  /**
   * The UpdateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateTime() {
    return this.readOutput(
      "UpdateTime",
      Schema.requiredKey(AWSSequenceStoreOutputsSchema.fields.UpdateTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSequenceStoreOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSequenceStoreOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSequenceStoreDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSequenceStoreDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSequenceStoreResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSequenceStoreResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSequenceStoreResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSequenceStoreResource(fields);
}

/**
 * The AWSSequenceStore function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSequenceStore = Effect.fn("AWSSequenceStore")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSequenceStoreProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSequenceStorePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSequenceStoreResourceTypeSchema,
      {
        propsSchema: AWSSequenceStorePropsSchema,
        requestSchema: AWSSequenceStoreRequestSchema,
        outputsSchema: AWSSequenceStoreOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSequenceStoreResource =
      createAWSSequenceStoreDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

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
  new globalThis.RegExp("^(-|_|\\s)?$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^EPOCH|yyyy-MM-dd-HH-mm-ss|yyyyMMddHHmmss$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[\\s\\w+-=\\.:/@]*", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^(\\+|-)[0-9]{2}:[0-9]{2}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z_-]{1,200}$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\\-]*:[0-9]{12}:inference-scheduler\\/.+",
    "u",
  ),
);

const InputNameConfiguration = Schema.Struct({
  ComponentTimestampDelimiter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates the delimiter character used between items in the data.",
    }).check(Schema.isMaxCodePoints(1), resourcePattern_1),
  ),
  TimestampFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The format of the timestamp, whether Epoch time, or standard, with or without hyphens (-).",
    }).check(resourcePattern_2),
  ),
}).annotate({
  description:
    "Specifies configuration information for the input data for the inference, including timestamp format and delimiter.",
  identifier: "InputNameConfiguration",
});

const Bucket = Schema.String.check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(63),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$",
    identifier: "Bucket",
  }),
);

const Prefix = Schema.String.check(
  Schema.isMaxCodePoints(1024).annotate({
    expected: "a string with at most 1024 code points",
    identifier: "Prefix",
  }),
);

const S3InputConfiguration = Schema.Struct({
  Bucket: Bucket,
  Prefix: Schema.optionalKey(Prefix),
}).annotate({
  description:
    "Specifies configuration information for the input data for the inference, including input data S3 location.",
  identifier: "S3InputConfiguration",
});

const S3OutputConfiguration = Schema.Struct({
  Bucket: Bucket,
  Prefix: Schema.optionalKey(Prefix),
}).annotate({
  description:
    "Specifies configuration information for the output results from the inference, including output S3 location.",
  identifier: "S3OutputConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key for the specified tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Value: Schema.String.annotate({
    description: "The value for the specified tag.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_5),
}).annotate({
  description:
    "A tag is a key-value pair that can be added to a resource as metadata.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DataDelayOffsetInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "A period of time (in minutes) by which inference on the data is delayed after the data starts.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(60),
    ),
  ),
  DataInputConfiguration: Schema.Struct({
    InputTimeZoneOffset: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Indicates the difference between your time zone and Greenwich Mean Time (GMT).",
      }).check(resourcePattern_6),
    ),
    InferenceInputNameConfiguration: Schema.optionalKey(InputNameConfiguration),
    S3InputConfiguration: S3InputConfiguration,
  }).annotate({
    description:
      "Specifies configuration information for the input data for the inference scheduler, including delimiter, format, and dataset location.",
  }),
  DataOutputConfiguration: Schema.Struct({
    KmsKeyId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID number for the AWS KMS key used to encrypt the inference output.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_7,
      ),
    ),
    S3OutputConfiguration: S3OutputConfiguration,
  }).annotate({
    description:
      "Specifies configuration information for the output results for the inference scheduler, including the S3 location for the output.",
  }),
  DataUploadFrequency: Schema.Literals([
    "PT5M",
    "PT10M",
    "PT15M",
    "PT30M",
    "PT1H",
  ]).annotate({
    description:
      "How often data is uploaded to the source S3 bucket for the input data.",
  }),
  InferenceSchedulerName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the inference scheduler being created.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_8,
    ),
  ),
  ModelName: Schema.String.annotate({
    description:
      "The name of the previously trained ML model being used to create the inference scheduler.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
    resourcePattern_8,
  ),
  RoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of a role with permission to access the data source being used for the inference.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_9,
  ),
  ServerSideKmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Provides the identifier of the AWS KMS customer master key (CMK) used to encrypt inference scheduler data by Amazon Lookout for Equipment.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_7,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "Any tags associated with the inference scheduler.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

export type AWSInferenceSchedulerProps =
  typeof AWSInferenceSchedulerPropsSchema.Type;

export const AWSInferenceSchedulerResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lookoutequipment",
    resource: "inferencescheduler",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["InferenceSchedulerName"],
        ["ModelName"],
        ["ServerSideKmsKeyId"],
      ],
    },
    primaryIdentifier: ["/properties/InferenceSchedulerName"],
  });

export const AWSInferenceSchedulerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSInferenceSchedulerResourceSchema,
);

export type AWSInferenceSchedulerOutputs =
  typeof AWSInferenceSchedulerOutputsSchema.Type;

export const AWSInferenceSchedulerOutputsSchema = Schema.Struct({
  InferenceSchedulerArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the inference scheduler being created.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_10,
    ),
  ),
  InferenceSchedulerName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the inference scheduler being created.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_8,
    ),
  ),
});

export type AWSInferenceSchedulerRequest =
  typeof AWSInferenceSchedulerRequestSchema.Type;

export const AWSInferenceSchedulerRequestSchema = ResourceInputProperties;

/**
 * The AWSInferenceSchedulerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInferenceSchedulerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lookoutequipment"),
  resource: Schema.tag("inferencescheduler"),
});

/**
 * The AWSInferenceSchedulerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInferenceSchedulerResource<
  Props = AWSInferenceSchedulerProps,
> extends ResourceDeclaration<
  typeof AWSInferenceSchedulerResourceTypeSchema.Type,
  Props
> {
  /**
   * The InferenceSchedulerArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InferenceSchedulerArn() {
    return this.readOutput(
      "InferenceSchedulerArn",
      Schema.requiredKey(
        AWSInferenceSchedulerOutputsSchema.fields.InferenceSchedulerArn,
      ),
    );
  }
  /**
   * The InferenceSchedulerName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InferenceSchedulerName() {
    return this.readOutput(
      "InferenceSchedulerName",
      Schema.requiredKey(
        AWSInferenceSchedulerOutputsSchema.fields.InferenceSchedulerName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInferenceSchedulerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSInferenceSchedulerOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSInferenceSchedulerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInferenceSchedulerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInferenceSchedulerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInferenceSchedulerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInferenceSchedulerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInferenceSchedulerResource(fields);
}

/**
 * The AWSInferenceScheduler function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInferenceScheduler = Effect.fn("AWSInferenceScheduler")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSInferenceSchedulerProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSInferenceSchedulerPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSInferenceSchedulerResourceTypeSchema,
      {
        propsSchema: AWSInferenceSchedulerPropsSchema,
        requestSchema: AWSInferenceSchedulerRequestSchema,
        outputsSchema: AWSInferenceSchedulerOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSInferenceSchedulerResource =
      createAWSInferenceSchedulerDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

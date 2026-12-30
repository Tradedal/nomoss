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
  new globalThis.RegExp("arn:aws[-a-z]*:kms:.*:key\\/.*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.\\/:]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]*", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^Y|M|W|D|H|30min|15min|10min|5min|1min$", "u"),
);

const KmsKeyArn = Schema.String.annotate({
  description: "KMS key used to encrypt the Dataset data",
}).check(
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp arn:aws[-a-z]*:kms:.*:key\\/.*",
    identifier: "KmsKeyArn",
  }),
);

const RoleArn = Schema.String.annotate({
  description:
    "The ARN of the IAM role that Amazon Forecast can assume to access the AWS KMS key.",
}).check(
  Schema.isMaxCodePoints(256),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.\\/:]+$",
    identifier: "RoleArn",
  }),
);

const Attributes = Schema.Array(
  Schema.Struct({
    AttributeName: Schema.optionalKey(
      Schema.String.annotate({
        description: "Name of the dataset field",
      }).check(resourcePattern_3),
    ),
    AttributeType: Schema.optionalKey(
      Schema.Literals([
        "string",
        "integer",
        "float",
        "timestamp",
        "geolocation",
      ]).annotate({ description: "Data type of the field" }),
    ),
  }),
).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(100).annotate({
    expected: "a value with a length of at most 100",
    identifier: "Attributes",
  }),
);

const Key = Schema.String.annotate({
  description:
    "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "Key",
  }),
);

const Value = Schema.String.annotate({
  description:
    "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
}).check(
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "Value",
  }),
);

const ResourceInputProperties = Schema.Struct({
  DatasetName: Schema.String.annotate({
    description: "A name for the dataset",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_3,
  ),
  DatasetType: Schema.Literals([
    "TARGET_TIME_SERIES",
    "RELATED_TIME_SERIES",
    "ITEM_METADATA",
  ]).annotate({ description: "The dataset type" }),
  DataFrequency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Frequency of data collection. This parameter is required for RELATED_TIME_SERIES",
    }).check(resourcePattern_4),
  ),
  Domain: Schema.Literals([
    "RETAIL",
    "CUSTOM",
    "INVENTORY_PLANNING",
    "EC2_CAPACITY",
    "WORK_FORCE",
    "WEB_TRAFFIC",
    "METRICS",
  ]).annotate({ description: "The domain associated with the dataset" }),
  EncryptionConfig: Schema.optionalKey(
    Schema.Struct({
      KmsKeyArn: Schema.optionalKey(KmsKeyArn),
      RoleArn: Schema.optionalKey(RoleArn),
    }),
  ),
  Schema: Schema.Struct({ Attributes: Schema.optionalKey(Attributes) }),
  Tags: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ Key: Key, Value: Value }).annotate({
        description: "A key-value pair to associate with a resource.",
      }),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

export type AWSDatasetProps = typeof AWSDatasetPropsSchema.Type;

export const AWSDatasetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "forecast",
  resource: "dataset",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DatasetName"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSDatasetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDatasetResourceSchema,
);

export type AWSDatasetOutputs = typeof AWSDatasetOutputsSchema.Type;

export const AWSDatasetOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_2),
  ),
});

export type AWSDatasetRequest = typeof AWSDatasetRequestSchema.Type;

export const AWSDatasetRequestSchema = ResourceInputProperties;

/**
 * The AWSDatasetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDatasetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("forecast"),
  resource: Schema.tag("dataset"),
});

/**
 * The AWSDatasetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDatasetResource<
  Props = AWSDatasetProps,
> extends ResourceDeclaration<typeof AWSDatasetResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDatasetOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDatasetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDatasetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDatasetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDatasetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDatasetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDatasetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDatasetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDatasetResource(fields);
}

/**
 * The AWSDataset function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataset = Effect.fn("AWSDataset")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDatasetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDatasetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDatasetResourceTypeSchema,
    {
      propsSchema: AWSDatasetPropsSchema,
      requestSchema: AWSDatasetRequestSchema,
      outputsSchema: AWSDatasetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDatasetResource = createAWSDatasetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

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
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9\\-_]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("arn:([a-z\\d-]+):personalize:.*:.*:.+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("(s3|http|https):\\/\\/.+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:([a-z\\d-]+):iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+",
    "u",
  ),
);

const DatasetImportJob = Schema.Struct({
  JobName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name for the dataset import job.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
      resourcePattern_1,
    ),
  ),
  DatasetImportJobArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the dataset import job",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
  ),
  DatasetArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the dataset that receives the imported data",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
  ),
  DataSource: Schema.optionalKey(
    Schema.Struct({
      DataLocation: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The path to the Amazon S3 bucket where the data that you want to upload to your dataset is stored.",
        }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
      ),
    }).annotate({
      description:
        "The Amazon S3 bucket that contains the training data to import.",
    }),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the IAM role that has permissions to read from the Amazon S3 data source.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_4),
  ),
}).annotate({
  description: "Initial DatasetImportJob for the created dataset",
  identifier: "DatasetImportJob",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name for the dataset",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_1,
  ),
  DatasetType: Schema.Literals(["Interactions", "Items", "Users"]).annotate({
    description: "The type of dataset",
  }),
  DatasetGroupArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the dataset group to add the dataset to",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
  SchemaArn: Schema.String.annotate({
    description:
      "The ARN of the schema to associate with the dataset. The schema defines the dataset fields.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
  DatasetImportJob: Schema.optionalKey(DatasetImportJob),
});

export type AWSDatasetProps = typeof AWSDatasetPropsSchema.Type;

export const AWSDatasetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "personalize",
  resource: "dataset",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "destroyBeforeCreate",
    properties: [["Name"], ["DatasetType"], ["DatasetGroupArn"], ["SchemaArn"]],
  },
  primaryIdentifier: ["/properties/DatasetArn"],
});

export const AWSDatasetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDatasetResourceSchema,
);

export type AWSDatasetOutputs = typeof AWSDatasetOutputsSchema.Type;

export const AWSDatasetOutputsSchema = Schema.Struct({
  DatasetArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the dataset" }).check(
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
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
  service: Schema.tag("personalize"),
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
   * The DatasetArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatasetArn() {
    return this.readOutput(
      "DatasetArn",
      Schema.requiredKey(AWSDatasetOutputsSchema.fields.DatasetArn),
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

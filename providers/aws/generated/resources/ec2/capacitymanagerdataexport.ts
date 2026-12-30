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
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  S3BucketName: Schema.String.annotate({
    description:
      "The name of the Amazon S3 bucket where the capacity manager data export will be stored. The bucket must exist and be accessible by EC2 Capacity Manager service.",
  }),
  S3BucketPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The prefix for the S3 bucket location where exported files will be placed. If not specified, files will be placed in the root of the bucket.",
    }),
  ),
  Schedule: Schema.Literal("hourly").annotate({
    description:
      "The schedule for the capacity manager data export. Currently supports hourly exports that provide periodic snapshots of capacity manager data.",
  }),
  OutputFormat: Schema.Literals(["csv", "parquet"]).annotate({
    description:
      "The format of the exported capacity manager data. Choose 'csv' for comma-separated values or 'parquet' for optimized columnar storage format.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "An array of key-value pairs to apply to the capacity manager data export.",
    }),
  ),
});

export type AWSCapacityManagerDataExportProps =
  typeof AWSCapacityManagerDataExportPropsSchema.Type;

export const AWSCapacityManagerDataExportResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "capacitymanagerdataexport",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["S3BucketName"],
        ["S3BucketPrefix"],
        ["OutputFormat"],
        ["Schedule"],
      ],
    },
    primaryIdentifier: ["/properties/CapacityManagerDataExportId"],
  });

export const AWSCapacityManagerDataExportPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCapacityManagerDataExportResourceSchema,
);

export type AWSCapacityManagerDataExportOutputs =
  typeof AWSCapacityManagerDataExportOutputsSchema.Type;

export const AWSCapacityManagerDataExportOutputsSchema = Schema.Struct({
  CapacityManagerDataExportId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the capacity manager data export.",
    }),
  ),
});

export type AWSCapacityManagerDataExportRequest =
  typeof AWSCapacityManagerDataExportRequestSchema.Type;

export const AWSCapacityManagerDataExportRequestSchema =
  ResourceInputProperties;

/**
 * The AWSCapacityManagerDataExportResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCapacityManagerDataExportResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("capacitymanagerdataexport"),
});

/**
 * The AWSCapacityManagerDataExportResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCapacityManagerDataExportResource<
  Props = AWSCapacityManagerDataExportProps,
> extends ResourceDeclaration<
  typeof AWSCapacityManagerDataExportResourceTypeSchema.Type,
  Props
> {
  /**
   * The CapacityManagerDataExportId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CapacityManagerDataExportId() {
    return this.readOutput(
      "CapacityManagerDataExportId",
      Schema.requiredKey(
        AWSCapacityManagerDataExportOutputsSchema.fields
          .CapacityManagerDataExportId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSCapacityManagerDataExportOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCapacityManagerDataExportOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCapacityManagerDataExportDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCapacityManagerDataExportDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSCapacityManagerDataExportResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCapacityManagerDataExportResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCapacityManagerDataExportResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCapacityManagerDataExportResource(fields);
}

/**
 * The AWSCapacityManagerDataExport function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCapacityManagerDataExport = Effect.fn(
  "AWSCapacityManagerDataExport",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCapacityManagerDataExportProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSCapacityManagerDataExportPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCapacityManagerDataExportResourceTypeSchema,
    {
      propsSchema: AWSCapacityManagerDataExportPropsSchema,
      requestSchema: AWSCapacityManagerDataExportRequestSchema,
      outputsSchema: AWSCapacityManagerDataExportOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCapacityManagerDataExportResource =
    createAWSCapacityManagerDataExportDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

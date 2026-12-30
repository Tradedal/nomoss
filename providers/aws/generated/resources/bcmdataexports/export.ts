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
  new globalThis.RegExp("^[\\S\\s]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:(bcm-data-exports):[-a-z0-9]*:[0-9]{12}:[-a-zA-Z0-9/:_]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z\\-_]+$", "u"),
);

const TableProperties = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMaxCodePoints(16384), resourcePattern_1),
).annotate({ identifier: "TableProperties" });

const TableConfigurations = Schema.Record(
  Schema.String.check(resourcePattern_1),
  TableProperties,
).annotate({ identifier: "TableConfigurations" });

const DataQuery = Schema.Struct({
  QueryStatement: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(36000),
    resourcePattern_1,
  ),
  TableConfigurations: Schema.optionalKey(TableConfigurations),
}).annotate({ identifier: "DataQuery" });

const S3OutputType = Schema.Literals(["CUSTOM", "ATHENA", "REDSHIFT"]).annotate(
  { identifier: "S3OutputType" },
);

const FormatOption = Schema.Literals(["TEXT_OR_CSV", "PARQUET"]).annotate({
  identifier: "FormatOption",
});

const CompressionOption = Schema.Literals(["GZIP", "PARQUET"]).annotate({
  identifier: "CompressionOption",
});

const OverwriteOption = Schema.Literals([
  "CREATE_NEW_REPORT",
  "OVERWRITE_REPORT",
]).annotate({ identifier: "OverwriteOption" });

const S3OutputConfigurations = Schema.Struct({
  OutputType: S3OutputType,
  Format: FormatOption,
  Compression: CompressionOption,
  Overwrite: OverwriteOption,
}).annotate({ identifier: "S3OutputConfigurations" });

const S3Destination = Schema.Struct({
  S3Bucket: Schema.String.check(
    Schema.isMaxCodePoints(1024),
    resourcePattern_1,
  ),
  S3BucketOwner: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_2,
    ),
  ),
  S3Prefix: Schema.String.check(
    Schema.isMaxCodePoints(1024),
    resourcePattern_1,
  ),
  S3Region: Schema.String.check(
    Schema.isMaxCodePoints(1024),
    resourcePattern_1,
  ),
  S3OutputConfigurations: S3OutputConfigurations,
}).annotate({ identifier: "S3Destination" });

const DestinationConfigurations = Schema.Struct({
  S3Destination: S3Destination,
}).annotate({ identifier: "DestinationConfigurations" });

const FrequencyOption = Schema.Literal("SYNCHRONOUS").annotate({
  identifier: "FrequencyOption",
});

const RefreshCadence = Schema.Struct({ Frequency: FrequencyOption }).annotate({
  identifier: "RefreshCadence",
});

const Export = Schema.Struct({
  ExportArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_1),
  ),
  DataQuery: DataQuery,
  DestinationConfigurations: DestinationConfigurations,
  RefreshCadence: RefreshCadence,
}).annotate({ identifier: "Export" });

const ResourceTag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "ResourceTag" });

const ResourceInputProperties = Schema.Struct({
  Export: Export,
  Tags: Schema.optionalKey(
    Schema.Array(ResourceTag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
});

export type AWSExportProps = typeof AWSExportPropsSchema.Type;

export const AWSExportResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bcmdataexports",
  resource: "export",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Export", "Name"],
      ["Export", "RefreshCadence"],
    ],
  },
  primaryIdentifier: ["/properties/ExportArn"],
});

export const AWSExportPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSExportResourceSchema,
);

export type AWSExportOutputs = typeof AWSExportOutputsSchema.Type;

export const AWSExportOutputsSchema = Schema.Struct({
  ExportArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
});

export type AWSExportRequest = typeof AWSExportRequestSchema.Type;

export const AWSExportRequestSchema = ResourceInputProperties;

/**
 * The AWSExportResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSExportResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bcmdataexports"),
  resource: Schema.tag("export"),
});

/**
 * The AWSExportResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSExportResource<
  Props = AWSExportProps,
> extends ResourceDeclaration<typeof AWSExportResourceTypeSchema.Type, Props> {
  /**
   * The ExportArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ExportArn() {
    return this.readOutput(
      "ExportArn",
      Schema.requiredKey(AWSExportOutputsSchema.fields.ExportArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSExportOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSExportOutputsSchema.fields, name);
  }
}

/**
 * The createAWSExportDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSExportDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSExportResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSExportResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSExportResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSExportResource(fields);
}

/**
 * The AWSExport function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSExport = Effect.fn("AWSExport")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSExportProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSExportPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSExportResourceTypeSchema,
    {
      propsSchema: AWSExportPropsSchema,
      requestSchema: AWSExportRequestSchema,
      outputsSchema: AWSExportOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSExportResource = createAWSExportDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

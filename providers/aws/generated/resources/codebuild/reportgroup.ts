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

const S3ReportExportConfig = Schema.Struct({
  Path: Schema.optionalKey(Schema.String),
  Bucket: Schema.String,
  Packaging: Schema.optionalKey(Schema.String),
  EncryptionKey: Schema.optionalKey(Schema.String),
  BucketOwner: Schema.optionalKey(Schema.String),
  EncryptionDisabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "S3ReportExportConfig" });

const ReportExportConfig = Schema.Struct({
  S3Destination: Schema.optionalKey(S3ReportExportConfig),
  ExportConfigType: Schema.String,
}).annotate({ identifier: "ReportExportConfig" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Type: Schema.String,
  ExportConfig: ReportExportConfig,
  DeleteReports: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  Name: Schema.optionalKey(Schema.String),
});

export type AWSReportGroupProps = typeof AWSReportGroupPropsSchema.Type;

export const AWSReportGroupResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "codebuild",
    resource: "reportgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["Type"]],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSReportGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSReportGroupResourceSchema,
);

export type AWSReportGroupOutputs = typeof AWSReportGroupOutputsSchema.Type;

export const AWSReportGroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSReportGroupRequest = typeof AWSReportGroupRequestSchema.Type;

export const AWSReportGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSReportGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSReportGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codebuild"),
  resource: Schema.tag("reportgroup"),
});

/**
 * The AWSReportGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSReportGroupResource<
  Props = AWSReportGroupProps,
> extends ResourceDeclaration<
  typeof AWSReportGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSReportGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSReportGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSReportGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSReportGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSReportGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSReportGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSReportGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReportGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSReportGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSReportGroupResource(fields);
}

/**
 * The AWSReportGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSReportGroup = Effect.fn("AWSReportGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSReportGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSReportGroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSReportGroupResourceTypeSchema,
    {
      propsSchema: AWSReportGroupPropsSchema,
      requestSchema: AWSReportGroupRequestSchema,
      outputsSchema: AWSReportGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSReportGroupResource = createAWSReportGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

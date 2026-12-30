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
  new globalThis.RegExp("^[a-zA-Z0-9_][a-zA-Z0-9_-]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-zA-Z-]*:lambda:[a-z-]*-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[-0-9a-zA-Z]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]{35}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\S]*$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*$", "u"),
);

const DocumentEnrichmentConditionOperator = Schema.Literals([
  "GREATER_THAN",
  "GREATER_THAN_OR_EQUALS",
  "LESS_THAN",
  "LESS_THAN_OR_EQUALS",
  "EQUALS",
  "NOT_EQUALS",
  "CONTAINS",
  "NOT_CONTAINS",
  "EXISTS",
  "NOT_EXISTS",
  "BEGINS_WITH",
]).annotate({ identifier: "DocumentEnrichmentConditionOperator" });

const DocumentAttributeValue = Schema.Union(
  [
    Schema.Struct({
      StringValue: Schema.String.check(Schema.isMaxCodePoints(2048)),
    }).annotate({ title: "StringValue" }),
    Schema.Struct({
      StringListValue: Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(2048),
        ),
      ),
    }).annotate({ title: "StringListValue" }),
    Schema.Struct({ LongValue: Schema.Finite }).annotate({
      title: "LongValue",
    }),
    Schema.Struct({
      DateValue: Schema.String.annotate({ format: "date-time" }),
    }).annotate({ title: "DateValue" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "DocumentAttributeValue" });

const DocumentAttributeCondition = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
    resourcePattern_1,
  ),
  Operator: DocumentEnrichmentConditionOperator,
  Value: Schema.optionalKey(DocumentAttributeValue),
}).annotate({ identifier: "DocumentAttributeCondition" });

const AttributeValueOperator = Schema.Literal("DELETE").annotate({
  identifier: "AttributeValueOperator",
});

const DocumentAttributeTarget = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
    resourcePattern_1,
  ),
  Value: Schema.optionalKey(DocumentAttributeValue),
  AttributeValueOperator: Schema.optionalKey(AttributeValueOperator),
}).annotate({ identifier: "DocumentAttributeTarget" });

const DocumentContentOperator = Schema.Literal("DELETE").annotate({
  identifier: "DocumentContentOperator",
});

const InlineDocumentEnrichmentConfiguration = Schema.Struct({
  Condition: Schema.optionalKey(DocumentAttributeCondition),
  Target: Schema.optionalKey(DocumentAttributeTarget),
  DocumentContentOperator: Schema.optionalKey(DocumentContentOperator),
}).annotate({ identifier: "InlineDocumentEnrichmentConfiguration" });

const HookConfiguration = Schema.Struct({
  InvocationCondition: Schema.optionalKey(DocumentAttributeCondition),
  LambdaArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  S3BucketName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
      resourcePattern_3,
    ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1284), resourcePattern_4),
  ),
}).annotate({ identifier: "HookConfiguration" });

const DocumentEnrichmentConfiguration = Schema.Struct({
  InlineConfigurations: Schema.optionalKey(
    Schema.Array(InlineDocumentEnrichmentConfiguration).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(100),
    ),
  ),
  PreExtractionHookConfiguration: Schema.optionalKey(HookConfiguration),
  PostExtractionHookConfiguration: Schema.optionalKey(HookConfiguration),
}).annotate({ identifier: "DocumentEnrichmentConfiguration" });

const ImageExtractionStatus = Schema.Literals(["ENABLED", "DISABLED"]).annotate(
  { identifier: "ImageExtractionStatus" },
);

const ImageExtractionConfiguration = Schema.Struct({
  ImageExtractionStatus: ImageExtractionStatus,
}).annotate({ identifier: "ImageExtractionConfiguration" });

const AudioExtractionStatus = Schema.Literals(["ENABLED", "DISABLED"]).annotate(
  { identifier: "AudioExtractionStatus" },
);

const AudioExtractionConfiguration = Schema.Struct({
  AudioExtractionStatus: AudioExtractionStatus,
}).annotate({ identifier: "AudioExtractionConfiguration" });

const VideoExtractionStatus = Schema.Literals(["ENABLED", "DISABLED"]).annotate(
  { identifier: "VideoExtractionStatus" },
);

const VideoExtractionConfiguration = Schema.Struct({
  VideoExtractionStatus: VideoExtractionStatus,
}).annotate({ identifier: "VideoExtractionConfiguration" });

const MediaExtractionConfiguration = Schema.Struct({
  ImageExtractionConfiguration: Schema.optionalKey(
    ImageExtractionConfiguration,
  ),
  AudioExtractionConfiguration: Schema.optionalKey(
    AudioExtractionConfiguration,
  ),
  VideoExtractionConfiguration: Schema.optionalKey(
    VideoExtractionConfiguration,
  ),
}).annotate({ identifier: "MediaExtractionConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const DataSourceVpcConfiguration = Schema.Struct({
  SubnetIds: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_5,
    ),
  ),
  SecurityGroupIds: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_5,
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
}).annotate({ identifier: "DataSourceVpcConfiguration" });

const ResourceInputProperties = Schema.Struct({
  ApplicationId: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_6,
  ),
  Configuration: Schema.Json.annotate({ expected: "JSON value" }),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_7),
  ),
  DisplayName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1000),
    resourcePattern_8,
  ),
  DocumentEnrichmentConfiguration: Schema.optionalKey(
    DocumentEnrichmentConfiguration,
  ),
  MediaExtractionConfiguration: Schema.optionalKey(
    MediaExtractionConfiguration,
  ),
  IndexId: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_6,
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1284), resourcePattern_4),
  ),
  SyncSchedule: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(998), resourcePattern_7),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
  VpcConfiguration: Schema.optionalKey(DataSourceVpcConfiguration),
});

const DataSourceStatus = Schema.Literals([
  "PENDING_CREATION",
  "CREATING",
  "ACTIVE",
  "DELETING",
  "FAILED",
  "UPDATING",
]).annotate({ identifier: "DataSourceStatus" });

export type AWSDataSourceProps = typeof AWSDataSourcePropsSchema.Type;

export const AWSDataSourceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "qbusiness",
  resource: "datasource",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApplicationId"], ["IndexId"]],
  },
  primaryIdentifier: [
    "/properties/ApplicationId",
    "/properties/DataSourceId",
    "/properties/IndexId",
  ],
});

export const AWSDataSourcePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDataSourceResourceSchema,
);

export type AWSDataSourceOutputs = typeof AWSDataSourceOutputsSchema.Type;

export const AWSDataSourceOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  DataSourceArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1284), resourcePattern_4),
  ),
  DataSourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_6,
    ),
  ),
  Status: Schema.optionalKey(DataSourceStatus),
  Type: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  ApplicationId: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_6,
  ),
  IndexId: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_6,
  ),
});

export type AWSDataSourceRequest = typeof AWSDataSourceRequestSchema.Type;

export const AWSDataSourceRequestSchema = ResourceInputProperties;

/**
 * The AWSDataSourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataSourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("qbusiness"),
  resource: Schema.tag("datasource"),
});

/**
 * The AWSDataSourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataSourceResource<
  Props = AWSDataSourceProps,
> extends ResourceDeclaration<
  typeof AWSDataSourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The DataSourceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataSourceArn() {
    return this.readOutput(
      "DataSourceArn",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.DataSourceArn),
    );
  }
  /**
   * The DataSourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataSourceId() {
    return this.readOutput(
      "DataSourceId",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.DataSourceId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.Status),
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.Type),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The ApplicationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationId() {
    return this.readOutput(
      "ApplicationId",
      AWSDataSourceOutputsSchema.fields.ApplicationId,
    );
  }
  /**
   * The IndexId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IndexId() {
    return this.readOutput(
      "IndexId",
      AWSDataSourceOutputsSchema.fields.IndexId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDataSourceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDataSourceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDataSourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataSourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataSourceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataSourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataSourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataSourceResource(fields);
}

/**
 * The AWSDataSource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataSource = Effect.fn("AWSDataSource")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDataSourceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDataSourcePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDataSourceResourceTypeSchema,
    {
      propsSchema: AWSDataSourcePropsSchema,
      requestSchema: AWSDataSourceRequestSchema,
      outputsSchema: AWSDataSourceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDataSourceResource = createAWSDataSourceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

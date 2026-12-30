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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^arn:.+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:([^:\\n]*):([^:\\n]*):([^:\\n]*):([0-9]{12}):([^:\\n]*)",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9_]{1,255}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^([a-z]){1}([a-z0-9_]){2,254}", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-f0-9]{12}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:([^:\\n]*):([^:\\n]*):([^:\\n]*):([0-9]{12}):([^:\\n]*)$",
    "u",
  ),
);

const ReferenceItem = Schema.Struct({
  ReferenceArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_1,
  ),
}).annotate({ identifier: "ReferenceItem" });

const EncryptionType = Schema.Literal("KMS").annotate({
  identifier: "EncryptionType",
});

const SseConfig = Schema.Struct({
  Type: EncryptionType,
  KeyArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
}).annotate({ identifier: "SseConfig" });

const StoreFormat = Schema.Literals(["GFF", "TSV", "VCF"]).annotate({
  identifier: "StoreFormat",
});

const AnnotationType = Schema.Literals([
  "GENERIC",
  "CHR_POS",
  "CHR_POS_REF_ALT",
  "CHR_START_END_ONE_BASE",
  "CHR_START_END_REF_ALT_ONE_BASE",
  "CHR_START_END_ZERO_BASE",
  "CHR_START_END_REF_ALT_ZERO_BASE",
]).annotate({ identifier: "AnnotationType" });

const FormatToHeader = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(1000)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(1000)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "FormatToHeader" });

const SchemaValueType = Schema.Literals([
  "LONG",
  "INT",
  "STRING",
  "FLOAT",
  "DOUBLE",
  "BOOLEAN",
]).annotate({ identifier: "SchemaValueType" });

const SchemaItem = Schema.Record(
  Schema.String.check(resourcePattern_4),
  SchemaValueType,
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(1).annotate({
    expected: "a value with at most 1 entry",
    identifier: "SchemaItem",
  }),
);

const ResourceInputItems = Schema.Array(SchemaItem).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(5000),
);

const TsvStoreOptions = Schema.Struct({
  AnnotationType: Schema.optionalKey(AnnotationType),
  FormatToHeader: Schema.optionalKey(FormatToHeader),
  Schema: Schema.optionalKey(ResourceInputItems),
}).annotate({ identifier: "TsvStoreOptions" });

const StoreOptions = Schema.Union(
  [
    Schema.Struct({ TsvStoreOptions: TsvStoreOptions }).annotate({
      title: "TsvStoreOptions",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "StoreOptions" });

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "TagMap" });

const StoreStatus = Schema.Literals([
  "CREATING",
  "UPDATING",
  "DELETING",
  "ACTIVE",
  "FAILED",
]).annotate({ identifier: "StoreStatus" });

const FormatToHeader_1 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.String.check(Schema.isMaxCodePoints(1000)),
).annotate({ identifier: "FormatToHeader_1" });

const TsvStoreOptions_1 = Schema.Struct({
  AnnotationType: Schema.optionalKey(AnnotationType),
  FormatToHeader: Schema.optionalKey(FormatToHeader_1),
  Schema: Schema.optionalKey(ResourceInputItems),
}).annotate({ identifier: "TsvStoreOptions_1" });

const StoreOptions_1 = Schema.Union(
  [
    Schema.Struct({ TsvStoreOptions: TsvStoreOptions_1 }).annotate({
      title: "TsvStoreOptions",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "StoreOptions_1" });

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.String.check(Schema.isMaxCodePoints(256)),
).annotate({ identifier: "TagMap_1" });

export type AWSAnnotationStoreProps = typeof AWSAnnotationStorePropsSchema.Type;

export const AWSAnnotationStoreResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "omics",
    resource: "annotationstore",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["Reference"],
        ["SseConfig"],
        ["StoreFormat"],
        ["StoreOptions"],
        ["Tags"],
      ],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSAnnotationStorePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(500)),
    ),
    Name: Schema.String.check(resourcePattern_5),
    Reference: Schema.optionalKey(ReferenceItem),
    SseConfig: Schema.optionalKey(SseConfig),
    StoreFormat: StoreFormat,
    StoreOptions: Schema.optionalKey(StoreOptions),
    Tags: Schema.optionalKey(TagMap),
  }),
  AWSAnnotationStoreResourceSchema,
);

export type AWSAnnotationStoreOutputs =
  typeof AWSAnnotationStoreOutputsSchema.Type;

export const AWSAnnotationStoreOutputsSchema = Schema.Struct({
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Id: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
  Status: Schema.optionalKey(StoreStatus),
  StatusMessage: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000)),
  ),
  StoreArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_7,
    ),
  ),
  StoreSizeBytes: Schema.optionalKey(Schema.Finite),
  UpdateTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Name: Schema.String.check(resourcePattern_5),
});

export type AWSAnnotationStoreRequest =
  typeof AWSAnnotationStoreRequestSchema.Type;

export const AWSAnnotationStoreRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(500)),
  ),
  Name: Schema.String.check(resourcePattern_5),
  Reference: Schema.optionalKey(ReferenceItem),
  SseConfig: Schema.optionalKey(SseConfig),
  StoreFormat: StoreFormat,
  StoreOptions: Schema.optionalKey(StoreOptions_1),
  Tags: Schema.optionalKey(TagMap_1),
});

/**
 * The AWSAnnotationStoreResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAnnotationStoreResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("omics"),
  resource: Schema.tag("annotationstore"),
});

/**
 * The AWSAnnotationStoreResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAnnotationStoreResource<
  Props = AWSAnnotationStoreProps,
> extends ResourceDeclaration<
  typeof AWSAnnotationStoreResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSAnnotationStoreOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSAnnotationStoreOutputsSchema.fields.Id),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSAnnotationStoreOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusMessage() {
    return this.readOutput(
      "StatusMessage",
      Schema.requiredKey(AWSAnnotationStoreOutputsSchema.fields.StatusMessage),
    );
  }
  /**
   * The StoreArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StoreArn() {
    return this.readOutput(
      "StoreArn",
      Schema.requiredKey(AWSAnnotationStoreOutputsSchema.fields.StoreArn),
    );
  }
  /**
   * The StoreSizeBytes getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StoreSizeBytes() {
    return this.readOutput(
      "StoreSizeBytes",
      Schema.requiredKey(AWSAnnotationStoreOutputsSchema.fields.StoreSizeBytes),
    );
  }
  /**
   * The UpdateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateTime() {
    return this.readOutput(
      "UpdateTime",
      Schema.requiredKey(AWSAnnotationStoreOutputsSchema.fields.UpdateTime),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSAnnotationStoreOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAnnotationStoreOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAnnotationStoreOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAnnotationStoreDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAnnotationStoreDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAnnotationStoreResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAnnotationStoreResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAnnotationStoreResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAnnotationStoreResource(fields);
}

/**
 * The AWSAnnotationStore function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAnnotationStore = Effect.fn("AWSAnnotationStore")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAnnotationStoreProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAnnotationStorePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAnnotationStoreResourceTypeSchema,
      {
        propsSchema: AWSAnnotationStorePropsSchema,
        requestSchema: AWSAnnotationStoreRequestSchema,
        outputsSchema: AWSAnnotationStoreOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAnnotationStoreResource =
      createAWSAnnotationStoreDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

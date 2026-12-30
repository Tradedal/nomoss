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
  new globalThis.RegExp("^([a-z]){1}([a-z0-9_]){2,254}", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-f0-9]{12}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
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

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.String.check(Schema.isMaxCodePoints(256)),
).annotate({ identifier: "TagMap_1" });

export type AWSVariantStoreProps = typeof AWSVariantStorePropsSchema.Type;

export const AWSVariantStoreResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "omics",
    resource: "variantstore",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["Reference"], ["SseConfig"], ["Tags"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSVariantStorePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(500)),
    ),
    Name: Schema.String.check(resourcePattern_4),
    Reference: ReferenceItem,
    SseConfig: Schema.optionalKey(SseConfig),
    Tags: Schema.optionalKey(TagMap),
  }),
  AWSVariantStoreResourceSchema,
);

export type AWSVariantStoreOutputs = typeof AWSVariantStoreOutputsSchema.Type;

export const AWSVariantStoreOutputsSchema = Schema.Struct({
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Id: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  Status: Schema.optionalKey(StoreStatus),
  StatusMessage: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000)),
  ),
  StoreArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
  StoreSizeBytes: Schema.optionalKey(Schema.Finite),
  UpdateTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Name: Schema.String.check(resourcePattern_4),
});

export type AWSVariantStoreRequest = typeof AWSVariantStoreRequestSchema.Type;

export const AWSVariantStoreRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(500)),
  ),
  Name: Schema.String.check(resourcePattern_4),
  Reference: ReferenceItem,
  SseConfig: Schema.optionalKey(SseConfig),
  Tags: Schema.optionalKey(TagMap_1),
});

/**
 * The AWSVariantStoreResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVariantStoreResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("omics"),
  resource: Schema.tag("variantstore"),
});

/**
 * The AWSVariantStoreResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVariantStoreResource<
  Props = AWSVariantStoreProps,
> extends ResourceDeclaration<
  typeof AWSVariantStoreResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSVariantStoreOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSVariantStoreOutputsSchema.fields.Id),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSVariantStoreOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusMessage() {
    return this.readOutput(
      "StatusMessage",
      Schema.requiredKey(AWSVariantStoreOutputsSchema.fields.StatusMessage),
    );
  }
  /**
   * The StoreArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StoreArn() {
    return this.readOutput(
      "StoreArn",
      Schema.requiredKey(AWSVariantStoreOutputsSchema.fields.StoreArn),
    );
  }
  /**
   * The StoreSizeBytes getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StoreSizeBytes() {
    return this.readOutput(
      "StoreSizeBytes",
      Schema.requiredKey(AWSVariantStoreOutputsSchema.fields.StoreSizeBytes),
    );
  }
  /**
   * The UpdateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateTime() {
    return this.readOutput(
      "UpdateTime",
      Schema.requiredKey(AWSVariantStoreOutputsSchema.fields.UpdateTime),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSVariantStoreOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVariantStoreOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVariantStoreOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVariantStoreDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVariantStoreDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVariantStoreResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVariantStoreResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVariantStoreResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVariantStoreResource(fields);
}

/**
 * The AWSVariantStore function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVariantStore = Effect.fn("AWSVariantStore")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVariantStoreProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSVariantStorePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVariantStoreResourceTypeSchema,
    {
      propsSchema: AWSVariantStorePropsSchema,
      requestSchema: AWSVariantStoreRequestSchema,
      outputsSchema: AWSVariantStoreOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVariantStoreResource = createAWSVariantStoreDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

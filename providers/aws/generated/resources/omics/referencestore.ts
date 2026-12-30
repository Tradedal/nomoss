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
  new globalThis.RegExp(
    "arn:([^:\\n]*):([^:\\n]*):([^:\\n]*):([0-9]{12}):([^:\\n]*)",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\p{L}||\\p{M}||\\p{Z}||\\p{S}||\\p{N}||\\p{P}]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^arn:.+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]+$", "u"),
);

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

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.check(Schema.isMaxCodePoints(256)),
).annotate({ identifier: "TagMap_1" });

export type AWSReferenceStoreProps = typeof AWSReferenceStorePropsSchema.Type;

export const AWSReferenceStoreResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "omics",
    resource: "referencestore",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Description"], ["Name"], ["SseConfig"], ["Tags"]],
    },
    primaryIdentifier: ["/properties/ReferenceStoreId"],
  });

export const AWSReferenceStorePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A description for the store.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_3,
      ),
    ),
    Name: Schema.String.annotate({
      description: "A name for the store.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_3,
    ),
    SseConfig: Schema.optionalKey(SseConfig),
    Tags: Schema.optionalKey(TagMap),
  }),
  AWSReferenceStoreResourceSchema,
);

export type AWSReferenceStoreOutputs =
  typeof AWSReferenceStoreOutputsSchema.Type;

export const AWSReferenceStoreOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The store's ARN." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_4,
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "When the store was created.",
      format: "date-time",
    }),
  ),
  ReferenceStoreId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(36),
      resourcePattern_5,
    ),
  ),
});

export type AWSReferenceStoreRequest =
  typeof AWSReferenceStoreRequestSchema.Type;

export const AWSReferenceStoreRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description for the store.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_3,
    ),
  ),
  Name: Schema.String.annotate({ description: "A name for the store." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_3,
  ),
  SseConfig: Schema.optionalKey(SseConfig),
  Tags: Schema.optionalKey(TagMap_1),
});

/**
 * The AWSReferenceStoreResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSReferenceStoreResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("omics"),
  resource: Schema.tag("referencestore"),
});

/**
 * The AWSReferenceStoreResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSReferenceStoreResource<
  Props = AWSReferenceStoreProps,
> extends ResourceDeclaration<
  typeof AWSReferenceStoreResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSReferenceStoreOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSReferenceStoreOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The ReferenceStoreId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReferenceStoreId() {
    return this.readOutput(
      "ReferenceStoreId",
      Schema.requiredKey(
        AWSReferenceStoreOutputsSchema.fields.ReferenceStoreId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSReferenceStoreOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSReferenceStoreOutputsSchema.fields, name);
  }
}

/**
 * The createAWSReferenceStoreDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSReferenceStoreDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSReferenceStoreResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReferenceStoreResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSReferenceStoreResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSReferenceStoreResource(fields);
}

/**
 * The AWSReferenceStore function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSReferenceStore = Effect.fn("AWSReferenceStore")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSReferenceStoreProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSReferenceStorePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSReferenceStoreResourceTypeSchema,
      {
        propsSchema: AWSReferenceStorePropsSchema,
        requestSchema: AWSReferenceStoreRequestSchema,
        outputsSchema: AWSReferenceStoreOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSReferenceStoreResource =
      createAWSReferenceStoreDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

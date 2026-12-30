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
  new globalThis.RegExp("^[a-zA-Z0-9:/_-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^arn:[^:]*:[^:]*:[^:]*:[^:]*:.*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]*$", "u"),
);

const ValidationMode = Schema.Literals(["OFF", "STRICT"]).annotate({
  identifier: "ValidationMode",
});

const ValidationSettings = Schema.Struct({ Mode: ValidationMode }).annotate({
  identifier: "ValidationSettings",
});

const SchemaJson = Schema.String.annotate({ identifier: "SchemaJson" });

const SchemaDefinition = Schema.Struct({
  CedarJson: Schema.optionalKey(SchemaJson),
}).annotate({ identifier: "SchemaDefinition" });

const DeletionMode = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "DeletionMode",
});

const DeletionProtection = Schema.Struct({ Mode: DeletionMode }).annotate({
  identifier: "DeletionProtection",
});

const KmsKey = Schema.String.check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9:/_-]+$",
    identifier: "KmsKey",
  }),
);

const EncryptionContext = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.check(Schema.isMinLength(1)),
    ResourceOutputSchema(Schema.String.check(Schema.isMinLength(1))).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "EncryptionContext" });

const KmsEncryptionSettings = Schema.Struct({
  Key: KmsKey,
  EncryptionContext: Schema.optionalKey(EncryptionContext),
}).annotate({ identifier: "KmsEncryptionSettings" });

const Default = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "Default",
});

const ResourceInputProperties = Schema.Struct({ Default: Default });

const EncryptionSettings = Schema.Union(
  [
    Schema.Struct({ KmsEncryptionSettings: KmsEncryptionSettings }),
    ResourceInputProperties,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "EncryptionSettings" });

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "The tags to add to the policy store",
});

const EncryptionContext_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.check(Schema.isMinLength(1)),
).annotate({ identifier: "EncryptionContext_1" });

const KmsEncryptionState = Schema.Struct({
  Key: KmsKey,
  EncryptionContext: EncryptionContext_1,
}).annotate({ identifier: "KmsEncryptionState" });

const KmsEncryptionSettings_1 = Schema.Struct({
  Key: KmsKey,
  EncryptionContext: Schema.optionalKey(EncryptionContext_1),
}).annotate({ identifier: "KmsEncryptionSettings_1" });

const EncryptionSettings_1 = Schema.Union(
  [
    Schema.Struct({ KmsEncryptionSettings: KmsEncryptionSettings_1 }),
    ResourceInputProperties,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "EncryptionSettings_1" });

export type AWSPolicyStoreProps = typeof AWSPolicyStorePropsSchema.Type;

export const AWSPolicyStoreResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "verifiedpermissions",
    resource: "policystore",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/PolicyStoreId"],
  },
);

export const AWSPolicyStorePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(150)),
    ),
    ValidationSettings: ValidationSettings,
    Schema: Schema.optionalKey(SchemaDefinition),
    DeletionProtection: Schema.optionalKey(DeletionProtection),
    EncryptionSettings: Schema.optionalKey(EncryptionSettings),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSPolicyStoreResourceSchema,
);

export type AWSPolicyStoreOutputs = typeof AWSPolicyStoreOutputsSchema.Type;

export const AWSPolicyStoreOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2500),
      resourcePattern_3,
    ),
  ),
  PolicyStoreId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_4,
    ),
  ),
  EncryptionState: Schema.optionalKey(
    Schema.Union(
      [
        Schema.Struct({ KmsEncryptionState: KmsEncryptionState }),
        Schema.Struct({ Default: Default }),
      ],
      { mode: "oneOf" },
    ),
  ),
});

export type AWSPolicyStoreRequest = typeof AWSPolicyStoreRequestSchema.Type;

export const AWSPolicyStoreRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(150)),
  ),
  ValidationSettings: ValidationSettings,
  Schema: Schema.optionalKey(SchemaDefinition),
  DeletionProtection: Schema.optionalKey(DeletionProtection),
  EncryptionSettings: Schema.optionalKey(EncryptionSettings_1),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSPolicyStoreResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPolicyStoreResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("verifiedpermissions"),
  resource: Schema.tag("policystore"),
});

/**
 * The AWSPolicyStoreResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPolicyStoreResource<
  Props = AWSPolicyStoreProps,
> extends ResourceDeclaration<
  typeof AWSPolicyStoreResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPolicyStoreOutputsSchema.fields.Arn),
    );
  }
  /**
   * The PolicyStoreId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyStoreId() {
    return this.readOutput(
      "PolicyStoreId",
      Schema.requiredKey(AWSPolicyStoreOutputsSchema.fields.PolicyStoreId),
    );
  }
  /**
   * The EncryptionState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EncryptionState() {
    return this.readOutput(
      "EncryptionState",
      Schema.requiredKey(AWSPolicyStoreOutputsSchema.fields.EncryptionState),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPolicyStoreOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPolicyStoreOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPolicyStoreDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPolicyStoreDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPolicyStoreResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPolicyStoreResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPolicyStoreResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPolicyStoreResource(fields);
}

/**
 * The AWSPolicyStore function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPolicyStore = Effect.fn("AWSPolicyStore")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPolicyStoreProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPolicyStorePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPolicyStoreResourceTypeSchema,
    {
      propsSchema: AWSPolicyStorePropsSchema,
      requestSchema: AWSPolicyStoreRequestSchema,
      outputsSchema: AWSPolicyStoreOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPolicyStoreResource = createAWSPolicyStoreDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

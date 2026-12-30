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
  new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_]*-[a-z0-9_]{10}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]{0,7}:bedrock-agentcore:[a-z0-9-]{9,15}:[0-9]{12}:policy-engine\\/[a-zA-Z][a-zA-Z0-9-_]{0,47}-[a-zA-Z0-9_]{10}$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The customer-assigned immutable name for the policy engine",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(48),
    resourcePattern_1,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A human-readable description of the policy engine's purpose and scope",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
  ),
  EncryptionKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the KMS key used to encrypt the policy engine data",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "A list of tags to assign to the policy engine.",
      })
      .check(Schema.isMaxLength(50)),
  ),
});

const PolicyEngineStatus = Schema.Literals([
  "CREATING",
  "ACTIVE",
  "UPDATING",
  "DELETING",
  "CREATE_FAILED",
  "UPDATE_FAILED",
  "DELETE_FAILED",
]).annotate({ identifier: "PolicyEngineStatus" });

export type AWSPolicyEngineProps = typeof AWSPolicyEnginePropsSchema.Type;

export const AWSPolicyEngineResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrockagentcore",
    resource: "policyengine",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["EncryptionKeyArn"]],
    },
    primaryIdentifier: ["/properties/PolicyEngineArn"],
  });

export const AWSPolicyEnginePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPolicyEngineResourceSchema,
);

export type AWSPolicyEngineOutputs = typeof AWSPolicyEngineOutputsSchema.Type;

export const AWSPolicyEngineOutputsSchema = Schema.Struct({
  PolicyEngineId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier for the policy engine",
    }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(59),
      resourcePattern_3,
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the policy engine was created",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the policy engine was last updated",
      format: "date-time",
    }),
  ),
  PolicyEngineArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the policy engine",
    }).check(
      Schema.isMinCodePoints(76),
      Schema.isMaxCodePoints(136),
      resourcePattern_4,
    ),
  ),
  Status: Schema.optionalKey(PolicyEngineStatus),
  StatusReasons: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Additional information about the policy engine status",
    }),
  ),
});

export type AWSPolicyEngineRequest = typeof AWSPolicyEngineRequestSchema.Type;

export const AWSPolicyEngineRequestSchema = ResourceInputProperties;

/**
 * The AWSPolicyEngineResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPolicyEngineResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("policyengine"),
});

/**
 * The AWSPolicyEngineResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPolicyEngineResource<
  Props = AWSPolicyEngineProps,
> extends ResourceDeclaration<
  typeof AWSPolicyEngineResourceTypeSchema.Type,
  Props
> {
  /**
   * The PolicyEngineId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyEngineId() {
    return this.readOutput(
      "PolicyEngineId",
      Schema.requiredKey(AWSPolicyEngineOutputsSchema.fields.PolicyEngineId),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSPolicyEngineOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSPolicyEngineOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The PolicyEngineArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyEngineArn() {
    return this.readOutput(
      "PolicyEngineArn",
      Schema.requiredKey(AWSPolicyEngineOutputsSchema.fields.PolicyEngineArn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSPolicyEngineOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusReasons getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusReasons() {
    return this.readOutput(
      "StatusReasons",
      Schema.requiredKey(AWSPolicyEngineOutputsSchema.fields.StatusReasons),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPolicyEngineOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPolicyEngineOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPolicyEngineDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPolicyEngineDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPolicyEngineResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPolicyEngineResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPolicyEngineResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPolicyEngineResource(fields);
}

/**
 * The AWSPolicyEngine function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPolicyEngine = Effect.fn("AWSPolicyEngine")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPolicyEngineProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPolicyEnginePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPolicyEngineResourceTypeSchema,
    {
      propsSchema: AWSPolicyEnginePropsSchema,
      requestSchema: AWSPolicyEngineRequestSchema,
      outputsSchema: AWSPolicyEngineOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPolicyEngineResource = createAWSPolicyEngineDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

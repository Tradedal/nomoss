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
  new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_]*-[a-z0-9_]{10}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]{0,7}:bedrock-agentcore:[a-z0-9-]{9,15}:[0-9]{12}:policy-engine\\/[a-zA-Z][a-zA-Z0-9-_]{0,47}-[a-zA-Z0-9_]{10}\\/policy\\/[a-zA-Z][a-zA-Z0-9-_]{0,47}-[a-zA-Z0-9_]{10}$",
    "u",
  ),
);

const CedarPolicy = Schema.Struct({
  Statement: Schema.String.annotate({
    description:
      "The Cedar policy statement that defines the authorization logic.",
  }).check(Schema.isMinCodePoints(35), Schema.isMaxCodePoints(10000)),
}).annotate({
  description: "A Cedar policy statement within the AgentCore Policy system.",
  identifier: "CedarPolicy",
});

const PolicyStatement = Schema.Struct({
  Statement: Schema.String.annotate({
    description: "The policy statement.",
  }).check(Schema.isMinCodePoints(35), Schema.isMaxCodePoints(10000)),
}).annotate({
  description: "A policy statement within the AgentCore Policy system.",
  identifier: "PolicyStatement",
});

const PolicyDefinition = Schema.Union(
  [
    Schema.Struct({
      Cedar: CedarPolicy,
      Policy: Schema.optionalKey(PolicyStatement),
    }).annotate({
      description:
        "The definition structure for policies. Encapsulates different policy formats.",
    }),
    Schema.Struct({
      Cedar: Schema.optionalKey(CedarPolicy),
      Policy: PolicyStatement,
    }).annotate({
      description:
        "The definition structure for policies. Encapsulates different policy formats.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "PolicyDefinition" });

const PolicyValidationMode = Schema.Literals([
  "FAIL_ON_ANY_FINDINGS",
  "IGNORE_ALL_FINDINGS",
]).annotate({
  description:
    "The validation mode for the policy. Determines how Cedar analyzer validation results are handled.",
  identifier: "PolicyValidationMode",
});

const EnforcementMode = Schema.Literals(["ACTIVE", "LOG_ONLY"]).annotate({
  description:
    "Whether the policy contributes to the enforce decision returned to Gateway. LOG_ONLY policies are still evaluated but their decisions are observed only, allowing customers to validate a policy against real traffic before promoting it.",
  identifier: "EnforcementMode",
});

const ResourceInputProperties = Schema.Struct({
  PolicyEngineId: Schema.String.annotate({
    description:
      "The identifier of the policy engine which contains this policy.",
  }).check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(59),
    resourcePattern_1,
  ),
  Name: Schema.String.annotate({
    description:
      "The customer-assigned immutable name for the policy. Must be unique within the policy engine.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(48),
    resourcePattern_2,
  ),
  Definition: PolicyDefinition,
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A human-readable description of the policy's purpose and functionality.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
  ),
  ValidationMode: Schema.optionalKey(PolicyValidationMode),
  EnforcementMode: Schema.optionalKey(EnforcementMode),
});

const PolicyStatus = Schema.Literals([
  "CREATING",
  "ACTIVE",
  "UPDATING",
  "DELETING",
  "CREATE_FAILED",
  "UPDATE_FAILED",
  "DELETE_FAILED",
]).annotate({ identifier: "PolicyStatus" });

export type AWSPolicyProps = typeof AWSPolicyPropsSchema.Type;

export const AWSPolicyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bedrockagentcore",
  resource: "policy",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["PolicyEngineId"], ["Name"]],
  },
  primaryIdentifier: ["/properties/PolicyArn"],
});

export const AWSPolicyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPolicyResourceSchema,
);

export type AWSPolicyOutputs = typeof AWSPolicyOutputsSchema.Type;

export const AWSPolicyOutputsSchema = Schema.Struct({
  PolicyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier for the policy.",
    }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(59),
      resourcePattern_1,
    ),
  ),
  PolicyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the policy.",
    }).check(
      Schema.isMinCodePoints(96),
      Schema.isMaxCodePoints(203),
      resourcePattern_3,
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the policy was created.",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the policy was last updated.",
      format: "date-time",
    }),
  ),
  Status: Schema.optionalKey(PolicyStatus),
  StatusReasons: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Additional information about the policy status.",
    }),
  ),
});

export type AWSPolicyRequest = typeof AWSPolicyRequestSchema.Type;

export const AWSPolicyRequestSchema = ResourceInputProperties;

/**
 * The AWSPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("policy"),
});

/**
 * The AWSPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPolicyResource<
  Props = AWSPolicyProps,
> extends ResourceDeclaration<typeof AWSPolicyResourceTypeSchema.Type, Props> {
  /**
   * The PolicyId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyId() {
    return this.readOutput(
      "PolicyId",
      Schema.requiredKey(AWSPolicyOutputsSchema.fields.PolicyId),
    );
  }
  /**
   * The PolicyArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyArn() {
    return this.readOutput(
      "PolicyArn",
      Schema.requiredKey(AWSPolicyOutputsSchema.fields.PolicyArn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSPolicyOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSPolicyOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSPolicyOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusReasons getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusReasons() {
    return this.readOutput(
      "StatusReasons",
      Schema.requiredKey(AWSPolicyOutputsSchema.fields.StatusReasons),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPolicyOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPolicyDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPolicyResource(fields);
}

/**
 * The AWSPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPolicy = Effect.fn("AWSPolicy")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPolicyPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPolicyResourceTypeSchema,
    {
      propsSchema: AWSPolicyPropsSchema,
      requestSchema: AWSPolicyRequestSchema,
      outputsSchema: AWSPolicyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPolicyResource = createAWSPolicyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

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
  new globalThis.RegExp("^[0-9a-zA-Z-_ ]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\S]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[A-Z][0-9A-Z]{11}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws(-[^:]+)?:kms:[a-zA-Z0-9-]*:[0-9]{12}:((key\\/[a-zA-Z0-9-]{36})|(alias\\/[a-zA-Z0-9-_/]+)))|([a-zA-Z0-9-]{36})|(alias\\/[a-zA-Z0-9-_/]+)$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^(([1-9][0-9]{0,11})|(DRAFT))$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]{12}$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:automated-reasoning-policy\\/[a-z0-9]{12}$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-z]{128}$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
    "u",
  ),
);

const Name = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[0-9a-zA-Z-_ ]+$",
    identifier: "Name",
  }),
);

const Description = Schema.String.check(
  Schema.isMaxCodePoints(1024),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[\\s\\S]+$",
    identifier: "Description",
  }),
);

const PolicyDefinitionTypeValue = Schema.Struct({
  Value: Schema.String.annotate({
    description: "The value of the type value.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_3,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A natural language description of the type's value.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_2),
  ),
}).annotate({ identifier: "PolicyDefinitionTypeValue" });

const PolicyDefinitionTypeValueList = Schema.Array(
  PolicyDefinitionTypeValue,
).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(50).annotate({
    expected: "a value with a length of at most 50",
    identifier: "PolicyDefinitionTypeValueList",
  }),
);

const PolicyDefinitionType = Schema.Struct({
  Name: Schema.String.annotate({ description: "A name for this type." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_3,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A natural language description of this type.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_2),
  ),
  Values: PolicyDefinitionTypeValueList,
}).annotate({ identifier: "PolicyDefinitionType" });

const PolicyDefinitionTypeList = Schema.Array(PolicyDefinitionType).check(
  Schema.isMaxLength(50).annotate({
    expected: "a value with a length of at most 50",
    identifier: "PolicyDefinitionTypeList",
  }),
);

const PolicyDefinitionRule = Schema.Struct({
  Id: Schema.String.annotate({
    description: "A unique id within the PolicyDefinition",
  }).check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(12),
    resourcePattern_4,
  ),
  Expression: Schema.String.annotate({
    description: "The SMT expression for this rule",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_2),
  AlternateExpression: Schema.optionalKey(
    Schema.String.annotate({
      description: "An alternate expression for this rule",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_2),
  ),
}).annotate({ identifier: "PolicyDefinitionRule" });

const PolicyDefinitionRuleList = Schema.Array(PolicyDefinitionRule).check(
  Schema.isMaxLength(500).annotate({
    expected: "a value with a length of at most 500",
    identifier: "PolicyDefinitionRuleList",
  }),
);

const PolicyDefinitionVariable = Schema.Struct({
  Name: Schema.String.annotate({
    description: "A name from this variable.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_3,
  ),
  Type: Schema.String.annotate({
    description: "A type for this variable.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_3,
  ),
  Description: Schema.String.annotate({
    description: "A natural language description of this variable.",
  }).check(Schema.isMaxCodePoints(1024), resourcePattern_2),
}).annotate({ identifier: "PolicyDefinitionVariable" });

const PolicyDefinitionVariableList = Schema.Array(
  PolicyDefinitionVariable,
).check(
  Schema.isMaxLength(200).annotate({
    expected: "a value with a length of at most 200",
    identifier: "PolicyDefinitionVariableList",
  }),
);

const PolicyDefinition = Schema.Struct({
  Version: Schema.optionalKey(
    Schema.String.annotate({ description: "The policy format version." }),
  ),
  Types: Schema.optionalKey(PolicyDefinitionTypeList),
  Rules: Schema.optionalKey(PolicyDefinitionRuleList),
  Variables: Schema.optionalKey(PolicyDefinitionVariableList),
}).annotate({ identifier: "PolicyDefinition" });

const KmsKeyId = Schema.String.annotate({
  description:
    "The KMS key with which the Policy's assets will be encrypted at rest.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_5.annotate({
    expected:
      "a string matching the RegExp ^(arn:aws(-[^:]+)?:kms:[a-zA-Z0-9-]*:[0-9]{12}:((key\\/[a-zA-Z0-9-]{36})|(alias\\/[a-zA-Z0-9-_/]+)))|([a-zA-Z0-9-]{36})|(alias\\/[a-zA-Z0-9-_/]+)$",
    identifier: "KmsKeyId",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "Tag Key" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_6,
  ),
  Value: Schema.String.annotate({ description: "Tag Value" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_6,
  ),
}).annotate({
  description: "Definition of the key/value pair for a tag",
  identifier: "Tag",
});

const Tags = Schema.Array(Tag).annotate({ identifier: "Tags" });

const ForceDelete = Schema.Boolean.annotate({
  description:
    "Specifies whether to force delete the automated reasoning policy even if it has active resources. When false , Amazon Bedrock validates if all artifacts have been deleted (e.g. policy version, test case, test result) for a policy before deletion. When true , Amazon Bedrock will delete the policy and all its artifacts without validation. Default is false",
  identifier: "ForceDelete",
});

const ResourceInputProperties = Schema.Struct({
  Name: Name,
  Description: Schema.optionalKey(Description),
  PolicyDefinition: Schema.optionalKey(PolicyDefinition),
  KmsKeyId: Schema.optionalKey(KmsKeyId),
  Tags: Schema.optionalKey(Tags),
  ForceDelete: Schema.optionalKey(ForceDelete),
});

const Version = Schema.String.annotate({
  description:
    "Version of the policy that was created. This will always be `DRAFT`",
}).check(
  resourcePattern_7.annotate({
    expected: "a string matching the RegExp ^(([1-9][0-9]{0,11})|(DRAFT))$",
    identifier: "Version",
  }),
);

const PolicyId = Schema.String.annotate({
  description: "The id of the policy",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_8.annotate({
    expected: "a string matching the RegExp ^[a-z0-9]{12}$",
    identifier: "PolicyId",
  }),
);

const PolicyArn = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_9.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:automated-reasoning-policy\\/[a-z0-9]{12}$",
    identifier: "PolicyArn",
  }),
);

const DefinitionHash = Schema.String.annotate({
  description: "The hash for this version",
}).check(
  Schema.isMinCodePoints(128),
  Schema.isMaxCodePoints(128),
  resourcePattern_10.annotate({
    expected: "a string matching the RegExp ^[0-9a-z]{128}$",
    identifier: "DefinitionHash",
  }),
);

const CreatedAt = Schema.String.annotate({
  description: "Time this policy was created",
  format: "date-time",
  identifier: "CreatedAt",
});

const UpdatedAt = Schema.String.annotate({
  description: "Time this policy was last updated",
  format: "date-time",
  identifier: "UpdatedAt",
});

const KmsKeyArn = Schema.String.annotate({
  description:
    "The KMS key with which the Policy's assets will be encrypted at rest.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_11.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(-[^:]+)?:kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
    identifier: "KmsKeyArn",
  }),
);

export type AWSAutomatedReasoningPolicyProps =
  typeof AWSAutomatedReasoningPolicyPropsSchema.Type;

export const AWSAutomatedReasoningPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrock",
    resource: "automatedreasoningpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["KmsKeyId"]],
    },
    primaryIdentifier: ["/properties/PolicyArn"],
  });

export const AWSAutomatedReasoningPolicyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAutomatedReasoningPolicyResourceSchema,
);

export type AWSAutomatedReasoningPolicyOutputs =
  typeof AWSAutomatedReasoningPolicyOutputsSchema.Type;

export const AWSAutomatedReasoningPolicyOutputsSchema = Schema.Struct({
  Version: Schema.optionalKey(Version),
  PolicyId: Schema.optionalKey(PolicyId),
  PolicyArn: Schema.optionalKey(PolicyArn),
  DefinitionHash: Schema.optionalKey(DefinitionHash),
  CreatedAt: Schema.optionalKey(CreatedAt),
  UpdatedAt: Schema.optionalKey(UpdatedAt),
  KmsKeyArn: Schema.optionalKey(KmsKeyArn),
});

export type AWSAutomatedReasoningPolicyRequest =
  typeof AWSAutomatedReasoningPolicyRequestSchema.Type;

export const AWSAutomatedReasoningPolicyRequestSchema = ResourceInputProperties;

/**
 * The AWSAutomatedReasoningPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAutomatedReasoningPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrock"),
  resource: Schema.tag("automatedreasoningpolicy"),
});

/**
 * The AWSAutomatedReasoningPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAutomatedReasoningPolicyResource<
  Props = AWSAutomatedReasoningPolicyProps,
> extends ResourceDeclaration<
  typeof AWSAutomatedReasoningPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(
        AWSAutomatedReasoningPolicyOutputsSchema.fields.Version,
      ),
    );
  }
  /**
   * The PolicyId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyId() {
    return this.readOutput(
      "PolicyId",
      Schema.requiredKey(
        AWSAutomatedReasoningPolicyOutputsSchema.fields.PolicyId,
      ),
    );
  }
  /**
   * The PolicyArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyArn() {
    return this.readOutput(
      "PolicyArn",
      Schema.requiredKey(
        AWSAutomatedReasoningPolicyOutputsSchema.fields.PolicyArn,
      ),
    );
  }
  /**
   * The DefinitionHash getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DefinitionHash() {
    return this.readOutput(
      "DefinitionHash",
      Schema.requiredKey(
        AWSAutomatedReasoningPolicyOutputsSchema.fields.DefinitionHash,
      ),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSAutomatedReasoningPolicyOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(
        AWSAutomatedReasoningPolicyOutputsSchema.fields.UpdatedAt,
      ),
    );
  }
  /**
   * The KmsKeyArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KmsKeyArn() {
    return this.readOutput(
      "KmsKeyArn",
      Schema.requiredKey(
        AWSAutomatedReasoningPolicyOutputsSchema.fields.KmsKeyArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSAutomatedReasoningPolicyOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSAutomatedReasoningPolicyOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAutomatedReasoningPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAutomatedReasoningPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAutomatedReasoningPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAutomatedReasoningPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAutomatedReasoningPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAutomatedReasoningPolicyResource(fields);
}

/**
 * The AWSAutomatedReasoningPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAutomatedReasoningPolicy = Effect.fn(
  "AWSAutomatedReasoningPolicy",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAutomatedReasoningPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSAutomatedReasoningPolicyPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAutomatedReasoningPolicyResourceTypeSchema,
    {
      propsSchema: AWSAutomatedReasoningPolicyPropsSchema,
      requestSchema: AWSAutomatedReasoningPolicyRequestSchema,
      outputsSchema: AWSAutomatedReasoningPolicyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAutomatedReasoningPolicyResource =
    createAWSAutomatedReasoningPolicyDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

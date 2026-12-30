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
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:automated-reasoning-policy\\/[a-z0-9]{12}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-z]{128}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^([1-9][0-9]{0,11})$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z-_ ]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\S]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]{12}$", "u"),
);

const PolicyArn = Schema.String.annotate({
  description: "Arn of the policy ",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_1.annotate({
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
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[0-9a-z]{128}$",
    identifier: "DefinitionHash",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "Tag Key" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({ description: "Tag Value" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
}).annotate({
  description: "Definition of the key/value pair for a tag",
  identifier: "Tag",
});

const Tags = Schema.Array(Tag).annotate({ identifier: "Tags" });

const ResourceInputProperties = Schema.Struct({
  PolicyArn: PolicyArn,
  LastUpdatedDefinitionHash: Schema.optionalKey(DefinitionHash),
  Tags: Schema.optionalKey(Tags),
});

const Version = Schema.String.annotate({
  description: "The version of the policy",
}).check(
  Schema.isMaxCodePoints(12),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^([1-9][0-9]{0,11})$",
    identifier: "Version",
  }),
);

const Name = Schema.String.annotate({
  description: "The name inherited from the policy",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_5.annotate({
    expected: "a string matching the RegExp ^[0-9a-zA-Z-_ ]+$",
    identifier: "Name",
  }),
);

const Description = Schema.String.annotate({
  description: "The description inherited from the policy",
}).check(
  Schema.isMaxCodePoints(1024),
  resourcePattern_6.annotate({
    expected: "a string matching the RegExp ^[\\s\\S]+$",
    identifier: "Description",
  }),
);

const CreatedAt = Schema.String.annotate({
  description: "Time this policy version was created",
  format: "date-time",
  identifier: "CreatedAt",
});

const UpdatedAt = Schema.String.annotate({
  description: "Time this policy was last updated",
  format: "date-time",
  identifier: "UpdatedAt",
});

const PolicyId = Schema.String.annotate({
  description: "The id of the associated policy",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_7.annotate({
    expected: "a string matching the RegExp ^[a-z0-9]{12}$",
    identifier: "PolicyId",
  }),
);

export type AWSAutomatedReasoningPolicyVersionProps =
  typeof AWSAutomatedReasoningPolicyVersionPropsSchema.Type;

export const AWSAutomatedReasoningPolicyVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrock",
    resource: "automatedreasoningpolicyversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PolicyArn"], ["LastUpdatedDefinitionHash"], ["Tags"]],
    },
    primaryIdentifier: ["/properties/PolicyArn", "/properties/Version"],
  });

export const AWSAutomatedReasoningPolicyVersionPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSAutomatedReasoningPolicyVersionResourceSchema,
  );

export type AWSAutomatedReasoningPolicyVersionOutputs =
  typeof AWSAutomatedReasoningPolicyVersionOutputsSchema.Type;

export const AWSAutomatedReasoningPolicyVersionOutputsSchema = Schema.Struct({
  Version: Schema.optionalKey(Version),
  Name: Schema.optionalKey(Name),
  Description: Schema.optionalKey(Description),
  CreatedAt: Schema.optionalKey(CreatedAt),
  UpdatedAt: Schema.optionalKey(UpdatedAt),
  PolicyId: Schema.optionalKey(PolicyId),
  DefinitionHash: Schema.optionalKey(DefinitionHash),
  PolicyArn: PolicyArn,
});

export type AWSAutomatedReasoningPolicyVersionRequest =
  typeof AWSAutomatedReasoningPolicyVersionRequestSchema.Type;

export const AWSAutomatedReasoningPolicyVersionRequestSchema =
  ResourceInputProperties;

/**
 * The AWSAutomatedReasoningPolicyVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAutomatedReasoningPolicyVersionResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("bedrock"),
    resource: Schema.tag("automatedreasoningpolicyversion"),
  });

/**
 * The AWSAutomatedReasoningPolicyVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAutomatedReasoningPolicyVersionResource<
  Props = AWSAutomatedReasoningPolicyVersionProps,
> extends ResourceDeclaration<
  typeof AWSAutomatedReasoningPolicyVersionResourceTypeSchema.Type,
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
        AWSAutomatedReasoningPolicyVersionOutputsSchema.fields.Version,
      ),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(
        AWSAutomatedReasoningPolicyVersionOutputsSchema.fields.Name,
      ),
    );
  }
  /**
   * The Description getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Description() {
    return this.readOutput(
      "Description",
      Schema.requiredKey(
        AWSAutomatedReasoningPolicyVersionOutputsSchema.fields.Description,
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
        AWSAutomatedReasoningPolicyVersionOutputsSchema.fields.CreatedAt,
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
        AWSAutomatedReasoningPolicyVersionOutputsSchema.fields.UpdatedAt,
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
        AWSAutomatedReasoningPolicyVersionOutputsSchema.fields.PolicyId,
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
        AWSAutomatedReasoningPolicyVersionOutputsSchema.fields.DefinitionHash,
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
      AWSAutomatedReasoningPolicyVersionOutputsSchema.fields.PolicyArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSAutomatedReasoningPolicyVersionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSAutomatedReasoningPolicyVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAutomatedReasoningPolicyVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAutomatedReasoningPolicyVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSAutomatedReasoningPolicyVersionResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAutomatedReasoningPolicyVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAutomatedReasoningPolicyVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAutomatedReasoningPolicyVersionResource(fields);
}

/**
 * The AWSAutomatedReasoningPolicyVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAutomatedReasoningPolicyVersion = Effect.fn(
  "AWSAutomatedReasoningPolicyVersion",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAutomatedReasoningPolicyVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSAutomatedReasoningPolicyVersionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAutomatedReasoningPolicyVersionResourceTypeSchema,
    {
      propsSchema: AWSAutomatedReasoningPolicyVersionPropsSchema,
      requestSchema: AWSAutomatedReasoningPolicyVersionRequestSchema,
      outputsSchema: AWSAutomatedReasoningPolicyVersionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAutomatedReasoningPolicyVersionResource =
    createAWSAutomatedReasoningPolicyVersionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

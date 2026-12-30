// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[\\s\\S]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^p-[0-9a-zA-Z_]{8,128}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws.*:organizations::[0-9]{12}:policy\\/o-[a-z0-9]{10}\\/(service_control|tag|backup|aiservices_opt_out)_policy\\/p-[a-z0-9]{8}",
    "u",
  ),
);

const ResourceInputAlternatives = Schema.Literals([
  "AISERVICES_OPT_OUT_POLICY",
  "BACKUP_POLICY",
  "BEDROCK_POLICY",
  "CHATBOT_POLICY",
  "DECLARATIVE_POLICY_EC2",
  "INSPECTOR_POLICY",
  "NETWORK_SECURITY_DIRECTOR_POLICY",
  "RESOURCE_CONTROL_POLICY",
  "S3_POLICY",
  "SECURITYHUB_POLICY",
  "SERVICE_CONTROL_POLICY",
  "TAG_POLICY",
  "UPGRADE_ROLLOUT_POLICY",
]).annotate({
  description:
    "The type of policy to create. You can specify one of the following values: AISERVICES_OPT_OUT_POLICY, BACKUP_POLICY, BEDROCK_POLICY, CHATBOT_POLICY, DECLARATIVE_POLICY_EC2, INSPECTOR_POLICY, NETWORK_SECURITY_DIRECTOR_POLICY, RESOURCE_CONTROL_POLICY, S3_POLICY, SECURITYHUB_POLICY, SERVICE_CONTROL_POLICY, TAG_POLICY, UPGRADE_ROLLOUT_POLICY",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key identifier, or name, of the tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The string value that's associated with the key of the tag. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
}).annotate({
  description:
    "A custom key-value pair associated with a resource within your organization.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "A list of tags that you want to attach to the newly created policy. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can't set it to null.",
  })
  .check(Schema.isUnique());

export type AWSPolicyProps = typeof AWSPolicyPropsSchema.Type;

export const AWSPolicyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "organizations",
  resource: "policy",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Type"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({ description: "Name of the Policy" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
    Type: ResourceInputAlternatives,
    Content: Schema.Union([
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1000000),
        resourcePattern_1,
      ),
    ]).annotate({
      description:
        "The Policy text content. For AWS CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. AWS CloudFormation always converts a YAML policy to JSON format before submitting it.",
    }),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Human readable description of the policy",
      }).check(Schema.isMaxCodePoints(512), resourcePattern_1),
    ),
    TargetIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("organizations"),
                resource: Schema.Literal("organization"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["RootId"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("organizations"),
                resource: Schema.Literal("organizationalunit"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["Id"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("organizations"),
                resource: Schema.Literal("account"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["AccountId"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String.check(resourcePattern_2),
        ]),
      )
        .annotate({
          description:
            "List of unique identifiers (IDs) of the root, OU, or account that you want to attach the policy to",
        })
        .check(Schema.isUnique()),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSPolicyResourceSchema,
);

export type AWSPolicyOutputs = typeof AWSPolicyOutputsSchema.Type;

export const AWSPolicyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "Id of the Policy" }).check(
      Schema.isMaxCodePoints(130),
      resourcePattern_3,
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "ARN of the Policy" }).check(
      resourcePattern_4,
    ),
  ),
  AwsManaged: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A boolean value that indicates whether the specified policy is an AWS managed policy. If true, then you can attach the policy to roots, OUs, or accounts, but you cannot edit it.",
    }),
  ),
});

export type AWSPolicyRequest = typeof AWSPolicyRequestSchema.Type;

export const AWSPolicyRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: "Name of the Policy" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Type: ResourceInputAlternatives,
  Content: Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1000000),
      resourcePattern_1,
    ),
  ]).annotate({
    description:
      "The Policy text content. For AWS CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format. AWS CloudFormation always converts a YAML policy to JSON format before submitting it.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Human readable description of the policy",
    }).check(Schema.isMaxCodePoints(512), resourcePattern_1),
  ),
  TargetIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_2))
      .annotate({
        description:
          "List of unique identifiers (IDs) of the root, OU, or account that you want to attach the policy to",
      })
      .check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("organizations"),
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
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSPolicyOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPolicyOutputsSchema.fields.Arn),
    );
  }
  /**
   * The AwsManaged getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AwsManaged() {
    return this.readOutput(
      "AwsManaged",
      Schema.requiredKey(AWSPolicyOutputsSchema.fields.AwsManaged),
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

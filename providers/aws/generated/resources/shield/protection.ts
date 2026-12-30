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
  new globalThis.RegExp("[ a-zA-Z0-9_\\.\\-]*", "u"),
);

const ApplicationLayerAutomaticResponseConfiguration = Schema.Struct({
  Action: Schema.Union(
    [
      Schema.Struct({
        Count: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.Never).annotate({
            description:
              "Specifies that Shield Advanced should configure its AWS WAF rules with the AWS WAF `Count` action.\nYou must specify exactly one action, either `Block` or `Count`.",
          }),
        ),
      }).annotate({
        description:
          "Specifies the action setting that Shield Advanced should use in the AWS WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the AWS WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource.",
      }),
      Schema.Struct({
        Block: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.Never).annotate({
            description:
              "Specifies that Shield Advanced should configure its AWS WAF rules with the AWS WAF `Block` action.\nYou must specify exactly one action, either `Block` or `Count`.",
          }),
        ),
      }).annotate({
        description:
          "Specifies the action setting that Shield Advanced should use in the AWS WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the AWS WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource.",
      }),
    ],
    { mode: "oneOf" },
  ),
  Status: Schema.Literals(["ENABLED", "DISABLED"]).annotate({
    description:
      "Indicates whether automatic application layer DDoS mitigation is enabled for the protection.",
  }),
}).annotate({
  description:
    "The automatic application layer DDoS mitigation settings for a Protection. This configuration determines whether Shield Advanced automatically manages rules in the web ACL in order to respond to application layer events that Shield Advanced determines to be DDoS attacks.",
  identifier: "ApplicationLayerAutomaticResponseConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    'A tag associated with an AWS resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing or other management. Typically, the tag key represents a category, such as "environment", and the tag value represents a specific value within that category, such as "test," "development," or "production". Or you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each AWS resource, up to 50 tags for a resource.',
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Friendly name for the Protection.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  ResourceArn: Schema.String.annotate({
    description:
      "The ARN (Amazon Resource Name) of the resource to be protected.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  HealthCheckArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    )
      .annotate({
        description:
          "The Amazon Resource Names (ARNs) of the health check to associate with the protection.",
      })
      .check(Schema.isMaxLength(1)),
  ),
  ApplicationLayerAutomaticResponseConfiguration: Schema.optionalKey(
    ApplicationLayerAutomaticResponseConfiguration,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "One or more tag key-value pairs for the Protection object.",
      })
      .check(Schema.isMaxLength(200)),
  ),
});

export type AWSProtectionProps = typeof AWSProtectionPropsSchema.Type;

export const AWSProtectionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "shield",
  resource: "protection",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "destroyBeforeCreate",
    properties: [["Name"], ["ResourceArn"]],
  },
  primaryIdentifier: ["/properties/ProtectionArn"],
});

export const AWSProtectionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSProtectionResourceSchema,
);

export type AWSProtectionOutputs = typeof AWSProtectionOutputsSchema.Type;

export const AWSProtectionOutputsSchema = Schema.Struct({
  ProtectionId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier (ID) of the protection.",
    }),
  ),
  ProtectionArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN (Amazon Resource Name) of the protection.",
    }),
  ),
});

export type AWSProtectionRequest = typeof AWSProtectionRequestSchema.Type;

export const AWSProtectionRequestSchema = ResourceInputProperties;

/**
 * The AWSProtectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProtectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("shield"),
  resource: Schema.tag("protection"),
});

/**
 * The AWSProtectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProtectionResource<
  Props = AWSProtectionProps,
> extends ResourceDeclaration<
  typeof AWSProtectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ProtectionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProtectionId() {
    return this.readOutput(
      "ProtectionId",
      Schema.requiredKey(AWSProtectionOutputsSchema.fields.ProtectionId),
    );
  }
  /**
   * The ProtectionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProtectionArn() {
    return this.readOutput(
      "ProtectionArn",
      Schema.requiredKey(AWSProtectionOutputsSchema.fields.ProtectionArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProtectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSProtectionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProtectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProtectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProtectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProtectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProtectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProtectionResource(fields);
}

/**
 * The AWSProtection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProtection = Effect.fn("AWSProtection")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSProtectionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSProtectionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSProtectionResourceTypeSchema,
    {
      propsSchema: AWSProtectionPropsSchema,
      requestSchema: AWSProtectionRequestSchema,
      outputsSchema: AWSProtectionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSProtectionResource = createAWSProtectionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

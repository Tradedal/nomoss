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
  new globalThis.RegExp("^[A-Z]{2}$", "u"),
);

const CountryRule = Schema.Struct({
  CountryCode: Schema.String.annotate({
    description: "The two-letter ISO country code",
  }).check(resourcePattern_1),
  ProtectStatus: Schema.Literals([
    "ALLOW",
    "BLOCK",
    "MONITOR",
    "FILTER",
  ]).annotate({ description: "The types of protection that can be used." }),
}).annotate({ identifier: "CountryRule" });

const CountryRuleSet = Schema.Union([
  Schema.Struct({
    SMS: Schema.Array(CountryRule).check(Schema.isUnique()),
    VOICE: Schema.optionalKey(
      Schema.Array(CountryRule).check(Schema.isUnique()),
    ),
    MMS: Schema.optionalKey(Schema.Array(CountryRule).check(Schema.isUnique())),
  }),
  Schema.Struct({
    SMS: Schema.optionalKey(Schema.Array(CountryRule).check(Schema.isUnique())),
    VOICE: Schema.Array(CountryRule).check(Schema.isUnique()),
    MMS: Schema.optionalKey(Schema.Array(CountryRule).check(Schema.isUnique())),
  }),
  Schema.Struct({
    SMS: Schema.optionalKey(Schema.Array(CountryRule).check(Schema.isUnique())),
    VOICE: Schema.optionalKey(
      Schema.Array(CountryRule).check(Schema.isUnique()),
    ),
    MMS: Schema.Array(CountryRule).check(Schema.isUnique()),
  }),
]).annotate({ identifier: "CountryRuleSet" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  CountryRuleSet: Schema.optionalKey(CountryRuleSet),
  DeletionProtectionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When set to true deletion protection is enabled and protect configuration cannot be deleted. By default this is set to false.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSProtectConfigurationProps =
  typeof AWSProtectConfigurationPropsSchema.Type;

export const AWSProtectConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "smsvoice",
    resource: "protectconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/ProtectConfigurationId"],
  });

export const AWSProtectConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSProtectConfigurationResourceSchema,
);

export type AWSProtectConfigurationOutputs =
  typeof AWSProtectConfigurationOutputsSchema.Type;

export const AWSProtectConfigurationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the protect configuration.",
    }),
  ),
  ProtectConfigurationId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier for the protect configuration.",
    }),
  ),
});

export type AWSProtectConfigurationRequest =
  typeof AWSProtectConfigurationRequestSchema.Type;

export const AWSProtectConfigurationRequestSchema = ResourceInputProperties;

/**
 * The AWSProtectConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProtectConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("smsvoice"),
  resource: Schema.tag("protectconfiguration"),
});

/**
 * The AWSProtectConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProtectConfigurationResource<
  Props = AWSProtectConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSProtectConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSProtectConfigurationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ProtectConfigurationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProtectConfigurationId() {
    return this.readOutput(
      "ProtectConfigurationId",
      Schema.requiredKey(
        AWSProtectConfigurationOutputsSchema.fields.ProtectConfigurationId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProtectConfigurationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSProtectConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSProtectConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProtectConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProtectConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProtectConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProtectConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProtectConfigurationResource(fields);
}

/**
 * The AWSProtectConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProtectConfiguration = Effect.fn("AWSProtectConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSProtectConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSProtectConfigurationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSProtectConfigurationResourceTypeSchema,
      {
        propsSchema: AWSProtectConfigurationPropsSchema,
        requestSchema: AWSProtectConfigurationRequestSchema,
        outputsSchema: AWSProtectConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSProtectConfigurationResource =
      createAWSProtectConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

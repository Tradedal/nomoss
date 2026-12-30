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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]{1,128}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(\\d\\d\\d\\d)-([0][1-9]|[1][0-2])-([0][1-9]|[1-2](\\d)|[3][0-1])[T](?:([0-1](\\d)|[2][0-3]):[0-5](\\d):[0-5](\\d)|23:59:60)(?:\\.(\\d)+)?([Z]|[+-](\\d\\d)(:?(\\d\\d))?)$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(?:-[a-z]+)*:securityhub:[a-z0-9-]+:\\d{12}:hubv2\\/[^/](.{0,1022}[^/:])?$",
    "u",
  ),
);

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length.",
    }).check(Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.annotate({
        description:
          "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length.",
      }).check(Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
)
  .annotate({
    description:
      "A key-value pair to associate with the Security Hub V2 resource. You can specify a key that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  })
  .check(
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
      identifier: "Tags",
    }),
  );

const ISO8601DateString = Schema.String.check(
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^(\\d\\d\\d\\d)-([0][1-9]|[1][0-2])-([0][1-9]|[1-2](\\d)|[3][0-1])[T](?:([0-1](\\d)|[2][0-3]):[0-5](\\d):[0-5](\\d)|23:59:60)(?:\\.(\\d)+)?([Z]|[+-](\\d\\d)(:?(\\d\\d))?)$",
    identifier: "ISO8601DateString",
  }),
);

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length.",
  }).check(Schema.isMaxCodePoints(256)),
)
  .annotate({
    description:
      "A key-value pair to associate with the Security Hub V2 resource. You can specify a key that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  })
  .check(
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
      identifier: "Tags_1",
    }),
  );

export type AWSHubV2Props = typeof AWSHubV2PropsSchema.Type;

export const AWSHubV2ResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "securityhub",
  resource: "hubv2",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/HubV2Arn"],
});

export const AWSHubV2PropsSchema = annotateResourceSchema(
  Schema.Struct({ Tags: Schema.optionalKey(Tags) }),
  AWSHubV2ResourceSchema,
);

export type AWSHubV2Outputs = typeof AWSHubV2OutputsSchema.Type;

export const AWSHubV2OutputsSchema = Schema.Struct({
  HubV2Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name of the Security Hub V2 resource.",
    }).check(resourcePattern_3),
  ),
  SubscribedAt: Schema.optionalKey(ISO8601DateString),
});

export type AWSHubV2Request = typeof AWSHubV2RequestSchema.Type;

export const AWSHubV2RequestSchema = Schema.Struct({
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSHubV2ResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSHubV2ResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securityhub"),
  resource: Schema.tag("hubv2"),
});

/**
 * The AWSHubV2Resource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSHubV2Resource<
  Props = AWSHubV2Props,
> extends ResourceDeclaration<typeof AWSHubV2ResourceTypeSchema.Type, Props> {
  /**
   * The HubV2Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HubV2Arn() {
    return this.readOutput(
      "HubV2Arn",
      Schema.requiredKey(AWSHubV2OutputsSchema.fields.HubV2Arn),
    );
  }
  /**
   * The SubscribedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SubscribedAt() {
    return this.readOutput(
      "SubscribedAt",
      Schema.requiredKey(AWSHubV2OutputsSchema.fields.SubscribedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSHubV2OutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSHubV2OutputsSchema.fields, name);
  }
}

/**
 * The createAWSHubV2Declaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSHubV2Declaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSHubV2ResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSHubV2Resource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSHubV2ResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSHubV2Resource(fields);
}

/**
 * The AWSHubV2 function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSHubV2 = Effect.fn("AWSHubV2")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSHubV2Props;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSHubV2PropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSHubV2ResourceTypeSchema, {
    propsSchema: AWSHubV2PropsSchema,
    requestSchema: AWSHubV2RequestSchema,
    outputsSchema: AWSHubV2OutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSHubV2Resource = createAWSHubV2Declaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

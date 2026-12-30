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
  new globalThis.RegExp("^[a-zA-Z0-9-]{1,32}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("arn:aws\\S*:securityhub:\\S*", "u"),
);

const Region = Schema.String.check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9-]{1,32}$",
    identifier: "Region",
  }),
);

const ResourceInputItems = Schema.Array(Region)
  .annotate({ description: "The list of included Regions" })
  .check(Schema.isMinLength(1), Schema.isMaxLength(50), Schema.isUnique());

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.annotate({
        description:
          "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
      }).check(Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
)
  .annotate({
    description:
      "A key-value pair to associate with the Security Hub V2 resource.",
  })
  .check(
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
      identifier: "Tags",
    }),
  );

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
)
  .annotate({
    description:
      "A key-value pair to associate with the Security Hub V2 resource.",
  })
  .check(
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
      identifier: "Tags_1",
    }),
  );

export type AWSAggregatorV2Props = typeof AWSAggregatorV2PropsSchema.Type;

export const AWSAggregatorV2ResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "securityhub",
    resource: "aggregatorv2",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AggregatorV2Arn"],
  });

export const AWSAggregatorV2PropsSchema = annotateResourceSchema(
  Schema.Struct({
    RegionLinkingMode: Schema.Literal("SPECIFIED_REGIONS").annotate({
      description: "Indicates to link a list of included Regions",
    }),
    LinkedRegions: ResourceInputItems,
    Tags: Schema.optionalKey(Tags),
  }),
  AWSAggregatorV2ResourceSchema,
);

export type AWSAggregatorV2Outputs = typeof AWSAggregatorV2OutputsSchema.Type;

export const AWSAggregatorV2OutputsSchema = Schema.Struct({
  AggregatorV2Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the AggregatorV2 being created and assigned as the unique identifier",
    }).check(resourcePattern_3),
  ),
  AggregationRegion: Schema.optionalKey(Region),
});

export type AWSAggregatorV2Request = typeof AWSAggregatorV2RequestSchema.Type;

export const AWSAggregatorV2RequestSchema = Schema.Struct({
  RegionLinkingMode: Schema.Literal("SPECIFIED_REGIONS").annotate({
    description: "Indicates to link a list of included Regions",
  }),
  LinkedRegions: ResourceInputItems,
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSAggregatorV2ResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAggregatorV2ResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securityhub"),
  resource: Schema.tag("aggregatorv2"),
});

/**
 * The AWSAggregatorV2Resource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAggregatorV2Resource<
  Props = AWSAggregatorV2Props,
> extends ResourceDeclaration<
  typeof AWSAggregatorV2ResourceTypeSchema.Type,
  Props
> {
  /**
   * The AggregatorV2Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AggregatorV2Arn() {
    return this.readOutput(
      "AggregatorV2Arn",
      Schema.requiredKey(AWSAggregatorV2OutputsSchema.fields.AggregatorV2Arn),
    );
  }
  /**
   * The AggregationRegion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AggregationRegion() {
    return this.readOutput(
      "AggregationRegion",
      Schema.requiredKey(AWSAggregatorV2OutputsSchema.fields.AggregationRegion),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAggregatorV2OutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAggregatorV2OutputsSchema.fields, name);
  }
}

/**
 * The createAWSAggregatorV2Declaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAggregatorV2Declaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAggregatorV2ResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAggregatorV2Resource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAggregatorV2ResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAggregatorV2Resource(fields);
}

/**
 * The AWSAggregatorV2 function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAggregatorV2 = Effect.fn("AWSAggregatorV2")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAggregatorV2Props;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAggregatorV2PropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAggregatorV2ResourceTypeSchema,
    {
      propsSchema: AWSAggregatorV2PropsSchema,
      requestSchema: AWSAggregatorV2RequestSchema,
      outputsSchema: AWSAggregatorV2OutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAggregatorV2Resource = createAWSAggregatorV2Declaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

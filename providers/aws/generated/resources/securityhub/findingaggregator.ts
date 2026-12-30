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
  new globalThis.RegExp("^[a-zA-Z0-9-]{1,32}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("arn:aws\\S*:securityhub:\\S*", "u"),
);

const Region = Schema.String.check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9-]{1,32}$",
    identifier: "Region",
  }),
);

const ResourceInputProperties = Schema.Struct({
  RegionLinkingMode: Schema.Literals([
    "ALL_REGIONS",
    "ALL_REGIONS_EXCEPT_SPECIFIED",
    "SPECIFIED_REGIONS",
  ]).annotate({
    description:
      "Indicates whether to aggregate findings from all of the available Regions in the current partition. Also determines whether to automatically aggregate findings from new Regions as Security Hub supports them and you opt into them.\n The selected option also determines how to use the Regions provided in the Regions list.\n In CFN, the options for this property are as follows:\n  +  ``ALL_REGIONS`` - Indicates to aggregate findings from all of the Regions where Security Hub is enabled. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them.\n  +  ``ALL_REGIONS_EXCEPT_SPECIFIED`` - Indicates to aggregate findings from all of the Regions where Security Hub is enabled, except for the Regions listed in the ``Regions`` parameter. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them.\n  +  ``SPECIFIED_REGIONS`` - Indicates to aggregate findings only from the Regions listed in the ``Regions`` parameter. Security Hub does not automatically aggregate findings from new Regions.",
  }),
  Regions: Schema.optionalKey(
    Schema.Array(Region)
      .annotate({
        description:
          "If ``RegionLinkingMode`` is ``ALL_REGIONS_EXCEPT_SPECIFIED``, then this is a space-separated list of Regions that do not aggregate findings to the aggregation Region.\n If ``RegionLinkingMode`` is ``SPECIFIED_REGIONS``, then this is a space-separated list of Regions that do aggregate findings to the aggregation Region.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSFindingAggregatorProps =
  typeof AWSFindingAggregatorPropsSchema.Type;

export const AWSFindingAggregatorResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "securityhub",
    resource: "findingaggregator",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/FindingAggregatorArn"],
  });

export const AWSFindingAggregatorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFindingAggregatorResourceSchema,
);

export type AWSFindingAggregatorOutputs =
  typeof AWSFindingAggregatorOutputsSchema.Type;

export const AWSFindingAggregatorOutputsSchema = Schema.Struct({
  FindingAggregatorArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(resourcePattern_2),
  ),
  FindingAggregationRegion: Schema.optionalKey(Region),
});

export type AWSFindingAggregatorRequest =
  typeof AWSFindingAggregatorRequestSchema.Type;

export const AWSFindingAggregatorRequestSchema = ResourceInputProperties;

/**
 * The AWSFindingAggregatorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFindingAggregatorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securityhub"),
  resource: Schema.tag("findingaggregator"),
});

/**
 * The AWSFindingAggregatorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFindingAggregatorResource<
  Props = AWSFindingAggregatorProps,
> extends ResourceDeclaration<
  typeof AWSFindingAggregatorResourceTypeSchema.Type,
  Props
> {
  /**
   * The FindingAggregatorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FindingAggregatorArn() {
    return this.readOutput(
      "FindingAggregatorArn",
      Schema.requiredKey(
        AWSFindingAggregatorOutputsSchema.fields.FindingAggregatorArn,
      ),
    );
  }
  /**
   * The FindingAggregationRegion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FindingAggregationRegion() {
    return this.readOutput(
      "FindingAggregationRegion",
      Schema.requiredKey(
        AWSFindingAggregatorOutputsSchema.fields.FindingAggregationRegion,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFindingAggregatorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFindingAggregatorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFindingAggregatorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFindingAggregatorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFindingAggregatorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFindingAggregatorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFindingAggregatorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFindingAggregatorResource(fields);
}

/**
 * The AWSFindingAggregator function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFindingAggregator = Effect.fn("AWSFindingAggregator")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSFindingAggregatorProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSFindingAggregatorPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSFindingAggregatorResourceTypeSchema,
      {
        propsSchema: AWSFindingAggregatorPropsSchema,
        requestSchema: AWSFindingAggregatorRequestSchema,
        outputsSchema: AWSFindingAggregatorOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSFindingAggregatorResource =
      createAWSFindingAggregatorDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

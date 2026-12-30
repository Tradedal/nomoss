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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("\\d+", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t\\r\\n]*$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-zA-Z0-9_](([a-zA-Z0-9_ ]+-)*([a-zA-Z0-9_ ]+))?$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ConfiguredTableAssociationAnalysisRuleType = Schema.Literals([
  "AGGREGATION",
  "LIST",
  "CUSTOM",
]).annotate({ identifier: "ConfiguredTableAssociationAnalysisRuleType" });

const AllowedResultReceiver = Schema.String.check(
  Schema.isMinCodePoints(12),
  Schema.isMaxCodePoints(12),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp \\d+",
    identifier: "AllowedResultReceiver",
  }),
);

const AllowedResultReceivers = Schema.Array(AllowedResultReceiver).check(
  Schema.isMinLength(0).annotate({
    expected: "a value with a length of at least 0",
    identifier: "AllowedResultReceivers",
  }),
);

const AllowedAdditionalAnalysis = Schema.String.check(
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "AllowedAdditionalAnalysis",
  }),
);

const AllowedAdditionalAnalyses = Schema.Array(AllowedAdditionalAnalysis).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(25).annotate({
    expected: "a value with a length of at most 25",
    identifier: "AllowedAdditionalAnalyses",
  }),
);

const ConfiguredTableAssociationAnalysisRuleList = Schema.Struct({
  AllowedResultReceivers: Schema.optionalKey(AllowedResultReceivers),
  AllowedAdditionalAnalyses: Schema.optionalKey(AllowedAdditionalAnalyses),
}).annotate({ identifier: "ConfiguredTableAssociationAnalysisRuleList" });

const ConfiguredTableAssociationAnalysisRuleAggregation = Schema.Struct({
  AllowedResultReceivers: Schema.optionalKey(AllowedResultReceivers),
  AllowedAdditionalAnalyses: Schema.optionalKey(AllowedAdditionalAnalyses),
}).annotate({
  identifier: "ConfiguredTableAssociationAnalysisRuleAggregation",
});

const ConfiguredTableAssociationAnalysisRuleCustom = Schema.Struct({
  AllowedResultReceivers: Schema.optionalKey(AllowedResultReceivers),
  AllowedAdditionalAnalyses: Schema.optionalKey(AllowedAdditionalAnalyses),
}).annotate({ identifier: "ConfiguredTableAssociationAnalysisRuleCustom" });

const ConfiguredTableAssociationAnalysisRulePolicyV1 = Schema.Union(
  [
    Schema.Struct({
      List: ConfiguredTableAssociationAnalysisRuleList,
    }).annotate({ title: "List" }),
    Schema.Struct({
      Aggregation: ConfiguredTableAssociationAnalysisRuleAggregation,
    }).annotate({ title: "Aggregation" }),
    Schema.Struct({
      Custom: ConfiguredTableAssociationAnalysisRuleCustom,
    }).annotate({ title: "Custom" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ConfiguredTableAssociationAnalysisRulePolicyV1" });

const ConfiguredTableAssociationAnalysisRulePolicy = Schema.Struct({
  V1: ConfiguredTableAssociationAnalysisRulePolicyV1,
}).annotate({
  title: "V1",
  identifier: "ConfiguredTableAssociationAnalysisRulePolicy",
});

const ConfiguredTableAssociationAnalysisRule = Schema.Struct({
  Type: ConfiguredTableAssociationAnalysisRuleType,
  Policy: ConfiguredTableAssociationAnalysisRulePolicy,
}).annotate({ identifier: "ConfiguredTableAssociationAnalysisRule" });

const ResourceInputProperties = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "An arbitrary set of tags (key-value pairs) for this cleanrooms collaboration.",
    }),
  ),
  ConfiguredTableIdentifier: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_3),
  ),
  MembershipIdentifier: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_2,
  ),
  Name: Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_4),
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(32),
    Schema.isMaxCodePoints(512),
  ),
  ConfiguredTableAssociationAnalysisRules: Schema.optionalKey(
    Schema.Array(ConfiguredTableAssociationAnalysisRule).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(1),
    ),
  ),
});

export type AWSConfiguredTableAssociationProps =
  typeof AWSConfiguredTableAssociationPropsSchema.Type;

export const AWSConfiguredTableAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cleanrooms",
    resource: "configuredtableassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["ConfiguredTableIdentifier"],
        ["Name"],
        ["MembershipIdentifier"],
      ],
    },
    primaryIdentifier: [
      "/properties/ConfiguredTableAssociationIdentifier",
      "/properties/MembershipIdentifier",
    ],
  });

export const AWSConfiguredTableAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConfiguredTableAssociationResourceSchema,
);

export type AWSConfiguredTableAssociationOutputs =
  typeof AWSConfiguredTableAssociationOutputsSchema.Type;

export const AWSConfiguredTableAssociationOutputsSchema = Schema.Struct({
  ConfiguredTableAssociationIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_2,
    ),
  ),
  Arn: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
  MembershipIdentifier: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_2,
  ),
});

export type AWSConfiguredTableAssociationRequest =
  typeof AWSConfiguredTableAssociationRequestSchema.Type;

export const AWSConfiguredTableAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSConfiguredTableAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfiguredTableAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cleanrooms"),
  resource: Schema.tag("configuredtableassociation"),
});

/**
 * The AWSConfiguredTableAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfiguredTableAssociationResource<
  Props = AWSConfiguredTableAssociationProps,
> extends ResourceDeclaration<
  typeof AWSConfiguredTableAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConfiguredTableAssociationIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfiguredTableAssociationIdentifier() {
    return this.readOutput(
      "ConfiguredTableAssociationIdentifier",
      Schema.requiredKey(
        AWSConfiguredTableAssociationOutputsSchema.fields
          .ConfiguredTableAssociationIdentifier,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSConfiguredTableAssociationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The MembershipIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MembershipIdentifier() {
    return this.readOutput(
      "MembershipIdentifier",
      AWSConfiguredTableAssociationOutputsSchema.fields.MembershipIdentifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSConfiguredTableAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSConfiguredTableAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSConfiguredTableAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfiguredTableAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSConfiguredTableAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfiguredTableAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfiguredTableAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfiguredTableAssociationResource(fields);
}

/**
 * The AWSConfiguredTableAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfiguredTableAssociation = Effect.fn(
  "AWSConfiguredTableAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConfiguredTableAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSConfiguredTableAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConfiguredTableAssociationResourceTypeSchema,
    {
      propsSchema: AWSConfiguredTableAssociationPropsSchema,
      requestSchema: AWSConfiguredTableAssociationRequestSchema,
      outputsSchema: AWSConfiguredTableAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConfiguredTableAssociationResource =
    createAWSConfiguredTableAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

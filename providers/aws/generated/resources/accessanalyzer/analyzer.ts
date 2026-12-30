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
    "^arn:[^:]+:access-analyzer(-beta|-gamma)?:[^:]*:[^:]*:analyzer\\/.+$",
    "u",
  ),
);

const Filter = Schema.Struct({
  Contains: Schema.optionalKey(Schema.Array(Schema.String)),
  Eq: Schema.optionalKey(Schema.Array(Schema.String)),
  Exists: Schema.optionalKey(Schema.Boolean),
  Property: Schema.String,
  Neq: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "Filter" });

const ArchiveRule = Schema.Struct({
  Filter: Schema.Array(Filter).check(Schema.isMinLength(1)),
  RuleName: Schema.String.annotate({ description: "The archive rule name" }),
}).annotate({
  description:
    "An Access Analyzer archive rule. Archive rules automatically archive new findings that meet the criteria you define when you create the rule.",
  identifier: "ArchiveRule",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
    }).check(Schema.isMaxCodePoints(255)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const Tags = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Tags",
    }),
  );

const AnalysisRuleCriteria = Schema.Struct({
  AccountIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of AWS account IDs to apply to the analysis rule criteria. The accounts cannot include the organization analyzer owner account. Account IDs can only be applied to the analysis rule criteria for organization-level analyzers.",
    }),
  ),
  ResourceTags: Schema.optionalKey(
    Schema.Array(Tags).annotate({
      description:
        "An array of key-value pairs to match for your resources. You can use the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.\n\nFor the tag key, you can specify a value that is 1 to 128 characters in length and cannot be prefixed with aws:.\n\nFor the tag value, you can specify a value that is 0 to 256 characters in length. If the specified tag value is 0 characters, the rule is applied to all principals with the specified tag key.",
    }),
  ),
}).annotate({
  description: "The criteria for an analysis rule for an analyzer.",
  identifier: "AnalysisRuleCriteria",
});

const UnusedAccessConfiguration = Schema.Struct({
  UnusedAccessAge: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The specified access age in days for which to generate findings for unused access. For example, if you specify 90 days, the analyzer will generate findings for IAM entities within the accounts of the selected organization for any access that hasn't been used in 90 or more days since the analyzer's last scan. You can choose a value between 1 and 365 days.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(365),
    ),
  ),
  AnalysisRule: Schema.optionalKey(
    Schema.Struct({
      Exclusions: Schema.optionalKey(
        Schema.Array(AnalysisRuleCriteria).annotate({
          description:
            "A list of rules for the analyzer containing criteria to exclude from analysis. Entities that meet the rule criteria will not generate findings.",
        }),
      ),
    }).annotate({
      description: "Contains information about rules for the analyzer.",
    }),
  ),
}).annotate({
  description: "The Configuration for Unused Access Analyzer",
  identifier: "UnusedAccessConfiguration",
});

const InternalAccessAnalysisRuleCriteria = Schema.Struct({
  AccountIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of AWS account IDs to apply to the internal access analysis rule criteria. Account IDs can only be applied to the analysis rule criteria for organization-level analyzers and cannot include the organization owner account.",
    }),
  ),
  ResourceArns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of resource ARNs to apply to the internal access analysis rule criteria. The analyzer will only generate findings for resources that match these ARNs.",
    }),
  ),
  ResourceTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of resource types to apply to the internal access analysis rule criteria. The analyzer will only generate findings for resources of these types.",
    }),
  ),
}).annotate({
  description:
    "The criteria for an analysis rule for an internal access analyzer.",
  identifier: "InternalAccessAnalysisRuleCriteria",
});

const InternalAccessConfiguration = Schema.Struct({
  InternalAccessAnalysisRule: Schema.optionalKey(
    Schema.Struct({
      Inclusions: Schema.optionalKey(
        Schema.Array(InternalAccessAnalysisRuleCriteria).annotate({
          description:
            "A list of rules for the internal access analyzer containing criteria to include in analysis. Only resources that meet the rule criteria will generate findings.",
        }),
      ),
    }).annotate({
      description:
        "Contains information about analysis rules for the internal access analyzer. Analysis rules determine which entities will generate findings based on the criteria you define when you create the rule.",
    }),
  ),
}).annotate({
  description:
    "Specifies the configuration of an internal access analyzer for an AWS organization or account. This configuration determines how the analyzer evaluates internal access within your AWS environment.",
  identifier: "InternalAccessConfiguration",
});

const ResourceInputProperties = Schema.Struct({
  AnalyzerName: Schema.optionalKey(
    Schema.String.annotate({ description: "Analyzer name" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
    ),
  ),
  ArchiveRules: Schema.optionalKey(Schema.Array(ArchiveRule)),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  Type: Schema.String.annotate({
    description:
      "The type of the analyzer, must be one of ACCOUNT, ORGANIZATION, ACCOUNT_INTERNAL_ACCESS, ORGANIZATION_INTERNAL_ACCESS, ACCOUNT_UNUSED_ACCESS and ORGANIZATION_UNUSED_ACCESS",
  }).check(Schema.isMaxCodePoints(1024)),
  AnalyzerConfiguration: Schema.optionalKey(
    Schema.Struct({
      UnusedAccessConfiguration: Schema.optionalKey(UnusedAccessConfiguration),
      InternalAccessConfiguration: Schema.optionalKey(
        InternalAccessConfiguration,
      ),
    }).annotate({ description: "The configuration for the analyzer" }),
  ),
});

export type AWSAnalyzerProps = typeof AWSAnalyzerPropsSchema.Type;

export const AWSAnalyzerResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "accessanalyzer",
  resource: "analyzer",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AnalyzerName"], ["Type"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSAnalyzerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAnalyzerResourceSchema,
);

export type AWSAnalyzerOutputs = typeof AWSAnalyzerOutputsSchema.Type;

export const AWSAnalyzerOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name (ARN) of the analyzer",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1600),
      resourcePattern_1,
    ),
  ),
});

export type AWSAnalyzerRequest = typeof AWSAnalyzerRequestSchema.Type;

export const AWSAnalyzerRequestSchema = ResourceInputProperties;

/**
 * The AWSAnalyzerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAnalyzerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("accessanalyzer"),
  resource: Schema.tag("analyzer"),
});

/**
 * The AWSAnalyzerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAnalyzerResource<
  Props = AWSAnalyzerProps,
> extends ResourceDeclaration<
  typeof AWSAnalyzerResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAnalyzerOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAnalyzerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAnalyzerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAnalyzerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAnalyzerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAnalyzerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAnalyzerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAnalyzerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAnalyzerResource(fields);
}

/**
 * The AWSAnalyzer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAnalyzer = Effect.fn("AWSAnalyzer")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAnalyzerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAnalyzerPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAnalyzerResourceTypeSchema,
    {
      propsSchema: AWSAnalyzerPropsSchema,
      requestSchema: AWSAnalyzerRequestSchema,
      outputsSchema: AWSAnalyzerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAnalyzerResource = createAWSAnalyzerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

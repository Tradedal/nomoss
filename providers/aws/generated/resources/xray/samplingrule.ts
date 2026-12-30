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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".{1,}", "u"));

const RuleARN = Schema.String.annotate({
  description:
    "The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.",
  identifier: "RuleARN",
});

const RuleName = Schema.String.annotate({
  description:
    "The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(32).annotate({
    expected: "a string with at most 32 code points",
    identifier: "RuleName",
  }),
);

const SamplingRateBoost = Schema.Struct({
  MaxRate: Schema.Number.annotate({
    description:
      "The maximum sampling rate X-Ray will apply when it detects anomalies. X-Ray determines the appropriate rate between your baseline and the maximum, depending on anomaly activity.",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ),
  CooldownWindowMinutes: Schema.Number.annotate({
    description:
      "Time window (in minutes) in which only one sampling rate boost can be triggered. After a boost occurs, no further boosts are allowed until the next window.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
}).annotate({ identifier: "SamplingRateBoost" });

const SamplingRule = Schema.Struct({
  Attributes: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({ description: "Matches attributes derived from the request." }),
  ),
  FixedRate: Schema.Number.annotate({
    description:
      "The percentage of matching requests to instrument, after the reservoir is exhausted.",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ),
  Host: Schema.String.annotate({
    description: "Matches the hostname from a request URL.",
  }).check(Schema.isMaxCodePoints(64)),
  HTTPMethod: Schema.String.annotate({
    description: "Matches the HTTP method from a request URL.",
  }).check(Schema.isMaxCodePoints(10)),
  Priority: Schema.Number.annotate({
    description: "The priority of the sampling rule.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(9999),
  ),
  ReservoirSize: Schema.Number.annotate({
    description:
      "A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ResourceARN: Schema.String.annotate({
    description:
      "Matches the ARN of the AWS resource on which the service runs.",
  }).check(Schema.isMaxCodePoints(500)),
  RuleARN: Schema.optionalKey(RuleARN),
  RuleName: Schema.optionalKey(RuleName),
  ServiceName: Schema.String.annotate({
    description:
      "Matches the name that the service uses to identify itself in segments.",
  }).check(Schema.isMaxCodePoints(64)),
  ServiceType: Schema.String.annotate({
    description:
      "Matches the origin that the service uses to identify its type in segments.",
  }).check(Schema.isMaxCodePoints(64)),
  URLPath: Schema.String.annotate({
    description: "Matches the path from a request URL.",
  }).check(Schema.isMaxCodePoints(128)),
  Version: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The version of the sampling rule format (1)",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  SamplingRateBoost: Schema.optionalKey(SamplingRateBoost),
}).annotate({ identifier: "SamplingRule" });

const SamplingRuleRecord = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "When the rule was created, in Unix time seconds.",
    }),
  ),
  ModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "When the rule was modified, in Unix time seconds.",
    }),
  ),
  SamplingRule: Schema.optionalKey(SamplingRule),
}).annotate({ identifier: "SamplingRuleRecord" });

const SamplingRuleUpdate = Schema.Struct({
  Attributes: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({ description: "Matches attributes derived from the request." }),
  ),
  FixedRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The percentage of matching requests to instrument, after the reservoir is exhausted.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  Host: Schema.optionalKey(
    Schema.String.annotate({
      description: "Matches the hostname from a request URL.",
    }).check(Schema.isMaxCodePoints(64)),
  ),
  HTTPMethod: Schema.optionalKey(
    Schema.String.annotate({
      description: "Matches the HTTP method from a request URL.",
    }).check(Schema.isMaxCodePoints(10)),
  ),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The priority of the sampling rule.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(9999),
    ),
  ),
  ReservoirSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  ResourceARN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Matches the ARN of the AWS resource on which the service runs.",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  RuleARN: Schema.optionalKey(RuleARN),
  RuleName: Schema.optionalKey(RuleName),
  ServiceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Matches the name that the service uses to identify itself in segments.",
    }).check(Schema.isMaxCodePoints(64)),
  ),
  ServiceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Matches the origin that the service uses to identify its type in segments.",
    }).check(Schema.isMaxCodePoints(64)),
  ),
  URLPath: Schema.optionalKey(
    Schema.String.annotate({
      description: "Matches the path from a request URL.",
    }).check(Schema.isMaxCodePoints(128)),
  ),
  SamplingRateBoost: Schema.optionalKey(SamplingRateBoost),
}).annotate({ identifier: "SamplingRuleUpdate" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key name of the tag." }),
  Value: Schema.String.annotate({ description: "The value for the tag." }),
}).annotate({ identifier: "Tag" });

const Tags = Schema.Array(Tag).annotate({
  description: "An array of key-value pairs to apply to this resource.",
  identifier: "Tags",
});

const SamplingRule_1 = Schema.Struct({
  Attributes: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "Matches attributes derived from the request." }),
  ),
  FixedRate: Schema.Number.annotate({
    description:
      "The percentage of matching requests to instrument, after the reservoir is exhausted.",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ),
  Host: Schema.String.annotate({
    description: "Matches the hostname from a request URL.",
  }).check(Schema.isMaxCodePoints(64)),
  HTTPMethod: Schema.String.annotate({
    description: "Matches the HTTP method from a request URL.",
  }).check(Schema.isMaxCodePoints(10)),
  Priority: Schema.Number.annotate({
    description: "The priority of the sampling rule.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(9999),
  ),
  ReservoirSize: Schema.Number.annotate({
    description:
      "A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ResourceARN: Schema.String.annotate({
    description:
      "Matches the ARN of the AWS resource on which the service runs.",
  }).check(Schema.isMaxCodePoints(500)),
  RuleARN: Schema.optionalKey(RuleARN),
  RuleName: Schema.optionalKey(RuleName),
  ServiceName: Schema.String.annotate({
    description:
      "Matches the name that the service uses to identify itself in segments.",
  }).check(Schema.isMaxCodePoints(64)),
  ServiceType: Schema.String.annotate({
    description:
      "Matches the origin that the service uses to identify its type in segments.",
  }).check(Schema.isMaxCodePoints(64)),
  URLPath: Schema.String.annotate({
    description: "Matches the path from a request URL.",
  }).check(Schema.isMaxCodePoints(128)),
  Version: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The version of the sampling rule format (1)",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  SamplingRateBoost: Schema.optionalKey(SamplingRateBoost),
}).annotate({ identifier: "SamplingRule_1" });

const SamplingRuleRecord_1 = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "When the rule was created, in Unix time seconds.",
    }),
  ),
  ModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "When the rule was modified, in Unix time seconds.",
    }),
  ),
  SamplingRule: Schema.optionalKey(SamplingRule_1),
}).annotate({ identifier: "SamplingRuleRecord_1" });

const SamplingRuleUpdate_1 = Schema.Struct({
  Attributes: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "Matches attributes derived from the request." }),
  ),
  FixedRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The percentage of matching requests to instrument, after the reservoir is exhausted.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  Host: Schema.optionalKey(
    Schema.String.annotate({
      description: "Matches the hostname from a request URL.",
    }).check(Schema.isMaxCodePoints(64)),
  ),
  HTTPMethod: Schema.optionalKey(
    Schema.String.annotate({
      description: "Matches the HTTP method from a request URL.",
    }).check(Schema.isMaxCodePoints(10)),
  ),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The priority of the sampling rule.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(9999),
    ),
  ),
  ReservoirSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  ResourceARN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Matches the ARN of the AWS resource on which the service runs.",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  RuleARN: Schema.optionalKey(RuleARN),
  RuleName: Schema.optionalKey(RuleName),
  ServiceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Matches the name that the service uses to identify itself in segments.",
    }).check(Schema.isMaxCodePoints(64)),
  ),
  ServiceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Matches the origin that the service uses to identify its type in segments.",
    }).check(Schema.isMaxCodePoints(64)),
  ),
  URLPath: Schema.optionalKey(
    Schema.String.annotate({
      description: "Matches the path from a request URL.",
    }).check(Schema.isMaxCodePoints(128)),
  ),
  SamplingRateBoost: Schema.optionalKey(SamplingRateBoost),
}).annotate({ identifier: "SamplingRuleUpdate_1" });

export type AWSSamplingRuleProps = typeof AWSSamplingRulePropsSchema.Type;

export const AWSSamplingRuleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "xray",
    resource: "samplingrule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SamplingRule", "Version"]],
    },
    primaryIdentifier: ["/properties/RuleARN"],
  });

export const AWSSamplingRulePropsSchema = annotateResourceSchema(
  Schema.Struct({
    SamplingRule: Schema.optionalKey(SamplingRule),
    SamplingRuleRecord: Schema.optionalKey(SamplingRuleRecord),
    SamplingRuleUpdate: Schema.optionalKey(SamplingRuleUpdate),
    RuleName: Schema.optionalKey(RuleName),
    Tags: Schema.optionalKey(Tags),
  }),
  AWSSamplingRuleResourceSchema,
);

export type AWSSamplingRuleOutputs = typeof AWSSamplingRuleOutputsSchema.Type;

export const AWSSamplingRuleOutputsSchema = Schema.Struct({
  RuleARN: Schema.optionalKey(RuleARN),
});

export type AWSSamplingRuleRequest = typeof AWSSamplingRuleRequestSchema.Type;

export const AWSSamplingRuleRequestSchema = Schema.Struct({
  SamplingRule: Schema.optionalKey(SamplingRule_1),
  SamplingRuleRecord: Schema.optionalKey(SamplingRuleRecord_1),
  SamplingRuleUpdate: Schema.optionalKey(SamplingRuleUpdate_1),
  RuleName: Schema.optionalKey(RuleName),
  Tags: Schema.optionalKey(Tags),
});

/**
 * The AWSSamplingRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSamplingRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("xray"),
  resource: Schema.tag("samplingrule"),
});

/**
 * The AWSSamplingRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSamplingRuleResource<
  Props = AWSSamplingRuleProps,
> extends ResourceDeclaration<
  typeof AWSSamplingRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The RuleARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RuleARN() {
    return this.readOutput(
      "RuleARN",
      Schema.requiredKey(AWSSamplingRuleOutputsSchema.fields.RuleARN),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSamplingRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSamplingRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSamplingRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSamplingRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSamplingRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSamplingRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSamplingRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSamplingRuleResource(fields);
}

/**
 * The AWSSamplingRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSamplingRule = Effect.fn("AWSSamplingRule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSamplingRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSamplingRulePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSamplingRuleResourceTypeSchema,
    {
      propsSchema: AWSSamplingRulePropsSchema,
      requestSchema: AWSSamplingRuleRequestSchema,
      outputsSchema: AWSSamplingRuleOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSamplingRuleResource = createAWSSamplingRuleDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

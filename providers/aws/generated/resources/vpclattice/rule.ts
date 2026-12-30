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
    "^((tg-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:targetgroup\\/tg-[0-9a-z]{17}))$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^\\/[a-zA-Z0-9@:%_+.~#?&\\/=-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^((listener-[0-9a-z]{17})|(arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:service\\/svc-[0-9a-z]{17}\\/listener\\/listener-[0-9a-z]{17}))$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!rule-)(?![-])(?!.*[-]$)(?!.*[-]{2})[a-z0-9-]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^((svc-[0-9a-z]{17})|(arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:service\\/svc-[0-9a-z]{17}))$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:service\\/svc-[0-9a-z]{17}\\/listener\\/listener-[0-9a-z]{17}\\/rule\\/((rule-[0-9a-z]{17})|(default))$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^((rule-[0-9a-z]{17})|(default))$", "u"),
);

const WeightedTargetGroup = Schema.Struct({
  TargetGroupIdentifier: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  Weight: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(999),
    ),
  ),
}).annotate({ identifier: "WeightedTargetGroup" });

const Forward = Schema.Struct({
  TargetGroups: Schema.Array(WeightedTargetGroup).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10),
  ),
}).annotate({ identifier: "Forward" });

const FixedResponse = Schema.Struct({
  StatusCode: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(100),
    Schema.isLessThanOrEqualTo(599),
  ),
}).annotate({ identifier: "FixedResponse" });

const Action = Schema.Struct({
  Forward: Schema.optionalKey(Forward),
  FixedResponse: Schema.optionalKey(FixedResponse),
}).annotate({ title: "Forward", identifier: "Action" });

const PathMatchType = Schema.Struct({
  Exact: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  Prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
}).annotate({ identifier: "PathMatchType" });

const PathMatch = Schema.Struct({
  Match: PathMatchType,
  CaseSensitive: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "PathMatch" });

const HeaderMatchType = Schema.Struct({
  Exact: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Prefix: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Contains: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
}).annotate({ identifier: "HeaderMatchType" });

const HeaderMatch = Schema.Struct({
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(40)),
  Match: HeaderMatchType,
  CaseSensitive: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "HeaderMatch" });

const HttpMatch = Schema.Struct({
  Method: Schema.optionalKey(
    Schema.Literals([
      "CONNECT",
      "DELETE",
      "GET",
      "HEAD",
      "OPTIONS",
      "POST",
      "PUT",
      "TRACE",
    ]),
  ),
  PathMatch: Schema.optionalKey(PathMatch),
  HeaderMatches: Schema.optionalKey(
    Schema.Array(HeaderMatch).check(Schema.isMaxLength(5)),
  ),
}).annotate({ identifier: "HttpMatch" });

const Match = Schema.Struct({ HttpMatch: HttpMatch }).annotate({
  title: "HttpMatch",
  identifier: "Match",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Action: Action,
  ListenerIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  Match: Match,
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(63),
      resourcePattern_4,
    ),
  ),
  Priority: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  ),
  ServiceIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
});

export type AWSRuleProps = typeof AWSRulePropsSchema.Type;

export const AWSRuleResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "vpclattice",
  resource: "rule",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ListenerIdentifier"], ["ServiceIdentifier"], ["Name"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSRulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRuleResourceSchema,
);

export type AWSRuleOutputs = typeof AWSRuleOutputsSchema.Type;

export const AWSRuleOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7),
      Schema.isMaxCodePoints(22),
      resourcePattern_7,
    ),
  ),
});

export type AWSRuleRequest = typeof AWSRuleRequestSchema.Type;

export const AWSRuleRequestSchema = ResourceInputProperties;

/**
 * The AWSRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("vpclattice"),
  resource: Schema.tag("rule"),
});

/**
 * The AWSRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRuleResource<Props = AWSRuleProps> extends ResourceDeclaration<
  typeof AWSRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRuleOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRuleOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRuleOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRuleDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRuleResource(fields);
}

/**
 * The AWSRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRule = Effect.fn("AWSRule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRulePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSRuleResourceTypeSchema, {
    propsSchema: AWSRulePropsSchema,
    requestSchema: AWSRuleRequestSchema,
    outputsSchema: AWSRuleOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSRuleResource = createAWSRuleDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

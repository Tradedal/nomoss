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
  new globalThis.RegExp(".{1,128}", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_\\-]{1,59}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:([a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]):[0-9]{12}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
    "u",
  ),
);

const ResourceInputAlternatives = Schema.Literals([
  "AnyLocation",
  "SameContinent",
  "SameCountry",
]).annotate({ description: "Data Location Constraint of the Policy." });

const ResourceInputAlternatives_1 = Schema.Literals([
  "MissionCritical",
  "Critical",
  "Important",
  "CoreServices",
  "NonCritical",
]).annotate({ description: "Resiliency Policy Tier." });

const FailurePolicy = Schema.Struct({
  RtoInSecs: Schema.Number.annotate({ description: "RTO in seconds." }).check(
    Schema.isInt(),
  ),
  RpoInSecs: Schema.Number.annotate({ description: "RPO in seconds." }).check(
    Schema.isInt(),
  ),
}).annotate({ description: "Failure Policy.", identifier: "FailurePolicy" });

const PolicyMap = Schema.Struct({
  AZ: FailurePolicy,
  Hardware: FailurePolicy,
  Software: FailurePolicy,
  Region: Schema.optionalKey(FailurePolicy),
}).annotate({ identifier: "PolicyMap" });

const TagValue = Schema.String.check(
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "TagValue",
  }),
);

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    TagValue,
    ResourceOutputSchema(TagValue).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "TagMap" });

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  TagValue,
).annotate({ identifier: "TagMap_1" });

export type AWSResiliencyPolicyProps =
  typeof AWSResiliencyPolicyPropsSchema.Type;

export const AWSResiliencyPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "resiliencehub",
    resource: "resiliencypolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/PolicyArn"],
  });

export const AWSResiliencyPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    PolicyName: Schema.String.annotate({
      description: "Name of Resiliency Policy.",
    }).check(resourcePattern_2),
    PolicyDescription: Schema.optionalKey(
      Schema.String.annotate({
        description: "Description of Resiliency Policy.",
      }).check(Schema.isMaxCodePoints(500)),
    ),
    DataLocationConstraint: Schema.optionalKey(ResourceInputAlternatives),
    Tier: ResourceInputAlternatives_1,
    Policy: PolicyMap,
    Tags: Schema.optionalKey(TagMap),
  }),
  AWSResiliencyPolicyResourceSchema,
);

export type AWSResiliencyPolicyOutputs =
  typeof AWSResiliencyPolicyOutputsSchema.Type;

export const AWSResiliencyPolicyOutputsSchema = Schema.Struct({
  PolicyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name (ARN) of the Resiliency Policy.",
    }).check(resourcePattern_3),
  ),
});

export type AWSResiliencyPolicyRequest =
  typeof AWSResiliencyPolicyRequestSchema.Type;

export const AWSResiliencyPolicyRequestSchema = Schema.Struct({
  PolicyName: Schema.String.annotate({
    description: "Name of Resiliency Policy.",
  }).check(resourcePattern_2),
  PolicyDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of Resiliency Policy.",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  DataLocationConstraint: Schema.optionalKey(ResourceInputAlternatives),
  Tier: ResourceInputAlternatives_1,
  Policy: PolicyMap,
  Tags: Schema.optionalKey(TagMap_1),
});

/**
 * The AWSResiliencyPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResiliencyPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("resiliencehub"),
  resource: Schema.tag("resiliencypolicy"),
});

/**
 * The AWSResiliencyPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResiliencyPolicyResource<
  Props = AWSResiliencyPolicyProps,
> extends ResourceDeclaration<
  typeof AWSResiliencyPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The PolicyArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyArn() {
    return this.readOutput(
      "PolicyArn",
      Schema.requiredKey(AWSResiliencyPolicyOutputsSchema.fields.PolicyArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResiliencyPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSResiliencyPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSResiliencyPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResiliencyPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResiliencyPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResiliencyPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResiliencyPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResiliencyPolicyResource(fields);
}

/**
 * The AWSResiliencyPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResiliencyPolicy = Effect.fn("AWSResiliencyPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSResiliencyPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSResiliencyPolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSResiliencyPolicyResourceTypeSchema,
      {
        propsSchema: AWSResiliencyPolicyPropsSchema,
        requestSchema: AWSResiliencyPolicyRequestSchema,
        outputsSchema: AWSResiliencyPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSResiliencyPolicyResource =
      createAWSResiliencyPolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  RuleName: Schema.String,
  RuleState: Schema.Literals(["ENABLED", "DISABLED"]),
  RuleBody: Schema.String,
  ApplyOnTransformedLogs: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
});

export type AWSInsightRuleProps = typeof AWSInsightRulePropsSchema.Type;

export const AWSInsightRuleResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "cloudwatch",
    resource: "insightrule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["RuleName"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  },
);

export const AWSInsightRulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSInsightRuleResourceSchema,
);

export type AWSInsightRuleOutputs = typeof AWSInsightRuleOutputsSchema.Type;

export const AWSInsightRuleOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSInsightRuleRequest = typeof AWSInsightRuleRequestSchema.Type;

export const AWSInsightRuleRequestSchema = ResourceInputProperties;

/**
 * The AWSInsightRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInsightRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudwatch"),
  resource: Schema.tag("insightrule"),
});

/**
 * The AWSInsightRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInsightRuleResource<
  Props = AWSInsightRuleProps,
> extends ResourceDeclaration<
  typeof AWSInsightRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSInsightRuleOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInsightRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSInsightRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSInsightRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInsightRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInsightRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInsightRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInsightRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInsightRuleResource(fields);
}

/**
 * The AWSInsightRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInsightRule = Effect.fn("AWSInsightRule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSInsightRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSInsightRulePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSInsightRuleResourceTypeSchema,
    {
      propsSchema: AWSInsightRulePropsSchema,
      requestSchema: AWSInsightRuleRequestSchema,
      outputsSchema: AWSInsightRuleOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSInsightRuleResource = createAWSInsightRuleDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

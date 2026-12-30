// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const DataQualityTargetTable = Schema.Struct({
  DatabaseName: Schema.optionalKey(Schema.String),
  TableName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DataQualityTargetTable" });

export type AWSDataQualityRulesetProps =
  typeof AWSDataQualityRulesetPropsSchema.Type;

export const AWSDataQualityRulesetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "glue",
    resource: "dataqualityruleset",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSDataQualityRulesetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Ruleset: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(Schema.String),
    TargetTable: Schema.optionalKey(DataQualityTargetTable),
    ClientToken: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    Name: Schema.optionalKey(Schema.String),
  }),
  AWSDataQualityRulesetResourceSchema,
);

export type AWSDataQualityRulesetOutputs =
  typeof AWSDataQualityRulesetOutputsSchema.Type;

export const AWSDataQualityRulesetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSDataQualityRulesetRequest =
  typeof AWSDataQualityRulesetRequestSchema.Type;

export const AWSDataQualityRulesetRequestSchema = Schema.Struct({
  Ruleset: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  TargetTable: Schema.optionalKey(DataQualityTargetTable),
  ClientToken: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
});

/**
 * The AWSDataQualityRulesetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataQualityRulesetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("dataqualityruleset"),
});

/**
 * The AWSDataQualityRulesetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataQualityRulesetResource<
  Props = AWSDataQualityRulesetProps,
> extends ResourceDeclaration<
  typeof AWSDataQualityRulesetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDataQualityRulesetOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDataQualityRulesetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSDataQualityRulesetOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDataQualityRulesetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataQualityRulesetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataQualityRulesetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataQualityRulesetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataQualityRulesetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataQualityRulesetResource(fields);
}

/**
 * The AWSDataQualityRuleset function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataQualityRuleset = Effect.fn("AWSDataQualityRuleset")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDataQualityRulesetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDataQualityRulesetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDataQualityRulesetResourceTypeSchema,
      {
        propsSchema: AWSDataQualityRulesetPropsSchema,
        requestSchema: AWSDataQualityRulesetRequestSchema,
        outputsSchema: AWSDataQualityRulesetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDataQualityRulesetResource =
      createAWSDataQualityRulesetDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

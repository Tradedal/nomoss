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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("\\w", "u"));

const CriterionAdditionalProperties = Schema.Struct({
  gt: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(Schema.isInt()),
  ),
  gte: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(Schema.isInt()),
  ),
  lt: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(Schema.isInt()),
  ),
  lte: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(Schema.isInt()),
  ),
  eq: Schema.optionalKey(Schema.Array(Schema.String)),
  neq: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "CriterionAdditionalProperties" });

const Criterion = Schema.Record(
  Schema.String.check(resourcePattern_1),
  CriterionAdditionalProperties,
).annotate({ description: "Map of filter criteria.", identifier: "Criterion" });

const FindingCriteria = Schema.Struct({
  Criterion: Schema.optionalKey(Criterion),
}).annotate({ identifier: "FindingCriteria" });

const FindingFilterAction = Schema.Literals(["ARCHIVE", "NOOP"]).annotate({
  identifier: "FindingFilterAction",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag's key." }),
  Value: Schema.String.annotate({ description: "The tag's value." }),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "Findings filter name" }),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "Findings filter description" }),
  ),
  FindingCriteria: FindingCriteria,
  Action: Schema.optionalKey(FindingFilterAction),
  Position: Schema.optionalKey(
    Schema.Number.annotate({ description: "Findings filter position." }).check(
      Schema.isInt(),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "A collection of tags associated with a resource",
    }),
  ),
});

export type AWSFindingsFilterProps = typeof AWSFindingsFilterPropsSchema.Type;

export const AWSFindingsFilterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "macie",
    resource: "findingsfilter",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSFindingsFilterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFindingsFilterResourceSchema,
);

export type AWSFindingsFilterOutputs =
  typeof AWSFindingsFilterOutputsSchema.Type;

export const AWSFindingsFilterOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "Findings filter ID." }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "Findings filter ARN." }),
  ),
});

export type AWSFindingsFilterRequest =
  typeof AWSFindingsFilterRequestSchema.Type;

export const AWSFindingsFilterRequestSchema = ResourceInputProperties;

/**
 * The AWSFindingsFilterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFindingsFilterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("macie"),
  resource: Schema.tag("findingsfilter"),
});

/**
 * The AWSFindingsFilterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFindingsFilterResource<
  Props = AWSFindingsFilterProps,
> extends ResourceDeclaration<
  typeof AWSFindingsFilterResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSFindingsFilterOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFindingsFilterOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFindingsFilterOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFindingsFilterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFindingsFilterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFindingsFilterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFindingsFilterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFindingsFilterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFindingsFilterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFindingsFilterResource(fields);
}

/**
 * The AWSFindingsFilter function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFindingsFilter = Effect.fn("AWSFindingsFilter")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSFindingsFilterProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSFindingsFilterPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSFindingsFilterResourceTypeSchema,
      {
        propsSchema: AWSFindingsFilterPropsSchema,
        requestSchema: AWSFindingsFilterRequestSchema,
        outputsSchema: AWSFindingsFilterOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSFindingsFilterResource =
      createAWSFindingsFilterDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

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
  new globalThis.RegExp("^(?!aws:).+", "u"),
);

const TagFilter = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "TagFilter" });

const Query = Schema.Struct({
  ResourceTypeFilters: Schema.optionalKey(Schema.Array(Schema.String)),
  StackIdentifier: Schema.optionalKey(Schema.String),
  TagFilters: Schema.optionalKey(Schema.Array(TagFilter)),
}).annotate({ identifier: "Query" });

const ResourceQuery = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.Literals(["TAG_FILTERS_1_0", "CLOUDFORMATION_STACK_1_0"]),
  ),
  Query: Schema.optionalKey(Query),
}).annotate({ identifier: "ResourceQuery" });

const Tag = Schema.Struct({
  Key: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });

const ConfigurationParameter = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "ConfigurationParameter" });

const ConfigurationItem = Schema.Struct({
  Type: Schema.optionalKey(Schema.String),
  Parameters: Schema.optionalKey(Schema.Array(ConfigurationParameter)),
}).annotate({ identifier: "ConfigurationItem" });

const Configuration = Schema.Array(ConfigurationItem).annotate({
  identifier: "Configuration",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the resource group",
  }).check(Schema.isMaxCodePoints(128)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the resource group",
    }).check(Schema.isMaxCodePoints(512)),
  ),
  ResourceQuery: Schema.optionalKey(ResourceQuery),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  Configuration: Schema.optionalKey(Configuration),
  Resources: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type AWSGroupProps = typeof AWSGroupPropsSchema.Type;

export const AWSGroupResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "resourcegroups",
  resource: "group",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGroupResourceSchema,
);

export type AWSGroupOutputs = typeof AWSGroupOutputsSchema.Type;

export const AWSGroupOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The Resource Group ARN." }),
  ),
  Name: Schema.String.annotate({
    description: "The name of the resource group",
  }).check(Schema.isMaxCodePoints(128)),
});

export type AWSGroupRequest = typeof AWSGroupRequestSchema.Type;

export const AWSGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("resourcegroups"),
  resource: Schema.tag("group"),
});

/**
 * The AWSGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGroupResource<
  Props = AWSGroupProps,
> extends ResourceDeclaration<typeof AWSGroupResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSGroupOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGroupOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGroupDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGroupResource(fields);
}

/**
 * The AWSGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGroup = Effect.fn("AWSGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSGroupPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSGroupResourceTypeSchema, {
    propsSchema: AWSGroupPropsSchema,
    requestSchema: AWSGroupRequestSchema,
    outputsSchema: AWSGroupOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSGroupResource = createAWSGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

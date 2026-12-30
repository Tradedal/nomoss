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
  new globalThis.RegExp("^\\S+( +\\S+)*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-z_]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[A-Z_]{1,64}$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const Element = Schema.String.annotate({
  description: "An element in a list.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^\\S+( +\\S+)*$",
    identifier: "Element",
  }),
);

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name of the list." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the list.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  VariableType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The variable type of the list.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_3,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags associated with this list." })
      .check(Schema.isMaxLength(200)),
  ),
  Elements: Schema.optionalKey(
    Schema.Array(Element)
      .annotate({ description: "The elements in this list." })
      .check(Schema.isMinLength(0), Schema.isMaxLength(100000)),
  ),
});

export type AWSListProps = typeof AWSListPropsSchema.Type;

export const AWSListResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "frauddetector",
  resource: "list",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSListPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSListResourceSchema,
);

export type AWSListOutputs = typeof AWSListOutputsSchema.Type;

export const AWSListOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The list ARN." }),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the list was created.",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time when the list was last updated.",
    }),
  ),
});

export type AWSListRequest = typeof AWSListRequestSchema.Type;

export const AWSListRequestSchema = ResourceInputProperties;

/**
 * The AWSListResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSListResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("frauddetector"),
  resource: Schema.tag("list"),
});

/**
 * The AWSListResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSListResource<Props = AWSListProps> extends ResourceDeclaration<
  typeof AWSListResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSListOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSListOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(AWSListOutputsSchema.fields.LastUpdatedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSListOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSListOutputsSchema.fields, name);
  }
}

/**
 * The createAWSListDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSListDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSListResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSListResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSListResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSListResource(fields);
}

/**
 * The AWSList function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSList = Effect.fn("AWSList")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSListProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSListPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSListResourceTypeSchema, {
    propsSchema: AWSListPropsSchema,
    requestSchema: AWSListRequestSchema,
    outputsSchema: AWSListOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSListResource = createAWSListDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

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
  new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[\\s\\S]*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^\\S+$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  QueryName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  QueryDescription: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_2),
  ),
  QueryExpression: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(4096),
    resourcePattern_2,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags for the stored query." })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSStoredQueryProps = typeof AWSStoredQueryPropsSchema.Type;

export const AWSStoredQueryResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "config",
    resource: "storedquery",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["QueryName"]],
    },
    primaryIdentifier: ["/properties/QueryName"],
  },
);

export const AWSStoredQueryPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSStoredQueryResourceSchema,
);

export type AWSStoredQueryOutputs = typeof AWSStoredQueryOutputsSchema.Type;

export const AWSStoredQueryOutputsSchema = Schema.Struct({
  QueryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(36),
      resourcePattern_3,
    ),
  ),
  QueryArn: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
  QueryName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
});

export type AWSStoredQueryRequest = typeof AWSStoredQueryRequestSchema.Type;

export const AWSStoredQueryRequestSchema = ResourceInputProperties;

/**
 * The AWSStoredQueryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStoredQueryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("config"),
  resource: Schema.tag("storedquery"),
});

/**
 * The AWSStoredQueryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStoredQueryResource<
  Props = AWSStoredQueryProps,
> extends ResourceDeclaration<
  typeof AWSStoredQueryResourceTypeSchema.Type,
  Props
> {
  /**
   * The QueryId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get QueryId() {
    return this.readOutput(
      "QueryId",
      Schema.requiredKey(AWSStoredQueryOutputsSchema.fields.QueryId),
    );
  }
  /**
   * The QueryArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get QueryArn() {
    return this.readOutput(
      "QueryArn",
      Schema.requiredKey(AWSStoredQueryOutputsSchema.fields.QueryArn),
    );
  }
  /**
   * The QueryName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get QueryName() {
    return this.readOutput(
      "QueryName",
      AWSStoredQueryOutputsSchema.fields.QueryName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStoredQueryOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSStoredQueryOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStoredQueryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStoredQueryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStoredQueryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStoredQueryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStoredQueryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStoredQueryResource(fields);
}

/**
 * The AWSStoredQuery function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStoredQuery = Effect.fn("AWSStoredQuery")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSStoredQueryProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSStoredQueryPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSStoredQueryResourceTypeSchema,
    {
      propsSchema: AWSStoredQueryPropsSchema,
      requestSchema: AWSStoredQueryRequestSchema,
      outputsSchema: AWSStoredQueryOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSStoredQueryResource = createAWSStoredQueryDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

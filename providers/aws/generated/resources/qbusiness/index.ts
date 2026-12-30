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
  new globalThis.RegExp("^[a-zA-Z0-9_][a-zA-Z0-9_-]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]{35}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\S]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
    "u",
  ),
);

const IndexCapacityConfiguration = Schema.Struct({
  Units: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
}).annotate({ identifier: "IndexCapacityConfiguration" });

const AttributeType = Schema.Literals([
  "STRING",
  "STRING_LIST",
  "NUMBER",
  "DATE",
]).annotate({ identifier: "AttributeType" });

const Status = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "Status",
});

const DocumentAttributeConfiguration = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(30),
      resourcePattern_1,
    ),
  ),
  Type: Schema.optionalKey(AttributeType),
  Search: Schema.optionalKey(Status),
}).annotate({ identifier: "DocumentAttributeConfiguration" });

const IndexType = Schema.Literals(["ENTERPRISE", "STARTER"]).annotate({
  identifier: "IndexType",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  ApplicationId: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_2,
  ),
  CapacityConfiguration: Schema.optionalKey(IndexCapacityConfiguration),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_3),
  ),
  DisplayName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1000),
    resourcePattern_4,
  ),
  DocumentAttributeConfigurations: Schema.optionalKey(
    Schema.Array(DocumentAttributeConfiguration).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(500),
    ),
  ),
  Type: Schema.optionalKey(IndexType),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

const TextDocumentStatistics = Schema.Struct({
  IndexedTextBytes: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
  IndexedTextDocumentCount: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({ identifier: "TextDocumentStatistics" });

const IndexStatistics = Schema.Struct({
  TextDocumentStatistics: Schema.optionalKey(TextDocumentStatistics),
}).annotate({ identifier: "IndexStatistics" });

const IndexStatus = Schema.Literals([
  "CREATING",
  "ACTIVE",
  "DELETING",
  "FAILED",
  "UPDATING",
]).annotate({ identifier: "IndexStatus" });

export type AWSIndexProps = typeof AWSIndexPropsSchema.Type;

export const AWSIndexResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "qbusiness",
  resource: "index",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApplicationId"], ["Type"]],
  },
  primaryIdentifier: ["/properties/ApplicationId", "/properties/IndexId"],
});

export const AWSIndexPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIndexResourceSchema,
);

export type AWSIndexOutputs = typeof AWSIndexOutputsSchema.Type;

export const AWSIndexOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  IndexArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1284), resourcePattern_5),
  ),
  IndexId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_2,
    ),
  ),
  IndexStatistics: Schema.optionalKey(IndexStatistics),
  Status: Schema.optionalKey(IndexStatus),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  ApplicationId: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_2,
  ),
});

export type AWSIndexRequest = typeof AWSIndexRequestSchema.Type;

export const AWSIndexRequestSchema = ResourceInputProperties;

/**
 * The AWSIndexResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIndexResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("qbusiness"),
  resource: Schema.tag("index"),
});

/**
 * The AWSIndexResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIndexResource<
  Props = AWSIndexProps,
> extends ResourceDeclaration<typeof AWSIndexResourceTypeSchema.Type, Props> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSIndexOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The IndexArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IndexArn() {
    return this.readOutput(
      "IndexArn",
      Schema.requiredKey(AWSIndexOutputsSchema.fields.IndexArn),
    );
  }
  /**
   * The IndexId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IndexId() {
    return this.readOutput(
      "IndexId",
      Schema.requiredKey(AWSIndexOutputsSchema.fields.IndexId),
    );
  }
  /**
   * The IndexStatistics getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IndexStatistics() {
    return this.readOutput(
      "IndexStatistics",
      Schema.requiredKey(AWSIndexOutputsSchema.fields.IndexStatistics),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSIndexOutputsSchema.fields.Status),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSIndexOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The ApplicationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationId() {
    return this.readOutput(
      "ApplicationId",
      AWSIndexOutputsSchema.fields.ApplicationId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIndexOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSIndexOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIndexDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIndexDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSIndexResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIndexResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIndexResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIndexResource(fields);
}

/**
 * The AWSIndex function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIndex = Effect.fn("AWSIndex")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIndexProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSIndexPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSIndexResourceTypeSchema, {
    propsSchema: AWSIndexPropsSchema,
    requestSchema: AWSIndexRequestSchema,
    outputsSchema: AWSIndexOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSIndexResource = createAWSIndexDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

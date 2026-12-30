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
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]{35}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
    "u",
  ),
);

const NativeIndexConfiguration = Schema.Struct({
  IndexId: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_1,
  ),
}).annotate({ identifier: "NativeIndexConfiguration" });

const KendraIndexConfiguration = Schema.Struct({
  IndexId: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_1,
  ),
}).annotate({ identifier: "KendraIndexConfiguration" });

const RetrieverConfiguration = Schema.Union(
  [
    Schema.Struct({
      NativeIndexConfiguration: NativeIndexConfiguration,
    }).annotate({ title: "NativeIndexConfiguration" }),
    Schema.Struct({
      KendraIndexConfiguration: KendraIndexConfiguration,
    }).annotate({ title: "KendraIndexConfiguration" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "RetrieverConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const RetrieverType = Schema.Literals([
  "NATIVE_INDEX",
  "KENDRA_INDEX",
]).annotate({ identifier: "RetrieverType" });

const ResourceInputProperties = Schema.Struct({
  ApplicationId: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_1,
  ),
  Configuration: RetrieverConfiguration,
  DisplayName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1000),
    resourcePattern_2,
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1284), resourcePattern_3),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
  Type: RetrieverType,
});

const RetrieverStatus = Schema.Literals([
  "CREATING",
  "ACTIVE",
  "FAILED",
]).annotate({ identifier: "RetrieverStatus" });

export type AWSRetrieverProps = typeof AWSRetrieverPropsSchema.Type;

export const AWSRetrieverResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "qbusiness",
  resource: "retriever",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApplicationId"], ["Type"]],
  },
  primaryIdentifier: ["/properties/ApplicationId", "/properties/RetrieverId"],
});

export const AWSRetrieverPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRetrieverResourceSchema,
);

export type AWSRetrieverOutputs = typeof AWSRetrieverOutputsSchema.Type;

export const AWSRetrieverOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  RetrieverArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1284), resourcePattern_3),
  ),
  RetrieverId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_1,
    ),
  ),
  Status: Schema.optionalKey(RetrieverStatus),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  ApplicationId: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_1,
  ),
});

export type AWSRetrieverRequest = typeof AWSRetrieverRequestSchema.Type;

export const AWSRetrieverRequestSchema = ResourceInputProperties;

/**
 * The AWSRetrieverResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRetrieverResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("qbusiness"),
  resource: Schema.tag("retriever"),
});

/**
 * The AWSRetrieverResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRetrieverResource<
  Props = AWSRetrieverProps,
> extends ResourceDeclaration<
  typeof AWSRetrieverResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSRetrieverOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The RetrieverArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RetrieverArn() {
    return this.readOutput(
      "RetrieverArn",
      Schema.requiredKey(AWSRetrieverOutputsSchema.fields.RetrieverArn),
    );
  }
  /**
   * The RetrieverId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RetrieverId() {
    return this.readOutput(
      "RetrieverId",
      Schema.requiredKey(AWSRetrieverOutputsSchema.fields.RetrieverId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSRetrieverOutputsSchema.fields.Status),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSRetrieverOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The ApplicationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationId() {
    return this.readOutput(
      "ApplicationId",
      AWSRetrieverOutputsSchema.fields.ApplicationId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRetrieverOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRetrieverOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRetrieverDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRetrieverDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRetrieverResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRetrieverResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRetrieverResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRetrieverResource(fields);
}

/**
 * The AWSRetriever function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRetriever = Effect.fn("AWSRetriever")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRetrieverProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRetrieverPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRetrieverResourceTypeSchema,
    {
      propsSchema: AWSRetrieverPropsSchema,
      requestSchema: AWSRetrieverRequestSchema,
      outputsSchema: AWSRetrieverOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRetrieverResource = createAWSRetrieverDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

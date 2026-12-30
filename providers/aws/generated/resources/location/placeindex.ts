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
  new globalThis.RegExp("^[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9 _=@:.+-/]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[-._\\w]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^([0-2]\\d{3})-(0[0-9]|1[0-2])-([0-2]\\d|3[01])T([01]\\d|2[0-4]):([0-5]\\d):([0-6]\\d)((\\.\\d{3})?)Z$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^/].*)?$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn(:[a-z0-9]+([.-][a-z0-9]+)*):geo(:([a-z0-9]+([.-][a-z0-9]+)*))(:[0-9]+):((\\*)|([-a-z]+[/][*-._\\w]+))$",
    "u",
  ),
);

const IntendedUse = Schema.Literals(["SingleUse", "Storage"]).annotate({
  identifier: "IntendedUse",
});

const DataSourceConfiguration = Schema.Struct({
  IntendedUse: Schema.optionalKey(IntendedUse),
}).annotate({ identifier: "DataSourceConfiguration" });

const PricingPlan = Schema.Literal("RequestBasedUsage").annotate({
  identifier: "PricingPlan",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DataSource: Schema.String,
  DataSourceConfiguration: Schema.optionalKey(DataSourceConfiguration),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000)),
  ),
  IndexName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_3,
  ),
  PricingPlan: Schema.optionalKey(PricingPlan),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

const Iso8601UTC = Schema.String.annotate({
  description:
    "The datetime value in ISO 8601 format. The timezone is always UTC. (YYYY-MM-DDThh:mm:ss.sssZ)",
}).check(
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^([0-2]\\d{3})-(0[0-9]|1[0-2])-([0-2]\\d|3[01])T([01]\\d|2[0-4]):([0-5]\\d):([0-6]\\d)((\\.\\d{3})?)Z$",
    identifier: "iso8601UTC",
  }),
);

export type AWSPlaceIndexProps = typeof AWSPlaceIndexPropsSchema.Type;

export const AWSPlaceIndexResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "location",
  resource: "placeindex",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DataSource"], ["IndexName"]],
  },
  primaryIdentifier: ["/properties/IndexName"],
});

export const AWSPlaceIndexPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPlaceIndexResourceSchema,
);

export type AWSPlaceIndexOutputs = typeof AWSPlaceIndexOutputsSchema.Type;

export const AWSPlaceIndexOutputsSchema = Schema.Struct({
  CreateTime: Schema.optionalKey(Iso8601UTC),
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1600), resourcePattern_5),
  ),
  IndexArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1600), resourcePattern_6),
  ),
  UpdateTime: Schema.optionalKey(Iso8601UTC),
  IndexName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_3,
  ),
});

export type AWSPlaceIndexRequest = typeof AWSPlaceIndexRequestSchema.Type;

export const AWSPlaceIndexRequestSchema = ResourceInputProperties;

/**
 * The AWSPlaceIndexResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPlaceIndexResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("location"),
  resource: Schema.tag("placeindex"),
});

/**
 * The AWSPlaceIndexResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPlaceIndexResource<
  Props = AWSPlaceIndexProps,
> extends ResourceDeclaration<
  typeof AWSPlaceIndexResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreateTime() {
    return this.readOutput(
      "CreateTime",
      Schema.requiredKey(AWSPlaceIndexOutputsSchema.fields.CreateTime),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPlaceIndexOutputsSchema.fields.Arn),
    );
  }
  /**
   * The IndexArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IndexArn() {
    return this.readOutput(
      "IndexArn",
      Schema.requiredKey(AWSPlaceIndexOutputsSchema.fields.IndexArn),
    );
  }
  /**
   * The UpdateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateTime() {
    return this.readOutput(
      "UpdateTime",
      Schema.requiredKey(AWSPlaceIndexOutputsSchema.fields.UpdateTime),
    );
  }
  /**
   * The IndexName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IndexName() {
    return this.readOutput(
      "IndexName",
      AWSPlaceIndexOutputsSchema.fields.IndexName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPlaceIndexOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPlaceIndexOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPlaceIndexDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPlaceIndexDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPlaceIndexResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPlaceIndexResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPlaceIndexResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPlaceIndexResource(fields);
}

/**
 * The AWSPlaceIndex function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPlaceIndex = Effect.fn("AWSPlaceIndex")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPlaceIndexProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPlaceIndexPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPlaceIndexResourceTypeSchema,
    {
      propsSchema: AWSPlaceIndexPropsSchema,
      requestSchema: AWSPlaceIndexRequestSchema,
      outputsSchema: AWSPlaceIndexOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPlaceIndexResource = createAWSPlaceIndexDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

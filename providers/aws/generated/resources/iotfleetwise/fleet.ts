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
  new globalThis.RegExp("^[^\\u0000-\\u001F\\u007F]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9:_-]+$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
  Id: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_2,
  ),
  SignalCatalogArn: Schema.String,
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
});

export type AWSFleetProps = typeof AWSFleetPropsSchema.Type;

export const AWSFleetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iotfleetwise",
  resource: "fleet",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Id"], ["SignalCatalogArn"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSFleetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFleetResourceSchema,
);

export type AWSFleetOutputs = typeof AWSFleetOutputsSchema.Type;

export const AWSFleetOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  LastModificationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Id: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_2,
  ),
});

export type AWSFleetRequest = typeof AWSFleetRequestSchema.Type;

export const AWSFleetRequestSchema = ResourceInputProperties;

/**
 * The AWSFleetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFleetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotfleetwise"),
  resource: Schema.tag("fleet"),
});

/**
 * The AWSFleetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFleetResource<
  Props = AWSFleetProps,
> extends ResourceDeclaration<typeof AWSFleetResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFleetOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSFleetOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastModificationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModificationTime() {
    return this.readOutput(
      "LastModificationTime",
      Schema.requiredKey(AWSFleetOutputsSchema.fields.LastModificationTime),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput("Id", AWSFleetOutputsSchema.fields.Id);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFleetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFleetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFleetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFleetDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSFleetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFleetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFleetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFleetResource(fields);
}

/**
 * The AWSFleet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFleet = Effect.fn("AWSFleet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFleetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFleetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSFleetResourceTypeSchema, {
    propsSchema: AWSFleetPropsSchema,
    requestSchema: AWSFleetRequestSchema,
    outputsSchema: AWSFleetOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSFleetResource = createAWSFleetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

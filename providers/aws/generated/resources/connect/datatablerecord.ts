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
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const AttributeId = Schema.String.annotate({ description: "" }).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "AttributeId",
  }),
);

const Value = Schema.Struct({
  AttributeId: Schema.optionalKey(AttributeId),
  AttributeValue: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
}).annotate({ description: "", identifier: "Value" });

const ResourceInputProperties = Schema.Struct({
  InstanceArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_1,
    ),
  ),
  DataTableArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
    ),
  ),
  DataTableRecord: Schema.optionalKey(
    Schema.Struct({
      PrimaryValues: Schema.optionalKey(
        Schema.Array(Value).annotate({ description: "" }),
      ),
      Values: Schema.Array(Value).annotate({ description: "" }),
    }).annotate({ description: "" }),
  ),
});

export type AWSDataTableRecordProps = typeof AWSDataTableRecordPropsSchema.Type;

export const AWSDataTableRecordResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "datatablerecord",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InstanceArn"], ["DataTableArn"]],
    },
    primaryIdentifier: [
      "/properties/InstanceArn",
      "/properties/DataTableArn",
      "/properties/RecordId",
    ],
  });

export const AWSDataTableRecordPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDataTableRecordResourceSchema,
);

export type AWSDataTableRecordOutputs =
  typeof AWSDataTableRecordOutputsSchema.Type;

export const AWSDataTableRecordOutputsSchema = Schema.Struct({
  RecordId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
    ),
  ),
  InstanceArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_1,
    ),
  ),
  DataTableArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
    ),
  ),
});

export type AWSDataTableRecordRequest =
  typeof AWSDataTableRecordRequestSchema.Type;

export const AWSDataTableRecordRequestSchema = ResourceInputProperties;

/**
 * The AWSDataTableRecordResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataTableRecordResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("datatablerecord"),
});

/**
 * The AWSDataTableRecordResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataTableRecordResource<
  Props = AWSDataTableRecordProps,
> extends ResourceDeclaration<
  typeof AWSDataTableRecordResourceTypeSchema.Type,
  Props
> {
  /**
   * The RecordId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RecordId() {
    return this.readOutput(
      "RecordId",
      Schema.requiredKey(AWSDataTableRecordOutputsSchema.fields.RecordId),
    );
  }
  /**
   * The InstanceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceArn() {
    return this.readOutput(
      "InstanceArn",
      Schema.requiredKey(AWSDataTableRecordOutputsSchema.fields.InstanceArn),
    );
  }
  /**
   * The DataTableArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataTableArn() {
    return this.readOutput(
      "DataTableArn",
      Schema.requiredKey(AWSDataTableRecordOutputsSchema.fields.DataTableArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDataTableRecordOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDataTableRecordOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDataTableRecordDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataTableRecordDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataTableRecordResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataTableRecordResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataTableRecordResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataTableRecordResource(fields);
}

/**
 * The AWSDataTableRecord function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataTableRecord = Effect.fn("AWSDataTableRecord")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDataTableRecordProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDataTableRecordPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDataTableRecordResourceTypeSchema,
      {
        propsSchema: AWSDataTableRecordPropsSchema,
        requestSchema: AWSDataTableRecordRequestSchema,
        outputsSchema: AWSDataTableRecordOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDataTableRecordResource =
      createAWSDataTableRecordDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

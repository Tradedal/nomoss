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
  new globalThis.RegExp("^[\\P{C}\\r\\n\t]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}\\-_.:=@'|]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[a-z]{2}(-[a-z]+){1,2}(-[0-9])?", "u"),
);

const Description = Schema.String.annotate({ description: "" }).check(
  Schema.isMaxCodePoints(250),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[\\P{C}\\r\\n\t]+$",
    identifier: "Description",
  }),
);

const LengthBoundary = Schema.Number.annotate({ description: "" }).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThan(1000).annotate({
    expected: "a value less than 1000",
    identifier: "LengthBoundary",
  }),
);

const ValueBoundary = Schema.Number.annotate({ description: "" }).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThan(100).annotate({
    expected: "a value less than 100",
    identifier: "ValueBoundary",
  }),
);

const ResourceInputProperties = Schema.Struct({
  InstanceArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_2,
    ),
  ),
  DataTableArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  ValueType: Schema.optionalKey(
    Schema.Literals([
      "TEXT",
      "NUMBER",
      "BOOLEAN",
      "TEXT_LIST",
      "NUMBER_LIST",
    ]).annotate({ description: "" }),
  ),
  Description: Schema.optionalKey(Description),
  Primary: Schema.optionalKey(Schema.Boolean.annotate({ description: "" })),
  Validation: Schema.optionalKey(
    Schema.Struct({
      MinLength: Schema.optionalKey(LengthBoundary),
      MaxLength: Schema.optionalKey(LengthBoundary),
      MinValues: Schema.optionalKey(ValueBoundary),
      MaxValues: Schema.optionalKey(ValueBoundary),
      Minimum: Schema.optionalKey(
        Schema.Number.annotate({ description: "" }).check(Schema.isFinite()),
      ),
      Maximum: Schema.optionalKey(
        Schema.Number.annotate({ description: "" }).check(Schema.isFinite()),
      ),
      ExclusiveMinimum: Schema.optionalKey(
        Schema.Number.annotate({ description: "" }).check(Schema.isFinite()),
      ),
      ExclusiveMaximum: Schema.optionalKey(
        Schema.Number.annotate({ description: "" }).check(Schema.isFinite()),
      ),
      MultipleOf: Schema.optionalKey(
        Schema.Number.annotate({ description: "" }).check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0),
        ),
      ),
      Enum: Schema.optionalKey(
        Schema.Struct({
          Strict: Schema.optionalKey(
            Schema.Boolean.annotate({ description: "" }),
          ),
          Values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: "" }),
          ),
        }).annotate({ description: "" }),
      ),
    }).annotate({ description: "" }),
  ),
});

const AttributeId = Schema.String.annotate({ description: "" }).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "AttributeId",
  }),
);

export type AWSDataTableAttributeProps =
  typeof AWSDataTableAttributePropsSchema.Type;

export const AWSDataTableAttributeResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "datatableattribute",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InstanceArn"], ["DataTableArn"]],
    },
    primaryIdentifier: [
      "/properties/InstanceArn",
      "/properties/DataTableArn",
      "/properties/AttributeId",
    ],
  });

export const AWSDataTableAttributePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDataTableAttributeResourceSchema,
);

export type AWSDataTableAttributeOutputs =
  typeof AWSDataTableAttributeOutputsSchema.Type;

export const AWSDataTableAttributeOutputsSchema = Schema.Struct({
  AttributeId: Schema.optionalKey(AttributeId),
  LockVersion: Schema.optionalKey(
    Schema.Struct({
      DataTable: Schema.optionalKey(
        Schema.String.annotate({ description: "" }),
      ),
      Attribute: Schema.optionalKey(
        Schema.String.annotate({ description: "" }),
      ),
    }).annotate({ description: "" }),
  ),
  LastModifiedRegion: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(resourcePattern_4),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(Schema.isFinite()),
  ),
  InstanceArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_2,
    ),
  ),
  DataTableArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
    ),
  ),
});

export type AWSDataTableAttributeRequest =
  typeof AWSDataTableAttributeRequestSchema.Type;

export const AWSDataTableAttributeRequestSchema = ResourceInputProperties;

/**
 * The AWSDataTableAttributeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataTableAttributeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("datatableattribute"),
});

/**
 * The AWSDataTableAttributeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataTableAttributeResource<
  Props = AWSDataTableAttributeProps,
> extends ResourceDeclaration<
  typeof AWSDataTableAttributeResourceTypeSchema.Type,
  Props
> {
  /**
   * The AttributeId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AttributeId() {
    return this.readOutput(
      "AttributeId",
      Schema.requiredKey(AWSDataTableAttributeOutputsSchema.fields.AttributeId),
    );
  }
  /**
   * The LockVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LockVersion() {
    return this.readOutput(
      "LockVersion",
      Schema.requiredKey(AWSDataTableAttributeOutputsSchema.fields.LockVersion),
    );
  }
  /**
   * The LastModifiedRegion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedRegion() {
    return this.readOutput(
      "LastModifiedRegion",
      Schema.requiredKey(
        AWSDataTableAttributeOutputsSchema.fields.LastModifiedRegion,
      ),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(
        AWSDataTableAttributeOutputsSchema.fields.LastModifiedTime,
      ),
    );
  }
  /**
   * The InstanceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceArn() {
    return this.readOutput(
      "InstanceArn",
      Schema.requiredKey(AWSDataTableAttributeOutputsSchema.fields.InstanceArn),
    );
  }
  /**
   * The DataTableArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataTableArn() {
    return this.readOutput(
      "DataTableArn",
      Schema.requiredKey(
        AWSDataTableAttributeOutputsSchema.fields.DataTableArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDataTableAttributeOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSDataTableAttributeOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDataTableAttributeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataTableAttributeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataTableAttributeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataTableAttributeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataTableAttributeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataTableAttributeResource(fields);
}

/**
 * The AWSDataTableAttribute function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataTableAttribute = Effect.fn("AWSDataTableAttribute")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDataTableAttributeProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDataTableAttributePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDataTableAttributeResourceTypeSchema,
      {
        propsSchema: AWSDataTableAttributePropsSchema,
        requestSchema: AWSDataTableAttributeRequestSchema,
        outputsSchema: AWSDataTableAttributeOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDataTableAttributeResource =
      createAWSDataTableAttributeDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

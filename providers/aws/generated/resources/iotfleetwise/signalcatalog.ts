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
  new globalThis.RegExp("^[a-zA-Z\\d\\-_:]+$", "u"),
);

const NodeCounts = Schema.Struct({
  TotalNodes: Schema.optionalKey(Schema.Finite),
  TotalBranches: Schema.optionalKey(Schema.Finite),
  TotalSensors: Schema.optionalKey(Schema.Finite),
  TotalAttributes: Schema.optionalKey(Schema.Finite),
  TotalActuators: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "NodeCounts" });

const Branch = Schema.Struct({
  FullyQualifiedName: Schema.String,
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
}).annotate({ identifier: "Branch" });

const NodeDataType = Schema.Literals([
  "INT8",
  "UINT8",
  "INT16",
  "UINT16",
  "INT32",
  "UINT32",
  "INT64",
  "UINT64",
  "BOOLEAN",
  "FLOAT",
  "DOUBLE",
  "STRING",
  "UNIX_TIMESTAMP",
  "INT8_ARRAY",
  "UINT8_ARRAY",
  "INT16_ARRAY",
  "UINT16_ARRAY",
  "INT32_ARRAY",
  "UINT32_ARRAY",
  "INT64_ARRAY",
  "UINT64_ARRAY",
  "BOOLEAN_ARRAY",
  "FLOAT_ARRAY",
  "DOUBLE_ARRAY",
  "STRING_ARRAY",
  "UNIX_TIMESTAMP_ARRAY",
  "UNKNOWN",
]).annotate({ identifier: "NodeDataType" });

const AllowedValues = Schema.Array(Schema.String).check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
    identifier: "AllowedValues",
  }),
);

const Sensor = Schema.Struct({
  FullyQualifiedName: Schema.String,
  DataType: NodeDataType,
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
  Unit: Schema.optionalKey(Schema.String),
  AllowedValues: Schema.optionalKey(AllowedValues),
  Min: Schema.optionalKey(Schema.Finite),
  Max: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "Sensor" });

const Actuator = Schema.Struct({
  FullyQualifiedName: Schema.String,
  DataType: NodeDataType,
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
  Unit: Schema.optionalKey(Schema.String),
  AllowedValues: Schema.optionalKey(AllowedValues),
  Min: Schema.optionalKey(Schema.Finite),
  Max: Schema.optionalKey(Schema.Finite),
  AssignedValue: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Actuator" });

const Attribute = Schema.Struct({
  FullyQualifiedName: Schema.String,
  DataType: NodeDataType,
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
  Unit: Schema.optionalKey(Schema.String),
  AllowedValues: Schema.optionalKey(AllowedValues),
  Min: Schema.optionalKey(Schema.Finite),
  Max: Schema.optionalKey(Schema.Finite),
  AssignedValue: Schema.optionalKey(Schema.String),
  DefaultValue: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Attribute" });

const Node = Schema.Union(
  [
    Schema.Struct({ Branch: Schema.optionalKey(Branch) }).annotate({
      title: "Branch",
    }),
    Schema.Struct({ Sensor: Schema.optionalKey(Sensor) }).annotate({
      title: "Sensor",
    }),
    Schema.Struct({ Actuator: Schema.optionalKey(Actuator) }).annotate({
      title: "Actuator",
    }),
    Schema.Struct({ Attribute: Schema.optionalKey(Attribute) }).annotate({
      title: "Attribute",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Node" });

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
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_2,
    ),
  ),
  NodeCounts: Schema.optionalKey(NodeCounts),
  Nodes: Schema.optionalKey(
    Schema.Array(Node).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(5000),
      Schema.isUnique(),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
});

export type AWSSignalCatalogProps = typeof AWSSignalCatalogPropsSchema.Type;

export const AWSSignalCatalogResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iotfleetwise",
    resource: "signalcatalog",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSSignalCatalogPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSignalCatalogResourceSchema,
);

export type AWSSignalCatalogOutputs = typeof AWSSignalCatalogOutputsSchema.Type;

export const AWSSignalCatalogOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  LastModificationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_2,
    ),
  ),
});

export type AWSSignalCatalogRequest = typeof AWSSignalCatalogRequestSchema.Type;

export const AWSSignalCatalogRequestSchema = ResourceInputProperties;

/**
 * The AWSSignalCatalogResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSignalCatalogResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotfleetwise"),
  resource: Schema.tag("signalcatalog"),
});

/**
 * The AWSSignalCatalogResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSignalCatalogResource<
  Props = AWSSignalCatalogProps,
> extends ResourceDeclaration<
  typeof AWSSignalCatalogResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSignalCatalogOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSSignalCatalogOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastModificationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModificationTime() {
    return this.readOutput(
      "LastModificationTime",
      Schema.requiredKey(
        AWSSignalCatalogOutputsSchema.fields.LastModificationTime,
      ),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSSignalCatalogOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSignalCatalogOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSignalCatalogOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSignalCatalogDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSignalCatalogDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSignalCatalogResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSignalCatalogResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSignalCatalogResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSignalCatalogResource(fields);
}

/**
 * The AWSSignalCatalog function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSignalCatalog = Effect.fn("AWSSignalCatalog")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSignalCatalogProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSignalCatalogPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSignalCatalogResourceTypeSchema,
      {
        propsSchema: AWSSignalCatalogPropsSchema,
        requestSchema: AWSSignalCatalogRequestSchema,
        outputsSchema: AWSSignalCatalogOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSignalCatalogResource =
      createAWSSignalCatalogDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

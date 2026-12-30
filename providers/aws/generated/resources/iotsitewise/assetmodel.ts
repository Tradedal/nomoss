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
  new globalThis.RegExp("[^\\u0000-\\u001F\\u007F]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_][a-zA-Z_\\-0-9.:]*[a-zA-Z0-9_]+", "u"),
);

const DataType = Schema.Literals([
  "STRING",
  "INTEGER",
  "DOUBLE",
  "BOOLEAN",
  "STRUCT",
]).annotate({ identifier: "DataType" });

const DataTypeSpec = Schema.Literal("AWS/ALARM_STATE").annotate({
  identifier: "DataTypeSpec",
});

const TypeName = Schema.Literals([
  "Measurement",
  "Attribute",
  "Transform",
  "Metric",
]).annotate({ identifier: "TypeName" });

const Attribute = Schema.Struct({
  DefaultValue: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Attribute" });

const PropertyPathDefinition = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name of the property" }),
}).annotate({
  description:
    "The definition for property path which is used to reference properties in transforms/metrics",
  identifier: "PropertyPathDefinition",
});

const VariableValue = Schema.Struct({
  PropertyLogicalId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  PropertyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the property that is trying to be referenced",
    }).check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_2,
    ),
  ),
  PropertyExternalId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The External ID of the property that is trying to be referenced",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  PropertyPath: Schema.optionalKey(
    Schema.Array(PropertyPathDefinition).annotate({
      description: "The path of the property that is trying to be referenced",
    }),
  ),
  HierarchyLogicalId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  HierarchyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the hierarchy that is trying to be referenced",
    }).check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_2,
    ),
  ),
  HierarchyExternalId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The External ID of the hierarchy that is trying to be referenced",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
}).annotate({ identifier: "VariableValue" });

const ExpressionVariable = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "The friendly name of the variable to be used in the expression.",
  }),
  Value: VariableValue,
}).annotate({ identifier: "ExpressionVariable" });

const Transform = Schema.Struct({
  Expression: Schema.String.annotate({
    description:
      "The mathematical expression that defines the transformation function. You can specify up to 10 functions per expression.",
  }),
  Variables: Schema.Array(ExpressionVariable).annotate({
    description: "The list of variables used in the expression.",
  }),
}).annotate({ identifier: "Transform" });

const Interval = Schema.String.annotate({
  description: "The time interval for the tumbling window.",
  identifier: "Interval",
});

const Offset = Schema.String.annotate({
  description:
    "The shift or reference point on timeline for the contiguous time intervals.",
  identifier: "Offset",
});

const TumblingWindow = Schema.Struct({
  Interval: Interval,
  Offset: Schema.optionalKey(Offset),
}).annotate({
  description:
    "Contains a tumbling window, which is a repeating fixed-sized, non-overlapping, and contiguous time interval. This window is used in metric and aggregation computations.",
  identifier: "TumblingWindow",
});

const MetricWindow = Schema.Struct({
  Tumbling: Schema.optionalKey(TumblingWindow),
}).annotate({
  description:
    "Contains a time interval window used for data aggregate computations (for example, average, sum, count, and so on).",
  identifier: "MetricWindow",
});

const Metric = Schema.Struct({
  Expression: Schema.String.annotate({
    description:
      "The mathematical expression that defines the metric aggregation function. You can specify up to 10 functions per expression.",
  }),
  Variables: Schema.Array(ExpressionVariable).annotate({
    description: "The list of variables used in the expression.",
  }),
  Window: MetricWindow,
}).annotate({ identifier: "Metric" });

const PropertyType = Schema.Struct({
  TypeName: TypeName,
  Attribute: Schema.optionalKey(Attribute),
  Transform: Schema.optionalKey(Transform),
  Metric: Schema.optionalKey(Metric),
}).annotate({
  description:
    "Contains a property type, which can be one of attribute, measurement, metric, or transform.",
  identifier: "PropertyType",
});

const AssetModelProperty = Schema.Struct({
  LogicalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Customer provided Logical ID for property.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Asset Model Property",
    }).check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_2,
    ),
  ),
  ExternalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The External ID of the Asset Model Property",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  Name: Schema.String.annotate({
    description: "The name of the asset model property.",
  }),
  DataType: DataType,
  DataTypeSpec: Schema.optionalKey(DataTypeSpec),
  Unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unit of the asset model property, such as Newtons or RPM.",
    }),
  ),
  Type: PropertyType,
}).annotate({
  description: "Contains information about an asset model property.",
  identifier: "AssetModelProperty",
});

const AssetModelCompositeModel = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Actual ID of the composite model",
    }).check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_2,
    ),
  ),
  ExternalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The External ID of the composite model",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  ComposedAssetModelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The component model ID for which the composite model is composed of",
    }),
  ),
  ParentAssetModelCompositeModelExternalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The parent composite model External ID",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  Path: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The path of the composite model. This is only for derived composite models",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description for the asset composite model.",
    }),
  ),
  Name: Schema.String.annotate({
    description: "A unique, friendly name for the asset composite model.",
  }),
  Type: Schema.String.annotate({
    description:
      "The type of the composite model. For alarm composite models, this type is AWS/ALARM",
  }),
  CompositeModelProperties: Schema.optionalKey(
    Schema.Array(AssetModelProperty).annotate({
      description:
        "The property definitions of the asset model. You can specify up to 200 properties per asset model.",
    }),
  ),
}).annotate({
  description:
    "Contains a composite model definition in an asset model. This composite model definition is applied to all assets created from the asset model.",
  identifier: "AssetModelCompositeModel",
});

const AssetModelHierarchy = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Customer provided actual ID for hierarchy",
    }).check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_2,
    ),
  ),
  ExternalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Customer provided external ID for hierarchy",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  LogicalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Customer provided logical ID for hierarchy.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  Name: Schema.String.annotate({
    description: "The name of the asset model hierarchy.",
  }),
  ChildAssetModelId: Schema.String.annotate({
    description:
      "The ID of the asset model. All assets in this hierarchy must be instances of the child AssetModelId asset model.",
  }),
}).annotate({
  description: "Contains information about an asset model hierarchy.",
  identifier: "AssetModelHierarchy",
});

const EnforcedAssetModelInterfacePropertyMapping = Schema.Struct({
  AssetModelPropertyExternalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The external ID of the enforced asset model property",
    }),
  ),
  AssetModelPropertyLogicalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The logical ID of the enforced asset model property",
    }),
  ),
  InterfaceAssetModelPropertyExternalId: Schema.String.annotate({
    description: "The external ID of the enforced interface property",
  }),
}).annotate({
  description:
    "Contains information about enforced interface property and asset model property",
  identifier: "EnforcedAssetModelInterfacePropertyMapping",
});

const EnforcedAssetModelInterfaceRelationship = Schema.Struct({
  InterfaceAssetModelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the interface that is enforced to the asset model",
    }),
  ),
  PropertyMappings: Schema.optionalKey(
    Schema.Array(EnforcedAssetModelInterfacePropertyMapping).annotate({
      description:
        "Contains information about enforced interface property and asset model property",
    }),
  ),
}).annotate({
  description:
    "Contains information about enforced interface hierarchy and asset model hierarchy",
  identifier: "EnforcedAssetModelInterfaceRelationship",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  AssetModelType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of the asset model (ASSET_MODEL OR COMPONENT_MODEL or INTERFACE)",
    }),
  ),
  AssetModelExternalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The external ID of the asset model.",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  AssetModelName: Schema.String.annotate({
    description: "A unique, friendly name for the asset model.",
  }),
  AssetModelDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description for the asset model.",
    }),
  ),
  AssetModelProperties: Schema.optionalKey(
    Schema.Array(AssetModelProperty).annotate({
      description:
        "The property definitions of the asset model. You can specify up to 200 properties per asset model.",
    }),
  ),
  AssetModelCompositeModels: Schema.optionalKey(
    Schema.Array(AssetModelCompositeModel).annotate({
      description:
        "The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties.",
    }),
  ),
  AssetModelHierarchies: Schema.optionalKey(
    Schema.Array(AssetModelHierarchy).annotate({
      description:
        "The hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. You can specify up to 10 hierarchies per asset model.",
    }),
  ),
  EnforcedAssetModelInterfaceRelationships: Schema.optionalKey(
    Schema.Array(EnforcedAssetModelInterfaceRelationship).annotate({
      description: "a list of asset model and interface relationships",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "A list of key-value pairs that contain metadata for the asset model.",
    }),
  ),
});

export type AWSAssetModelProps = typeof AWSAssetModelPropsSchema.Type;

export const AWSAssetModelResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iotsitewise",
  resource: "assetmodel",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AssetModelType"]],
  },
  primaryIdentifier: ["/properties/AssetModelId"],
});

export const AWSAssetModelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAssetModelResourceSchema,
);

export type AWSAssetModelOutputs = typeof AWSAssetModelOutputsSchema.Type;

export const AWSAssetModelOutputsSchema = Schema.Struct({
  AssetModelArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the asset model, which has the following format.",
    }),
  ),
  AssetModelId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the asset model." }).check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_2,
    ),
  ),
});

export type AWSAssetModelRequest = typeof AWSAssetModelRequestSchema.Type;

export const AWSAssetModelRequestSchema = ResourceInputProperties;

/**
 * The AWSAssetModelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAssetModelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotsitewise"),
  resource: Schema.tag("assetmodel"),
});

/**
 * The AWSAssetModelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAssetModelResource<
  Props = AWSAssetModelProps,
> extends ResourceDeclaration<
  typeof AWSAssetModelResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssetModelArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssetModelArn() {
    return this.readOutput(
      "AssetModelArn",
      Schema.requiredKey(AWSAssetModelOutputsSchema.fields.AssetModelArn),
    );
  }
  /**
   * The AssetModelId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssetModelId() {
    return this.readOutput(
      "AssetModelId",
      Schema.requiredKey(AWSAssetModelOutputsSchema.fields.AssetModelId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAssetModelOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAssetModelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAssetModelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAssetModelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAssetModelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAssetModelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAssetModelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAssetModelResource(fields);
}

/**
 * The AWSAssetModel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAssetModel = Effect.fn("AWSAssetModel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAssetModelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAssetModelPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAssetModelResourceTypeSchema,
    {
      propsSchema: AWSAssetModelPropsSchema,
      requestSchema: AWSAssetModelRequestSchema,
      outputsSchema: AWSAssetModelOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAssetModelResource = createAWSAssetModelDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z_\\-0-9]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "(^\\$\\{Parameters\\.[a-zA-z]+([a-zA-z_0-9]*)\\}$)",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|^[a-zA-Z0-9][a-zA-Z_\\-0-9.:]*[a-zA-Z0-9]+",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z_\\.\\-0-9:]+", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z_\\-0-9/]+", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z_0-9-.][a-zA-Z_0-9-. ]*[a-zA-Z0-9]+", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "\\$ROOT|^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|^[a-zA-Z0-9][a-zA-Z_\\-0-9.:]*[a-zA-Z0-9]+",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z_0-9][a-zA-Z_\\-0-9]*[a-zA-Z0-9]+", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:((aws)|(aws-cn)|(aws-us-gov)):iottwinmaker:[a-z0-9-]+:[0-9]{12}:[\\/a-zA-Z0-9_\\-\\.:]+",
    "u",
  ),
);

const PropertyDefinitionConfiguration = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
).annotate({
  description:
    "An object that specifies information about a property configuration.",
  identifier: "PropertyDefinitionConfiguration",
});

const DataValue = Schema.Struct({
  BooleanValue: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "A Boolean value." }),
  ),
  DoubleValue: Schema.optionalKey(
    Schema.Number.annotate({ description: "A double value." }).check(
      Schema.isFinite(),
    ),
  ),
  Expression: Schema.optionalKey(
    Schema.String.annotate({
      description: "An expression that produces the value.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(316),
      resourcePattern_2,
    ),
  ),
  IntegerValue: Schema.optionalKey(
    Schema.Number.annotate({ description: "An integer value." }).check(
      Schema.isInt(),
    ),
  ),
  ListValue: Schema.optionalKey(
    Schema.Array(Schema.suspend((): Schema.Codec<DataValue> => DataValue))
      .annotate({ description: "A list of multiple values." })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
  LongValue: Schema.optionalKey(
    Schema.Number.annotate({ description: "A long value." }).check(
      Schema.isFinite(),
    ),
  ),
  StringValue: Schema.optionalKey(
    Schema.String.annotate({ description: "A string value." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  MapValue: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.suspend((): Schema.Codec<DataValue> => DataValue),
    ).annotate({
      description: "An object that maps strings to multiple DataValue objects.",
    }),
  ),
  RelationshipValue: Schema.optionalKey(
    Schema.Struct({
      TargetComponentName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(256),
          resourcePattern_1,
        ),
      ),
      TargetEntityId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
          resourcePattern_4,
        ),
      ),
    }).annotate({
      description: "A value that relates a component to another component.",
    }),
  ),
}).annotate({
  description: "An object that specifies a value for a property.",
  identifier: "DataValue",
});

const Relationship = Schema.Struct({
  RelationshipType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The type of the relationship.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  TargetComponentTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the target component type associated with this relationship.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_5,
    ),
  ),
}).annotate({
  description: "The type of the relationship.",
  identifier: "Relationship",
});

const DataType = Schema.Struct({
  AllowedValues: Schema.optionalKey(
    Schema.Array(DataValue)
      .annotate({ description: "The allowed values for this data type." })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
  NestedType: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<DataType> => DataType),
  ),
  Relationship: Schema.optionalKey(Relationship),
  Type: Schema.optionalKey(
    Schema.Literals([
      "RELATIONSHIP",
      "STRING",
      "LONG",
      "BOOLEAN",
      "INTEGER",
      "DOUBLE",
      "LIST",
      "MAP",
    ]).annotate({ description: "The underlying type of the data type." }),
  ),
  UnitOfMeasure: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unit of measure used in this data type.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
}).annotate({
  description: "An object that specifies the data type of a property.",
  identifier: "DataType",
});

const Definition = Schema.Struct({
  Configuration: Schema.optionalKey(PropertyDefinitionConfiguration),
  DataType: Schema.optionalKey(DataType),
  DefaultValue: Schema.optionalKey(DataValue),
  IsExternalId: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value that specifies whether the property ID comes from an external data store.",
    }),
  ),
  IsFinal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value that specifies whether the property definition can be updated.",
    }),
  ),
  IsImported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value that specifies whether the property definition is imported from an external data store.",
    }),
  ),
  IsInherited: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value that specifies whether the property definition is inherited from a parent entity.",
    }),
  ),
  IsRequiredInEntity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value that specifies whether the property is required.",
    }),
  ),
  IsStoredExternally: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value that specifies whether the property is stored externally.",
    }),
  ),
  IsTimeSeries: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value that specifies whether the property consists of time series data.",
    }),
  ),
}).annotate({
  description:
    "An object that specifies information about a property definition.",
  identifier: "Definition",
});

const Property = Schema.Struct({
  Definition: Schema.optionalKey(Definition),
  Value: Schema.optionalKey(DataValue),
}).annotate({
  description: "An object that specifies information about a property.",
  identifier: "Property",
});

const PropertyName = Schema.String.check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp [a-zA-Z_\\-0-9]+",
    identifier: "PropertyName",
  }),
);

const PropertyGroup = Schema.Struct({
  GroupType: Schema.optionalKey(
    Schema.Literal("TABULAR").annotate({
      description: "The type of property group.",
    }),
  ),
  PropertyNames: Schema.optionalKey(
    Schema.Array(PropertyName)
      .annotate({
        description: "The list of property names in the property group.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(256), Schema.isUnique()),
  ),
}).annotate({
  description: "An object that specifies information about a property group.",
  identifier: "PropertyGroup",
});

const Status = Schema.Struct({
  State: Schema.optionalKey(
    Schema.Literals(["CREATING", "UPDATING", "DELETING", "ACTIVE", "ERROR"]),
  ),
  Error: Schema.optionalKey(
    Schema.Union([
      Schema.Record(Schema.String, Schema.Never).annotate({
        description: "Empty Error object.",
      }),
      Schema.Struct({
        Message: Schema.optionalKey(
          Schema.String.check(Schema.isMaxCodePoints(2048)),
        ),
        Code: Schema.optionalKey(
          Schema.Literals(["VALIDATION_ERROR", "INTERNAL_FAILURE"]),
        ),
      }).annotate({ description: "Error object with Message and Code." }),
    ]),
  ),
}).annotate({ identifier: "Status" });

const Component = Schema.Struct({
  ComponentName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the component." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  ComponentTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the component type.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the component.",
    }).check(Schema.isMaxCodePoints(512)),
  ),
  DefinedIn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the property definition set in the component.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Properties: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Property).annotate({
      description:
        "An object that maps strings to the properties to set in the component type. Each string in the mapping must be unique to this object.",
    }),
  ),
  PropertyGroups: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      PropertyGroup,
    ).annotate({
      description:
        "An object that maps strings to the property groups to set in the component type. Each string in the mapping must be unique to this object.",
    }),
  ),
  Status: Schema.optionalKey(Status),
}).annotate({ identifier: "Component" });

const ResourceInputProperties = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Component,
).annotate({
  description: "A map that sets information about a component type.",
});

const CompositeComponent = Schema.Struct({
  ComponentName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the component." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  ComponentPath: Schema.optionalKey(
    Schema.String.annotate({ description: "The path of the component." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_6,
    ),
  ),
  ComponentTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the component type.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the component.",
    }).check(Schema.isMaxCodePoints(512)),
  ),
  Properties: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Property).annotate({
      description:
        "An object that maps strings to the properties to set in the component type. Each string in the mapping must be unique to this object.",
    }),
  ),
  PropertyGroups: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      PropertyGroup,
    ).annotate({
      description:
        "An object that maps strings to the property groups to set in the component type. Each string in the mapping must be unique to this object.",
    }),
  ),
  Status: Schema.optionalKey(Status),
}).annotate({ identifier: "CompositeComponent" });

const ResourceInputProperties_1 = Schema.Record(
  Schema.String.check(resourcePattern_6),
  CompositeComponent,
).annotate({
  description: "A map that sets information about a composite component.",
});

const DateTimeFormat = Schema.String.annotate({
  format: "date-time",
  identifier: "DateTimeFormat",
});

export type AWSEntityProps = typeof AWSEntityPropsSchema.Type;

export const AWSEntityResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iottwinmaker",
  resource: "entity",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["WorkspaceId"], ["EntityId"]],
  },
  primaryIdentifier: ["/properties/WorkspaceId", "/properties/EntityId"],
});

export const AWSEntityPropsSchema = annotateResourceSchema(
  Schema.Struct({
    EntityId: Schema.optionalKey(
      Schema.String.annotate({ description: "The ID of the entity." }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_4,
      ),
    ),
    EntityName: Schema.String.annotate({
      description: "The name of the entity.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_7,
    ),
    ParentEntityId: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ID of the parent entity.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_8,
      ),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the entity.",
      }).check(Schema.isMaxCodePoints(512)),
    ),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_9),
        Schema.Union([
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(256),
          ),
          ResourceOutputSchema(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(256),
            ),
          ).annotate({ expected: "ResourceOutput" }),
        ]),
      ).annotate({
        description: "A key-value pair to associate with a resource.",
      }),
    ),
    WorkspaceId: Schema.String.annotate({
      description: "The ID of the workspace.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_10,
    ),
    Components: Schema.optionalKey(ResourceInputProperties),
    CompositeComponents: Schema.optionalKey(ResourceInputProperties_1),
  }),
  AWSEntityResourceSchema,
);

export type AWSEntityOutputs = typeof AWSEntityOutputsSchema.Type;

export const AWSEntityOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the entity." }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_11,
    ),
  ),
  CreationDateTime: Schema.optionalKey(DateTimeFormat),
  UpdateDateTime: Schema.optionalKey(DateTimeFormat),
  Status: Schema.optionalKey(Status),
  HasChildEntities: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value that specifies whether the entity has child entities or not.",
    }),
  ),
  WorkspaceId: Schema.String.annotate({
    description: "The ID of the workspace.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_10,
  ),
  EntityId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the entity." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_4,
    ),
  ),
});

export type AWSEntityRequest = typeof AWSEntityRequestSchema.Type;

export const AWSEntityRequestSchema = Schema.Struct({
  EntityId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the entity." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_4,
    ),
  ),
  EntityName: Schema.String.annotate({
    description: "The name of the entity.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_7,
  ),
  ParentEntityId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the parent entity.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_8,
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the entity.",
    }).check(Schema.isMaxCodePoints(512)),
  ),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_9),
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ).annotate({
      description: "A key-value pair to associate with a resource.",
    }),
  ),
  WorkspaceId: Schema.String.annotate({
    description: "The ID of the workspace.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_10,
  ),
  Components: Schema.optionalKey(ResourceInputProperties),
  CompositeComponents: Schema.optionalKey(ResourceInputProperties_1),
});

/**
 * The AWSEntityResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEntityResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iottwinmaker"),
  resource: Schema.tag("entity"),
});

/**
 * The AWSEntityResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEntityResource<
  Props = AWSEntityProps,
> extends ResourceDeclaration<typeof AWSEntityResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSEntityOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationDateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationDateTime() {
    return this.readOutput(
      "CreationDateTime",
      Schema.requiredKey(AWSEntityOutputsSchema.fields.CreationDateTime),
    );
  }
  /**
   * The UpdateDateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateDateTime() {
    return this.readOutput(
      "UpdateDateTime",
      Schema.requiredKey(AWSEntityOutputsSchema.fields.UpdateDateTime),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSEntityOutputsSchema.fields.Status),
    );
  }
  /**
   * The HasChildEntities getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HasChildEntities() {
    return this.readOutput(
      "HasChildEntities",
      Schema.requiredKey(AWSEntityOutputsSchema.fields.HasChildEntities),
    );
  }
  /**
   * The WorkspaceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkspaceId() {
    return this.readOutput(
      "WorkspaceId",
      AWSEntityOutputsSchema.fields.WorkspaceId,
    );
  }
  /**
   * The EntityId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EntityId() {
    return this.readOutput(
      "EntityId",
      Schema.requiredKey(AWSEntityOutputsSchema.fields.EntityId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEntityOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSEntityOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEntityDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEntityDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSEntityResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEntityResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEntityResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEntityResource(fields);
}

/**
 * The AWSEntity function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEntity = Effect.fn("AWSEntity")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEntityProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEntityPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEntityResourceTypeSchema,
    {
      propsSchema: AWSEntityPropsSchema,
      requestSchema: AWSEntityRequestSchema,
      outputsSchema: AWSEntityOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEntityResource = createAWSEntityDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

type PropertyDefinitionConfiguration = {
  readonly [x: string]: string;
};

type DataValue = {
  readonly BooleanValue?: boolean;
  readonly DoubleValue?: number;
  readonly Expression?: string;
  readonly IntegerValue?: number;
  readonly ListValue?: globalThis.ReadonlyArray<DataValue>;
  readonly LongValue?: number;
  readonly StringValue?: string;
  readonly MapValue?: {
    readonly [x: string]: DataValue;
  };
  readonly RelationshipValue?: {
    readonly TargetComponentName?: string;
    readonly TargetEntityId?: string;
  };
};

type Relationship = {
  readonly RelationshipType?: string;
  readonly TargetComponentTypeId?: string;
};

type DataType = {
  readonly AllowedValues?: globalThis.ReadonlyArray<DataValue>;
  readonly NestedType?: DataType;
  readonly Relationship?: Relationship;
  readonly Type?:
    | "RELATIONSHIP"
    | "STRING"
    | "LONG"
    | "BOOLEAN"
    | "INTEGER"
    | "DOUBLE"
    | "LIST"
    | "MAP";
  readonly UnitOfMeasure?: string;
};

type Definition = {
  readonly Configuration?: PropertyDefinitionConfiguration;
  readonly DataType?: DataType;
  readonly DefaultValue?: DataValue;
  readonly IsExternalId?: boolean;
  readonly IsFinal?: boolean;
  readonly IsImported?: boolean;
  readonly IsInherited?: boolean;
  readonly IsRequiredInEntity?: boolean;
  readonly IsStoredExternally?: boolean;
  readonly IsTimeSeries?: boolean;
};

type Property = {
  readonly Definition?: Definition;
  readonly Value?: DataValue;
};

type PropertyName = string;

type PropertyGroup = {
  readonly GroupType?: "TABULAR";
  readonly PropertyNames?: globalThis.ReadonlyArray<PropertyName>;
};

type Status = {
  readonly State?: "CREATING" | "UPDATING" | "DELETING" | "ACTIVE" | "ERROR";
  readonly Error?:
    | {
        readonly [x: string]: never;
      }
    | {
        readonly Message?: string;
        readonly Code?: "VALIDATION_ERROR" | "INTERNAL_FAILURE";
      };
};

type Component = {
  readonly ComponentName?: string;
  readonly ComponentTypeId?: string;
  readonly Description?: string;
  readonly DefinedIn?: string;
  readonly Properties?: {
    readonly [x: string]: Property;
  };
  readonly PropertyGroups?: {
    readonly [x: string]: PropertyGroup;
  };
  readonly Status?: Status;
};

type ResourceInputProperties = {
  readonly [x: string]: Component;
};

type CompositeComponent = {
  readonly ComponentName?: string;
  readonly ComponentPath?: string;
  readonly ComponentTypeId?: string;
  readonly Description?: string;
  readonly Properties?: {
    readonly [x: string]: Property;
  };
  readonly PropertyGroups?: {
    readonly [x: string]: PropertyGroup;
  };
  readonly Status?: Status;
};

type ResourceInputProperties_1 = {
  readonly [x: string]: CompositeComponent;
};

type DateTimeFormat = string;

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
  new globalThis.RegExp("[a-zA-Z_\\.\\-0-9:]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:((aws)|(aws-cn)|(aws-us-gov)):lambda:[a-z0-9-]+:[0-9]{12}:function:[\\/a-zA-Z0-9_-]+",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z_\\-0-9]+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "(^\\$\\{Parameters\\.[a-zA-z]+([a-zA-z_0-9]*)\\}$)",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|^[a-zA-Z0-9][a-zA-Z_\\-0-9.:]*[a-zA-Z0-9]+",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z_0-9][a-zA-Z_\\-0-9]*[a-zA-Z0-9]+", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:((aws)|(aws-cn)|(aws-us-gov)):iottwinmaker:[a-z0-9-]+:[0-9]{12}:[\\/a-zA-Z0-9_\\-\\.:]+",
    "u",
  ),
);

const ParentComponentType = Schema.String.check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp [a-zA-Z_\\.\\-0-9:]+",
    identifier: "ParentComponentType",
  }),
);

const ResourceInputItems = Schema.Array(ParentComponentType)
  .annotate({ description: "Specifies the parent component type to extend." })
  .check(Schema.isMinLength(1), Schema.isMaxLength(256), Schema.isUnique());

const LambdaFunction = Schema.Struct({
  Arn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
}).annotate({ identifier: "LambdaFunction" });

const DataConnector = Schema.Struct({
  IsNative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value that specifies whether the data connector is native to IoT TwinMaker.",
    }),
  ),
  Lambda: Schema.optionalKey(LambdaFunction),
}).annotate({
  description: "The data connector.",
  identifier: "DataConnector",
});

const RequiredProperty = Schema.String.check(
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp [a-zA-Z_\\-0-9]+",
    identifier: "RequiredProperty",
  }),
);

const Function = Schema.Struct({
  ImplementedBy: Schema.optionalKey(DataConnector),
  RequiredProperties: Schema.optionalKey(
    Schema.Array(RequiredProperty)
      .annotate({ description: "The required properties of the function." })
      .check(Schema.isMinLength(1), Schema.isMaxLength(256), Schema.isUnique()),
  ),
  Scope: Schema.optionalKey(
    Schema.Literals(["ENTITY", "WORKSPACE"]).annotate({
      description: "The scope of the function.",
    }),
  ),
}).annotate({
  description: "The function of component type.",
  identifier: "Function",
});

const ResourceInputProperties = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Function,
).annotate({
  description:
    "a Map of functions in the component type. Each function's key must be unique to this map.",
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
      resourcePattern_4,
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
      resourcePattern_5,
    ),
  ),
  MapValue: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_3),
      Schema.suspend((): Schema.Codec<DataValue> => DataValue),
    ).annotate({
      description:
        "An object that maps strings to multiple DataValue objects.\n\n",
    }),
  ),
  RelationshipValue: Schema.optionalKey(
    Schema.Struct({
      TargetComponentName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(256),
          resourcePattern_3,
        ),
      ),
      TargetEntityId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
          resourcePattern_6,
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
      resourcePattern_5,
    ),
  ),
  TargetComponentTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the target component type associated with this relationship.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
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
  Type: Schema.Literals([
    "RELATIONSHIP",
    "STRING",
    "LONG",
    "BOOLEAN",
    "INTEGER",
    "DOUBLE",
    "LIST",
    "MAP",
  ]).annotate({ description: "The underlying type of the data type." }),
  UnitOfMeasure: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unit of measure used in this data type.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_5,
    ),
  ),
}).annotate({
  description: "An object that specifies the data type of a property.",
  identifier: "DataType",
});

const PropertyDefinition = Schema.Struct({
  Configurations: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_3),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_3,
      ),
    ).annotate({
      description: "An object that specifies information about a property.",
    }),
  ),
  DataType: Schema.optionalKey(DataType),
  DefaultValue: Schema.optionalKey(DataValue),
  IsExternalId: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value that specifies whether the property ID comes from an external data store.",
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
  description: "An object that sets information about a property.",
  identifier: "PropertyDefinition",
});

const ResourceInputProperties_1 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  PropertyDefinition,
).annotate({
  description:
    "An map of the property definitions in the component type. Each property definition's key must be unique to this map.",
});

const PropertyName = Schema.String.check(
  resourcePattern_3.annotate({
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
  description: "An object that sets information about a property group.",
  identifier: "PropertyGroup",
});

const ResourceInputProperties_2 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  PropertyGroup,
).annotate({
  description:
    "An map of the property groups in the component type. Each property group's key must be unique to this map.",
});

const CompositeComponentType = Schema.Struct({
  ComponentTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The id of the composite component type.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
}).annotate({
  description:
    "An object that sets information about a composite component type.",
  identifier: "CompositeComponentType",
});

const ResourceInputProperties_3 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  CompositeComponentType,
).annotate({
  description:
    "An map of the composite component types in the component type. Each composite component type's key must be unique to this map.",
});

const DateTimeFormat = Schema.String.annotate({
  format: "date-time",
  identifier: "DateTimeFormat",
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

export type AWSComponentTypeProps = typeof AWSComponentTypePropsSchema.Type;

export const AWSComponentTypeResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iottwinmaker",
    resource: "componenttype",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["WorkspaceId"], ["ComponentTypeId"]],
    },
    primaryIdentifier: [
      "/properties/WorkspaceId",
      "/properties/ComponentTypeId",
    ],
  });

export const AWSComponentTypePropsSchema = annotateResourceSchema(
  Schema.Struct({
    WorkspaceId: Schema.String.annotate({
      description: "The ID of the workspace that contains the component type.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_7,
    ),
    ComponentTypeId: Schema.String.annotate({
      description: "The ID of the component type.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the component type.",
      }).check(Schema.isMaxCodePoints(512)),
    ),
    ExtendsFrom: Schema.optionalKey(ResourceInputItems),
    Functions: Schema.optionalKey(ResourceInputProperties),
    IsSingleton: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "A Boolean value that specifies whether an entity can have more than one component of this type.",
      }),
    ),
    PropertyDefinitions: Schema.optionalKey(ResourceInputProperties_1),
    PropertyGroups: Schema.optionalKey(ResourceInputProperties_2),
    CompositeComponentTypes: Schema.optionalKey(ResourceInputProperties_3),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_8),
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
      )
        .annotate({
          description: "A map of key-value pairs to associate with a resource.",
        })
        .check(Schema.isMaxProperties(50)),
    ),
  }),
  AWSComponentTypeResourceSchema,
);

export type AWSComponentTypeOutputs = typeof AWSComponentTypeOutputsSchema.Type;

export const AWSComponentTypeOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the component type.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_9,
    ),
  ),
  CreationDateTime: Schema.optionalKey(DateTimeFormat),
  UpdateDateTime: Schema.optionalKey(DateTimeFormat),
  Status: Schema.optionalKey(Status),
  IsAbstract: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value that specifies whether the component type is abstract.",
    }),
  ),
  IsSchemaInitialized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value that specifies whether the component type has a schema initializer and that the schema initializer has run.",
    }),
  ),
  WorkspaceId: Schema.String.annotate({
    description: "The ID of the workspace that contains the component type.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_7,
  ),
  ComponentTypeId: Schema.String.annotate({
    description: "The ID of the component type.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
});

export type AWSComponentTypeRequest = typeof AWSComponentTypeRequestSchema.Type;

export const AWSComponentTypeRequestSchema = Schema.Struct({
  WorkspaceId: Schema.String.annotate({
    description: "The ID of the workspace that contains the component type.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_7,
  ),
  ComponentTypeId: Schema.String.annotate({
    description: "The ID of the component type.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the component type.",
    }).check(Schema.isMaxCodePoints(512)),
  ),
  ExtendsFrom: Schema.optionalKey(ResourceInputItems),
  Functions: Schema.optionalKey(ResourceInputProperties),
  IsSingleton: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value that specifies whether an entity can have more than one component of this type.",
    }),
  ),
  PropertyDefinitions: Schema.optionalKey(ResourceInputProperties_1),
  PropertyGroups: Schema.optionalKey(ResourceInputProperties_2),
  CompositeComponentTypes: Schema.optionalKey(ResourceInputProperties_3),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_8),
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    )
      .annotate({
        description: "A map of key-value pairs to associate with a resource.",
      })
      .check(Schema.isMaxProperties(50)),
  ),
});

/**
 * The AWSComponentTypeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSComponentTypeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iottwinmaker"),
  resource: Schema.tag("componenttype"),
});

/**
 * The AWSComponentTypeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSComponentTypeResource<
  Props = AWSComponentTypeProps,
> extends ResourceDeclaration<
  typeof AWSComponentTypeResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSComponentTypeOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationDateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationDateTime() {
    return this.readOutput(
      "CreationDateTime",
      Schema.requiredKey(AWSComponentTypeOutputsSchema.fields.CreationDateTime),
    );
  }
  /**
   * The UpdateDateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateDateTime() {
    return this.readOutput(
      "UpdateDateTime",
      Schema.requiredKey(AWSComponentTypeOutputsSchema.fields.UpdateDateTime),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSComponentTypeOutputsSchema.fields.Status),
    );
  }
  /**
   * The IsAbstract getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IsAbstract() {
    return this.readOutput(
      "IsAbstract",
      Schema.requiredKey(AWSComponentTypeOutputsSchema.fields.IsAbstract),
    );
  }
  /**
   * The IsSchemaInitialized getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IsSchemaInitialized() {
    return this.readOutput(
      "IsSchemaInitialized",
      Schema.requiredKey(
        AWSComponentTypeOutputsSchema.fields.IsSchemaInitialized,
      ),
    );
  }
  /**
   * The WorkspaceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkspaceId() {
    return this.readOutput(
      "WorkspaceId",
      AWSComponentTypeOutputsSchema.fields.WorkspaceId,
    );
  }
  /**
   * The ComponentTypeId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ComponentTypeId() {
    return this.readOutput(
      "ComponentTypeId",
      AWSComponentTypeOutputsSchema.fields.ComponentTypeId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSComponentTypeOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSComponentTypeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSComponentTypeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSComponentTypeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSComponentTypeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSComponentTypeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSComponentTypeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSComponentTypeResource(fields);
}

/**
 * The AWSComponentType function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSComponentType = Effect.fn("AWSComponentType")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSComponentTypeProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSComponentTypePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSComponentTypeResourceTypeSchema,
      {
        propsSchema: AWSComponentTypePropsSchema,
        requestSchema: AWSComponentTypeRequestSchema,
        outputsSchema: AWSComponentTypeOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSComponentTypeResource =
      createAWSComponentTypeDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

type ParentComponentType = string;

type ResourceInputItems = globalThis.ReadonlyArray<ParentComponentType>;

type LambdaFunction = {
  readonly Arn: string;
};

type DataConnector = {
  readonly IsNative?: boolean;
  readonly Lambda?: LambdaFunction;
};

type RequiredProperty = string;

type Function = {
  readonly ImplementedBy?: DataConnector;
  readonly RequiredProperties?: globalThis.ReadonlyArray<RequiredProperty>;
  readonly Scope?: "ENTITY" | "WORKSPACE";
};

type ResourceInputProperties = {
  readonly [x: string]: Function;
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
  readonly Type:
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

type PropertyDefinition = {
  readonly Configurations?: {
    readonly [x: string]: string;
  };
  readonly DataType?: DataType;
  readonly DefaultValue?: DataValue;
  readonly IsExternalId?: boolean;
  readonly IsRequiredInEntity?: boolean;
  readonly IsStoredExternally?: boolean;
  readonly IsTimeSeries?: boolean;
};

type ResourceInputProperties_1 = {
  readonly [x: string]: PropertyDefinition;
};

type PropertyName = string;

type PropertyGroup = {
  readonly GroupType?: "TABULAR";
  readonly PropertyNames?: globalThis.ReadonlyArray<PropertyName>;
};

type ResourceInputProperties_2 = {
  readonly [x: string]: PropertyGroup;
};

type CompositeComponentType = {
  readonly ComponentTypeId?: string;
};

type ResourceInputProperties_3 = {
  readonly [x: string]: CompositeComponentType;
};

type DateTimeFormat = string;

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

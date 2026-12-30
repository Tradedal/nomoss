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
  new globalThis.RegExp(".*\\S.*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([^\u0000-]|[-_ a-zA-Z0-9])+$", "u"),
);

const NonEmptyString = Schema.String.check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp .*\\S.*",
    identifier: "NonEmptyString",
  }),
);

const NonEmptyStringList = Schema.Array(NonEmptyString).annotate({
  identifier: "NonEmptyStringList",
});

const IntegerList = Schema.Array(Schema.Int).annotate({
  identifier: "IntegerList",
});

const ParameterValue = Schema.Union(
  [
    Schema.Struct({
      Boolean: Schema.Boolean.annotate({
        description: "A control parameter that is a boolean.",
      }),
      Double: Schema.optionalKey(
        Schema.Number.annotate({
          description: "A control parameter that is a double.",
        }).check(Schema.isFinite()),
      ),
      Enum: Schema.optionalKey(NonEmptyString),
      EnumList: Schema.optionalKey(NonEmptyStringList),
      Integer: Schema.optionalKey(
        Schema.Number.annotate({
          description: "A control parameter that is a integer.",
        }).check(Schema.isInt()),
      ),
      IntegerList: Schema.optionalKey(IntegerList),
      String: Schema.optionalKey(NonEmptyString),
      StringList: Schema.optionalKey(NonEmptyStringList),
    }),
    Schema.Struct({
      Boolean: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "A control parameter that is a boolean.",
        }),
      ),
      Double: Schema.Number.annotate({
        description: "A control parameter that is a double.",
      }).check(Schema.isFinite()),
      Enum: Schema.optionalKey(NonEmptyString),
      EnumList: Schema.optionalKey(NonEmptyStringList),
      Integer: Schema.optionalKey(
        Schema.Number.annotate({
          description: "A control parameter that is a integer.",
        }).check(Schema.isInt()),
      ),
      IntegerList: Schema.optionalKey(IntegerList),
      String: Schema.optionalKey(NonEmptyString),
      StringList: Schema.optionalKey(NonEmptyStringList),
    }),
    Schema.Struct({
      Boolean: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "A control parameter that is a boolean.",
        }),
      ),
      Double: Schema.optionalKey(
        Schema.Number.annotate({
          description: "A control parameter that is a double.",
        }).check(Schema.isFinite()),
      ),
      Enum: NonEmptyString,
      EnumList: Schema.optionalKey(NonEmptyStringList),
      Integer: Schema.optionalKey(
        Schema.Number.annotate({
          description: "A control parameter that is a integer.",
        }).check(Schema.isInt()),
      ),
      IntegerList: Schema.optionalKey(IntegerList),
      String: Schema.optionalKey(NonEmptyString),
      StringList: Schema.optionalKey(NonEmptyStringList),
    }),
    Schema.Struct({
      Boolean: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "A control parameter that is a boolean.",
        }),
      ),
      Double: Schema.optionalKey(
        Schema.Number.annotate({
          description: "A control parameter that is a double.",
        }).check(Schema.isFinite()),
      ),
      Enum: Schema.optionalKey(NonEmptyString),
      EnumList: NonEmptyStringList,
      Integer: Schema.optionalKey(
        Schema.Number.annotate({
          description: "A control parameter that is a integer.",
        }).check(Schema.isInt()),
      ),
      IntegerList: Schema.optionalKey(IntegerList),
      String: Schema.optionalKey(NonEmptyString),
      StringList: Schema.optionalKey(NonEmptyStringList),
    }),
    Schema.Struct({
      Boolean: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "A control parameter that is a boolean.",
        }),
      ),
      Double: Schema.optionalKey(
        Schema.Number.annotate({
          description: "A control parameter that is a double.",
        }).check(Schema.isFinite()),
      ),
      Enum: Schema.optionalKey(NonEmptyString),
      EnumList: Schema.optionalKey(NonEmptyStringList),
      Integer: Schema.Number.annotate({
        description: "A control parameter that is a integer.",
      }).check(Schema.isInt()),
      IntegerList: Schema.optionalKey(IntegerList),
      String: Schema.optionalKey(NonEmptyString),
      StringList: Schema.optionalKey(NonEmptyStringList),
    }),
    Schema.Struct({
      Boolean: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "A control parameter that is a boolean.",
        }),
      ),
      Double: Schema.optionalKey(
        Schema.Number.annotate({
          description: "A control parameter that is a double.",
        }).check(Schema.isFinite()),
      ),
      Enum: Schema.optionalKey(NonEmptyString),
      EnumList: Schema.optionalKey(NonEmptyStringList),
      Integer: Schema.optionalKey(
        Schema.Number.annotate({
          description: "A control parameter that is a integer.",
        }).check(Schema.isInt()),
      ),
      IntegerList: IntegerList,
      String: Schema.optionalKey(NonEmptyString),
      StringList: Schema.optionalKey(NonEmptyStringList),
    }),
    Schema.Struct({
      Boolean: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "A control parameter that is a boolean.",
        }),
      ),
      Double: Schema.optionalKey(
        Schema.Number.annotate({
          description: "A control parameter that is a double.",
        }).check(Schema.isFinite()),
      ),
      Enum: Schema.optionalKey(NonEmptyString),
      EnumList: Schema.optionalKey(NonEmptyStringList),
      Integer: Schema.optionalKey(
        Schema.Number.annotate({
          description: "A control parameter that is a integer.",
        }).check(Schema.isInt()),
      ),
      IntegerList: Schema.optionalKey(IntegerList),
      String: NonEmptyString,
      StringList: Schema.optionalKey(NonEmptyStringList),
    }),
    Schema.Struct({
      Boolean: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "A control parameter that is a boolean.",
        }),
      ),
      Double: Schema.optionalKey(
        Schema.Number.annotate({
          description: "A control parameter that is a double.",
        }).check(Schema.isFinite()),
      ),
      Enum: Schema.optionalKey(NonEmptyString),
      EnumList: Schema.optionalKey(NonEmptyStringList),
      Integer: Schema.optionalKey(
        Schema.Number.annotate({
          description: "A control parameter that is a integer.",
        }).check(Schema.isInt()),
      ),
      IntegerList: Schema.optionalKey(IntegerList),
      String: Schema.optionalKey(NonEmptyString),
      StringList: NonEmptyStringList,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ParameterValue" });

const ParameterConfiguration = Schema.Struct({
  ValueType: Schema.Literals(["DEFAULT", "CUSTOM"]),
  Value: Schema.optionalKey(ParameterValue),
}).annotate({ identifier: "ParameterConfiguration" });

const Parameters = Schema.Record(
  Schema.String.check(resourcePattern_1),
  ParameterConfiguration,
).annotate({ identifier: "Parameters" });

const ResourceInputProperties = Schema.Struct({
  SecurityControlId: Schema.optionalKey(NonEmptyString),
  SecurityControlArn: Schema.optionalKey(NonEmptyString),
  LastUpdateReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The most recent reason for updating the customizable properties of a security control. This differs from the UpdateReason field of the BatchUpdateStandardsControlAssociations API, which tracks the reason for updating the enablement status of a control. This field accepts alphanumeric characters in addition to white spaces, dashes, and underscores.",
    }).check(resourcePattern_2),
  ),
  Parameters: Parameters,
});

export type AWSSecurityControlProps = typeof AWSSecurityControlPropsSchema.Type;

export const AWSSecurityControlResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "securityhub",
    resource: "securitycontrol",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SecurityControlId"]],
    },
    primaryIdentifier: ["/properties/SecurityControlId"],
  });

export const AWSSecurityControlPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSecurityControlResourceSchema,
);

export type AWSSecurityControlOutputs =
  typeof AWSSecurityControlOutputsSchema.Type;

export const AWSSecurityControlOutputsSchema = Schema.Struct({
  SecurityControlId: Schema.optionalKey(NonEmptyString),
});

export type AWSSecurityControlRequest =
  typeof AWSSecurityControlRequestSchema.Type;

export const AWSSecurityControlRequestSchema = ResourceInputProperties;

/**
 * The AWSSecurityControlResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSecurityControlResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securityhub"),
  resource: Schema.tag("securitycontrol"),
});

/**
 * The AWSSecurityControlResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSecurityControlResource<
  Props = AWSSecurityControlProps,
> extends ResourceDeclaration<
  typeof AWSSecurityControlResourceTypeSchema.Type,
  Props
> {
  /**
   * The SecurityControlId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SecurityControlId() {
    return this.readOutput(
      "SecurityControlId",
      Schema.requiredKey(
        AWSSecurityControlOutputsSchema.fields.SecurityControlId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSecurityControlOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSecurityControlOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSecurityControlDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSecurityControlDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSecurityControlResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecurityControlResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSecurityControlResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSecurityControlResource(fields);
}

/**
 * The AWSSecurityControl function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSecurityControl = Effect.fn("AWSSecurityControl")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSecurityControlProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSecurityControlPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSecurityControlResourceTypeSchema,
      {
        propsSchema: AWSSecurityControlPropsSchema,
        requestSchema: AWSSecurityControlRequestSchema,
        outputsSchema: AWSSecurityControlOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSecurityControlResource =
      createAWSSecurityControlDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

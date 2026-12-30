// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const OptionSetting = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the option that has settings that you can set.",
    }),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description: "The current value of the option setting.",
    }),
  ),
}).annotate({
  description:
    "The ``OptionSetting`` property type specifies the value for an option within an ``OptionSetting`` property.",
  identifier: "OptionSetting",
});

const OptionConfiguration = Schema.Struct({
  DBSecurityGroupMemberships: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description: "A list of DB security groups used for this option.",
      })
      .check(Schema.isUnique()),
  ),
  OptionName: Schema.String.annotate({
    description: "The configuration of options to include in a group.",
  }),
  OptionSettings: Schema.optionalKey(
    Schema.Array(OptionSetting).annotate({
      description: "The option settings to include in an option group.",
    }),
  ),
  OptionVersion: Schema.optionalKey(
    Schema.String.annotate({ description: "The version for the option." }),
  ),
  Port: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The optional port for the option.",
    }).check(Schema.isInt()),
  ),
  VpcSecurityGroupMemberships: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description: "A list of VPC security group names used for this option.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "The ``OptionConfiguration`` property type specifies an individual option, and its settings, within an ``AWS::RDS::OptionGroup`` resource.",
  identifier: "OptionConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A key is the required name of the tag. The string value can be from 1 to 128 Unicode characters in length and can't be prefixed with ``aws:`` or ``rds:``. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-@]*)$\").",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A value is the optional value of the tag. The string value can be from 1 to 256 Unicode characters in length and can't be prefixed with ``aws:`` or ``rds:``. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-@]*)$\").",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description:
    "Metadata assigned to an Amazon RDS resource consisting of a key-value pair.\n For more information, see [Tagging Amazon RDS resources](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html) in the *Amazon RDS User Guide* or [Tagging Amazon Aurora and Amazon RDS resources](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_Tagging.html) in the *Amazon Aurora User Guide*.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  OptionGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the option group to be created.\n Constraints:\n  +  Must be 1 to 255 letters, numbers, or hyphens\n  +  First character must be a letter\n  +  Can't end with a hyphen or contain two consecutive hyphens\n\n Example: ``myoptiongroup``\n If you don't specify a value for ``OptionGroupName`` property, a name is automatically created for the option group.\n  This value is stored as a lowercase string.",
    }),
  ),
  OptionGroupDescription: Schema.String.annotate({
    description: "The description of the option group.",
  }),
  EngineName: Schema.String.annotate({
    description:
      "Specifies the name of the engine that this option group should be associated with.\n Valid Values:\n  +   ``mariadb``\n  +   ``mysql``\n  +   ``oracle-ee``\n  +   ``oracle-ee-cdb``\n  +   ``oracle-se2``\n  +   ``oracle-se2-cdb``\n  +   ``postgres``\n  +   ``sqlserver-ee``\n  +   ``sqlserver-se``\n  +   ``sqlserver-ex``\n  +   ``sqlserver-web``",
  }),
  MajorEngineVersion: Schema.String.annotate({
    description:
      "Specifies the major version of the engine that this option group should be associated with.",
  }),
  OptionConfigurations: Schema.optionalKey(
    Schema.Array(OptionConfiguration).annotate({
      description: "A list of all available options for an option group.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Tags to assign to the option group.",
    }),
  ),
});

export type AWSOptionGroupProps = typeof AWSOptionGroupPropsSchema.Type;

export const AWSOptionGroupResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "rds",
    resource: "optiongroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["EngineName"],
        ["MajorEngineVersion"],
        ["OptionGroupDescription"],
        ["OptionGroupName"],
      ],
    },
    primaryIdentifier: ["/properties/OptionGroupName"],
  },
);

export const AWSOptionGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOptionGroupResourceSchema,
);

export type AWSOptionGroupOutputs = typeof AWSOptionGroupOutputsSchema.Type;

export const AWSOptionGroupOutputsSchema = Schema.Struct({
  OptionGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the option group to be created.\n Constraints:\n  +  Must be 1 to 255 letters, numbers, or hyphens\n  +  First character must be a letter\n  +  Can't end with a hyphen or contain two consecutive hyphens\n\n Example: ``myoptiongroup``\n If you don't specify a value for ``OptionGroupName`` property, a name is automatically created for the option group.\n  This value is stored as a lowercase string.",
    }),
  ),
});

export type AWSOptionGroupRequest = typeof AWSOptionGroupRequestSchema.Type;

export const AWSOptionGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSOptionGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOptionGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rds"),
  resource: Schema.tag("optiongroup"),
});

/**
 * The AWSOptionGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOptionGroupResource<
  Props = AWSOptionGroupProps,
> extends ResourceDeclaration<
  typeof AWSOptionGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The OptionGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OptionGroupName() {
    return this.readOutput(
      "OptionGroupName",
      Schema.requiredKey(AWSOptionGroupOutputsSchema.fields.OptionGroupName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSOptionGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSOptionGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSOptionGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOptionGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOptionGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOptionGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOptionGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOptionGroupResource(fields);
}

/**
 * The AWSOptionGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOptionGroup = Effect.fn("AWSOptionGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSOptionGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSOptionGroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSOptionGroupResourceTypeSchema,
    {
      propsSchema: AWSOptionGroupPropsSchema,
      requestSchema: AWSOptionGroupRequestSchema,
      outputsSchema: AWSOptionGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSOptionGroupResource = createAWSOptionGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

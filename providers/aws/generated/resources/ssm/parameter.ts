// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-[a-z0-9-]+)*:ssm:[a-z0-9-]+:[0-9]{12}:parameter\\/.+",
    "u",
  ),
);

const ResourceInputAlternatives = Schema.Literals([
  "String",
  "StringList",
]).annotate({
  description:
    "The type of parameter.\n  Parameters of type ``SecureString`` are not supported by CFNlong.",
});

const ResourceInputAlternatives_1 = Schema.Literals([
  "Standard",
  "Advanced",
  "Intelligent-Tiering",
]).annotate({ description: "The parameter tier." });

const ResourceInputAlternatives_2 = Schema.Literals([
  "text",
  "aws:ec2:image",
]).annotate({
  description:
    "The data type of the parameter, such as ``text`` or ``aws:ec2:image``. The default is ``text``.",
});

export type AWSParameterProps = typeof AWSParameterPropsSchema.Type;

export const AWSParameterResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ssm",
  resource: "parameter",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSParameterPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Type: ResourceInputAlternatives,
    Value: Schema.String.annotate({
      description:
        "The parameter value.\n  If type is ``StringList``, the system returns a comma-separated string with no spaces between commas in the ``Value`` field.",
    }),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Information about the parameter.",
      }),
    ),
    Policies: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Information about the policies assigned to a parameter.\n [Assigning parameter policies](https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-policies.html) in the *User Guide*.",
      }),
    ),
    AllowedPattern: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A regular expression used to validate the parameter value. For example, for ``String`` types with values restricted to numbers, you can specify the following: ``AllowedPattern=^\\d+$``",
      }),
    ),
    Tier: Schema.optionalKey(ResourceInputAlternatives_1),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description:
          "Optional metadata that you assign to a resource in the form of an arbitrary set of tags (key-value pairs). Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a SYS parameter to identify the type of resource to which it applies, the environment, or the type of configuration data referenced by the parameter.",
      }),
    ),
    DataType: Schema.optionalKey(ResourceInputAlternatives_2),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the parameter.\n  The reported maximum length of 2048 characters for a parameter name includes 1037 characters that are reserved for internal use by SYS. The maximum length for a parameter name that you specify is 1011 characters.\n This count of 1011 characters includes the characters in the ARN that precede the name you specify. This ARN length will vary depending on your partition and Region. For example, the following 45 characters count toward the 1011 character maximum for a parameter created in the US East (Ohio) Region: ``arn:aws:ssm:us-east-2:111122223333:parameter/``.",
      }),
    ),
  }),
  AWSParameterResourceSchema,
);

export type AWSParameterOutputs = typeof AWSParameterOutputsSchema.Type;

export const AWSParameterOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(resourcePattern_2),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the parameter.\n  The reported maximum length of 2048 characters for a parameter name includes 1037 characters that are reserved for internal use by SYS. The maximum length for a parameter name that you specify is 1011 characters.\n This count of 1011 characters includes the characters in the ARN that precede the name you specify. This ARN length will vary depending on your partition and Region. For example, the following 45 characters count toward the 1011 character maximum for a parameter created in the US East (Ohio) Region: ``arn:aws:ssm:us-east-2:111122223333:parameter/``.",
    }),
  ),
});

export type AWSParameterRequest = typeof AWSParameterRequestSchema.Type;

export const AWSParameterRequestSchema = Schema.Struct({
  Type: ResourceInputAlternatives,
  Value: Schema.String.annotate({
    description:
      "The parameter value.\n  If type is ``StringList``, the system returns a comma-separated string with no spaces between commas in the ``Value`` field.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "Information about the parameter." }),
  ),
  Policies: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Information about the policies assigned to a parameter.\n [Assigning parameter policies](https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-policies.html) in the *User Guide*.",
    }),
  ),
  AllowedPattern: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A regular expression used to validate the parameter value. For example, for ``String`` types with values restricted to numbers, you can specify the following: ``AllowedPattern=^\\d+$``",
    }),
  ),
  Tier: Schema.optionalKey(ResourceInputAlternatives_1),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description:
        "Optional metadata that you assign to a resource in the form of an arbitrary set of tags (key-value pairs). Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a SYS parameter to identify the type of resource to which it applies, the environment, or the type of configuration data referenced by the parameter.",
    }),
  ),
  DataType: Schema.optionalKey(ResourceInputAlternatives_2),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the parameter.\n  The reported maximum length of 2048 characters for a parameter name includes 1037 characters that are reserved for internal use by SYS. The maximum length for a parameter name that you specify is 1011 characters.\n This count of 1011 characters includes the characters in the ARN that precede the name you specify. This ARN length will vary depending on your partition and Region. For example, the following 45 characters count toward the 1011 character maximum for a parameter created in the US East (Ohio) Region: ``arn:aws:ssm:us-east-2:111122223333:parameter/``.",
    }),
  ),
});

export const AWSParameterResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ssm"),
  resource: Schema.Literal("parameter"),
});

/**
 * The AWSParameterResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSParameterResource<
  Props = AWSParameterProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ssm";
  readonly resource: "parameter";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "ssm",
        resource: "parameter",
      },
    });
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSParameterOutputs>["Arn"] {
    const value: Required<AWSParameterOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSParameterOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * The Name getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Name(): Required<AWSParameterOutputs>["Name"] {
    const value: Required<AWSParameterOutputs>["Name"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Name",
        Schema.requiredKey(AWSParameterOutputsSchema.fields.Name),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSParameterOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSParameterOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSParameterDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSParameterDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSParameterResource<Props> {
  const resource: AWSParameterResource<Props> = new AWSParameterResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSParameter = Effect.fn("AWSParameter")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSParameterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSParameterPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSParameterResourceTypeSchema, {
    propsSchema: AWSParameterPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSParameterRequestSchema,
    outputsSchema: AWSParameterOutputsSchema,
    props,
  });
  const resource: AWSParameterResource = createAWSParameterDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});

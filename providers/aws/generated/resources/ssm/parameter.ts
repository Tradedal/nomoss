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

/**
 * The AWSParameterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSParameterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ssm"),
  resource: Schema.tag("parameter"),
});

/**
 * The AWSParameterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSParameterResource<
  Props = AWSParameterProps,
> extends ResourceDeclaration<
  typeof AWSParameterResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSParameterOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSParameterOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSParameterOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSParameterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSParameterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSParameterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSParameterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSParameterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSParameterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSParameterResource(fields);
}

/**
 * The AWSParameter function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSParameter = Effect.fn("AWSParameter")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSParameterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSParameterPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSParameterResourceTypeSchema,
    {
      propsSchema: AWSParameterPropsSchema,
      requestSchema: AWSParameterRequestSchema,
      outputsSchema: AWSParameterOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSParameterResource = createAWSParameterDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

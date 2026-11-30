// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface GenerateSecretString {
  readonly ExcludeUppercase?: boolean;
  readonly RequireEachIncludedType?: boolean;
  readonly IncludeSpace?: boolean;
  readonly ExcludeCharacters?: string;
  readonly GenerateStringKey?: string;
  readonly PasswordLength?: number;
  readonly ExcludePunctuation?: boolean;
  readonly ExcludeLowercase?: boolean;
  readonly SecretStringTemplate?: string;
  readonly ExcludeNumbers?: boolean;
}

const GenerateSecretString = Schema.Struct({
  ExcludeUppercase: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to exclude uppercase letters from the password. If you don't include this switch, the password can contain uppercase letters.",
    }),
  ),
  RequireEachIncludedType: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to include at least one upper and lowercase letter, one number, and one punctuation. If you don't include this switch, the password contains at least one of every character type.",
    }),
  ),
  IncludeSpace: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to include the space character. If you include this switch, the password can contain space characters.",
    }),
  ),
  ExcludeCharacters: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A string of the characters that you don't want in the password.",
    }),
  ),
  GenerateStringKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The JSON key name for the key/value pair, where the value is the generated password. This pair is added to the JSON structure specified by the ``SecretStringTemplate`` parameter. If you specify this parameter, then you must also specify ``SecretStringTemplate``.",
    }),
  ),
  PasswordLength: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The length of the password. If you don't include this parameter, the default length is 32 characters.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  ExcludePunctuation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to exclude the following punctuation characters from the password: ``! \" # $ % & ' ( ) * + , - . / : ; < = > ? @ [ \\ ] ^ _ ` { | } ~``. If you don't include this switch, the password can contain punctuation.",
    }),
  ),
  ExcludeLowercase: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to exclude lowercase letters from the password. If you don't include this switch, the password can contain lowercase letters.",
    }),
  ),
  SecretStringTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A template that the generated string must match. When you make a change to this property, a new secret version is created.",
    }),
  ),
  ExcludeNumbers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to exclude numbers from the password. If you don't include this switch, the password can contain numbers.",
    }),
  ),
}).annotate({
  description:
    "Generates a random password. We recommend that you specify the maximum length and include every character type that the system you are generating a password for can support.\n *Required permissions:*``secretsmanager:GetRandomPassword``. For more information, see [IAM policy actions for Secrets Manager](https://docs.aws.amazon.com/service-authorization/latest/reference/list_awssecretsmanager.html#awssecretsmanager-actions-as-permissions) and [Authentication and access control in Secrets Manager](https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access.html).",
  identifier: "GenerateSecretString",
});

interface ReplicaRegion {
  readonly KmsKeyId?: string;
  readonly Region: string;
}

const ReplicaRegion = Schema.Struct({
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN, key ID, or alias of the KMS key to encrypt the secret. If you don't include this field, Secrets Manager uses ``aws/secretsmanager``.",
    }),
  ),
  Region: Schema.String.annotate({
    description:
      'A string that represents a ``Region``, for example "us-east-1".',
  }),
}).annotate({
  description:
    "Specifies a ``Region`` and the ``KmsKeyId`` for a replica secret.",
  identifier: "ReplicaRegion",
});

interface Tag {
  readonly Value: string;
  readonly Key: string;
}

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description: "The string value associated with the key of the tag.",
  }),
  Key: Schema.String.annotate({
    description: "The key identifier, or name, of the tag.",
  }),
}).annotate({
  description: "A structure that contains information about a tag.",
  identifier: "Tag",
});

export interface AWSSecretProps {
  readonly Description?: string;
  readonly KmsKeyId?: string;
  readonly SecretString?: string;
  readonly GenerateSecretString?: GenerateSecretString;
  readonly ReplicaRegions?: ReadonlyArray<ReplicaRegion>;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Name?: string;
  readonly Type?: string;
}

export const AWSSecretResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "secretsmanager",
  resource: "secret",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSSecretPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "The description of the secret." }),
    ),
    KmsKeyId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ARN, key ID, or alias of the KMS key that Secrets Manager uses to encrypt the secret value in the secret. An alias is always prefixed by ``alias/``, for example ``alias/aws/secretsmanager``. For more information, see [About aliases](https://docs.aws.amazon.com/kms/latest/developerguide/alias-about.html).\n To use a KMS key in a different account, use the key ARN or the alias ARN.\n If you don't specify this value, then Secrets Manager uses the key ``aws/secretsmanager``. If that key doesn't yet exist, then Secrets Manager creates it for you automatically the first time it encrypts the secret value.\n If the secret is in a different AWS account from the credentials calling the API, then you can't use ``aws/secretsmanager`` to encrypt the secret, and you must create and use a customer managed KMS key.",
      }),
    ),
    SecretString: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The text to encrypt and store in the secret. We recommend you use a JSON structure of key/value pairs for your secret value. To generate a random password, use ``GenerateSecretString`` instead. If you omit both ``GenerateSecretString`` and ``SecretString``, you create an empty secret. When you make a change to this property, a new secret version is created.",
      }),
    ),
    GenerateSecretString: Schema.optionalKey(GenerateSecretString),
    ReplicaRegions: Schema.optionalKey(
      Schema.Array(ReplicaRegion).annotate({
        description:
          "A custom type that specifies a ``Region`` and the ``KmsKeyId`` for a replica secret.",
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).annotate({
        description:
          'A list of tags to attach to the secret. Each tag is a key and value pair of strings in a JSON text string, for example:\n  ``[{"Key":"CostCenter","Value":"12345"},{"Key":"environment","Value":"production"}]`` \n Secrets Manager tag key names are case sensitive. A tag with the key "ABC" is a different tag from one with key "abc".\n Stack-level tags, tags you apply to the CloudFormation stack, are also attached to the secret. \n If you check tags in permissions policies as part of your security strategy, then adding or removing a tag can change permissions. If the completion of this operation would result in you losing your permissions for this secret, then Secrets Manager blocks the operation and returns an ``Access Denied`` error. For more information, see [Control access to secrets using tags](https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples.html#tag-secrets-abac) and [Limit access to identities with tags that match secrets\' tags](https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples.html#auth-and-access_tags2).\n For information about how to format a JSON parameter for the various command line tool environments, see [Using JSON for Parameters](https://docs.aws.amazon.com/cli/latest/userguide/cli-using-param.html#cli-using-param-json). If your command-line tool or SDK requires quotation marks around the parameter, you should use single quotes to avoid confusion with the double quotes required in the JSON text.\n The following restrictions apply to tags:\n  +  Maximum number of tags per secret: 50\n  +  Maximum key length: 127 Unicode characters in UTF-8\n  +  Maximum value length: 255 Unicode characters in UTF-8\n  +  Tag keys and values are case sensitive.\n  +  Do not use the ``aws:`` prefix in your tag names or values because AWS reserves it for AWS use. You can\'t edit or delete tag names or values with this prefix. Tags with this prefix do not count against your tags per secret limit.\n  +  If you use your tagging schema across multiple services and resources, other services might have restrictions on allowed characters. Generally allowed characters: letters, spaces, and numbers representable in UTF-8, plus the following special characters: + - = . _ : / @.',
      }),
    ),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the new secret.\n The secret name can contain ASCII letters, numbers, and the following characters: /_+=.@-\n Do not end your secret name with a hyphen followed by six characters. If you do so, you risk confusion and unexpected results when searching for a secret by partial ARN. Secrets Manager automatically adds a hyphen and six random characters after the secret name at the end of the ARN.",
      }),
    ),
    Type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The exact string that identifies the third-party partner that holds the external secret. For more information, see [Managed external secret partners](https://docs.aws.amazon.com/secretsmanager/latest/userguide/mes-partners.html).",
      }),
    ),
  }),
  AWSSecretResourceSchema,
);

export interface AWSSecretOutputs {
  readonly Id?: string;
}

export const AWSSecretOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export interface AWSSecretRequest {
  readonly Description?: string;
  readonly KmsKeyId?: string;
  readonly SecretString?: string;
  readonly GenerateSecretString?: GenerateSecretString;
  readonly ReplicaRegions?: ReadonlyArray<ReplicaRegion>;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Name?: string;
  readonly Type?: string;
}

export const AWSSecretRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description of the secret." }),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN, key ID, or alias of the KMS key that Secrets Manager uses to encrypt the secret value in the secret. An alias is always prefixed by ``alias/``, for example ``alias/aws/secretsmanager``. For more information, see [About aliases](https://docs.aws.amazon.com/kms/latest/developerguide/alias-about.html).\n To use a KMS key in a different account, use the key ARN or the alias ARN.\n If you don't specify this value, then Secrets Manager uses the key ``aws/secretsmanager``. If that key doesn't yet exist, then Secrets Manager creates it for you automatically the first time it encrypts the secret value.\n If the secret is in a different AWS account from the credentials calling the API, then you can't use ``aws/secretsmanager`` to encrypt the secret, and you must create and use a customer managed KMS key.",
    }),
  ),
  SecretString: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The text to encrypt and store in the secret. We recommend you use a JSON structure of key/value pairs for your secret value. To generate a random password, use ``GenerateSecretString`` instead. If you omit both ``GenerateSecretString`` and ``SecretString``, you create an empty secret. When you make a change to this property, a new secret version is created.",
    }),
  ),
  GenerateSecretString: Schema.optionalKey(GenerateSecretString),
  ReplicaRegions: Schema.optionalKey(
    Schema.Array(ReplicaRegion).annotate({
      description:
        "A custom type that specifies a ``Region`` and the ``KmsKeyId`` for a replica secret.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        'A list of tags to attach to the secret. Each tag is a key and value pair of strings in a JSON text string, for example:\n  ``[{"Key":"CostCenter","Value":"12345"},{"Key":"environment","Value":"production"}]`` \n Secrets Manager tag key names are case sensitive. A tag with the key "ABC" is a different tag from one with key "abc".\n Stack-level tags, tags you apply to the CloudFormation stack, are also attached to the secret. \n If you check tags in permissions policies as part of your security strategy, then adding or removing a tag can change permissions. If the completion of this operation would result in you losing your permissions for this secret, then Secrets Manager blocks the operation and returns an ``Access Denied`` error. For more information, see [Control access to secrets using tags](https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples.html#tag-secrets-abac) and [Limit access to identities with tags that match secrets\' tags](https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples.html#auth-and-access_tags2).\n For information about how to format a JSON parameter for the various command line tool environments, see [Using JSON for Parameters](https://docs.aws.amazon.com/cli/latest/userguide/cli-using-param.html#cli-using-param-json). If your command-line tool or SDK requires quotation marks around the parameter, you should use single quotes to avoid confusion with the double quotes required in the JSON text.\n The following restrictions apply to tags:\n  +  Maximum number of tags per secret: 50\n  +  Maximum key length: 127 Unicode characters in UTF-8\n  +  Maximum value length: 255 Unicode characters in UTF-8\n  +  Tag keys and values are case sensitive.\n  +  Do not use the ``aws:`` prefix in your tag names or values because AWS reserves it for AWS use. You can\'t edit or delete tag names or values with this prefix. Tags with this prefix do not count against your tags per secret limit.\n  +  If you use your tagging schema across multiple services and resources, other services might have restrictions on allowed characters. Generally allowed characters: letters, spaces, and numbers representable in UTF-8, plus the following special characters: + - = . _ : / @.',
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the new secret.\n The secret name can contain ASCII letters, numbers, and the following characters: /_+=.@-\n Do not end your secret name with a hyphen followed by six characters. If you do so, you risk confusion and unexpected results when searching for a secret by partial ARN. Secrets Manager automatically adds a hyphen and six random characters after the secret name at the end of the ARN.",
    }),
  ),
  Type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The exact string that identifies the third-party partner that holds the external secret. For more information, see [Managed external secret partners](https://docs.aws.amazon.com/secretsmanager/latest/userguide/mes-partners.html).",
    }),
  ),
});

/**
 * The AWSSecretRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSSecretRelationshipIssues = [
  {
    propertyPath: ["KmsKeyId"],
    sourceType: "AWS::KMS::Key",
    sourceProperties: [["Arn"], ["KeyId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

export const AWSSecretResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("secretsmanager"),
  resource: Schema.Literal("secret"),
});

/**
 * The AWSSecretResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSSecretResource<Props = AWSSecretProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "secretsmanager";
  readonly resource: "secret";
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
        service: "secretsmanager",
        resource: "secret",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSSecretOutputs>["Id"] {
    const value: Required<AWSSecretOutputs>["Id"] = ResourceOutputBinding.value(
      this.binding,
      this.key,
      "Id",
      Schema.requiredKey(AWSSecretOutputsSchema.fields.Id),
    );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSSecretDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecretResource<Props> {
  const resource: AWSSecretResource<Props> = new AWSSecretResource<Props>(
    key,
    props,
    binding,
  );

  return resource;
}

/**
 * The AWSSecret resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSSecret = Effect.fn("AWSSecret")(function* (input: {
  logicalId: string;
  props: AWSSecretProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSSecretPropsSchema)(input.props);

  yield* declaration.registerEntity(AWSSecretResourceTypeSchema, {
    propsSchema: AWSSecretPropsSchema,
    requestSchema: AWSSecretRequestSchema,
    outputsSchema: AWSSecretOutputsSchema,
    props,
  });

  const resource: AWSSecretResource = createAWSSecretDeclaration(
    key,
    props,
    declaration.outputs,
  );

  return resource;
});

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

interface HostedRotationLambda {
  readonly Runtime?: string;
  readonly KmsKeyArn?: string;
  readonly MasterSecretArn?: string;
  readonly RotationLambdaName?: string;
  readonly RotationType: string;
  readonly ExcludeCharacters?: string;
  readonly VpcSecurityGroupIds?: string;
  readonly MasterSecretKmsKeyArn?: string;
  readonly SuperuserSecretArn?: string;
  readonly SuperuserSecretKmsKeyArn?: string;
  readonly VpcSubnetIds?: string;
}

const HostedRotationLambda = Schema.Struct({
  Runtime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The python runtime associated with the Lambda function",
    }),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the KMS key that Secrets Manager uses to encrypt the secret. If you don't specify this value, then Secrets Manager uses the key aws/secretsmanager. If aws/secretsmanager doesn't yet exist, then Secrets Manager creates it for you automatically the first time it encrypts the secret value.",
    }),
  ),
  MasterSecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the secret that contains superuser credentials, if you use the alternating users rotation strategy. CloudFormation grants the execution role for the Lambda rotation function GetSecretValue permission to the secret in this property.",
    }),
  ),
  RotationLambdaName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the Lambda rotation function.",
    }),
  ),
  RotationType: Schema.String.annotate({
    description: "The type of rotation template to use",
  }),
  ExcludeCharacters: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A string of the characters that you don't want in the password.",
    }),
  ),
  VpcSecurityGroupIds: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A comma-separated list of security group IDs applied to the target database.",
    }),
  ),
  MasterSecretKmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the KMS key that Secrets Manager used to encrypt the superuser secret, if you use the alternating users strategy and the superuser secret is encrypted with a customer managed key. You don't need to specify this property if the superuser secret is encrypted using the key aws/secretsmanager. CloudFormation grants the execution role for the Lambda rotation function Decrypt, DescribeKey, and GenerateDataKey permission to the key in this property.",
    }),
  ),
  SuperuserSecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the secret that contains superuser credentials, if you use the alternating users rotation strategy. CloudFormation grants the execution role for the Lambda rotation function GetSecretValue permission to the secret in this property.",
    }),
  ),
  SuperuserSecretKmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the KMS key that Secrets Manager used to encrypt the superuser secret, if you use the alternating users strategy and the superuser secret is encrypted with a customer managed key. You don't need to specify this property if the superuser secret is encrypted using the key aws/secretsmanager. CloudFormation grants the execution role for the Lambda rotation function Decrypt, DescribeKey, and GenerateDataKey permission to the key in this property.",
    }),
  ),
  VpcSubnetIds: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A comma separated list of VPC subnet IDs of the target database network. The Lambda rotation function is in the same subnet group.",
    }),
  ),
}).annotate({ identifier: "HostedRotationLambda" });

interface ExternalSecretRotationMetadataItem {
  readonly Value: string;
  readonly Key: string;
}

const ExternalSecretRotationMetadataItem = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value for the metadata item. You can specify a value that's 1 to 2048 characters in length.",
  }),
  Key: Schema.String.annotate({
    description:
      "The key name of the metadata item. You can specify a value that's 1 to 256 characters in length.",
  }),
}).annotate({
  description:
    "The metadata needed to successfully rotate a managed external secret. Each metadata item is a key and value pair of strings in a JSON text string.",
  identifier: "ExternalSecretRotationMetadataItem",
});

interface RotationRules {
  readonly ScheduleExpression?: string;
  readonly Duration?: string;
  readonly AutomaticallyAfterDays?: number;
}

const RotationRules = Schema.Struct({
  ScheduleExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A cron() or rate() expression that defines the schedule for rotating your secret. Secrets Manager rotation schedules use UTC time zone.",
    }),
  ),
  Duration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The length of the rotation window in hours, for example 3h for a three hour window. Secrets Manager rotates your secret at any time during this window. The window must not extend into the next rotation window or the next UTC day. The window starts according to the ScheduleExpression. If you don't specify a Duration, for a ScheduleExpression in hours, the window automatically closes after one hour. For a ScheduleExpression in days, the window automatically closes at the end of the UTC day.",
    }),
  ),
  AutomaticallyAfterDays: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of days between automatic scheduled rotations of the secret. You can use this value to check that your secret meets your compliance guidelines for how often secrets must be rotated.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({ identifier: "RotationRules" });

export interface AWSRotationScheduleProps {
  readonly HostedRotationLambda?: HostedRotationLambda;
  readonly SecretId: string;
  readonly ExternalSecretRotationMetadata?: ReadonlyArray<ExternalSecretRotationMetadataItem>;
  readonly ExternalSecretRotationRoleArn?: string;
  readonly RotateImmediatelyOnUpdate?: boolean;
  readonly RotationLambdaARN?: string;
  readonly RotationRules?: RotationRules;
}

export const AWSRotationScheduleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "secretsmanager",
    resource: "rotationschedule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SecretId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSRotationSchedulePropsSchema = annotateResourceSchema(
  Schema.Struct({
    HostedRotationLambda: Schema.optionalKey(HostedRotationLambda),
    SecretId: Schema.String.annotate({
      description: "The ARN or name of the secret to rotate.",
    }),
    ExternalSecretRotationMetadata: Schema.optionalKey(
      Schema.Array(ExternalSecretRotationMetadataItem).annotate({
        description:
          "The list of metadata needed to successfully rotate a managed external secret.",
      }),
    ),
    ExternalSecretRotationRoleArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ARN of the IAM role that is used by Secrets Manager to rotate a managed external secret.",
      }),
    ),
    RotateImmediatelyOnUpdate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether to rotate the secret immediately or wait until the next scheduled rotation window.",
      }),
    ),
    RotationLambdaARN: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ARN of an existing Lambda rotation function. To specify a rotation function that is also defined in this template, use the Ref function.",
      }),
    ),
    RotationRules: Schema.optionalKey(RotationRules),
  }),
  AWSRotationScheduleResourceSchema,
);

export interface AWSRotationScheduleOutputs {
  readonly Id?: string;
}

export const AWSRotationScheduleOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the secret." }),
  ),
});

export interface AWSRotationScheduleRequest {
  readonly HostedRotationLambda?: HostedRotationLambda;
  readonly SecretId: string;
  readonly ExternalSecretRotationMetadata?: ReadonlyArray<ExternalSecretRotationMetadataItem>;
  readonly ExternalSecretRotationRoleArn?: string;
  readonly RotateImmediatelyOnUpdate?: boolean;
  readonly RotationLambdaARN?: string;
  readonly RotationRules?: RotationRules;
}

export const AWSRotationScheduleRequestSchema = Schema.Struct({
  HostedRotationLambda: Schema.optionalKey(HostedRotationLambda),
  SecretId: Schema.String.annotate({
    description: "The ARN or name of the secret to rotate.",
  }),
  ExternalSecretRotationMetadata: Schema.optionalKey(
    Schema.Array(ExternalSecretRotationMetadataItem).annotate({
      description:
        "The list of metadata needed to successfully rotate a managed external secret.",
    }),
  ),
  ExternalSecretRotationRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the IAM role that is used by Secrets Manager to rotate a managed external secret.",
    }),
  ),
  RotateImmediatelyOnUpdate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to rotate the secret immediately or wait until the next scheduled rotation window.",
    }),
  ),
  RotationLambdaARN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of an existing Lambda rotation function. To specify a rotation function that is also defined in this template, use the Ref function.",
    }),
  ),
  RotationRules: Schema.optionalKey(RotationRules),
});

/**
 * The AWSRotationScheduleRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSRotationScheduleRelationshipIssues = [];

export const AWSRotationScheduleResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("secretsmanager"),
  resource: Schema.Literal("rotationschedule"),
});

/**
 * The AWSRotationScheduleResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSRotationScheduleResource<
  Props = AWSRotationScheduleProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "secretsmanager";
  readonly resource: "rotationschedule";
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
        resource: "rotationschedule",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSRotationScheduleOutputs>["Id"] {
    const value: Required<AWSRotationScheduleOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSRotationScheduleOutputsSchema.fields.Id),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSRotationScheduleDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRotationScheduleResource<Props> {
  const resource: AWSRotationScheduleResource<Props> =
    new AWSRotationScheduleResource<Props>(key, props, binding);

  return resource;
}

/**
 * The AWSRotationSchedule resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSRotationSchedule = Effect.fn("AWSRotationSchedule")(
  function* (input: { logicalId: string; props: AWSRotationScheduleProps }) {
    const graph = yield* ResourceGraphBuilder;

    const key: ResourceKey = { logicalId: input.logicalId };

    const declaration = yield* graph.resource(key);

    const props = yield* Schema.decodeEffect(AWSRotationSchedulePropsSchema)(
      input.props,
    );

    yield* declaration.registerEntity(AWSRotationScheduleResourceTypeSchema, {
      propsSchema: AWSRotationSchedulePropsSchema,
      requestSchema: AWSRotationScheduleRequestSchema,
      outputsSchema: AWSRotationScheduleOutputsSchema,
      props,
    });

    const resource: AWSRotationScheduleResource =
      createAWSRotationScheduleDeclaration(key, props, declaration.outputs);

    return resource;
  },
);

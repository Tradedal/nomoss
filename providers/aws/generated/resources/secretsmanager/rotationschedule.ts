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
    }).check(Schema.isInt()),
  ),
}).annotate({ identifier: "RotationRules" });

const ResourceInputProperties = Schema.Struct({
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

export type AWSRotationScheduleProps =
  typeof AWSRotationSchedulePropsSchema.Type;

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
  ResourceInputProperties,
  AWSRotationScheduleResourceSchema,
);

export type AWSRotationScheduleOutputs =
  typeof AWSRotationScheduleOutputsSchema.Type;

export const AWSRotationScheduleOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the secret." }),
  ),
});

export type AWSRotationScheduleRequest =
  typeof AWSRotationScheduleRequestSchema.Type;

export const AWSRotationScheduleRequestSchema = ResourceInputProperties;

/**
 * The AWSRotationScheduleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRotationScheduleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("secretsmanager"),
  resource: Schema.tag("rotationschedule"),
});

/**
 * The AWSRotationScheduleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRotationScheduleResource<
  Props = AWSRotationScheduleProps,
> extends ResourceDeclaration<
  typeof AWSRotationScheduleResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRotationScheduleOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRotationScheduleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRotationScheduleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRotationScheduleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRotationScheduleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRotationScheduleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRotationScheduleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRotationScheduleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRotationScheduleResource(fields);
}

/**
 * The AWSRotationSchedule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRotationSchedule = Effect.fn("AWSRotationSchedule")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRotationScheduleProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRotationSchedulePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRotationScheduleResourceTypeSchema,
      {
        propsSchema: AWSRotationSchedulePropsSchema,
        requestSchema: AWSRotationScheduleRequestSchema,
        outputsSchema: AWSRotationScheduleOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRotationScheduleResource =
      createAWSRotationScheduleDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

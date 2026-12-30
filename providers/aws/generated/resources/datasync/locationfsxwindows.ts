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
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:/-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):secretsmanager:[a-z-0-9]+:[0-9]{12}:secret:.*|)$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):kms:[a-z-0-9]+:[0-9]{12}:key\\/.*|)$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*|)$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^([A-Za-z0-9]+[A-Za-z0-9-.]*)*[A-Za-z0-9-]*[A-Za-z0-9]$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]*:[0-9]{12}:file-system\\/fs-.*$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^.{0,104}$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/.*$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^[^\\x5B\\x5D\\\\/:;|=,+*?]{1,104}$", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("^(efs|nfs|s3|smb|fsxw):\\/\\/[a-zA-Z0-9./\\-]+$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description: "The value for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const CmkSecretConfig = Schema.Struct({
  SecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the ARN for an AWS Secrets Manager secret, managed by DataSync.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_3),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the ARN for the customer-managed AWS KMS key used to encrypt the secret specified for SecretArn. DataSync provides this key to AWS Secrets Manager.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_4),
  ),
}).annotate({
  description:
    "Specifies configuration information for a DataSync-managed secret, such as an authentication token or set of credentials that DataSync uses to access a specific transfer location, and a customer-managed AWS KMS key.",
  identifier: "CmkSecretConfig",
});

const CustomSecretConfig = Schema.Struct({
  SecretArn: Schema.String.annotate({
    description:
      "Specifies the ARN for a customer created AWS Secrets Manager secret.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_3),
  SecretAccessRoleArn: Schema.String.annotate({
    description:
      "Specifies the ARN for the AWS Identity and Access Management role that DataSync uses to access the secret specified for SecretArn.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_5),
}).annotate({
  description:
    "Specifies configuration information for a customer-managed secret, such as an authentication token or set of credentials that DataSync uses to access a specific transfer location, and an IAM role that DataSync can assume and access the customer-managed secret.",
  identifier: "CustomSecretConfig",
});

const ResourceInputProperties = Schema.Struct({
  Domain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the Windows domain that the FSx for Windows server belongs to.",
    }).check(Schema.isMaxCodePoints(253), resourcePattern_6),
  ),
  FsxFilesystemArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) for the FSx for Windows file system.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_7),
  ),
  Password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The password of the user who has the permissions to access files and folders in the FSx for Windows file system.",
    }).check(Schema.isMaxCodePoints(104), resourcePattern_8),
  ),
  SecurityGroupArns: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_9),
  ).annotate({
    description:
      "The ARNs of the security groups that are to use to configure the FSx for Windows file system.",
  }),
  Subdirectory: Schema.optionalKey(
    Schema.String.annotate({
      description: "A subdirectory in the location's path.",
    }).check(Schema.isMaxCodePoints(4096), resourcePattern_10),
  ),
  User: Schema.String.annotate({
    description:
      "The user who has the permissions to access files and folders in the FSx for Windows file system.",
  }).check(Schema.isMaxCodePoints(104), resourcePattern_11),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
});

const ManagedSecretConfig = Schema.Struct({
  SecretArn: Schema.String.annotate({
    description: "Specifies the ARN for an AWS Secrets Manager secret.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_3),
}).annotate({
  description:
    "Specifies configuration information for a DataSync-managed secret, such as an authentication token or set of credentials that DataSync uses to access a specific transfer location. DataSync uses the default AWS-managed KMS key to encrypt this secret in AWS Secrets Manager.",
  identifier: "ManagedSecretConfig",
});

export type AWSLocationFSxWindowsProps =
  typeof AWSLocationFSxWindowsPropsSchema.Type;

export const AWSLocationFSxWindowsResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "datasync",
    resource: "locationfsxwindows",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["FsxFilesystemArn"], ["SecurityGroupArns"]],
    },
    primaryIdentifier: ["/properties/LocationArn"],
  });

export const AWSLocationFSxWindowsPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLocationFSxWindowsResourceSchema,
);

export type AWSLocationFSxWindowsOutputs =
  typeof AWSLocationFSxWindowsOutputsSchema.Type;

export const AWSLocationFSxWindowsOutputsSchema = Schema.Struct({
  LocationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Amazon FSx for Windows file system location that is created.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_12),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL of the FSx for Windows location that was described.",
    }).check(Schema.isMaxCodePoints(4356), resourcePattern_13),
  ),
  ManagedSecretConfig: Schema.optionalKey(ManagedSecretConfig),
});

export type AWSLocationFSxWindowsRequest =
  typeof AWSLocationFSxWindowsRequestSchema.Type;

export const AWSLocationFSxWindowsRequestSchema = ResourceInputProperties;

/**
 * The AWSLocationFSxWindowsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLocationFSxWindowsResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datasync"),
  resource: Schema.tag("locationfsxwindows"),
});

/**
 * The AWSLocationFSxWindowsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLocationFSxWindowsResource<
  Props = AWSLocationFSxWindowsProps,
> extends ResourceDeclaration<
  typeof AWSLocationFSxWindowsResourceTypeSchema.Type,
  Props
> {
  /**
   * The LocationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationArn() {
    return this.readOutput(
      "LocationArn",
      Schema.requiredKey(AWSLocationFSxWindowsOutputsSchema.fields.LocationArn),
    );
  }
  /**
   * The LocationUri getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationUri() {
    return this.readOutput(
      "LocationUri",
      Schema.requiredKey(AWSLocationFSxWindowsOutputsSchema.fields.LocationUri),
    );
  }
  /**
   * The ManagedSecretConfig getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ManagedSecretConfig() {
    return this.readOutput(
      "ManagedSecretConfig",
      Schema.requiredKey(
        AWSLocationFSxWindowsOutputsSchema.fields.ManagedSecretConfig,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLocationFSxWindowsOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSLocationFSxWindowsOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLocationFSxWindowsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLocationFSxWindowsDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLocationFSxWindowsResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLocationFSxWindowsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLocationFSxWindowsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLocationFSxWindowsResource(fields);
}

/**
 * The AWSLocationFSxWindows function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLocationFSxWindows = Effect.fn("AWSLocationFSxWindows")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLocationFSxWindowsProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSLocationFSxWindowsPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLocationFSxWindowsResourceTypeSchema,
      {
        propsSchema: AWSLocationFSxWindowsPropsSchema,
        requestSchema: AWSLocationFSxWindowsRequestSchema,
        outputsSchema: AWSLocationFSxWindowsOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLocationFSxWindowsResource =
      createAWSLocationFSxWindowsDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

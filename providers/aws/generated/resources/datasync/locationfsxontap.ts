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
  new globalThis.RegExp(
    "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):secretsmanager:[a-z-0-9]+:[0-9]{12}:secret:.*|)$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):kms:[a-z-0-9]+:[0-9]{12}:key\\/.*|)$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*|)$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^([A-Za-z0-9]+[A-Za-z0-9-.]*)*[A-Za-z0-9-]*[A-Za-z0-9]$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^.{0,104}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[^\\x5B\\x5D\\\\/:;|=,+*?]{1,104}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:/-]+$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:storage-virtual-machine\\/fs-[0-9a-f]+\\/svm-[0-9a-f]{17,}$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp(
    "^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\\/\\/[a-zA-Z0-9.:/\\-]+$",
    "u",
  ),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:file-system\\/fs-[0-9a-f]+$",
    "u",
  ),
);

const NfsMountOptions = Schema.Struct({
  Version: Schema.optionalKey(
    Schema.Literals(["AUTOMATIC", "NFS3", "NFS4_0", "NFS4_1"]).annotate({
      description:
        "The specific NFS version that you want DataSync to use to mount your NFS share.",
    }),
  ),
}).annotate({
  description:
    "The NFS mount options that DataSync can use to mount your NFS share.",
  identifier: "NfsMountOptions",
});

const NFS = Schema.Struct({ MountOptions: NfsMountOptions }).annotate({
  description: "NFS protocol configuration for FSx ONTAP file system.",
  identifier: "NFS",
});

const SmbMountOptions = Schema.Struct({
  Version: Schema.optionalKey(
    Schema.Literals(["AUTOMATIC", "SMB2", "SMB3"]).annotate({
      description:
        "The specific SMB version that you want DataSync to use to mount your SMB share.",
    }),
  ),
}).annotate({
  description: "The mount options used by DataSync to access the SMB server.",
  identifier: "SmbMountOptions",
});

const CmkSecretConfig = Schema.Struct({
  SecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the ARN for an AWS Secrets Manager secret, managed by DataSync.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_1),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the ARN for the customer-managed AWS KMS key used to encrypt the secret specified for SecretArn. DataSync provides this key to AWS Secrets Manager.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_2),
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
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_1),
  SecretAccessRoleArn: Schema.String.annotate({
    description:
      "Specifies the ARN for the AWS Identity and Access Management role that DataSync uses to access the secret specified for SecretArn.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_3),
}).annotate({
  description:
    "Specifies configuration information for a customer-managed secret, such as an authentication token or set of credentials that DataSync uses to access a specific transfer location, and an IAM role that DataSync can assume and access the customer-managed secret.",
  identifier: "CustomSecretConfig",
});

const ManagedSecretConfig = Schema.Struct({
  SecretArn: Schema.String.annotate({
    description: "Specifies the ARN for an AWS Secrets Manager secret.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_1),
}).annotate({
  description:
    "Specifies configuration information for a DataSync-managed secret, such as an authentication token or set of credentials that DataSync uses to access a specific transfer location. DataSync uses the default AWS-managed KMS key to encrypt this secret in AWS Secrets Manager.",
  identifier: "ManagedSecretConfig",
});

const SMB = Schema.Struct({
  MountOptions: SmbMountOptions,
  Domain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the Windows domain that the SMB server belongs to.",
    }).check(Schema.isMaxCodePoints(253), resourcePattern_4),
  ),
  Password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The password of the user who can mount the share and has the permissions to access files and folders in the SMB share.",
    }).check(Schema.isMaxCodePoints(104), resourcePattern_5),
  ),
  User: Schema.String.annotate({
    description:
      "The user who can mount the share, has the permissions to access files and folders in the SMB share.",
  }).check(Schema.isMaxCodePoints(104), resourcePattern_6),
  CmkSecretConfig: Schema.optionalKey(CmkSecretConfig),
  CustomSecretConfig: Schema.optionalKey(CustomSecretConfig),
  ManagedSecretConfig: Schema.optionalKey(ManagedSecretConfig),
}).annotate({
  description: "SMB protocol configuration for FSx ONTAP file system.",
  identifier: "SMB",
});

const Protocol = Schema.Struct({
  NFS: Schema.optionalKey(NFS),
  SMB: Schema.optionalKey(SMB),
}).annotate({
  description: "Configuration settings for NFS or SMB protocol.",
  identifier: "Protocol",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_7,
  ),
  Value: Schema.String.annotate({
    description: "The value for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_8,
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  StorageVirtualMachineArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) for the FSx ONTAP SVM.",
  }).check(Schema.isMaxCodePoints(162), resourcePattern_9),
  SecurityGroupArns: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_10),
  )
    .annotate({
      description:
        "The ARNs of the security groups that are to use to configure the FSx ONTAP file system.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  Protocol: Schema.optionalKey(Protocol),
  Subdirectory: Schema.optionalKey(
    Schema.String.annotate({
      description: "A subdirectory in the location's path.",
    }).check(Schema.isMaxCodePoints(4096), resourcePattern_11),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSLocationFSxONTAPProps =
  typeof AWSLocationFSxONTAPPropsSchema.Type;

export const AWSLocationFSxONTAPResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "datasync",
    resource: "locationfsxontap",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["StorageVirtualMachineArn"], ["SecurityGroupArns"]],
    },
    primaryIdentifier: ["/properties/LocationArn"],
  });

export const AWSLocationFSxONTAPPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLocationFSxONTAPResourceSchema,
);

export type AWSLocationFSxONTAPOutputs =
  typeof AWSLocationFSxONTAPOutputsSchema.Type;

export const AWSLocationFSxONTAPOutputsSchema = Schema.Struct({
  LocationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Amazon FSx ONTAP file system location that is created.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_12),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL of the FSx ONTAP file system that was described.",
    }).check(Schema.isMaxCodePoints(4360), resourcePattern_13),
  ),
  FsxFilesystemArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) for the FSx ONAP file system.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_14),
  ),
});

export type AWSLocationFSxONTAPRequest =
  typeof AWSLocationFSxONTAPRequestSchema.Type;

export const AWSLocationFSxONTAPRequestSchema = ResourceInputProperties;

/**
 * The AWSLocationFSxONTAPResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLocationFSxONTAPResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datasync"),
  resource: Schema.tag("locationfsxontap"),
});

/**
 * The AWSLocationFSxONTAPResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLocationFSxONTAPResource<
  Props = AWSLocationFSxONTAPProps,
> extends ResourceDeclaration<
  typeof AWSLocationFSxONTAPResourceTypeSchema.Type,
  Props
> {
  /**
   * The LocationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationArn() {
    return this.readOutput(
      "LocationArn",
      Schema.requiredKey(AWSLocationFSxONTAPOutputsSchema.fields.LocationArn),
    );
  }
  /**
   * The LocationUri getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationUri() {
    return this.readOutput(
      "LocationUri",
      Schema.requiredKey(AWSLocationFSxONTAPOutputsSchema.fields.LocationUri),
    );
  }
  /**
   * The FsxFilesystemArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FsxFilesystemArn() {
    return this.readOutput(
      "FsxFilesystemArn",
      Schema.requiredKey(
        AWSLocationFSxONTAPOutputsSchema.fields.FsxFilesystemArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLocationFSxONTAPOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLocationFSxONTAPOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLocationFSxONTAPDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLocationFSxONTAPDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLocationFSxONTAPResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLocationFSxONTAPResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLocationFSxONTAPResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLocationFSxONTAPResource(fields);
}

/**
 * The AWSLocationFSxONTAP function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLocationFSxONTAP = Effect.fn("AWSLocationFSxONTAP")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLocationFSxONTAPProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSLocationFSxONTAPPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLocationFSxONTAPResourceTypeSchema,
      {
        propsSchema: AWSLocationFSxONTAPPropsSchema,
        requestSchema: AWSLocationFSxONTAPRequestSchema,
        outputsSchema: AWSLocationFSxONTAPOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLocationFSxONTAPResource =
      createAWSLocationFSxONTAPDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/.*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:subnet\\/.*$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:/-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]*:[0-9]{12}:file-system\\/fs-.*$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]+:[0-9]{12}:access-point\\/fsap-[0-9a-f]{8,40}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^(efs|nfs|s3|smb|fsxw):\\/\\/[a-zA-Z0-9.\\-/]+$", "u"),
);

const Ec2Config = Schema.Struct({
  SecurityGroupArns: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_1),
  )
    .annotate({
      description:
        "The Amazon Resource Names (ARNs) of the security groups that are configured for the Amazon EC2 resource.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  SubnetArn: Schema.String.annotate({
    description:
      "The ARN of the subnet that DataSync uses to access the target EFS file system.",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_2),
}).annotate({
  description:
    "The subnet and security group that DataSync uses to access target EFS file system.",
  identifier: "Ec2Config",
});

const ResourceInputAlternatives = Schema.Literals(["NONE", "TLS1_2"]).annotate({
  description:
    "Protocol that is used for encrypting the traffic exchanged between the DataSync Agent and the EFS file system.",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({
    description: "The value for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_4,
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

export type AWSLocationEFSProps = typeof AWSLocationEFSPropsSchema.Type;

export const AWSLocationEFSResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "datasync",
    resource: "locationefs",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Ec2Config"], ["EfsFilesystemArn"]],
    },
    primaryIdentifier: ["/properties/LocationArn"],
  },
);

export const AWSLocationEFSPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Ec2Config: Ec2Config,
    EfsFilesystemArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("efs"),
              resource: Schema.Literal("filesystem"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The Amazon Resource Name (ARN) for the Amazon EFS file system.",
        }).check(Schema.isMaxCodePoints(128), resourcePattern_5),
      ]),
    ),
    AccessPointArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) for the Amazon EFS Access point that DataSync uses when accessing the EFS file system.",
      }).check(Schema.isMaxCodePoints(128), resourcePattern_6),
    ),
    FileSystemAccessRoleArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the AWS IAM role that the DataSync will assume when mounting the EFS file system.",
      }).check(Schema.isMaxCodePoints(128), resourcePattern_7),
    ),
    InTransitEncryption: Schema.optionalKey(ResourceInputAlternatives),
    Subdirectory: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A subdirectory in the location's path. This subdirectory in the EFS file system is used to read data from the EFS source location or write data to the EFS destination.",
      }).check(Schema.isMaxCodePoints(4096), resourcePattern_8),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSLocationEFSResourceSchema,
);

export type AWSLocationEFSOutputs = typeof AWSLocationEFSOutputsSchema.Type;

export const AWSLocationEFSOutputsSchema = Schema.Struct({
  LocationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Amazon EFS file system location that is created.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_9),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL of the EFS location that was described.",
    }).check(Schema.isMaxCodePoints(4356), resourcePattern_10),
  ),
});

export type AWSLocationEFSRequest = typeof AWSLocationEFSRequestSchema.Type;

export const AWSLocationEFSRequestSchema = Schema.Struct({
  Ec2Config: Ec2Config,
  EfsFilesystemArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) for the Amazon EFS file system.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_5),
  ),
  AccessPointArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) for the Amazon EFS Access point that DataSync uses when accessing the EFS file system.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_6),
  ),
  FileSystemAccessRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the AWS IAM role that the DataSync will assume when mounting the EFS file system.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_7),
  ),
  InTransitEncryption: Schema.optionalKey(ResourceInputAlternatives),
  Subdirectory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A subdirectory in the location's path. This subdirectory in the EFS file system is used to read data from the EFS source location or write data to the EFS destination.",
    }).check(Schema.isMaxCodePoints(4096), resourcePattern_8),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSLocationEFSResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLocationEFSResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datasync"),
  resource: Schema.tag("locationefs"),
});

/**
 * The AWSLocationEFSResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLocationEFSResource<
  Props = AWSLocationEFSProps,
> extends ResourceDeclaration<
  typeof AWSLocationEFSResourceTypeSchema.Type,
  Props
> {
  /**
   * The LocationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationArn() {
    return this.readOutput(
      "LocationArn",
      Schema.requiredKey(AWSLocationEFSOutputsSchema.fields.LocationArn),
    );
  }
  /**
   * The LocationUri getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationUri() {
    return this.readOutput(
      "LocationUri",
      Schema.requiredKey(AWSLocationEFSOutputsSchema.fields.LocationUri),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLocationEFSOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLocationEFSOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLocationEFSDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLocationEFSDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLocationEFSResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLocationEFSResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLocationEFSResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLocationEFSResource(fields);
}

/**
 * The AWSLocationEFS function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLocationEFS = Effect.fn("AWSLocationEFS")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLocationEFSProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLocationEFSPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLocationEFSResourceTypeSchema,
    {
      propsSchema: AWSLocationEFSPropsSchema,
      requestSchema: AWSLocationEFSRequestSchema,
      outputsSchema: AWSLocationEFSOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLocationEFSResource = createAWSLocationEFSDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

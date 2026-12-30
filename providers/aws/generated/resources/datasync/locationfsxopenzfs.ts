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
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:file-system\\/fs-[0-9a-f]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^(efs|nfs|s3|smb|fsxw|hdfs|fsxl|fsxz):\\/\\/[a-zA-Z0-9.:/\\-]+$",
    "u",
  ),
);

const MountOptions = Schema.Struct({
  Version: Schema.optionalKey(
    Schema.Literals(["AUTOMATIC", "NFS3", "NFS4_0", "NFS4_1"]).annotate({
      description:
        "The specific NFS version that you want DataSync to use to mount your NFS share.",
    }),
  ),
}).annotate({
  description:
    "The NFS mount options that DataSync can use to mount your NFS share.",
  identifier: "MountOptions",
});

const NFS = Schema.Struct({ MountOptions: MountOptions }).annotate({
  description: "FSx OpenZFS file system NFS protocol information",
  identifier: "NFS",
});

const Protocol = Schema.Struct({ NFS: Schema.optionalKey(NFS) }).annotate({
  description:
    "Configuration settings for an NFS or SMB protocol, currently only support NFS",
  identifier: "Protocol",
});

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

const ResourceInputProperties = Schema.Struct({
  FsxFilesystemArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) for the FSx OpenZFS file system.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_3),
  ),
  SecurityGroupArns: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_4),
  )
    .annotate({
      description:
        "The ARNs of the security groups that are to use to configure the FSx OpenZFS file system.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  Protocol: Protocol,
  Subdirectory: Schema.optionalKey(
    Schema.String.annotate({
      description: "A subdirectory in the location's path.",
    }).check(Schema.isMaxCodePoints(4096), resourcePattern_5),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSLocationFSxOpenZFSProps =
  typeof AWSLocationFSxOpenZFSPropsSchema.Type;

export const AWSLocationFSxOpenZFSResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "datasync",
    resource: "locationfsxopenzfs",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["FsxFilesystemArn"], ["SecurityGroupArns"]],
    },
    primaryIdentifier: ["/properties/LocationArn"],
  });

export const AWSLocationFSxOpenZFSPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLocationFSxOpenZFSResourceSchema,
);

export type AWSLocationFSxOpenZFSOutputs =
  typeof AWSLocationFSxOpenZFSOutputsSchema.Type;

export const AWSLocationFSxOpenZFSOutputsSchema = Schema.Struct({
  LocationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Amazon FSx OpenZFS file system location that is created.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_6),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL of the FSx OpenZFS that was described.",
    }).check(Schema.isMaxCodePoints(4356), resourcePattern_7),
  ),
});

export type AWSLocationFSxOpenZFSRequest =
  typeof AWSLocationFSxOpenZFSRequestSchema.Type;

export const AWSLocationFSxOpenZFSRequestSchema = ResourceInputProperties;

/**
 * The AWSLocationFSxOpenZFSResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLocationFSxOpenZFSResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datasync"),
  resource: Schema.tag("locationfsxopenzfs"),
});

/**
 * The AWSLocationFSxOpenZFSResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLocationFSxOpenZFSResource<
  Props = AWSLocationFSxOpenZFSProps,
> extends ResourceDeclaration<
  typeof AWSLocationFSxOpenZFSResourceTypeSchema.Type,
  Props
> {
  /**
   * The LocationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationArn() {
    return this.readOutput(
      "LocationArn",
      Schema.requiredKey(AWSLocationFSxOpenZFSOutputsSchema.fields.LocationArn),
    );
  }
  /**
   * The LocationUri getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationUri() {
    return this.readOutput(
      "LocationUri",
      Schema.requiredKey(AWSLocationFSxOpenZFSOutputsSchema.fields.LocationUri),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLocationFSxOpenZFSOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSLocationFSxOpenZFSOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLocationFSxOpenZFSDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLocationFSxOpenZFSDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLocationFSxOpenZFSResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLocationFSxOpenZFSResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLocationFSxOpenZFSResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLocationFSxOpenZFSResource(fields);
}

/**
 * The AWSLocationFSxOpenZFS function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLocationFSxOpenZFS = Effect.fn("AWSLocationFSxOpenZFS")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLocationFSxOpenZFSProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSLocationFSxOpenZFSPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLocationFSxOpenZFSResourceTypeSchema,
      {
        propsSchema: AWSLocationFSxOpenZFSPropsSchema,
        requestSchema: AWSLocationFSxOpenZFSRequestSchema,
        outputsSchema: AWSLocationFSxOpenZFSOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLocationFSxOpenZFSResource =
      createAWSLocationFSxOpenZFSDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);

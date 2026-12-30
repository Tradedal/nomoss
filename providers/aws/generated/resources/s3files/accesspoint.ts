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
  new globalThis.RegExp("^[0-9]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-7]{3,4}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(\\/|(\\/(?!\\.)[^$#<>;;`|&?{}^*/\\n]+){1,4})$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(.+)$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}|fs-[0-9a-f]{17,40})$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}\\/access-point\\/fsap-[0-9a-f]{17,40}|fsap-[0-9a-f]{17,40})$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}\\/access-point\\/fsap-[0-9a-f]{17,40}$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^((\\d{12})|(\\d{4}-\\d{4}-\\d{4}))$", "u"),
);

const AccessPointTag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Value: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
}).annotate({ identifier: "AccessPointTag" });

const PosixUser = Schema.Struct({
  Uid: Schema.String.annotate({
    description:
      "The POSIX user ID used for all file system operations using this access point.",
  }).check(resourcePattern_1),
  Gid: Schema.String.annotate({
    description:
      "The POSIX group ID used for all file system operations using this access point.",
  }).check(resourcePattern_1),
  SecondaryGids: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_1)).annotate({
      description:
        "Secondary POSIX group IDs used for all file system operations using this access point.",
    }),
  ),
}).annotate({ identifier: "PosixUser" });

const CreationPermissions = Schema.Struct({
  OwnerUid: Schema.String.annotate({
    description:
      "Specifies the POSIX user ID to apply to the RootDirectory. Accepts values from 0 to 2^32 (4294967295).",
  }).check(resourcePattern_1),
  OwnerGid: Schema.String.annotate({
    description:
      "Specifies the POSIX group ID to apply to the RootDirectory. Accepts values from 0 to 2^32 (4294967295).",
  }).check(resourcePattern_1),
  Permissions: Schema.String.annotate({
    description:
      "Specifies the POSIX permissions to apply to the RootDirectory, in the format of an octal number representing the file's mode bits.",
  }).check(resourcePattern_2),
}).annotate({ identifier: "CreationPermissions" });

const RootDirectory = Schema.Struct({
  Path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the path on the EFS file system to expose as the root directory to NFS clients using the access point to access the EFS file system. A path can have up to four subdirectories. If the specified path does not exist, you are required to provide the CreationPermissions.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_3,
    ),
  ),
  CreationPermissions: Schema.optionalKey(CreationPermissions),
}).annotate({ identifier: "RootDirectory" });

const ResourceInputProperties = Schema.Struct({
  ClientToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "(optional) A string of up to 64 ASCII characters that Amazon EFS uses to ensure idempotent creation.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(AccessPointTag).check(
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
  FileSystemId: Schema.String.annotate({
    description:
      "The ID of the S3 Files file system that the access point provides access to.",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_5),
  PosixUser: Schema.optionalKey(PosixUser),
  RootDirectory: Schema.optionalKey(RootDirectory),
});

export type AWSAccessPointProps = typeof AWSAccessPointPropsSchema.Type;

export const AWSAccessPointResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "s3files",
    resource: "accesspoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["FileSystemId"],
        ["ClientToken"],
        ["PosixUser"],
        ["PosixUser", "Uid"],
        ["PosixUser", "Gid"],
        ["PosixUser", "SecondaryGids"],
        ["RootDirectory"],
        ["RootDirectory", "Path"],
        ["RootDirectory", "CreationPermissions"],
        ["RootDirectory", "CreationPermissions", "OwnerUid"],
        ["RootDirectory", "CreationPermissions", "OwnerGid"],
        ["RootDirectory", "CreationPermissions", "Permissions"],
      ],
    },
    primaryIdentifier: ["/properties/AccessPointId"],
  },
);

export const AWSAccessPointPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAccessPointResourceSchema,
);

export type AWSAccessPointOutputs = typeof AWSAccessPointOutputsSchema.Type;

export const AWSAccessPointOutputsSchema = Schema.Struct({
  AccessPointId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_6),
  ),
  AccessPointArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_7),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "available",
      "creating",
      "updating",
      "deleting",
      "deleted",
      "error",
    ]),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(12), resourcePattern_8),
  ),
});

export type AWSAccessPointRequest = typeof AWSAccessPointRequestSchema.Type;

export const AWSAccessPointRequestSchema = ResourceInputProperties;

/**
 * The AWSAccessPointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccessPointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3files"),
  resource: Schema.tag("accesspoint"),
});

/**
 * The AWSAccessPointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccessPointResource<
  Props = AWSAccessPointProps,
> extends ResourceDeclaration<
  typeof AWSAccessPointResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccessPointId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccessPointId() {
    return this.readOutput(
      "AccessPointId",
      Schema.requiredKey(AWSAccessPointOutputsSchema.fields.AccessPointId),
    );
  }
  /**
   * The AccessPointArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccessPointArn() {
    return this.readOutput(
      "AccessPointArn",
      Schema.requiredKey(AWSAccessPointOutputsSchema.fields.AccessPointArn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSAccessPointOutputsSchema.fields.Status),
    );
  }
  /**
   * The OwnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerId() {
    return this.readOutput(
      "OwnerId",
      Schema.requiredKey(AWSAccessPointOutputsSchema.fields.OwnerId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccessPointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAccessPointOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAccessPointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccessPointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccessPointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccessPointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccessPointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccessPointResource(fields);
}

/**
 * The AWSAccessPoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccessPoint = Effect.fn("AWSAccessPoint")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAccessPointProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAccessPointPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAccessPointResourceTypeSchema,
    {
      propsSchema: AWSAccessPointPropsSchema,
      requestSchema: AWSAccessPointRequestSchema,
      outputsSchema: AWSAccessPointOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAccessPointResource = createAWSAccessPointDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

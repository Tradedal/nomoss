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
  new globalThis.RegExp("^[0-7]{3,4}$", "u"),
);

const AccessPointTag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description: "The tag key (String). The key can't start with ``aws:``.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: "The value of the tag key." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
    ),
  ),
}).annotate({
  description:
    "A tag is a key-value pair attached to a file system. Allowed characters in the ``Key`` and ``Value`` properties are letters, white space, and numbers that can be represented in UTF-8, and the following characters:``+ - = . _ : /``",
  identifier: "AccessPointTag",
});

const ResourceInputItems = Schema.Array(AccessPointTag)
  .annotate({
    description:
      "An array of key-value pairs to apply to this resource.\n For more information, see [Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  })
  .check(Schema.isUnique());

const PosixUser = Schema.Struct({
  Uid: Schema.String.annotate({
    description:
      "The POSIX user ID used for all file system operations using this access point.",
  }),
  Gid: Schema.String.annotate({
    description:
      "The POSIX group ID used for all file system operations using this access point.",
  }),
  SecondaryGids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Secondary POSIX group IDs used for all file system operations using this access point.",
    }),
  ),
}).annotate({
  description:
    "The full POSIX identity, including the user ID, group ID, and any secondary group IDs, on the access point that is used for all file system operations performed by NFS clients using the access point.",
  identifier: "PosixUser",
});

const CreationInfo = Schema.Struct({
  OwnerUid: Schema.String.annotate({
    description:
      "Specifies the POSIX user ID to apply to the ``RootDirectory``. Accepts values from 0 to 2^32 (4294967295).",
  }),
  OwnerGid: Schema.String.annotate({
    description:
      "Specifies the POSIX group ID to apply to the ``RootDirectory``. Accepts values from 0 to 2^32 (4294967295).",
  }),
  Permissions: Schema.String.annotate({
    description:
      "Specifies the POSIX permissions to apply to the ``RootDirectory``, in the format of an octal number representing the file's mode bits.",
  }).check(resourcePattern_1),
}).annotate({
  description:
    "Required if the ``RootDirectory`` > ``Path`` specified does not exist. Specifies the POSIX IDs and permissions to apply to the access point's ``RootDirectory`` > ``Path``. If the access point root directory does not exist, EFS creates it with these settings when a client connects to the access point. When specifying ``CreationInfo``, you must include values for all properties.\n Amazon EFS creates a root directory only if you have provided the CreationInfo: OwnUid, OwnGID, and permissions for the directory. If you do not provide this information, Amazon EFS does not create the root directory. If the root directory does not exist, attempts to mount using the access point will fail.\n  If you do not provide ``CreationInfo`` and the specified ``RootDirectory`` does not exist, attempts to mount the file system using the access point will fail.",
  identifier: "CreationInfo",
});

const RootDirectory = Schema.Struct({
  Path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the path on the EFS file system to expose as the root directory to NFS clients using the access point to access the EFS file system. A path can have up to four subdirectories. If the specified path does not exist, you are required to provide the ``CreationInfo``.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
  CreationInfo: Schema.optionalKey(CreationInfo),
}).annotate({
  description:
    "Specifies the directory on the Amazon EFS file system that the access point provides access to. The access point exposes the specified file system path as the root directory of your file system to applications using the access point. NFS clients using the access point can only access data in the access point's ``RootDirectory`` and its subdirectories.",
  identifier: "RootDirectory",
});

export type AWSAccessPointProps = typeof AWSAccessPointPropsSchema.Type;

export const AWSAccessPointResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "efs",
    resource: "accesspoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["FileSystemId"],
        ["ClientToken"],
        ["PosixUser"],
        ["RootDirectory"],
      ],
    },
    primaryIdentifier: ["/properties/AccessPointId"],
  },
);

export const AWSAccessPointPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ClientToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The opaque string specified in the request to ensure idempotent creation.",
      }),
    ),
    AccessPointTags: Schema.optionalKey(ResourceInputItems),
    FileSystemId: Schema.Union([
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
                source: ["FileSystemId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ID of the EFS file system that the access point applies to. Accepts only the ID format for input when specifying a file system, for example ``fs-0123456789abcedf2``.",
      }),
    ]),
    PosixUser: Schema.optionalKey(PosixUser),
    RootDirectory: Schema.optionalKey(RootDirectory),
  }),
  AWSAccessPointResourceSchema,
);

export type AWSAccessPointOutputs = typeof AWSAccessPointOutputsSchema.Type;

export const AWSAccessPointOutputsSchema = Schema.Struct({
  AccessPointId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  Arn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSAccessPointRequest = typeof AWSAccessPointRequestSchema.Type;

export const AWSAccessPointRequestSchema = Schema.Struct({
  ClientToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The opaque string specified in the request to ensure idempotent creation.",
    }),
  ),
  AccessPointTags: Schema.optionalKey(ResourceInputItems),
  FileSystemId: Schema.String.annotate({
    description:
      "The ID of the EFS file system that the access point applies to. Accepts only the ID format for input when specifying a file system, for example ``fs-0123456789abcedf2``.",
  }),
  PosixUser: Schema.optionalKey(PosixUser),
  RootDirectory: Schema.optionalKey(RootDirectory),
});

/**
 * The AWSAccessPointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccessPointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("efs"),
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
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAccessPointOutputsSchema.fields.Arn),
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

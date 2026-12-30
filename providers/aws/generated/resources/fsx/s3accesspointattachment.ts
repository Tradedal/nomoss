// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(fsvol-[0-9a-f]{17,})$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(vpc-[0-9a-f]{8,})$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\\d{12}):[^/].{0,1023}$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-z\\\\-]{1,63}", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^(?=[a-z0-9])[a-z0-9-]{1,48}[a-z0-9]$", "u"),
);

const ResourceInputAlternatives = Schema.Literals([
  "OPENZFS",
  "ONTAP",
]).annotate({
  description:
    "The type of Amazon FSx volume that the S3 access point is attached to.",
});

const OntapUnixFileSystemUser = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the UNIX user.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
}).annotate({ identifier: "OntapUnixFileSystemUser" });

const OntapWindowsFileSystemUser = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the Windows user.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
}).annotate({ identifier: "OntapWindowsFileSystemUser" });

const OntapFileSystemIdentity = Schema.Union(
  [
    Schema.Struct({
      Type: Schema.Literals(["UNIX", "WINDOWS"]).annotate({
        description:
          "Specifies the FSx for ONTAP user identity type, accepts either UNIX or WINDOWS.",
      }),
      UnixUser: OntapUnixFileSystemUser,
      WindowsUser: Schema.optionalKey(OntapWindowsFileSystemUser),
    }),
    Schema.Struct({
      Type: Schema.Literals(["UNIX", "WINDOWS"]).annotate({
        description:
          "Specifies the FSx for ONTAP user identity type, accepts either UNIX or WINDOWS.",
      }),
      UnixUser: Schema.optionalKey(OntapUnixFileSystemUser),
      WindowsUser: OntapWindowsFileSystemUser,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "OntapFileSystemIdentity" });

const S3AccessPointOntapConfiguration = Schema.Struct({
  VolumeId: Schema.String.annotate({
    description:
      "The ID of the FSx for ONTAP volume that the S3 access point is attached to.",
  }).check(
    Schema.isMinCodePoints(23),
    Schema.isMaxCodePoints(23),
    resourcePattern_2,
  ),
  FileSystemIdentity: OntapFileSystemIdentity,
}).annotate({ identifier: "S3AccessPointOntapConfiguration" });

const FileSystemGID = Schema.Struct({
  Gid: Schema.Number.annotate({
    description: "The GID of the file system user.",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(4294967295),
  ),
}).annotate({ identifier: "FileSystemGID" });

const OpenZFSPosixFileSystemUser = Schema.Struct({
  Uid: Schema.Number.annotate({
    description: "The UID of the file system user.",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(4294967295),
  ),
  Gid: Schema.Number.annotate({
    description: "The GID of the file system user.",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(4294967295),
  ),
  SecondaryGids: Schema.optionalKey(
    Schema.Array(FileSystemGID).annotate({
      description: "The list of secondary GIDs for the file system user.",
    }),
  ),
}).annotate({ identifier: "OpenZFSPosixFileSystemUser" });

const OpenZFSFileSystemIdentity = Schema.Struct({
  Type: Schema.Literal("POSIX").annotate({
    description:
      "Specifies the FSx for OpenZFS user identity type, accepts only POSIX.",
  }),
  PosixUser: OpenZFSPosixFileSystemUser,
}).annotate({ identifier: "OpenZFSFileSystemIdentity" });

const S3AccessPointOpenZFSConfiguration = Schema.Struct({
  VolumeId: Schema.String.annotate({
    description:
      "The ID of the FSx for OpenZFS volume that the S3 access point is attached to.",
  }).check(
    Schema.isMinCodePoints(23),
    Schema.isMaxCodePoints(23),
    resourcePattern_2,
  ),
  FileSystemIdentity: OpenZFSFileSystemIdentity,
}).annotate({ identifier: "S3AccessPointOpenZFSConfiguration" });

const S3AccessPointVpcConfiguration = Schema.Struct({
  VpcId: Schema.String.annotate({
    description:
      "Specifies the virtual private cloud (VPC) for the S3 access point VPC configuration, if one exists.",
  }).check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(21),
    resourcePattern_3,
  ),
}).annotate({ identifier: "S3AccessPointVpcConfiguration" });

const S3AccessPoint = Schema.Struct({
  ResourceARN: Schema.optionalKey(
    Schema.String.annotate({ description: "The S3 access point's ARN." }).check(
      Schema.isMinCodePoints(8),
      Schema.isMaxCodePoints(1024),
      resourcePattern_4,
    ),
  ),
  Alias: Schema.optionalKey(
    Schema.String.annotate({
      description: "The S3 access point's alias.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
      resourcePattern_5,
    ),
  ),
  VpcConfiguration: Schema.optionalKey(S3AccessPointVpcConfiguration),
  Policy: Schema.optionalKey(
    Schema.Union([
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(200000),
      ),
    ]).annotate({ description: "The S3 access point's policy." }),
  ),
}).annotate({ identifier: "S3AccessPoint" });

const S3AccessPoint_1 = Schema.Struct({
  ResourceARN: Schema.optionalKey(
    Schema.String.annotate({ description: "The S3 access point's ARN." }).check(
      Schema.isMinCodePoints(8),
      Schema.isMaxCodePoints(1024),
      resourcePattern_4,
    ),
  ),
  Alias: Schema.optionalKey(
    Schema.String.annotate({
      description: "The S3 access point's alias.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
      resourcePattern_5,
    ),
  ),
  VpcConfiguration: Schema.optionalKey(S3AccessPointVpcConfiguration),
  Policy: Schema.optionalKey(
    Schema.Union([
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(200000),
      ),
    ]).annotate({ description: "The S3 access point's policy." }),
  ),
}).annotate({ identifier: "S3AccessPoint_1" });

export type AWSS3AccessPointAttachmentProps =
  typeof AWSS3AccessPointAttachmentPropsSchema.Type;

export const AWSS3AccessPointAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "fsx",
    resource: "s3accesspointattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["Name"],
        ["Type"],
        ["OntapConfiguration"],
        ["OpenZFSConfiguration"],
        ["S3AccessPoint"],
      ],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSS3AccessPointAttachmentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description:
        "The name of the S3 access point attachment; also used for the name of the S3 access point.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(50),
      resourcePattern_6,
    ),
    Type: ResourceInputAlternatives,
    OntapConfiguration: Schema.optionalKey(S3AccessPointOntapConfiguration),
    OpenZFSConfiguration: Schema.optionalKey(S3AccessPointOpenZFSConfiguration),
    S3AccessPoint: Schema.optionalKey(S3AccessPoint),
  }),
  AWSS3AccessPointAttachmentResourceSchema,
);

export type AWSS3AccessPointAttachmentOutputs =
  typeof AWSS3AccessPointAttachmentOutputsSchema.Type;

export const AWSS3AccessPointAttachmentOutputsSchema = Schema.Struct({
  Lifecycle: Schema.optionalKey(
    Schema.Literals([
      "AVAILABLE",
      "CREATING",
      "DELETING",
      "FAILED",
      "MISCONFIGURED",
      "UPDATING",
    ]).annotate({
      description: "The lifecycle status of the S3 access point attachment.",
    }),
  ),
  Name: Schema.String.annotate({
    description:
      "The name of the S3 access point attachment; also used for the name of the S3 access point.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(50),
    resourcePattern_6,
  ),
});

export type AWSS3AccessPointAttachmentRequest =
  typeof AWSS3AccessPointAttachmentRequestSchema.Type;

export const AWSS3AccessPointAttachmentRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "The name of the S3 access point attachment; also used for the name of the S3 access point.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(50),
    resourcePattern_6,
  ),
  Type: ResourceInputAlternatives,
  OntapConfiguration: Schema.optionalKey(S3AccessPointOntapConfiguration),
  OpenZFSConfiguration: Schema.optionalKey(S3AccessPointOpenZFSConfiguration),
  S3AccessPoint: Schema.optionalKey(S3AccessPoint_1),
});

/**
 * The AWSS3AccessPointAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSS3AccessPointAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("fsx"),
  resource: Schema.tag("s3accesspointattachment"),
});

/**
 * The AWSS3AccessPointAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSS3AccessPointAttachmentResource<
  Props = AWSS3AccessPointAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSS3AccessPointAttachmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The Lifecycle getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Lifecycle() {
    return this.readOutput(
      "Lifecycle",
      Schema.requiredKey(
        AWSS3AccessPointAttachmentOutputsSchema.fields.Lifecycle,
      ),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      AWSS3AccessPointAttachmentOutputsSchema.fields.Name,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSS3AccessPointAttachmentOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSS3AccessPointAttachmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSS3AccessPointAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSS3AccessPointAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSS3AccessPointAttachmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSS3AccessPointAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSS3AccessPointAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSS3AccessPointAttachmentResource(fields);
}

/**
 * The AWSS3AccessPointAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSS3AccessPointAttachment = Effect.fn(
  "AWSS3AccessPointAttachment",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSS3AccessPointAttachmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSS3AccessPointAttachmentPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSS3AccessPointAttachmentResourceTypeSchema,
    {
      propsSchema: AWSS3AccessPointAttachmentPropsSchema,
      requestSchema: AWSS3AccessPointAttachmentRequestSchema,
      outputsSchema: AWSS3AccessPointAttachmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSS3AccessPointAttachmentResource =
    createAWSS3AccessPointAttachmentDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

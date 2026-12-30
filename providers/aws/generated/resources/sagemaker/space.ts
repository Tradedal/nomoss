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
    "^arn:aws(-[\\w]+)*:sagemaker:.+:[0-9]{12}:image\\/[a-z0-9]([-.]?[a-z0-9])*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[\\w]+)*:sagemaker:.+:[0-9]{12}:image-version\\/[a-z0-9]([-.]?[a-z0-9])*\\/[0-9]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:studio-lifecycle-config\\/.*",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]([-.]?[a-zA-Z0-9]){0,62}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^https:\\/\\/([.\\-_a-zA-Z0-9]+\\/?){3,1016}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("(s3):\\/\\/([^/]+)\\/?(.*)", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^(?!\\s*$).+", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:space\\/.*",
    "u",
  ),
);

const ResourceSpec = Schema.Struct({
  InstanceType: Schema.optionalKey(
    Schema.Literals([
      "system",
      "ml.t3.micro",
      "ml.t3.small",
      "ml.t3.medium",
      "ml.t3.large",
      "ml.t3.xlarge",
      "ml.t3.2xlarge",
      "ml.m5.large",
      "ml.m5.xlarge",
      "ml.m5.2xlarge",
      "ml.m5.4xlarge",
      "ml.m5.8xlarge",
      "ml.m5.12xlarge",
      "ml.m5.16xlarge",
      "ml.m5.24xlarge",
      "ml.c5.large",
      "ml.c5.xlarge",
      "ml.c5.2xlarge",
      "ml.c5.4xlarge",
      "ml.c5.9xlarge",
      "ml.c5.12xlarge",
      "ml.c5.18xlarge",
      "ml.c5.24xlarge",
      "ml.p3.2xlarge",
      "ml.p3.8xlarge",
      "ml.p3.16xlarge",
      "ml.g4dn.xlarge",
      "ml.g4dn.2xlarge",
      "ml.g4dn.4xlarge",
      "ml.g4dn.8xlarge",
      "ml.g4dn.12xlarge",
      "ml.g4dn.16xlarge",
      "ml.r5.large",
      "ml.r5.xlarge",
      "ml.r5.2xlarge",
      "ml.r5.4xlarge",
      "ml.r5.8xlarge",
      "ml.r5.12xlarge",
      "ml.r5.16xlarge",
      "ml.r5.24xlarge",
      "ml.p3dn.24xlarge",
      "ml.m5d.large",
      "ml.m5d.xlarge",
      "ml.m5d.2xlarge",
      "ml.m5d.4xlarge",
      "ml.m5d.8xlarge",
      "ml.m5d.12xlarge",
      "ml.m5d.16xlarge",
      "ml.m5d.24xlarge",
      "ml.g5.xlarge",
      "ml.g5.2xlarge",
      "ml.g5.4xlarge",
      "ml.g5.8xlarge",
      "ml.g5.12xlarge",
      "ml.g5.16xlarge",
      "ml.g5.24xlarge",
      "ml.g5.48xlarge",
      "ml.p4d.24xlarge",
      "ml.p4de.24xlarge",
      "ml.geospatial.interactive",
      "ml.trn1.2xlarge",
      "ml.trn1.32xlarge",
      "ml.trn1n.32xlarge",
    ]).annotate({
      description: "The instance type that the image version runs on.",
    }),
  ),
  SageMakerImageArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the SageMaker image that the image version belongs to.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
  ),
  SageMakerImageVersionArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the image version created on the instance.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
  ),
  LifecycleConfigArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Lifecycle Configuration to attach to the Resource.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
  ),
}).annotate({ identifier: "ResourceSpec" });

const StudioLifecycleConfigArn = Schema.String.annotate({
  description:
    "The Amazon Resource Name (ARN) of the Lifecycle Configuration to attach to the Resource.",
}).check(
  Schema.isMaxCodePoints(256),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:studio-lifecycle-config\\/.*",
    identifier: "StudioLifecycleConfigArn",
  }),
);

const JupyterServerAppSettings = Schema.Struct({
  DefaultResourceSpec: Schema.optionalKey(ResourceSpec),
  LifecycleConfigArns: Schema.optionalKey(
    Schema.Array(StudioLifecycleConfigArn)
      .annotate({
        description:
          "A list of LifecycleConfigArns available for use with JupyterServer apps.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(30)),
  ),
}).annotate({
  description: "The JupyterServer app settings.",
  identifier: "JupyterServerAppSettings",
});

const CustomImage = Schema.Struct({
  AppImageConfigName: Schema.String.annotate({
    description: "The Name of the AppImageConfig.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_4),
  ImageName: Schema.String.annotate({
    description: "The name of the CustomImage. Must be unique to your account.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_5),
  ImageVersionNumber: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The version number of the CustomImage.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({
  description: "A custom SageMaker image.",
  identifier: "CustomImage",
});

const KernelGatewayAppSettings = Schema.Struct({
  CustomImages: Schema.optionalKey(
    Schema.Array(CustomImage)
      .annotate({
        description:
          "A list of custom SageMaker images that are configured to run as a KernelGateway app.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(30)),
  ),
  DefaultResourceSpec: Schema.optionalKey(ResourceSpec),
  LifecycleConfigArns: Schema.optionalKey(
    Schema.Array(StudioLifecycleConfigArn)
      .annotate({
        description:
          "A list of LifecycleConfigArns available for use with KernelGateway apps.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(30)),
  ),
}).annotate({
  description: "The kernel gateway app settings.",
  identifier: "KernelGatewayAppSettings",
});

const SpaceIdleSettings = Schema.Struct({
  IdleTimeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The space idle timeout value set in minutes",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(525600),
    ),
  ),
}).annotate({ identifier: "SpaceIdleSettings" });

const SpaceAppLifecycleManagement = Schema.Struct({
  IdleSettings: Schema.optionalKey(SpaceIdleSettings),
}).annotate({ identifier: "SpaceAppLifecycleManagement" });

const CodeRepository = Schema.Struct({
  RepositoryUrl: Schema.String.annotate({
    description:
      "A CodeRepository (valid URL) to be used within Jupyter's Git extension.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_6),
}).annotate({ identifier: "CodeRepository" });

const SpaceJupyterLabAppSettings = Schema.Struct({
  DefaultResourceSpec: Schema.optionalKey(ResourceSpec),
  AppLifecycleManagement: Schema.optionalKey(SpaceAppLifecycleManagement),
  CodeRepositories: Schema.optionalKey(
    Schema.Array(CodeRepository)
      .annotate({
        description:
          "A list of CodeRepositories available for use with JupyterLab apps.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(30)),
  ),
}).annotate({
  description: "The JupyterServer app settings.",
  identifier: "SpaceJupyterLabAppSettings",
});

const SpaceCodeEditorAppSettings = Schema.Struct({
  DefaultResourceSpec: Schema.optionalKey(ResourceSpec),
  AppLifecycleManagement: Schema.optionalKey(SpaceAppLifecycleManagement),
}).annotate({
  description: "The CodeEditor app settings.",
  identifier: "SpaceCodeEditorAppSettings",
});

const SpaceEbsVolumeSizeInGb = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(5),
  Schema.isLessThanOrEqualTo(16384).annotate({
    expected: "a value less than or equal to 16384",
    identifier: "SpaceEbsVolumeSizeInGb",
  }),
);

const EbsStorageSettings = Schema.Struct({
  EbsVolumeSizeInGb: SpaceEbsVolumeSizeInGb,
}).annotate({
  description:
    "Properties related to the space's Amazon Elastic Block Store volume.",
  identifier: "EbsStorageSettings",
});

const SpaceStorageSettings = Schema.Struct({
  EbsStorageSettings: Schema.optionalKey(EbsStorageSettings),
}).annotate({ identifier: "SpaceStorageSettings" });

const SpaceManagedResources = Schema.Literals(["ENABLED", "DISABLED"]).annotate(
  {
    description:
      "The flag to enable/disable creation of space managed resources.",
    identifier: "SpaceManagedResources",
  },
);

const RemoteAccess = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  description: "The flag to enable/disable remote access for a space.",
  identifier: "RemoteAccess",
});

const AppType = Schema.Literals([
  "JupyterServer",
  "KernelGateway",
  "TensorBoard",
  "RStudioServerPro",
  "RSessionGateway",
  "JupyterLab",
  "CodeEditor",
]).annotate({ identifier: "AppType" });

const EFSFileSystem = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(11),
    Schema.isMaxCodePoints(21),
    resourcePattern_7,
  ),
}).annotate({ identifier: "EFSFileSystem" });

const FSxLustreFileSystem = Schema.Struct({
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(11),
    Schema.isMaxCodePoints(21),
    resourcePattern_7,
  ),
}).annotate({ identifier: "FSxLustreFileSystem" });

const S3FileSystem = Schema.Struct({
  S3Uri: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_8),
  ),
}).annotate({ identifier: "S3FileSystem" });

const CustomFileSystem = Schema.Struct({
  EFSFileSystem: Schema.optionalKey(EFSFileSystem),
  FSxLustreFileSystem: Schema.optionalKey(FSxLustreFileSystem),
  S3FileSystem: Schema.optionalKey(S3FileSystem),
}).annotate({ identifier: "CustomFileSystem" });

const CustomFileSystems = Schema.Array(CustomFileSystem).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(1),
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "CustomFileSystems",
  }),
);

const SpaceSettings = Schema.Struct({
  JupyterServerAppSettings: Schema.optionalKey(JupyterServerAppSettings),
  KernelGatewayAppSettings: Schema.optionalKey(KernelGatewayAppSettings),
  JupyterLabAppSettings: Schema.optionalKey(SpaceJupyterLabAppSettings),
  CodeEditorAppSettings: Schema.optionalKey(SpaceCodeEditorAppSettings),
  SpaceStorageSettings: Schema.optionalKey(SpaceStorageSettings),
  SpaceManagedResources: Schema.optionalKey(SpaceManagedResources),
  RemoteAccess: Schema.optionalKey(RemoteAccess),
  AppType: Schema.optionalKey(AppType),
  CustomFileSystems: Schema.optionalKey(CustomFileSystems),
}).annotate({
  description:
    "A collection of settings that apply to spaces of Amazon SageMaker Studio. These settings are specified when the CreateSpace API is called.",
  identifier: "SpaceSettings",
});

const Tag = Schema.Struct({
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "Tag" });

const OwnershipSettings = Schema.Struct({
  OwnerUserProfileName: Schema.String.check(
    Schema.isMaxCodePoints(63),
    resourcePattern_4,
  ),
}).annotate({ identifier: "OwnershipSettings" });

const SpaceSharingSettings = Schema.Struct({
  SharingType: Schema.Literals(["Private", "Shared"]),
}).annotate({ identifier: "SpaceSharingSettings" });

const ResourceInputProperties = Schema.Struct({
  DomainId: Schema.String.annotate({
    description: "The ID of the associated Domain.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(63)),
  SpaceName: Schema.String.annotate({
    description: "A name for the Space.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(63)),
  SpaceSettings: Schema.optionalKey(SpaceSettings),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "A list of tags to apply to the space." })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
  OwnershipSettings: Schema.optionalKey(OwnershipSettings),
  SpaceSharingSettings: Schema.optionalKey(SpaceSharingSettings),
  SpaceDisplayName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(64), resourcePattern_9),
  ),
});

export type AWSSpaceProps = typeof AWSSpacePropsSchema.Type;

export const AWSSpaceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sagemaker",
  resource: "space",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["DomainId"],
      ["SpaceName"],
      ["SpaceSharingSettings"],
      ["OwnershipSettings"],
    ],
  },
  primaryIdentifier: ["/properties/DomainId", "/properties/SpaceName"],
});

export const AWSSpacePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSpaceResourceSchema,
);

export type AWSSpaceOutputs = typeof AWSSpaceOutputsSchema.Type;

export const AWSSpaceOutputsSchema = Schema.Struct({
  SpaceArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The space Amazon Resource Name (ARN).",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_10),
  ),
  Url: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  DomainId: Schema.String.annotate({
    description: "The ID of the associated Domain.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(63)),
  SpaceName: Schema.String.annotate({
    description: "A name for the Space.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(63)),
});

export type AWSSpaceRequest = typeof AWSSpaceRequestSchema.Type;

export const AWSSpaceRequestSchema = ResourceInputProperties;

/**
 * The AWSSpaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSpaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("space"),
});

/**
 * The AWSSpaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSpaceResource<
  Props = AWSSpaceProps,
> extends ResourceDeclaration<typeof AWSSpaceResourceTypeSchema.Type, Props> {
  /**
   * The SpaceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SpaceArn() {
    return this.readOutput(
      "SpaceArn",
      Schema.requiredKey(AWSSpaceOutputsSchema.fields.SpaceArn),
    );
  }
  /**
   * The Url getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Url() {
    return this.readOutput(
      "Url",
      Schema.requiredKey(AWSSpaceOutputsSchema.fields.Url),
    );
  }
  /**
   * The DomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainId() {
    return this.readOutput("DomainId", AWSSpaceOutputsSchema.fields.DomainId);
  }
  /**
   * The SpaceName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SpaceName() {
    return this.readOutput("SpaceName", AWSSpaceOutputsSchema.fields.SpaceName);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSpaceOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSSpaceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSpaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSpaceDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSSpaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSpaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSpaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSpaceResource(fields);
}

/**
 * The AWSSpace function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSpace = Effect.fn("AWSSpace")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSpaceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSpacePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSSpaceResourceTypeSchema, {
    propsSchema: AWSSpacePropsSchema,
    requestSchema: AWSSpaceRequestSchema,
    outputsSchema: AWSSpaceOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSSpaceResource = createAWSSpaceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

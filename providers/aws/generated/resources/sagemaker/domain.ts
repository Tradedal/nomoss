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
    "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:studio-lifecycle-config\\/.*|None)$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:training-plan\\/.*|None)$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]([-.]?[a-zA-Z0-9]){0,62}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^https:\\/\\/([.\\-_a-zA-Z0-9]+\\/?){3,1016}$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^\\/\\S*$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("(s3):\\/\\/([^/]+)\\/?(.*)", "u"),
);

const resourcePattern_12 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("^(https|s3):\\/\\/([^/]+)\\/?(.*)$", "u"),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp("[-0-9a-zA-Z]+", "u"),
);

const resourcePattern_16 = Schema.isPattern(
  new globalThis.RegExp("^(https:|http:|www\\.)\\S*", "u"),
);

const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp("^\\d+$", "u"),
);

const resourcePattern_18 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z]{2}-[a-zA-Z\\-]+-\\d+", "u"),
);

const resourcePattern_19 = Schema.isPattern(
  new globalThis.RegExp("^dzd[-_][a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_20 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_21 = Schema.isPattern(
  new globalThis.RegExp("[\\w\\.-]+$", "u"),
);

const resourcePattern_22 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:domain\\/.*",
    "u",
  ),
);

const resourcePattern_23 = Schema.isPattern(
  new globalThis.RegExp("^d-(-*[a-z0-9])+", "u"),
);

const resourcePattern_24 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso::[0-9]+:application\\/[a-zA-Z0-9-_.]+\\/apl-[a-zA-Z0-9]+$",
    "u",
  ),
);

const ResourceInputAlternatives = Schema.Literals([
  "PublicInternetOnly",
  "VpcOnly",
]).annotate({
  description:
    "Specifies the VPC used for non-EFS traffic. The default value is PublicInternetOnly.",
});

const ResourceInputAlternatives_1 = Schema.Literals(["SSO", "IAM"]).annotate({
  description:
    "The mode of authentication that members use to access the domain.",
});

const ResourceInputAlternatives_2 = Schema.Literals([
  "Enabled",
  "Disabled",
  "DefaultAsDomain",
]).annotate({
  description:
    "Indicates whether auto-mounting of an EFS volume is supported for the user profile. ",
});

const AppInstanceType = Schema.Literals([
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
  "ml.m5d.large",
  "ml.m5d.xlarge",
  "ml.m5d.2xlarge",
  "ml.m5d.4xlarge",
  "ml.m5d.8xlarge",
  "ml.m5d.12xlarge",
  "ml.m5d.16xlarge",
  "ml.m5d.24xlarge",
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
  "ml.p3dn.24xlarge",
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
  "ml.g5.xlarge",
  "ml.g5.2xlarge",
  "ml.g5.4xlarge",
  "ml.g5.8xlarge",
  "ml.g5.12xlarge",
  "ml.g5.16xlarge",
  "ml.g5.24xlarge",
  "ml.g5.48xlarge",
  "ml.g6.xlarge",
  "ml.g6.2xlarge",
  "ml.g6.4xlarge",
  "ml.g6.8xlarge",
  "ml.g6.12xlarge",
  "ml.g6.16xlarge",
  "ml.g6.24xlarge",
  "ml.g6.48xlarge",
  "ml.g6e.xlarge",
  "ml.g6e.2xlarge",
  "ml.g6e.4xlarge",
  "ml.g6e.8xlarge",
  "ml.g6e.12xlarge",
  "ml.g6e.16xlarge",
  "ml.g6e.24xlarge",
  "ml.g6e.48xlarge",
  "ml.geospatial.interactive",
  "ml.p4d.24xlarge",
  "ml.p4de.24xlarge",
  "ml.trn1.2xlarge",
  "ml.trn1.32xlarge",
  "ml.trn1n.32xlarge",
  "ml.p5.48xlarge",
  "ml.p5e.48xlarge",
  "ml.p5en.48xlarge",
  "ml.m6i.large",
  "ml.m6i.xlarge",
  "ml.m6i.2xlarge",
  "ml.m6i.4xlarge",
  "ml.m6i.8xlarge",
  "ml.m6i.12xlarge",
  "ml.m6i.16xlarge",
  "ml.m6i.24xlarge",
  "ml.m6i.32xlarge",
  "ml.m7i.large",
  "ml.m7i.xlarge",
  "ml.m7i.2xlarge",
  "ml.m7i.4xlarge",
  "ml.m7i.8xlarge",
  "ml.m7i.12xlarge",
  "ml.m7i.16xlarge",
  "ml.m7i.24xlarge",
  "ml.m7i.48xlarge",
  "ml.c6i.large",
  "ml.c6i.xlarge",
  "ml.c6i.2xlarge",
  "ml.c6i.4xlarge",
  "ml.c6i.8xlarge",
  "ml.c6i.12xlarge",
  "ml.c6i.16xlarge",
  "ml.c6i.24xlarge",
  "ml.c6i.32xlarge",
  "ml.c7i.large",
  "ml.c7i.xlarge",
  "ml.c7i.2xlarge",
  "ml.c7i.4xlarge",
  "ml.c7i.8xlarge",
  "ml.c7i.12xlarge",
  "ml.c7i.16xlarge",
  "ml.c7i.24xlarge",
  "ml.c7i.48xlarge",
  "ml.r6i.large",
  "ml.r6i.xlarge",
  "ml.r6i.2xlarge",
  "ml.r6i.4xlarge",
  "ml.r6i.8xlarge",
  "ml.r6i.12xlarge",
  "ml.r6i.16xlarge",
  "ml.r6i.24xlarge",
  "ml.r6i.32xlarge",
  "ml.r7i.large",
  "ml.r7i.xlarge",
  "ml.r7i.2xlarge",
  "ml.r7i.4xlarge",
  "ml.r7i.8xlarge",
  "ml.r7i.12xlarge",
  "ml.r7i.16xlarge",
  "ml.r7i.24xlarge",
  "ml.r7i.48xlarge",
  "ml.m6id.large",
  "ml.m6id.xlarge",
  "ml.m6id.2xlarge",
  "ml.m6id.4xlarge",
  "ml.m6id.8xlarge",
  "ml.m6id.12xlarge",
  "ml.m6id.16xlarge",
  "ml.m6id.24xlarge",
  "ml.m6id.32xlarge",
  "ml.c6id.large",
  "ml.c6id.xlarge",
  "ml.c6id.2xlarge",
  "ml.c6id.4xlarge",
  "ml.c6id.8xlarge",
  "ml.c6id.12xlarge",
  "ml.c6id.16xlarge",
  "ml.c6id.24xlarge",
  "ml.c6id.32xlarge",
  "ml.r6id.large",
  "ml.r6id.xlarge",
  "ml.r6id.2xlarge",
  "ml.r6id.4xlarge",
  "ml.r6id.8xlarge",
  "ml.r6id.12xlarge",
  "ml.r6id.16xlarge",
  "ml.r6id.24xlarge",
  "ml.r6id.32xlarge",
  "ml.p5.4xlarge",
  "ml.p6-b200.48xlarge",
  "ml.g7e.2xlarge",
  "ml.g7e.4xlarge",
  "ml.g7e.8xlarge",
  "ml.g7e.12xlarge",
  "ml.g7e.24xlarge",
  "ml.g7e.48xlarge",
]).annotate({
  description: "The instance type that the image version runs on.",
  identifier: "AppInstanceType",
});

const ResourceSpec = Schema.Struct({
  InstanceType: Schema.optionalKey(AppInstanceType),
  SageMakerImageArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the SageMaker image that the image version belongs to.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
  ),
  SageMakerImageVersionArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the image version created on the instance.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
  ),
  LifecycleConfigArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Lifecycle Configuration to attach to the Resource.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
  ),
  TrainingPlanArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the training plan to use for the ResourceSpec.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_4),
  ),
}).annotate({ identifier: "ResourceSpec" });

const StudioLifecycleConfigArn = Schema.String.annotate({
  description:
    "The Amazon Resource Name (ARN) of the Lifecycle Configuration to attach to the Resource.",
}).check(
  Schema.isMaxCodePoints(256),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:studio-lifecycle-config\\/.*|None)$",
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
  }).check(Schema.isMaxCodePoints(63), resourcePattern_5),
  ImageName: Schema.String.annotate({
    description: "The name of the CustomImage. Must be unique to your account.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_6),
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
      .check(Schema.isMinLength(0), Schema.isMaxLength(200)),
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

const RStudioServerProAppSettings = Schema.Struct({
  AccessStatus: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "Indicates whether the current user has access to the RStudioServerPro app.",
    }),
  ),
  UserGroup: Schema.optionalKey(
    Schema.Literals(["R_STUDIO_ADMIN", "R_STUDIO_USER"]).annotate({
      description:
        "The level of permissions that the user has within the RStudioServerPro app. This value defaults to User. The Admin value allows the user access to the RStudio Administrative Dashboard.",
    }),
  ),
}).annotate({
  description:
    "A collection of settings that configure user interaction with the RStudioServerPro app.",
  identifier: "RStudioServerProAppSettings",
});

const RSessionAppSettings = Schema.Struct({
  CustomImages: Schema.optionalKey(
    Schema.Array(CustomImage)
      .annotate({
        description:
          "A list of custom SageMaker images that are configured to run as a KernelGateway app.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
  DefaultResourceSpec: Schema.optionalKey(ResourceSpec),
}).annotate({
  description: "A collection of settings that apply to an RSessionGateway app.",
  identifier: "RSessionAppSettings",
});

const CodeRepository = Schema.Struct({
  RepositoryUrl: Schema.String.annotate({
    description:
      "A CodeRepository (valid URL) to be used within Jupyter's Git extension.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_7),
}).annotate({ identifier: "CodeRepository" });

const LifecycleManagement = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  description: "A flag to enable/disable AppLifecycleManagement settings",
  identifier: "LifecycleManagement",
});

const IdleTimeoutInMinutes = Schema.Number.annotate({
  description: "The idle timeout value set in minutes",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(60),
  Schema.isLessThanOrEqualTo(525600).annotate({
    expected: "a value less than or equal to 525600",
    identifier: "IdleTimeoutInMinutes",
  }),
);

const MinIdleTimeoutInMinutes = Schema.Number.annotate({
  description: "The minimum idle timeout value set in minutes",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(60),
  Schema.isLessThanOrEqualTo(525600).annotate({
    expected: "a value less than or equal to 525600",
    identifier: "MinIdleTimeoutInMinutes",
  }),
);

const MaxIdleTimeoutInMinutes = Schema.Number.annotate({
  description: "The maximum idle timeout value set in minutes",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(60),
  Schema.isLessThanOrEqualTo(525600).annotate({
    expected: "a value less than or equal to 525600",
    identifier: "MaxIdleTimeoutInMinutes",
  }),
);

const IdleSettings = Schema.Struct({
  LifecycleManagement: Schema.optionalKey(LifecycleManagement),
  IdleTimeoutInMinutes: Schema.optionalKey(IdleTimeoutInMinutes),
  MinIdleTimeoutInMinutes: Schema.optionalKey(MinIdleTimeoutInMinutes),
  MaxIdleTimeoutInMinutes: Schema.optionalKey(MaxIdleTimeoutInMinutes),
}).annotate({ identifier: "IdleSettings" });

const AppLifecycleManagement = Schema.Struct({
  IdleSettings: Schema.optionalKey(IdleSettings),
}).annotate({ identifier: "AppLifecycleManagement" });

const JupyterLabAppSettings = Schema.Struct({
  DefaultResourceSpec: Schema.optionalKey(ResourceSpec),
  LifecycleConfigArns: Schema.optionalKey(
    Schema.Array(StudioLifecycleConfigArn)
      .annotate({
        description:
          "A list of LifecycleConfigArns available for use with JupyterLab apps.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(30)),
  ),
  CodeRepositories: Schema.optionalKey(
    Schema.Array(CodeRepository)
      .annotate({
        description:
          "A list of CodeRepositories available for use with JupyterLab apps.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(30)),
  ),
  CustomImages: Schema.optionalKey(
    Schema.Array(CustomImage)
      .annotate({
        description: "A list of custom images for use for JupyterLab apps.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
  AppLifecycleManagement: Schema.optionalKey(AppLifecycleManagement),
  BuiltInLifecycleConfigArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The lifecycle configuration that runs before the default lifecycle configuration.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
  ),
}).annotate({
  description: "The JupyterLab app settings.",
  identifier: "JupyterLabAppSettings",
});

const SpaceEbsVolumeSizeInGb = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(5),
  Schema.isLessThanOrEqualTo(16384).annotate({
    expected: "a value less than or equal to 16384",
    identifier: "SpaceEbsVolumeSizeInGb",
  }),
);

const DefaultEbsStorageSettings = Schema.Struct({
  DefaultEbsVolumeSizeInGb: SpaceEbsVolumeSizeInGb,
  MaximumEbsVolumeSizeInGb: SpaceEbsVolumeSizeInGb,
}).annotate({
  description:
    "Properties related to the Amazon Elastic Block Store volume. Must be provided if storage type is Amazon EBS and must not be provided if storage type is not Amazon EBS",
  identifier: "DefaultEbsStorageSettings",
});

const DefaultSpaceStorageSettings = Schema.Struct({
  DefaultEbsStorageSettings: Schema.optionalKey(DefaultEbsStorageSettings),
}).annotate({
  description: "Default storage settings for a space.",
  identifier: "DefaultSpaceStorageSettings",
});

const CodeEditorAppSettings = Schema.Struct({
  DefaultResourceSpec: Schema.optionalKey(ResourceSpec),
  LifecycleConfigArns: Schema.optionalKey(
    Schema.Array(StudioLifecycleConfigArn)
      .annotate({
        description:
          "A list of LifecycleConfigArns available for use with CodeEditor apps.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(30)),
  ),
  CustomImages: Schema.optionalKey(
    Schema.Array(CustomImage)
      .annotate({
        description: "A list of custom images for use for CodeEditor apps.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
  AppLifecycleManagement: Schema.optionalKey(AppLifecycleManagement),
  BuiltInLifecycleConfigArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The lifecycle configuration that runs before the default lifecycle configuration.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
  ),
}).annotate({
  description: "The CodeEditor app settings.",
  identifier: "CodeEditorAppSettings",
});

const MlTools = Schema.Literals([
  "DataWrangler",
  "FeatureStore",
  "EmrClusters",
  "AutoMl",
  "Experiments",
  "Training",
  "ModelEvaluation",
  "Pipelines",
  "Models",
  "JumpStart",
  "InferenceRecommender",
  "Endpoints",
  "Projects",
  "InferenceOptimization",
  "HyperPodClusters",
  "Comet",
  "DeepchecksLLMEvaluation",
  "Fiddler",
  "LakeraGuard",
  "PerformanceEvaluation",
]).annotate({ identifier: "MlTools" });

const AppType = Schema.Literals([
  "JupyterServer",
  "TensorBoard",
  "RStudioServerPro",
  "JupyterLab",
  "CodeEditor",
  "DetailedProfiler",
  "Canvas",
]).annotate({ identifier: "AppType" });

const HiddenSageMakerImage = Schema.Struct({
  SageMakerImageName: Schema.optionalKey(
    Schema.Literal("sagemaker_distribution").annotate({
      description:
        "The SageMaker image name that you are hiding from the Studio user interface.",
    }),
  ),
  VersionAliases: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_8,
      ),
    ).check(Schema.isMaxLength(20)),
  ),
}).annotate({ identifier: "HiddenSageMakerImage" });

const StudioWebPortalSettings = Schema.Struct({
  HiddenMlTools: Schema.optionalKey(
    Schema.Array(MlTools)
      .annotate({
        description:
          "The machine learning tools that are hidden from the Studio left navigation pane.",
      })
      .check(Schema.isMinLength(0), Schema.isUnique()),
  ),
  HiddenAppTypes: Schema.optionalKey(
    Schema.Array(AppType)
      .annotate({
        description:
          "Applications supported in Studio that are hidden from the Studio left navigation pane.",
      })
      .check(Schema.isMinLength(0), Schema.isUnique()),
  ),
  HiddenInstanceTypes: Schema.optionalKey(
    Schema.Array(AppInstanceType)
      .annotate({
        description:
          "The instance types you are hiding from the Studio user interface.",
      })
      .check(Schema.isMinLength(0), Schema.isUnique()),
  ),
  HiddenSageMakerImageVersionAliases: Schema.optionalKey(
    Schema.Array(HiddenSageMakerImage)
      .annotate({
        description:
          "The version aliases you are hiding from the Studio user interface.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(5), Schema.isUnique()),
  ),
}).annotate({
  description:
    "Studio settings. If these settings are applied on a user level, they take priority over the settings applied on a domain level.",
  identifier: "StudioWebPortalSettings",
});

const ResourceInputAlternatives_3 = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({
  description:
    "Indicates whether the Studio experience is available to users. If not, users cannot access Studio.",
});

const CustomPosixUserConfig = Schema.Struct({
  Uid: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(10000),
    Schema.isLessThanOrEqualTo(4000000),
  ),
  Gid: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1001),
    Schema.isLessThanOrEqualTo(4000000),
  ),
}).annotate({ identifier: "CustomPosixUserConfig" });

const EFSFileSystemConfig = Schema.Struct({
  FileSystemPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_9,
    ),
  ),
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(11),
    Schema.isMaxCodePoints(21),
    resourcePattern_10,
  ),
}).annotate({ identifier: "EFSFileSystemConfig" });

const FSxLustreFileSystemConfig = Schema.Struct({
  FileSystemPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_9,
    ),
  ),
  FileSystemId: Schema.String.check(
    Schema.isMinCodePoints(11),
    Schema.isMaxCodePoints(21),
    resourcePattern_10,
  ),
}).annotate({ identifier: "FSxLustreFileSystemConfig" });

const S3FileSystemConfig = Schema.Struct({
  MountPath: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  S3Uri: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_11),
  ),
}).annotate({ identifier: "S3FileSystemConfig" });

const CustomFileSystemConfig = Schema.Struct({
  EFSFileSystemConfig: Schema.optionalKey(EFSFileSystemConfig),
  FSxLustreFileSystemConfig: Schema.optionalKey(FSxLustreFileSystemConfig),
  S3FileSystemConfig: Schema.optionalKey(S3FileSystemConfig),
}).annotate({ identifier: "CustomFileSystemConfig" });

const ResourceInputItems = Schema.Array(CustomFileSystemConfig).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(2),
  Schema.isUnique(),
);

const SharingSettings = Schema.Struct({
  NotebookOutputOption: Schema.optionalKey(
    Schema.Literals(["Allowed", "Disabled"]).annotate({
      description:
        "Whether to include the notebook cell output when sharing the notebook. The default is Disabled.",
    }),
  ),
  S3KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "When NotebookOutputOption is Allowed, the AWS Key Management Service (KMS) encryption key ID used to encrypt the notebook cell output in the Amazon S3 bucket.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_12),
  ),
  S3OutputPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "When NotebookOutputOption is Allowed, the Amazon S3 bucket used to store the shared notebook snapshots.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_13),
  ),
}).annotate({
  description:
    "Specifies options when sharing an Amazon SageMaker Studio notebook. These settings are specified as part of DefaultUserSettings when the CreateDomain API is called, and as part of UserSettings when the CreateUserProfile API is called.",
  identifier: "SharingSettings",
});

const UserSettings = Schema.Struct({
  ExecutionRole: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("iam"),
          resource: Schema.Literal("role"),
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
      description: "The execution role for the user.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_14,
    ),
  ]),
  AutoMountHomeEFS: Schema.optionalKey(ResourceInputAlternatives_2),
  JupyterServerAppSettings: Schema.optionalKey(JupyterServerAppSettings),
  KernelGatewayAppSettings: Schema.optionalKey(KernelGatewayAppSettings),
  RStudioServerProAppSettings: Schema.optionalKey(RStudioServerProAppSettings),
  RSessionAppSettings: Schema.optionalKey(RSessionAppSettings),
  JupyterLabAppSettings: Schema.optionalKey(JupyterLabAppSettings),
  SpaceStorageSettings: Schema.optionalKey(DefaultSpaceStorageSettings),
  CodeEditorAppSettings: Schema.optionalKey(CodeEditorAppSettings),
  StudioWebPortalSettings: Schema.optionalKey(StudioWebPortalSettings),
  DefaultLandingUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Defines which Amazon SageMaker application users are directed to by default.",
    }).check(Schema.isMaxCodePoints(1023)),
  ),
  StudioWebPortal: Schema.optionalKey(ResourceInputAlternatives_3),
  CustomPosixUserConfig: Schema.optionalKey(CustomPosixUserConfig),
  CustomFileSystemConfigs: Schema.optionalKey(ResourceInputItems),
  SecurityGroups: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("securitygroup"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Id"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.check(Schema.isMaxCodePoints(32), resourcePattern_15),
      ]),
    )
      .annotate({
        description:
          "The security groups for the Amazon Virtual Private Cloud (VPC) that Studio uses for communication.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  ),
  SharingSettings: Schema.optionalKey(SharingSettings),
}).annotate({
  description:
    "A collection of settings that apply to users of Amazon SageMaker Studio. These settings are specified when the CreateUserProfile API is called, and as DefaultUserSettings when the CreateDomain API is called.",
  identifier: "UserSettings",
});

const DefaultSpaceSettings = Schema.Struct({
  ExecutionRole: Schema.String.annotate({
    description: "The execution role for the space.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_14,
  ),
  JupyterServerAppSettings: Schema.optionalKey(JupyterServerAppSettings),
  KernelGatewayAppSettings: Schema.optionalKey(KernelGatewayAppSettings),
  SecurityGroups: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(32), resourcePattern_15),
    )
      .annotate({
        description:
          "The security groups for the Amazon Virtual Private Cloud (VPC) that Studio uses for communication.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  ),
  JupyterLabAppSettings: Schema.optionalKey(JupyterLabAppSettings),
  SpaceStorageSettings: Schema.optionalKey(DefaultSpaceStorageSettings),
  CustomPosixUserConfig: Schema.optionalKey(CustomPosixUserConfig),
  CustomFileSystemConfigs: Schema.optionalKey(
    Schema.Array(CustomFileSystemConfig).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2),
      Schema.isUnique(),
    ),
  ),
}).annotate({
  description:
    "A collection of settings that apply to spaces of Amazon SageMaker Studio. These settings are specified when the Create/Update Domain API is called.",
  identifier: "DefaultSpaceSettings",
});

const Tag = Schema.Struct({
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({ description: "A list of tags to apply to the user profile." })
  .check(Schema.isMinLength(0), Schema.isMaxLength(50));

const RStudioServerProDomainSettings = Schema.Struct({
  DomainExecutionRoleArn: Schema.String.annotate({
    description:
      "The ARN of the execution role for the RStudioServerPro Domain-level app.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_14,
  ),
  RStudioConnectUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "A URL pointing to an RStudio Connect server.",
    }).check(resourcePattern_16),
  ),
  RStudioPackageManagerUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "A URL pointing to an RStudio Package Manager server.",
    }).check(resourcePattern_16),
  ),
  DefaultResourceSpec: Schema.optionalKey(ResourceSpec),
}).annotate({
  description:
    "A collection of settings that update the current configuration for the RStudioServerPro Domain-level app.",
  identifier: "RStudioServerProDomainSettings",
});

const DockerSettings = Schema.Struct({
  EnableDockerAccess: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description: "The flag to enable/disable docker-proxy server",
    }),
  ),
  VpcOnlyTrustedAccounts: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12),
        Schema.isMaxCodePoints(12),
        resourcePattern_17,
      ),
    )
      .annotate({
        description:
          "A list of account id's that would be used to pull images from in VpcOnly mode",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(20)),
  ),
}).annotate({
  description:
    "A collection of settings that are required to start docker-proxy server.",
  identifier: "DockerSettings",
});

const UnifiedStudioSettings = Schema.Struct({
  StudioWebPortalAccess: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "Sets whether you can access the domain in Amazon SageMaker Studio:\n\nENABLED\nYou can access the domain in Amazon SageMaker Studio. If you migrate the domain to Amazon SageMaker Unified Studio, you can access it in both studio interfaces.\nDISABLED\nYou can't access the domain in Amazon SageMaker Studio. If you migrate the domain to Amazon SageMaker Unified Studio, you can access it only in that studio interface.\n",
    }),
  ),
  DomainAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the AWS account that has the Amazon SageMaker Unified Studio domain. The default value, if you don't specify an ID, is the ID of the account that has the Amazon SageMaker AI domain.",
    }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_17,
    ),
  ),
  DomainRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Region where the domain is located in Amazon SageMaker Unified Studio. The default value, if you don't specify a Region, is the Region where the Amazon SageMaker AI domain is located.",
    }).check(resourcePattern_18),
  ),
  DomainId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Amazon SageMaker Unified Studio domain associated with this domain.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(36),
      resourcePattern_19,
    ),
  ),
  ProjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Amazon SageMaker Unified Studio project that corresponds to the domain.",
    }).check(resourcePattern_20),
  ),
  EnvironmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the environment that Amazon SageMaker Unified Studio associates with the domain.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(36),
      resourcePattern_20,
    ),
  ),
  ProjectS3Path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The location where Amazon S3 stores temporary execution data and other artifacts for the project that corresponds to the domain.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_21,
    ),
  ),
}).annotate({
  description:
    "A collection of settings that apply to an Amazon SageMaker AI domain when you use it in Amazon SageMaker Unified Studio.",
  identifier: "UnifiedStudioSettings",
});

const IpAddressType = Schema.Literals(["IPV4", "DUALSTACK"]).annotate({
  description:
    "A setting to indicate if IPv6 routing should be enabled along with IPv4 or not",
  identifier: "IpAddressType",
});

const DomainSettings = Schema.Struct({
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(32), resourcePattern_15),
    )
      .annotate({
        description:
          "The security groups for the Amazon Virtual Private Cloud that the Domain uses for communication between Domain-level apps and user apps.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(3)),
  ),
  RStudioServerProDomainSettings: Schema.optionalKey(
    RStudioServerProDomainSettings,
  ),
  DockerSettings: Schema.optionalKey(DockerSettings),
  ExecutionRoleIdentityConfig: Schema.optionalKey(
    Schema.Literals(["USER_PROFILE_NAME", "DISABLED"]).annotate({
      description:
        "The configuration for attaching a SageMaker user profile name to the execution role as a sts:SourceIdentity key.",
    }),
  ),
  UnifiedStudioSettings: Schema.optionalKey(UnifiedStudioSettings),
  IpAddressType: Schema.optionalKey(IpAddressType),
}).annotate({
  description: "A collection of Domain settings.",
  identifier: "DomainSettings",
});

const ResourceInputAlternatives_4 = Schema.Literals([
  "Service",
  "Customer",
]).annotate({
  description:
    "The entity that creates and manages the required security groups for inter-app communication in VPCOnly mode. Required when CreateDomain.AppNetworkAccessType is VPCOnly and DomainSettings.RStudioServerProDomainSettings.DomainExecutionRoleArn is provided.",
});

const ResourceInputAlternatives_5 = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({
  description:
    "Indicates whether the tags added to Domain, User Profile and Space entity is propagated to all SageMaker resources.",
});

const ResourceInputAlternatives_6 = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({
  description:
    "Indicates whether a home EFS file system is created for the domain. Set to Disabled to skip EFS creation and reduce domain creation time.",
});

const UserSettings_1 = Schema.Struct({
  ExecutionRole: Schema.String.annotate({
    description: "The execution role for the user.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_14,
  ),
  AutoMountHomeEFS: Schema.optionalKey(ResourceInputAlternatives_2),
  JupyterServerAppSettings: Schema.optionalKey(JupyterServerAppSettings),
  KernelGatewayAppSettings: Schema.optionalKey(KernelGatewayAppSettings),
  RStudioServerProAppSettings: Schema.optionalKey(RStudioServerProAppSettings),
  RSessionAppSettings: Schema.optionalKey(RSessionAppSettings),
  JupyterLabAppSettings: Schema.optionalKey(JupyterLabAppSettings),
  SpaceStorageSettings: Schema.optionalKey(DefaultSpaceStorageSettings),
  CodeEditorAppSettings: Schema.optionalKey(CodeEditorAppSettings),
  StudioWebPortalSettings: Schema.optionalKey(StudioWebPortalSettings),
  DefaultLandingUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Defines which Amazon SageMaker application users are directed to by default.",
    }).check(Schema.isMaxCodePoints(1023)),
  ),
  StudioWebPortal: Schema.optionalKey(ResourceInputAlternatives_3),
  CustomPosixUserConfig: Schema.optionalKey(CustomPosixUserConfig),
  CustomFileSystemConfigs: Schema.optionalKey(ResourceInputItems),
  SecurityGroups: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(32), resourcePattern_15),
    )
      .annotate({
        description:
          "The security groups for the Amazon Virtual Private Cloud (VPC) that Studio uses for communication.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  ),
  SharingSettings: Schema.optionalKey(SharingSettings),
}).annotate({
  description:
    "A collection of settings that apply to users of Amazon SageMaker Studio. These settings are specified when the CreateUserProfile API is called, and as DefaultUserSettings when the CreateDomain API is called.",
  identifier: "UserSettings_1",
});

export type AWSDomainProps = typeof AWSDomainPropsSchema.Type;

export const AWSDomainResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sagemaker",
  resource: "domain",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["AuthMode"],
      ["DomainName"],
      [
        "DomainSettings",
        "RStudioServerProDomainSettings",
        "DefaultResourceSpec",
      ],
      ["KmsKeyId"],
    ],
  },
  primaryIdentifier: ["/properties/DomainId"],
});

export const AWSDomainPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AppNetworkAccessType: Schema.optionalKey(ResourceInputAlternatives),
    AuthMode: ResourceInputAlternatives_1,
    DefaultUserSettings: UserSettings,
    DefaultSpaceSettings: Schema.optionalKey(DefaultSpaceSettings),
    DomainName: Schema.String.annotate({
      description: "A name for the domain.",
    }).check(Schema.isMaxCodePoints(63), resourcePattern_5),
    KmsKeyId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "SageMaker uses AWS KMS to encrypt the EFS volume attached to the domain with an AWS managed customer master key (CMK) by default.",
      }).check(Schema.isMaxCodePoints(2048), resourcePattern_12),
    ),
    SubnetIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ec2"),
                resource: Schema.Literal("subnet"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["SubnetId"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String.check(Schema.isMaxCodePoints(32), resourcePattern_15),
        ]),
      )
        .annotate({
          description: "The VPC subnets that Studio uses for communication.",
        })
        .check(Schema.isMinLength(1), Schema.isMaxLength(16)),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_1),
    VpcId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("vpc"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["VpcId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The ID of the Amazon Virtual Private Cloud (VPC) that Studio uses for communication.",
        }).check(Schema.isMaxCodePoints(32), resourcePattern_15),
      ]),
    ),
    DomainSettings: Schema.optionalKey(DomainSettings),
    AppSecurityGroupManagement: Schema.optionalKey(ResourceInputAlternatives_4),
    TagPropagation: Schema.optionalKey(ResourceInputAlternatives_5),
    HomeEfsFileSystemCreation: Schema.optionalKey(ResourceInputAlternatives_6),
  }),
  AWSDomainResourceSchema,
);

export type AWSDomainOutputs = typeof AWSDomainOutputsSchema.Type;

export const AWSDomainOutputsSchema = Schema.Struct({
  DomainArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the created domain.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_22),
  ),
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL to the created domain.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  DomainId: Schema.optionalKey(
    Schema.String.annotate({ description: "The domain name." }).check(
      Schema.isMaxCodePoints(63),
      resourcePattern_23,
    ),
  ),
  HomeEfsFileSystemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Amazon Elastic File System (EFS) managed by this Domain.",
    }).check(Schema.isMaxCodePoints(32)),
  ),
  SecurityGroupIdForDomainBoundary: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the security group that authorizes traffic between the RSessionGateway apps and the RStudioServerPro app.",
    }).check(Schema.isMaxCodePoints(32), resourcePattern_15),
  ),
  SingleSignOnManagedApplicationInstanceId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The SSO managed application instance ID.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  SingleSignOnApplicationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the application managed by SageMaker in IAM Identity Center. This value is only returned for domains created after October 1, 2023.",
    }).check(resourcePattern_24),
  ),
});

export type AWSDomainRequest = typeof AWSDomainRequestSchema.Type;

export const AWSDomainRequestSchema = Schema.Struct({
  AppNetworkAccessType: Schema.optionalKey(ResourceInputAlternatives),
  AuthMode: ResourceInputAlternatives_1,
  DefaultUserSettings: UserSettings_1,
  DefaultSpaceSettings: Schema.optionalKey(DefaultSpaceSettings),
  DomainName: Schema.String.annotate({
    description: "A name for the domain.",
  }).check(Schema.isMaxCodePoints(63), resourcePattern_5),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "SageMaker uses AWS KMS to encrypt the EFS volume attached to the domain with an AWS managed customer master key (CMK) by default.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_12),
  ),
  SubnetIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(32), resourcePattern_15),
    )
      .annotate({
        description: "The VPC subnets that Studio uses for communication.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(16)),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_1),
  VpcId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Amazon Virtual Private Cloud (VPC) that Studio uses for communication.",
    }).check(Schema.isMaxCodePoints(32), resourcePattern_15),
  ),
  DomainSettings: Schema.optionalKey(DomainSettings),
  AppSecurityGroupManagement: Schema.optionalKey(ResourceInputAlternatives_4),
  TagPropagation: Schema.optionalKey(ResourceInputAlternatives_5),
  HomeEfsFileSystemCreation: Schema.optionalKey(ResourceInputAlternatives_6),
});

/**
 * The AWSDomainResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDomainResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("domain"),
});

/**
 * The AWSDomainResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDomainResource<
  Props = AWSDomainProps,
> extends ResourceDeclaration<typeof AWSDomainResourceTypeSchema.Type, Props> {
  /**
   * The DomainArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainArn() {
    return this.readOutput(
      "DomainArn",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.DomainArn),
    );
  }
  /**
   * The Url getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Url() {
    return this.readOutput(
      "Url",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.Url),
    );
  }
  /**
   * The DomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainId() {
    return this.readOutput(
      "DomainId",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.DomainId),
    );
  }
  /**
   * The HomeEfsFileSystemId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HomeEfsFileSystemId() {
    return this.readOutput(
      "HomeEfsFileSystemId",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.HomeEfsFileSystemId),
    );
  }
  /**
   * The SecurityGroupIdForDomainBoundary getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SecurityGroupIdForDomainBoundary() {
    return this.readOutput(
      "SecurityGroupIdForDomainBoundary",
      Schema.requiredKey(
        AWSDomainOutputsSchema.fields.SecurityGroupIdForDomainBoundary,
      ),
    );
  }
  /**
   * The SingleSignOnManagedApplicationInstanceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SingleSignOnManagedApplicationInstanceId() {
    return this.readOutput(
      "SingleSignOnManagedApplicationInstanceId",
      Schema.requiredKey(
        AWSDomainOutputsSchema.fields.SingleSignOnManagedApplicationInstanceId,
      ),
    );
  }
  /**
   * The SingleSignOnApplicationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SingleSignOnApplicationArn() {
    return this.readOutput(
      "SingleSignOnApplicationArn",
      Schema.requiredKey(
        AWSDomainOutputsSchema.fields.SingleSignOnApplicationArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDomainOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDomainOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDomainDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDomainDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSDomainResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDomainResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDomainResource(fields);
}

/**
 * The AWSDomain function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDomain = Effect.fn("AWSDomain")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDomainProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDomainPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDomainResourceTypeSchema,
    {
      propsSchema: AWSDomainPropsSchema,
      requestSchema: AWSDomainRequestSchema,
      outputsSchema: AWSDomainOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDomainResource = createAWSDomainDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

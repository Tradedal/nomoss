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
  new globalThis.RegExp("^\\/.*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!\\s*$).+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:app-image-config\\/.*",
    "u",
  ),
);

const FileSystemConfig = Schema.Struct({
  DefaultGid: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The default POSIX group ID (GID). If not specified, defaults to 100.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  DefaultUid: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The default POSIX user ID (UID). If not specified, defaults to 1000.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  MountPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The path within the image to mount the user's EFS home directory. The directory should be empty. If not specified, defaults to /home/sagemaker-user.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_1,
    ),
  ),
}).annotate({
  description:
    "The Amazon Elastic File System (EFS) storage configuration for a SageMaker image.",
  identifier: "FileSystemConfig",
});

const KernelSpec = Schema.Struct({
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The display name of the kernel.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  Name: Schema.String.annotate({
    description: "The name of the kernel.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
}).annotate({ identifier: "KernelSpec" });

const KernelGatewayImageConfig = Schema.Struct({
  FileSystemConfig: Schema.optionalKey(FileSystemConfig),
  KernelSpecs: Schema.Array(KernelSpec)
    .annotate({
      description: "The specification of the Jupyter kernels in the image.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(1)),
}).annotate({
  description:
    "The configuration for the file system and kernels in a SageMaker image running as a KernelGateway app.",
  identifier: "KernelGatewayImageConfig",
});

const CustomImageContainerArguments = Schema.String.annotate({
  description: "The container image arguments",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^(?!\\s*$).+",
    identifier: "CustomImageContainerArguments",
  }),
);

const CustomImageContainerEntrypoint = Schema.String.annotate({
  description: "The container entry point",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^(?!\\s*$).+",
    identifier: "CustomImageContainerEntrypoint",
  }),
);

const CustomImageContainerEnvironmentVariable = Schema.Struct({
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
}).annotate({ identifier: "CustomImageContainerEnvironmentVariable" });

const ContainerConfig = Schema.Struct({
  ContainerArguments: Schema.optionalKey(
    Schema.Array(CustomImageContainerArguments)
      .annotate({
        description: "A list of arguments to apply to the container.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
  ContainerEntrypoint: Schema.optionalKey(
    Schema.Array(CustomImageContainerEntrypoint)
      .annotate({ description: "The custom entry point to use on container." })
      .check(Schema.isMinLength(0), Schema.isMaxLength(1)),
  ),
  ContainerEnvironmentVariables: Schema.optionalKey(
    Schema.Array(CustomImageContainerEnvironmentVariable)
      .annotate({
        description: "A list of variables to apply to the custom container.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(25)),
  ),
}).annotate({
  description: "The container configuration for a SageMaker image.",
  identifier: "ContainerConfig",
});

const JupyterLabAppImageConfig = Schema.Struct({
  ContainerConfig: Schema.optionalKey(ContainerConfig),
}).annotate({
  description:
    "The configuration for the kernels in a SageMaker image running as a JupyterLab app.",
  identifier: "JupyterLabAppImageConfig",
});

const CodeEditorAppImageConfig = Schema.Struct({
  ContainerConfig: Schema.optionalKey(ContainerConfig),
}).annotate({
  description:
    "The configuration for the kernels in a SageMaker image running as a CodeEditor app.",
  identifier: "CodeEditorAppImageConfig",
});

const Tag = Schema.Struct({
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  AppImageConfigName: Schema.String.annotate({
    description: "The Name of the AppImageConfig.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_3,
  ),
  KernelGatewayImageConfig: Schema.optionalKey(KernelGatewayImageConfig),
  JupyterLabAppImageConfig: Schema.optionalKey(JupyterLabAppImageConfig),
  CodeEditorAppImageConfig: Schema.optionalKey(CodeEditorAppImageConfig),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "A list of tags to apply to the AppImageConfig.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
});

export type AWSAppImageConfigProps = typeof AWSAppImageConfigPropsSchema.Type;

export const AWSAppImageConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sagemaker",
    resource: "appimageconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AppImageConfigName"]],
    },
    primaryIdentifier: ["/properties/AppImageConfigName"],
  });

export const AWSAppImageConfigPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAppImageConfigResourceSchema,
);

export type AWSAppImageConfigOutputs =
  typeof AWSAppImageConfigOutputsSchema.Type;

export const AWSAppImageConfigOutputsSchema = Schema.Struct({
  AppImageConfigArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the AppImageConfig.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_4,
    ),
  ),
  AppImageConfigName: Schema.String.annotate({
    description: "The Name of the AppImageConfig.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_3,
  ),
});

export type AWSAppImageConfigRequest =
  typeof AWSAppImageConfigRequestSchema.Type;

export const AWSAppImageConfigRequestSchema = ResourceInputProperties;

/**
 * The AWSAppImageConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAppImageConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("appimageconfig"),
});

/**
 * The AWSAppImageConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAppImageConfigResource<
  Props = AWSAppImageConfigProps,
> extends ResourceDeclaration<
  typeof AWSAppImageConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The AppImageConfigArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppImageConfigArn() {
    return this.readOutput(
      "AppImageConfigArn",
      Schema.requiredKey(
        AWSAppImageConfigOutputsSchema.fields.AppImageConfigArn,
      ),
    );
  }
  /**
   * The AppImageConfigName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppImageConfigName() {
    return this.readOutput(
      "AppImageConfigName",
      AWSAppImageConfigOutputsSchema.fields.AppImageConfigName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAppImageConfigOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAppImageConfigOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAppImageConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAppImageConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAppImageConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAppImageConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAppImageConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAppImageConfigResource(fields);
}

/**
 * The AWSAppImageConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAppImageConfig = Effect.fn("AWSAppImageConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAppImageConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAppImageConfigPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAppImageConfigResourceTypeSchema,
      {
        propsSchema: AWSAppImageConfigPropsSchema,
        requestSchema: AWSAppImageConfigRequestSchema,
        outputsSchema: AWSAppImageConfigOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAppImageConfigResource =
      createAWSAppImageConfigDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

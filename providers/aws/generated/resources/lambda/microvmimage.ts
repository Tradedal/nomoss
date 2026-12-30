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
  new globalThis.RegExp("^[^\\s]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-/.#]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[^:*]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-zA-Z-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const CodeArtifact = Schema.Struct({
  Uri: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
}).annotate({ identifier: "CodeArtifact" });

const CloudWatchLogging = Schema.Struct({
  LogGroup: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_2,
    ),
  ),
  LogStream: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_3,
    ),
  ),
}).annotate({ identifier: "CloudWatchLogging" });

const Logging = Schema.Struct({
  Disabled: Schema.optionalKey(Schema.Boolean),
  CloudWatch: Schema.optionalKey(CloudWatchLogging),
}).annotate({ identifier: "Logging" });

const CpuConfiguration = Schema.Struct({
  Architecture: Schema.Literal("ARM_64"),
}).annotate({ identifier: "CpuConfiguration" });

const ResourceInputItems = Schema.Array(CpuConfiguration).check(
  Schema.isUnique(),
);

const Resources = Schema.Struct({ MinimumMemoryInMiB: Schema.Int }).annotate({
  identifier: "Resources",
});

const ResourceInputItems_1 = Schema.Array(Resources).check(
  Schema.isMaxLength(1),
  Schema.isUnique(),
);

const ResourceInputItems_2 = Schema.Array(Schema.Literal("ALL")).check(
  Schema.isUnique(),
);

const HookState = Schema.Literals(["DISABLED", "ENABLED"]).annotate({
  identifier: "HookState",
});

const MicrovmHooks = Schema.Struct({
  Run: Schema.optionalKey(HookState),
  RunTimeoutInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(60),
    ),
  ),
  Resume: Schema.optionalKey(HookState),
  ResumeTimeoutInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(60),
    ),
  ),
  Suspend: Schema.optionalKey(HookState),
  SuspendTimeoutInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(60),
    ),
  ),
  Terminate: Schema.optionalKey(HookState),
  TerminateTimeoutInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(60),
    ),
  ),
}).annotate({ identifier: "MicrovmHooks" });

const MicrovmImageHooks = Schema.Struct({
  Ready: Schema.optionalKey(HookState),
  ReadyTimeoutInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(3600),
    ),
  ),
  Validate: Schema.optionalKey(HookState),
  ValidateTimeoutInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(3600),
    ),
  ),
}).annotate({ identifier: "MicrovmImageHooks" });

const Hooks = Schema.Struct({
  Port: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  MicrovmHooks: Schema.optionalKey(MicrovmHooks),
  MicrovmImageHooks: Schema.optionalKey(MicrovmImageHooks),
}).annotate({ identifier: "Hooks" });

const EnvironmentVariable = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(4096)),
}).annotate({ identifier: "EnvironmentVariable" });

const ResourceInputItems_3 = Schema.Array(EnvironmentVariable)
  .annotate({
    description:
      "Environment variables to set in the container during the snapshot build.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name of the tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: "The value for the tag." }).check(
      Schema.isMaxCodePoints(256),
    ),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_4 = Schema.Array(Tag)
  .annotate({
    description:
      "Key-value pairs to associate with the MicroVM image for organization and management.",
  })
  .check(Schema.isUnique());

const MicrovmImageState = Schema.Literals([
  "CREATING",
  "CREATED",
  "CREATE_FAILED",
  "UPDATING",
  "UPDATED",
  "UPDATE_FAILED",
  "DELETING",
  "DELETE_FAILED",
  "DELETED",
]).annotate({ identifier: "MicrovmImageState" });

export type AWSMicrovmImageProps = typeof AWSMicrovmImagePropsSchema.Type;

export const AWSMicrovmImageResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lambda",
    resource: "microvmimage",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/ImageArn"],
  });

export const AWSMicrovmImagePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "Unique name for the MicroVM image within the account.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
    BaseImageArn: Schema.String.annotate({
      description: "ARN of the base MicroVM image.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
    BaseImageVersion: Schema.optionalKey(
      Schema.String.annotate({
        description: "Specific version of the base MicroVM image to use.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_1,
      ),
    ),
    BuildRoleArn: Schema.String.annotate({
      description: "ARN of the IAM build role.",
    }).check(resourcePattern_5),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Human-readable description of the MicroVM image and its purpose.",
      }),
    ),
    CodeArtifact: CodeArtifact,
    Logging: Schema.optionalKey(Logging),
    EgressNetworkConnectors: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("lambda"),
                resource: Schema.Literal("networkconnector"),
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
          Schema.String,
        ]),
      ).check(Schema.isMaxLength(1), Schema.isUnique()),
    ),
    CpuConfigurations: Schema.optionalKey(ResourceInputItems),
    Resources: Schema.optionalKey(ResourceInputItems_1),
    AdditionalOsCapabilities: Schema.optionalKey(ResourceInputItems_2),
    Hooks: Schema.optionalKey(Hooks),
    EnvironmentVariables: Schema.optionalKey(ResourceInputItems_3),
    Tags: Schema.optionalKey(ResourceInputItems_4),
  }),
  AWSMicrovmImageResourceSchema,
);

export type AWSMicrovmImageOutputs = typeof AWSMicrovmImageOutputsSchema.Type;

export const AWSMicrovmImageOutputsSchema = Schema.Struct({
  ImageArn: Schema.optionalKey(
    Schema.String.annotate({ description: "ARN of the MicroVM image." }),
  ),
  State: Schema.optionalKey(MicrovmImageState),
  LatestActiveImageVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The latest active version of the MicroVM image.",
    }),
  ),
  LatestFailedImageVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The latest failed version of the MicroVM image.",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Timestamp when the MicroVM image was created.",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Timestamp when the MicroVM image was updated.",
    }),
  ),
});

export type AWSMicrovmImageRequest = typeof AWSMicrovmImageRequestSchema.Type;

export const AWSMicrovmImageRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Unique name for the MicroVM image within the account.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_4,
  ),
  BaseImageArn: Schema.String.annotate({
    description: "ARN of the base MicroVM image.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  BaseImageVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specific version of the base MicroVM image to use.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
  BuildRoleArn: Schema.String.annotate({
    description: "ARN of the IAM build role.",
  }).check(resourcePattern_5),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Human-readable description of the MicroVM image and its purpose.",
    }),
  ),
  CodeArtifact: CodeArtifact,
  Logging: Schema.optionalKey(Logging),
  EgressNetworkConnectors: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isMaxLength(1), Schema.isUnique()),
  ),
  CpuConfigurations: Schema.optionalKey(ResourceInputItems),
  Resources: Schema.optionalKey(ResourceInputItems_1),
  AdditionalOsCapabilities: Schema.optionalKey(ResourceInputItems_2),
  Hooks: Schema.optionalKey(Hooks),
  EnvironmentVariables: Schema.optionalKey(ResourceInputItems_3),
  Tags: Schema.optionalKey(ResourceInputItems_4),
});

/**
 * The AWSMicrovmImageResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMicrovmImageResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lambda"),
  resource: Schema.tag("microvmimage"),
});

/**
 * The AWSMicrovmImageResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMicrovmImageResource<
  Props = AWSMicrovmImageProps,
> extends ResourceDeclaration<
  typeof AWSMicrovmImageResourceTypeSchema.Type,
  Props
> {
  /**
   * The ImageArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ImageArn() {
    return this.readOutput(
      "ImageArn",
      Schema.requiredKey(AWSMicrovmImageOutputsSchema.fields.ImageArn),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSMicrovmImageOutputsSchema.fields.State),
    );
  }
  /**
   * The LatestActiveImageVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LatestActiveImageVersion() {
    return this.readOutput(
      "LatestActiveImageVersion",
      Schema.requiredKey(
        AWSMicrovmImageOutputsSchema.fields.LatestActiveImageVersion,
      ),
    );
  }
  /**
   * The LatestFailedImageVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LatestFailedImageVersion() {
    return this.readOutput(
      "LatestFailedImageVersion",
      Schema.requiredKey(
        AWSMicrovmImageOutputsSchema.fields.LatestFailedImageVersion,
      ),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSMicrovmImageOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSMicrovmImageOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMicrovmImageOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMicrovmImageOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMicrovmImageDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMicrovmImageDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMicrovmImageResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMicrovmImageResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMicrovmImageResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMicrovmImageResource(fields);
}

/**
 * The AWSMicrovmImage function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMicrovmImage = Effect.fn("AWSMicrovmImage")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMicrovmImageProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMicrovmImagePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMicrovmImageResourceTypeSchema,
    {
      propsSchema: AWSMicrovmImagePropsSchema,
      requestSchema: AWSMicrovmImageRequestSchema,
      outputsSchema: AWSMicrovmImageOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMicrovmImageResource = createAWSMicrovmImageDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

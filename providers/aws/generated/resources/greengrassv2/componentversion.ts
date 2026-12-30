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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[^:]*:lambda:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]{1,128}$", "u"),
);

const ComponentPlatform = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Attributes: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
}).annotate({ identifier: "ComponentPlatform" });

const ComponentDependencyRequirement = Schema.Struct({
  VersionRequirement: Schema.optionalKey(Schema.String),
  DependencyType: Schema.optionalKey(Schema.Literals(["SOFT", "HARD"])),
}).annotate({ identifier: "ComponentDependencyRequirement" });

const ResourceInputProperties = Schema.Record(
  Schema.String.check(resourcePattern_2),
  ComponentDependencyRequirement,
);

const LambdaEventSource = Schema.Struct({
  Topic: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.Literals(["PUB_SUB", "IOT_CORE"])),
}).annotate({ identifier: "LambdaEventSource" });

const ResourceInputItems = Schema.Array(LambdaEventSource);

const ResourceInputAlternatives = Schema.Literals(["json", "binary"]);

const ResourceInputItems_1 = Schema.Array(Schema.String);

const FilesystemPath = Schema.String.annotate({ identifier: "FilesystemPath" });

const LambdaFilesystemPermission = Schema.Literals(["ro", "rw"]).annotate({
  identifier: "LambdaFilesystemPermission",
});

const LambdaAddGroupOwnerBoolean = Schema.Boolean.annotate({
  identifier: "LambdaAddGroupOwnerBoolean",
});

const LambdaVolumeMount = Schema.Struct({
  SourcePath: Schema.optionalKey(FilesystemPath),
  DestinationPath: Schema.optionalKey(FilesystemPath),
  Permission: Schema.optionalKey(LambdaFilesystemPermission),
  AddGroupOwner: Schema.optionalKey(LambdaAddGroupOwnerBoolean),
}).annotate({ identifier: "LambdaVolumeMount" });

const LambdaDeviceMount = Schema.Struct({
  Path: Schema.optionalKey(FilesystemPath),
  Permission: Schema.optionalKey(LambdaFilesystemPermission),
  AddGroupOwner: Schema.optionalKey(LambdaAddGroupOwnerBoolean),
}).annotate({ identifier: "LambdaDeviceMount" });

const LambdaContainerParams = Schema.Struct({
  MemorySizeInKB: Schema.optionalKey(Schema.Int),
  MountROSysfs: Schema.optionalKey(Schema.Boolean),
  Volumes: Schema.optionalKey(Schema.Array(LambdaVolumeMount)),
  Devices: Schema.optionalKey(Schema.Array(LambdaDeviceMount)),
}).annotate({ identifier: "LambdaContainerParams" });

const LambdaLinuxProcessParams = Schema.Struct({
  IsolationMode: Schema.optionalKey(
    Schema.Literals(["GreengrassContainer", "NoContainer"]),
  ),
  ContainerParams: Schema.optionalKey(LambdaContainerParams),
}).annotate({ identifier: "LambdaLinuxProcessParams" });

const LambdaExecutionParameters = Schema.Struct({
  EventSources: Schema.optionalKey(ResourceInputItems),
  MaxQueueSize: Schema.optionalKey(Schema.Int),
  MaxInstancesCount: Schema.optionalKey(Schema.Int),
  MaxIdleTimeInSeconds: Schema.optionalKey(Schema.Int),
  TimeoutInSeconds: Schema.optionalKey(Schema.Int),
  StatusTimeoutInSeconds: Schema.optionalKey(Schema.Int),
  Pinned: Schema.optionalKey(Schema.Boolean),
  InputPayloadEncodingType: Schema.optionalKey(ResourceInputAlternatives),
  ExecArgs: Schema.optionalKey(ResourceInputItems_1),
  EnvironmentVariables: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
  LinuxProcessParams: Schema.optionalKey(LambdaLinuxProcessParams),
}).annotate({ identifier: "LambdaExecutionParameters" });

const LambdaFunctionRecipeSource = Schema.Struct({
  LambdaArn: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  ComponentName: Schema.optionalKey(Schema.String),
  ComponentVersion: Schema.optionalKey(Schema.String),
  ComponentPlatforms: Schema.optionalKey(Schema.Array(ComponentPlatform)),
  ComponentDependencies: Schema.optionalKey(ResourceInputProperties),
  ComponentLambdaParameters: Schema.optionalKey(LambdaExecutionParameters),
}).annotate({ identifier: "LambdaFunctionRecipeSource" });

const ComponentPlatform_1 = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Attributes: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
}).annotate({ identifier: "ComponentPlatform_1" });

const LambdaExecutionParameters_1 = Schema.Struct({
  EventSources: Schema.optionalKey(ResourceInputItems),
  MaxQueueSize: Schema.optionalKey(Schema.Int),
  MaxInstancesCount: Schema.optionalKey(Schema.Int),
  MaxIdleTimeInSeconds: Schema.optionalKey(Schema.Int),
  TimeoutInSeconds: Schema.optionalKey(Schema.Int),
  StatusTimeoutInSeconds: Schema.optionalKey(Schema.Int),
  Pinned: Schema.optionalKey(Schema.Boolean),
  InputPayloadEncodingType: Schema.optionalKey(ResourceInputAlternatives),
  ExecArgs: Schema.optionalKey(ResourceInputItems_1),
  EnvironmentVariables: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
  LinuxProcessParams: Schema.optionalKey(LambdaLinuxProcessParams),
}).annotate({ identifier: "LambdaExecutionParameters_1" });

const LambdaFunctionRecipeSource_1 = Schema.Struct({
  LambdaArn: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  ComponentName: Schema.optionalKey(Schema.String),
  ComponentVersion: Schema.optionalKey(Schema.String),
  ComponentPlatforms: Schema.optionalKey(Schema.Array(ComponentPlatform_1)),
  ComponentDependencies: Schema.optionalKey(ResourceInputProperties),
  ComponentLambdaParameters: Schema.optionalKey(LambdaExecutionParameters_1),
}).annotate({ identifier: "LambdaFunctionRecipeSource_1" });

export type AWSComponentVersionProps =
  typeof AWSComponentVersionPropsSchema.Type;

export const AWSComponentVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "greengrassv2",
    resource: "componentversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["LambdaFunction"], ["InlineRecipe"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSComponentVersionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    InlineRecipe: Schema.optionalKey(Schema.String),
    LambdaFunction: Schema.optionalKey(LambdaFunctionRecipeSource),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_4),
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(256)),
          ResourceOutputSchema(
            Schema.String.check(Schema.isMaxCodePoints(256)),
          ).annotate({ expected: "ResourceOutput" }),
        ]),
      ).check(Schema.isMaxProperties(50)),
    ),
  }),
  AWSComponentVersionResourceSchema,
);

export type AWSComponentVersionOutputs =
  typeof AWSComponentVersionOutputsSchema.Type;

export const AWSComponentVersionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  ComponentName: Schema.optionalKey(Schema.String),
  ComponentVersion: Schema.optionalKey(Schema.String),
});

export type AWSComponentVersionRequest =
  typeof AWSComponentVersionRequestSchema.Type;

export const AWSComponentVersionRequestSchema = Schema.Struct({
  InlineRecipe: Schema.optionalKey(Schema.String),
  LambdaFunction: Schema.optionalKey(LambdaFunctionRecipeSource_1),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_4),
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ).check(Schema.isMaxProperties(50)),
  ),
});

/**
 * The AWSComponentVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSComponentVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("greengrassv2"),
  resource: Schema.tag("componentversion"),
});

/**
 * The AWSComponentVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSComponentVersionResource<
  Props = AWSComponentVersionProps,
> extends ResourceDeclaration<
  typeof AWSComponentVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSComponentVersionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ComponentName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ComponentName() {
    return this.readOutput(
      "ComponentName",
      Schema.requiredKey(AWSComponentVersionOutputsSchema.fields.ComponentName),
    );
  }
  /**
   * The ComponentVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ComponentVersion() {
    return this.readOutput(
      "ComponentVersion",
      Schema.requiredKey(
        AWSComponentVersionOutputsSchema.fields.ComponentVersion,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSComponentVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSComponentVersionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSComponentVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSComponentVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSComponentVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSComponentVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSComponentVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSComponentVersionResource(fields);
}

/**
 * The AWSComponentVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSComponentVersion = Effect.fn("AWSComponentVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSComponentVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSComponentVersionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSComponentVersionResourceTypeSchema,
      {
        propsSchema: AWSComponentVersionPropsSchema,
        requestSchema: AWSComponentVersionRequestSchema,
        outputsSchema: AWSComponentVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSComponentVersionResource =
      createAWSComponentVersionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

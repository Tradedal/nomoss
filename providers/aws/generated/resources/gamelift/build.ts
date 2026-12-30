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
  new globalThis.RegExp("^arn:.*:build\\/build-\\S+", "u"),
);

const StorageLocation = Schema.Struct({
  Bucket: Schema.String.annotate({
    description:
      "An Amazon S3 bucket identifier. This is the name of the S3 bucket.",
  }),
  Key: Schema.String.annotate({
    description:
      "The name of the zip file that contains the build files or script files.",
  }),
  ObjectVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version of the file, if object versioning is turned on for the bucket. Amazon GameLift uses this information when retrieving files from your S3 bucket. To retrieve a specific version of the file, provide an object version. To retrieve the latest version of the file, do not set this parameter.",
    }),
  ),
  RoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) for an IAM role that allows Amazon GameLift to access the S3 bucket.",
  }),
}).annotate({ identifier: "StorageLocation" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A descriptive label that is associated with a build. Build names do not need to be unique.",
    }),
  ),
  OperatingSystem: Schema.optionalKey(
    Schema.Literals([
      "AMAZON_LINUX",
      "AMAZON_LINUX_2",
      "AMAZON_LINUX_2023",
      "WINDOWS_2012",
      "WINDOWS_2016",
      "WINDOWS_2022",
    ]).annotate({
      description:
        "The operating system that the game server binaries are built to run on. This value determines the type of fleet resources that you can use for this build. If your game build contains multiple executables, they all must run on the same operating system. If an operating system is not specified when creating a build, Amazon GameLift uses the default value (WINDOWS_2012). This value cannot be changed later.",
    }),
  ),
  StorageLocation: Schema.optionalKey(StorageLocation),
  Version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Version information that is associated with this build. Version strings do not need to be unique.",
    }),
  ),
  ServerSdkVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A server SDK version you used when integrating your game server build with Amazon GameLift. By default Amazon GameLift sets this value to 4.0.2.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

export type AWSBuildProps = typeof AWSBuildPropsSchema.Type;

export const AWSBuildResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "gamelift",
  resource: "build",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["StorageLocation"],
      ["OperatingSystem"],
      ["ServerSdkVersion"],
    ],
  },
  primaryIdentifier: ["/properties/BuildId"],
});

export const AWSBuildPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSBuildResourceSchema,
);

export type AWSBuildOutputs = typeof AWSBuildOutputsSchema.Type;

export const AWSBuildOutputsSchema = Schema.Struct({
  BuildId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique identifier for a build to be deployed on the new fleet. If you are deploying the fleet with a custom game build, you must specify this property. The build must have been successfully uploaded to Amazon GameLift and be in a READY status. This fleet setting cannot be changed once the fleet is created.",
    }),
  ),
  BuildArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift build resource and uniquely identifies it. ARNs are unique across all Regions. In a GameLift build ARN, the resource ID matches the BuildId value.",
    }).check(resourcePattern_1),
  ),
});

export type AWSBuildRequest = typeof AWSBuildRequestSchema.Type;

export const AWSBuildRequestSchema = ResourceInputProperties;

/**
 * The AWSBuildResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBuildResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("gamelift"),
  resource: Schema.tag("build"),
});

/**
 * The AWSBuildResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBuildResource<
  Props = AWSBuildProps,
> extends ResourceDeclaration<typeof AWSBuildResourceTypeSchema.Type, Props> {
  /**
   * The BuildId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BuildId() {
    return this.readOutput(
      "BuildId",
      Schema.requiredKey(AWSBuildOutputsSchema.fields.BuildId),
    );
  }
  /**
   * The BuildArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BuildArn() {
    return this.readOutput(
      "BuildArn",
      Schema.requiredKey(AWSBuildOutputsSchema.fields.BuildArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBuildOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSBuildOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBuildDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBuildDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSBuildResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBuildResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBuildResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBuildResource(fields);
}

/**
 * The AWSBuild function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBuild = Effect.fn("AWSBuild")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBuildProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBuildPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSBuildResourceTypeSchema, {
    propsSchema: AWSBuildPropsSchema,
    requestSchema: AWSBuildRequestSchema,
    outputsSchema: AWSBuildOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSBuildResource = createAWSBuildDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

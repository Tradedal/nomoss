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
  new globalThis.RegExp("^\\d+\\.[x0-9]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^script-\\S+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*:script\\/script-\\S+", "u"),
);

const S3Location = Schema.Struct({
  Bucket: Schema.String.annotate({
    description:
      "An Amazon S3 bucket identifier. This is the name of the S3 bucket.",
  }).check(Schema.isMinLength(1)),
  Key: Schema.String.annotate({
    description: "The name of the zip file that contains the script files.",
  }).check(Schema.isMinLength(1)),
  ObjectVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version of the file, if object versioning is turned on for the bucket. Amazon GameLift uses this information when retrieving files from your S3 bucket. To retrieve a specific version of the file, provide an object version. To retrieve the latest version of the file, do not set this parameter.",
    }).check(Schema.isMinLength(1)),
  ),
  RoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) for an IAM role that allows Amazon GameLift to access the S3 bucket.",
  }).check(Schema.isMinLength(1)),
}).annotate({ identifier: "S3Location" });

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
        "A descriptive label that is associated with a script. Script names do not need to be unique.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  StorageLocation: S3Location,
  Version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version that is associated with a script. Version strings do not need to be unique.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
  NodeJsVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Node.js version used for execution of the Realtime script.",
    }).check(resourcePattern_1),
  ),
});

export type AWSScriptProps = typeof AWSScriptPropsSchema.Type;

export const AWSScriptResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "gamelift",
  resource: "script",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["NodeJsVersion"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSScriptPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSScriptResourceSchema,
);

export type AWSScriptOutputs = typeof AWSScriptOutputsSchema.Type;

export const AWSScriptOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the Realtime script",
    }).check(resourcePattern_2),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example "1469498468.057").',
    }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift script resource and uniquely identifies it. ARNs are unique across all Regions. In a GameLift script ARN, the resource ID matches the Id value.",
    }).check(resourcePattern_3),
  ),
  SizeOnDisk: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The file size of the uploaded Realtime script, expressed in bytes. When files are uploaded from an S3 location, this value remains at "0".',
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
});

export type AWSScriptRequest = typeof AWSScriptRequestSchema.Type;

export const AWSScriptRequestSchema = ResourceInputProperties;

/**
 * The AWSScriptResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSScriptResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("gamelift"),
  resource: Schema.tag("script"),
});

/**
 * The AWSScriptResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSScriptResource<
  Props = AWSScriptProps,
> extends ResourceDeclaration<typeof AWSScriptResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSScriptOutputsSchema.fields.Id),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSScriptOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSScriptOutputsSchema.fields.Arn),
    );
  }
  /**
   * The SizeOnDisk getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SizeOnDisk() {
    return this.readOutput(
      "SizeOnDisk",
      Schema.requiredKey(AWSScriptOutputsSchema.fields.SizeOnDisk),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSScriptOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSScriptOutputsSchema.fields, name);
  }
}

/**
 * The createAWSScriptDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSScriptDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSScriptResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSScriptResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSScriptResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSScriptResource(fields);
}

/**
 * The AWSScript function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSScript = Effect.fn("AWSScript")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSScriptProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSScriptPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSScriptResourceTypeSchema,
    {
      propsSchema: AWSScriptPropsSchema,
      requestSchema: AWSScriptRequestSchema,
      outputsSchema: AWSScriptOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSScriptResource = createAWSScriptDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

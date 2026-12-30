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
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:/-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:file-system\\/fs-[0-9a-f]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/sg-[a-f0-9]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^(efs|nfs|s3|smb|fsxw|hdfs|fsxl):\\/\\/[a-zA-Z0-9.:/\\-]+$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description: "The value for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  FsxFilesystemArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) for the FSx for Lustre file system.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_3),
  ),
  SecurityGroupArns: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_4),
  )
    .annotate({
      description:
        "The ARNs of the security groups that are to use to configure the FSx for Lustre file system.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  Subdirectory: Schema.optionalKey(
    Schema.String.annotate({
      description: "A subdirectory in the location's path.",
    }).check(Schema.isMaxCodePoints(4096), resourcePattern_5),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSLocationFSxLustreProps =
  typeof AWSLocationFSxLustrePropsSchema.Type;

export const AWSLocationFSxLustreResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "datasync",
    resource: "locationfsxlustre",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["FsxFilesystemArn"], ["SecurityGroupArns"]],
    },
    primaryIdentifier: ["/properties/LocationArn"],
  });

export const AWSLocationFSxLustrePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLocationFSxLustreResourceSchema,
);

export type AWSLocationFSxLustreOutputs =
  typeof AWSLocationFSxLustreOutputsSchema.Type;

export const AWSLocationFSxLustreOutputsSchema = Schema.Struct({
  LocationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Amazon FSx for Lustre file system location that is created.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_6),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL of the FSx for Lustre location that was described.",
    }).check(Schema.isMaxCodePoints(4356), resourcePattern_7),
  ),
});

export type AWSLocationFSxLustreRequest =
  typeof AWSLocationFSxLustreRequestSchema.Type;

export const AWSLocationFSxLustreRequestSchema = ResourceInputProperties;

/**
 * The AWSLocationFSxLustreResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLocationFSxLustreResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datasync"),
  resource: Schema.tag("locationfsxlustre"),
});

/**
 * The AWSLocationFSxLustreResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLocationFSxLustreResource<
  Props = AWSLocationFSxLustreProps,
> extends ResourceDeclaration<
  typeof AWSLocationFSxLustreResourceTypeSchema.Type,
  Props
> {
  /**
   * The LocationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationArn() {
    return this.readOutput(
      "LocationArn",
      Schema.requiredKey(AWSLocationFSxLustreOutputsSchema.fields.LocationArn),
    );
  }
  /**
   * The LocationUri getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationUri() {
    return this.readOutput(
      "LocationUri",
      Schema.requiredKey(AWSLocationFSxLustreOutputsSchema.fields.LocationUri),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLocationFSxLustreOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLocationFSxLustreOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLocationFSxLustreDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLocationFSxLustreDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLocationFSxLustreResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLocationFSxLustreResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLocationFSxLustreResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLocationFSxLustreResource(fields);
}

/**
 * The AWSLocationFSxLustre function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLocationFSxLustre = Effect.fn("AWSLocationFSxLustre")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLocationFSxLustreProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSLocationFSxLustrePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLocationFSxLustreResourceTypeSchema,
      {
        propsSchema: AWSLocationFSxLustrePropsSchema,
        requestSchema: AWSLocationFSxLustreRequestSchema,
        outputsSchema: AWSLocationFSxLustreOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLocationFSxLustreResource =
      createAWSLocationFSxLustreDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

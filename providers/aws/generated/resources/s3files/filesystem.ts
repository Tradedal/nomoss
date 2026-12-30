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
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(|.*\\/)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias\\/[a-zA-Z0-9/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\\d{12}:((key\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key\\/mrk-[0-9a-f]{32})|(alias\\/[a-zA-Z0-9/_-]+))))$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^(arn:aws[a-zA-Z0-9-]*:s3:::.+)$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^(.+)$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40})$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}|fs-[0-9a-f]{17,40})$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_2),
}).annotate({ identifier: "Tag" });

const ImportDataRule = Schema.Struct({
  Prefix: Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_3),
  Trigger: Schema.Literals(["ON_DIRECTORY_FIRST_ACCESS", "ON_FILE_ACCESS"]),
  SizeLessThan: Schema.Number.annotate({ format: "int64" }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(52673613135872),
  ),
}).annotate({ identifier: "ImportDataRule" });

const ExpirationDataRule = Schema.Struct({
  DaysAfterLastAccess: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(365),
  ),
}).annotate({ identifier: "ExpirationDataRule" });

const SynchronizationConfiguration = Schema.Struct({
  LatestVersionNumber: Schema.optionalKey(Schema.Int),
  ImportDataRules: Schema.Array(ImportDataRule).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10),
  ),
  ExpirationDataRules: Schema.Array(ExpirationDataRule).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
  ),
}).annotate({ identifier: "SynchronizationConfiguration" });

const ResourceInputProperties = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_4),
  ),
  Bucket: Schema.String.check(resourcePattern_5),
  Prefix: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_3),
  ),
  ClientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_6,
    ),
  ),
  RoleArn: Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_7),
  SynchronizationConfiguration: Schema.optionalKey(
    SynchronizationConfiguration,
  ),
  AcceptBucketWarning: Schema.optionalKey(Schema.Boolean),
});

export type AWSFileSystemProps = typeof AWSFileSystemPropsSchema.Type;

export const AWSFileSystemResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "s3files",
  resource: "filesystem",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Bucket"],
      ["Prefix"],
      ["ClientToken"],
      ["KmsKeyId"],
      ["RoleArn"],
      ["AcceptBucketWarning"],
    ],
  },
  primaryIdentifier: ["/properties/FileSystemArn"],
});

export const AWSFileSystemPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFileSystemResourceSchema,
);

export type AWSFileSystemOutputs = typeof AWSFileSystemOutputsSchema.Type;

export const AWSFileSystemOutputsSchema = Schema.Struct({
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  FileSystemArn: Schema.optionalKey(Schema.String.check(resourcePattern_8)),
  FileSystemId: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_9),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "creating",
      "available",
      "updating",
      "deleting",
      "deleted",
      "error",
    ]),
  ),
  StatusMessage: Schema.optionalKey(Schema.String),
  OwnerId: Schema.optionalKey(Schema.String),
});

export type AWSFileSystemRequest = typeof AWSFileSystemRequestSchema.Type;

export const AWSFileSystemRequestSchema = ResourceInputProperties;

/**
 * The AWSFileSystemResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFileSystemResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3files"),
  resource: Schema.tag("filesystem"),
});

/**
 * The AWSFileSystemResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFileSystemResource<
  Props = AWSFileSystemProps,
> extends ResourceDeclaration<
  typeof AWSFileSystemResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSFileSystemOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The FileSystemArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FileSystemArn() {
    return this.readOutput(
      "FileSystemArn",
      Schema.requiredKey(AWSFileSystemOutputsSchema.fields.FileSystemArn),
    );
  }
  /**
   * The FileSystemId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FileSystemId() {
    return this.readOutput(
      "FileSystemId",
      Schema.requiredKey(AWSFileSystemOutputsSchema.fields.FileSystemId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSFileSystemOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusMessage() {
    return this.readOutput(
      "StatusMessage",
      Schema.requiredKey(AWSFileSystemOutputsSchema.fields.StatusMessage),
    );
  }
  /**
   * The OwnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerId() {
    return this.readOutput(
      "OwnerId",
      Schema.requiredKey(AWSFileSystemOutputsSchema.fields.OwnerId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFileSystemOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFileSystemOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFileSystemDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFileSystemDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFileSystemResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFileSystemResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFileSystemResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFileSystemResource(fields);
}

/**
 * The AWSFileSystem function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFileSystem = Effect.fn("AWSFileSystem")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFileSystemProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFileSystemPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFileSystemResourceTypeSchema,
    {
      propsSchema: AWSFileSystemPropsSchema,
      requestSchema: AWSFileSystemRequestSchema,
      outputsSchema: AWSFileSystemOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFileSystemResource = createAWSFileSystemDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

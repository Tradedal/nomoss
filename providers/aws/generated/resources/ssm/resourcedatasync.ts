// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const S3Destination = Schema.Struct({
  KMSKeyArn: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ),
  BucketPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  BucketName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  BucketRegion: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  SyncFormat: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
  ),
}).annotate({ identifier: "S3Destination" });

const AwsOrganizationsSource = Schema.Struct({
  OrganizationalUnits: Schema.optionalKey(Schema.Array(Schema.String)),
  OrganizationSourceType: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
}).annotate({ identifier: "AwsOrganizationsSource" });

const SyncSource = Schema.Struct({
  IncludeFutureRegions: Schema.optionalKey(Schema.Boolean),
  SourceRegions: Schema.Array(Schema.String),
  SourceType: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  AwsOrganizationsSource: Schema.optionalKey(AwsOrganizationsSource),
}).annotate({ identifier: "SyncSource" });

export type AWSResourceDataSyncProps =
  typeof AWSResourceDataSyncPropsSchema.Type;

export const AWSResourceDataSyncResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ssm",
    resource: "resourcedatasync",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["KMSKeyArn"],
        ["SyncFormat"],
        ["BucketPrefix"],
        ["SyncName"],
        ["BucketRegion"],
        ["BucketName"],
        ["S3Destination"],
        ["SyncType"],
      ],
    },
    primaryIdentifier: ["/properties/SyncName"],
  });

export const AWSResourceDataSyncPropsSchema = annotateResourceSchema(
  Schema.Struct({
    S3Destination: Schema.optionalKey(S3Destination),
    KMSKeyArn: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(512)),
    ),
    SyncSource: Schema.optionalKey(SyncSource),
    BucketName: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("s3"),
              resource: Schema.Literal("bucket"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["BucketName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(2048),
        ),
      ]),
    ),
    BucketRegion: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
    ),
    SyncFormat: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(1024)),
    ),
    SyncName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
    ),
    SyncType: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
    ),
    BucketPrefix: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(64)),
    ),
  }),
  AWSResourceDataSyncResourceSchema,
);

export type AWSResourceDataSyncOutputs =
  typeof AWSResourceDataSyncOutputsSchema.Type;

export const AWSResourceDataSyncOutputsSchema = Schema.Struct({
  SyncName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
});

export type AWSResourceDataSyncRequest =
  typeof AWSResourceDataSyncRequestSchema.Type;

export const AWSResourceDataSyncRequestSchema = Schema.Struct({
  S3Destination: Schema.optionalKey(S3Destination),
  KMSKeyArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(512)),
  ),
  SyncSource: Schema.optionalKey(SyncSource),
  BucketName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  BucketRegion: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  SyncFormat: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  SyncName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  SyncType: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  BucketPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(64)),
  ),
});

export const AWSResourceDataSyncResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ssm"),
  resource: Schema.Literal("resourcedatasync"),
});

/**
 * The AWSResourceDataSyncResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSResourceDataSyncResource<
  Props = AWSResourceDataSyncProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ssm";
  readonly resource: "resourcedatasync";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "ssm",
        resource: "resourcedatasync",
      },
    });
  }
  /**
   * The SyncName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get SyncName(): Required<AWSResourceDataSyncOutputs>["SyncName"] {
    const value: Required<AWSResourceDataSyncOutputs>["SyncName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "SyncName",
        AWSResourceDataSyncOutputsSchema.fields.SyncName,
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSResourceDataSyncOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSResourceDataSyncOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSResourceDataSyncDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSResourceDataSyncDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceDataSyncResource<Props> {
  const resource: AWSResourceDataSyncResource<Props> =
    new AWSResourceDataSyncResource<Props>(key, props, binding);
  return resource;
}

export const AWSResourceDataSync = Effect.fn("AWSResourceDataSync")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSResourceDataSyncProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSResourceDataSyncPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSResourceDataSyncResourceTypeSchema, {
      propsSchema: AWSResourceDataSyncPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSResourceDataSyncRequestSchema,
      outputsSchema: AWSResourceDataSyncOutputsSchema,
      props,
    });
    const resource: AWSResourceDataSyncResource =
      createAWSResourceDataSyncDeclaration(key, props, declaration.outputs);
    return resource;
  },
);

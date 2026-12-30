// Generated from the CloudFormation Registry resource schema. Do not edit.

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

/**
 * The AWSResourceDataSyncResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResourceDataSyncResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ssm"),
  resource: Schema.tag("resourcedatasync"),
});

/**
 * The AWSResourceDataSyncResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResourceDataSyncResource<
  Props = AWSResourceDataSyncProps,
> extends ResourceDeclaration<
  typeof AWSResourceDataSyncResourceTypeSchema.Type,
  Props
> {
  /**
   * The SyncName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SyncName() {
    return this.readOutput(
      "SyncName",
      AWSResourceDataSyncOutputsSchema.fields.SyncName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResourceDataSyncOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSResourceDataSyncOutputsSchema.fields, name);
  }
}

/**
 * The createAWSResourceDataSyncDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResourceDataSyncDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResourceDataSyncResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceDataSyncResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResourceDataSyncResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResourceDataSyncResource(fields);
}

/**
 * The AWSResourceDataSync function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResourceDataSync = Effect.fn("AWSResourceDataSync")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSResourceDataSyncProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSResourceDataSyncPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSResourceDataSyncResourceTypeSchema,
      {
        propsSchema: AWSResourceDataSyncPropsSchema,
        requestSchema: AWSResourceDataSyncRequestSchema,
        outputsSchema: AWSResourceDataSyncOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSResourceDataSyncResource =
      createAWSResourceDataSyncDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

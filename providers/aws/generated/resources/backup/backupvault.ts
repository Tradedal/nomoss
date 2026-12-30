// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\-_]{2,50}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^.{1,128}$", "u"),
);

const BackupVaultNamePattern = Schema.String.check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]{2,50}$",
    identifier: "BackupVaultNamePattern",
  }),
);

const ResourceInputItems = Schema.Array(Schema.String);

const NotificationObjectType = Schema.Struct({
  BackupVaultEvents: ResourceInputItems,
  SNSTopicArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("sns"),
          resource: Schema.Literal("topic"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TopicArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
}).annotate({ identifier: "NotificationObjectType" });

const LockConfigurationType = Schema.Struct({
  MinRetentionDays: Schema.Int,
  MaxRetentionDays: Schema.optionalKey(Schema.Int),
  ChangeableForDays: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "LockConfigurationType" });

const NotificationObjectType_1 = Schema.Struct({
  BackupVaultEvents: ResourceInputItems,
  SNSTopicArn: Schema.String,
}).annotate({ identifier: "NotificationObjectType_1" });

export type AWSBackupVaultProps = typeof AWSBackupVaultPropsSchema.Type;

export const AWSBackupVaultResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "backup",
    resource: "backupvault",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["BackupVaultName"], ["EncryptionKeyArn"]],
    },
    primaryIdentifier: ["/properties/BackupVaultName"],
  },
);

export const AWSBackupVaultPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AccessPolicy: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, ResourceInputJsonSchema),
        Schema.String,
      ]),
    ),
    BackupVaultName: BackupVaultNamePattern,
    BackupVaultTags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_2),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ),
    ),
    EncryptionKeyArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("kms"),
              resource: Schema.Literal("key"),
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
    ),
    Notifications: Schema.optionalKey(NotificationObjectType),
    LockConfiguration: Schema.optionalKey(LockConfigurationType),
  }),
  AWSBackupVaultResourceSchema,
);

export type AWSBackupVaultOutputs = typeof AWSBackupVaultOutputsSchema.Type;

export const AWSBackupVaultOutputsSchema = Schema.Struct({
  BackupVaultArn: Schema.optionalKey(Schema.String),
  BackupVaultName: BackupVaultNamePattern,
});

export type AWSBackupVaultRequest = typeof AWSBackupVaultRequestSchema.Type;

export const AWSBackupVaultRequestSchema = Schema.Struct({
  AccessPolicy: Schema.optionalKey(
    Schema.Union([
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Schema.String,
    ]),
  ),
  BackupVaultName: BackupVaultNamePattern,
  BackupVaultTags: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_2), Schema.String),
  ),
  EncryptionKeyArn: Schema.optionalKey(Schema.String),
  Notifications: Schema.optionalKey(NotificationObjectType_1),
  LockConfiguration: Schema.optionalKey(LockConfigurationType),
});

/**
 * The AWSBackupVaultResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBackupVaultResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("backup"),
  resource: Schema.tag("backupvault"),
});

/**
 * The AWSBackupVaultResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBackupVaultResource<
  Props = AWSBackupVaultProps,
> extends ResourceDeclaration<
  typeof AWSBackupVaultResourceTypeSchema.Type,
  Props
> {
  /**
   * The BackupVaultArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BackupVaultArn() {
    return this.readOutput(
      "BackupVaultArn",
      Schema.requiredKey(AWSBackupVaultOutputsSchema.fields.BackupVaultArn),
    );
  }
  /**
   * The BackupVaultName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BackupVaultName() {
    return this.readOutput(
      "BackupVaultName",
      AWSBackupVaultOutputsSchema.fields.BackupVaultName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBackupVaultOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBackupVaultOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBackupVaultDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBackupVaultDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBackupVaultResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBackupVaultResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBackupVaultResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBackupVaultResource(fields);
}

/**
 * The AWSBackupVault function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBackupVault = Effect.fn("AWSBackupVault")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBackupVaultProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBackupVaultPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBackupVaultResourceTypeSchema,
    {
      propsSchema: AWSBackupVaultPropsSchema,
      requestSchema: AWSBackupVaultRequestSchema,
      outputsSchema: AWSBackupVaultOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBackupVaultResource = createAWSBackupVaultDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

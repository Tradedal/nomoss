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

const NotificationObjectType = Schema.Struct({
  BackupVaultEvents: Schema.Array(Schema.String),
  SNSTopicArn: Schema.String,
}).annotate({ identifier: "NotificationObjectType" });

export type AWSLogicallyAirGappedBackupVaultProps =
  typeof AWSLogicallyAirGappedBackupVaultPropsSchema.Type;

export const AWSLogicallyAirGappedBackupVaultResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "backup",
    resource: "logicallyairgappedbackupvault",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["BackupVaultName"],
        ["MinRetentionDays"],
        ["MaxRetentionDays"],
        ["EncryptionKeyArn"],
      ],
    },
    primaryIdentifier: ["/properties/BackupVaultName"],
  });

export const AWSLogicallyAirGappedBackupVaultPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      AccessPolicy: Schema.optionalKey(
        Schema.Union([
          Schema.Record(Schema.String, ResourceInputJsonSchema),
          Schema.String,
        ]),
      ),
      BackupVaultName: BackupVaultNamePattern,
      MinRetentionDays: Schema.Int,
      MaxRetentionDays: Schema.Int,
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
      Notifications: Schema.optionalKey(NotificationObjectType),
      EncryptionKeyArn: Schema.optionalKey(Schema.String),
      MpaApprovalTeamArn: Schema.optionalKey(Schema.String),
    }),
    AWSLogicallyAirGappedBackupVaultResourceSchema,
  );

export type AWSLogicallyAirGappedBackupVaultOutputs =
  typeof AWSLogicallyAirGappedBackupVaultOutputsSchema.Type;

export const AWSLogicallyAirGappedBackupVaultOutputsSchema = Schema.Struct({
  BackupVaultArn: Schema.optionalKey(Schema.String),
  VaultState: Schema.optionalKey(Schema.String),
  VaultType: Schema.optionalKey(Schema.String),
  BackupVaultName: BackupVaultNamePattern,
});

export type AWSLogicallyAirGappedBackupVaultRequest =
  typeof AWSLogicallyAirGappedBackupVaultRequestSchema.Type;

export const AWSLogicallyAirGappedBackupVaultRequestSchema = Schema.Struct({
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
  MinRetentionDays: Schema.Int,
  MaxRetentionDays: Schema.Int,
  BackupVaultTags: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_2), Schema.String),
  ),
  Notifications: Schema.optionalKey(NotificationObjectType),
  EncryptionKeyArn: Schema.optionalKey(Schema.String),
  MpaApprovalTeamArn: Schema.optionalKey(Schema.String),
});

/**
 * The AWSLogicallyAirGappedBackupVaultResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLogicallyAirGappedBackupVaultResourceTypeSchema = Schema.Struct(
  {
    provider: Schema.tag("aws"),
    service: Schema.tag("backup"),
    resource: Schema.tag("logicallyairgappedbackupvault"),
  },
);

/**
 * The AWSLogicallyAirGappedBackupVaultResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLogicallyAirGappedBackupVaultResource<
  Props = AWSLogicallyAirGappedBackupVaultProps,
> extends ResourceDeclaration<
  typeof AWSLogicallyAirGappedBackupVaultResourceTypeSchema.Type,
  Props
> {
  /**
   * The BackupVaultArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BackupVaultArn() {
    return this.readOutput(
      "BackupVaultArn",
      Schema.requiredKey(
        AWSLogicallyAirGappedBackupVaultOutputsSchema.fields.BackupVaultArn,
      ),
    );
  }
  /**
   * The VaultState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VaultState() {
    return this.readOutput(
      "VaultState",
      Schema.requiredKey(
        AWSLogicallyAirGappedBackupVaultOutputsSchema.fields.VaultState,
      ),
    );
  }
  /**
   * The VaultType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VaultType() {
    return this.readOutput(
      "VaultType",
      Schema.requiredKey(
        AWSLogicallyAirGappedBackupVaultOutputsSchema.fields.VaultType,
      ),
    );
  }
  /**
   * The BackupVaultName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BackupVaultName() {
    return this.readOutput(
      "BackupVaultName",
      AWSLogicallyAirGappedBackupVaultOutputsSchema.fields.BackupVaultName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSLogicallyAirGappedBackupVaultOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSLogicallyAirGappedBackupVaultOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLogicallyAirGappedBackupVaultDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLogicallyAirGappedBackupVaultDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSLogicallyAirGappedBackupVaultResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLogicallyAirGappedBackupVaultResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLogicallyAirGappedBackupVaultResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLogicallyAirGappedBackupVaultResource(fields);
}

/**
 * The AWSLogicallyAirGappedBackupVault function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLogicallyAirGappedBackupVault = Effect.fn(
  "AWSLogicallyAirGappedBackupVault",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLogicallyAirGappedBackupVaultProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSLogicallyAirGappedBackupVaultPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLogicallyAirGappedBackupVaultResourceTypeSchema,
    {
      propsSchema: AWSLogicallyAirGappedBackupVaultPropsSchema,
      requestSchema: AWSLogicallyAirGappedBackupVaultRequestSchema,
      outputsSchema: AWSLogicallyAirGappedBackupVaultOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLogicallyAirGappedBackupVaultResource =
    createAWSLogicallyAirGappedBackupVaultDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});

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
  new globalThis.RegExp("^.{1,128}$", "u"),
);

const AdvancedBackupSettingResourceType = Schema.Struct({
  BackupOptions: Schema.Record(Schema.String, ResourceInputJsonSchema),
  ResourceType: Schema.String,
}).annotate({ identifier: "AdvancedBackupSettingResourceType" });

const ResourceType = Schema.String.annotate({ identifier: "ResourceType" });

const ResourceTypes = Schema.Array(ResourceType).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "ResourceTypes",
  }),
);

const IndexActionsResourceType = Schema.Struct({
  ResourceTypes: Schema.optionalKey(ResourceTypes),
}).annotate({ identifier: "IndexActionsResourceType" });

const ResourceInputItems = Schema.Array(IndexActionsResourceType);

const MalwareScanner = Schema.Literal("GUARDDUTY").annotate({
  identifier: "MalwareScanner",
});

const ScanMode = Schema.Literals(["FULL_SCAN", "INCREMENTAL_SCAN"]).annotate({
  identifier: "ScanMode",
});

const ScanActionResourceType = Schema.Struct({
  MalwareScanner: Schema.optionalKey(MalwareScanner),
  ScanMode: Schema.optionalKey(ScanMode),
}).annotate({ identifier: "ScanActionResourceType" });

const ResourceInputItems_1 = Schema.Array(ScanActionResourceType);

const LifecycleResourceType = Schema.Struct({
  MoveToColdStorageAfterDays: Schema.optionalKey(Schema.Finite),
  DeleteAfterDays: Schema.optionalKey(Schema.Finite),
  OptInToArchiveForSupportedResources: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "LifecycleResourceType" });

const CopyActionResourceType = Schema.Struct({
  Lifecycle: Schema.optionalKey(LifecycleResourceType),
  DestinationBackupVaultArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("backup"),
          resource: Schema.Literal("backupvault"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["BackupVaultArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
}).annotate({ identifier: "CopyActionResourceType" });

const BackupRuleResourceType = Schema.Struct({
  RuleName: Schema.String,
  TargetBackupVault: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("backup"),
          resource: Schema.Literal("backupvault"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["BackupVaultName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
  TargetLogicallyAirGappedBackupVaultArn: Schema.optionalKey(Schema.String),
  StartWindowMinutes: Schema.optionalKey(Schema.Finite),
  CompletionWindowMinutes: Schema.optionalKey(Schema.Finite),
  ScheduleExpression: Schema.optionalKey(Schema.String),
  ScheduleExpressionTimezone: Schema.optionalKey(Schema.String),
  IndexActions: Schema.optionalKey(ResourceInputItems),
  ScanActions: Schema.optionalKey(ResourceInputItems_1),
  RecoveryPointTags: Schema.optionalKey(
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
  CopyActions: Schema.optionalKey(Schema.Array(CopyActionResourceType)),
  Lifecycle: Schema.optionalKey(LifecycleResourceType),
  EnableContinuousBackup: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "BackupRuleResourceType" });

const ScanSettingResourceType = Schema.Struct({
  MalwareScanner: Schema.optionalKey(MalwareScanner),
  ResourceTypes: Schema.optionalKey(ResourceTypes),
  ScannerRoleArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ScanSettingResourceType" });

const ResourceInputItems_2 = Schema.Array(ScanSettingResourceType);

const BackupPlanResourceType = Schema.Struct({
  BackupPlanName: Schema.String,
  AdvancedBackupSettings: Schema.optionalKey(
    Schema.Array(AdvancedBackupSettingResourceType),
  ),
  BackupPlanRule: Schema.Array(BackupRuleResourceType),
  ScanSettings: Schema.optionalKey(ResourceInputItems_2),
}).annotate({ identifier: "BackupPlanResourceType" });

const AdvancedBackupSettingResourceType_1 = Schema.Struct({
  BackupOptions: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
  ResourceType: Schema.String,
}).annotate({ identifier: "AdvancedBackupSettingResourceType_1" });

const CopyActionResourceType_1 = Schema.Struct({
  Lifecycle: Schema.optionalKey(LifecycleResourceType),
  DestinationBackupVaultArn: Schema.String,
}).annotate({ identifier: "CopyActionResourceType_1" });

const BackupRuleResourceType_1 = Schema.Struct({
  RuleName: Schema.String,
  TargetBackupVault: Schema.String,
  TargetLogicallyAirGappedBackupVaultArn: Schema.optionalKey(Schema.String),
  StartWindowMinutes: Schema.optionalKey(Schema.Finite),
  CompletionWindowMinutes: Schema.optionalKey(Schema.Finite),
  ScheduleExpression: Schema.optionalKey(Schema.String),
  ScheduleExpressionTimezone: Schema.optionalKey(Schema.String),
  IndexActions: Schema.optionalKey(ResourceInputItems),
  ScanActions: Schema.optionalKey(ResourceInputItems_1),
  RecoveryPointTags: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
  CopyActions: Schema.optionalKey(Schema.Array(CopyActionResourceType_1)),
  Lifecycle: Schema.optionalKey(LifecycleResourceType),
  EnableContinuousBackup: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "BackupRuleResourceType_1" });

const BackupPlanResourceType_1 = Schema.Struct({
  BackupPlanName: Schema.String,
  AdvancedBackupSettings: Schema.optionalKey(
    Schema.Array(AdvancedBackupSettingResourceType_1),
  ),
  BackupPlanRule: Schema.Array(BackupRuleResourceType_1),
  ScanSettings: Schema.optionalKey(ResourceInputItems_2),
}).annotate({ identifier: "BackupPlanResourceType_1" });

export type AWSBackupPlanProps = typeof AWSBackupPlanPropsSchema.Type;

export const AWSBackupPlanResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "backup",
  resource: "backupplan",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/BackupPlanId"],
});

export const AWSBackupPlanPropsSchema = annotateResourceSchema(
  Schema.Struct({
    BackupPlan: BackupPlanResourceType,
    BackupPlanTags: Schema.optionalKey(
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
  }),
  AWSBackupPlanResourceSchema,
);

export type AWSBackupPlanOutputs = typeof AWSBackupPlanOutputsSchema.Type;

export const AWSBackupPlanOutputsSchema = Schema.Struct({
  BackupPlanId: Schema.optionalKey(Schema.String),
  VersionId: Schema.optionalKey(Schema.String),
  BackupPlanArn: Schema.optionalKey(Schema.String),
});

export type AWSBackupPlanRequest = typeof AWSBackupPlanRequestSchema.Type;

export const AWSBackupPlanRequestSchema = Schema.Struct({
  BackupPlan: BackupPlanResourceType_1,
  BackupPlanTags: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
});

/**
 * The AWSBackupPlanResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBackupPlanResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("backup"),
  resource: Schema.tag("backupplan"),
});

/**
 * The AWSBackupPlanResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBackupPlanResource<
  Props = AWSBackupPlanProps,
> extends ResourceDeclaration<
  typeof AWSBackupPlanResourceTypeSchema.Type,
  Props
> {
  /**
   * The BackupPlanId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BackupPlanId() {
    return this.readOutput(
      "BackupPlanId",
      Schema.requiredKey(AWSBackupPlanOutputsSchema.fields.BackupPlanId),
    );
  }
  /**
   * The VersionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VersionId() {
    return this.readOutput(
      "VersionId",
      Schema.requiredKey(AWSBackupPlanOutputsSchema.fields.VersionId),
    );
  }
  /**
   * The BackupPlanArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BackupPlanArn() {
    return this.readOutput(
      "BackupPlanArn",
      Schema.requiredKey(AWSBackupPlanOutputsSchema.fields.BackupPlanArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBackupPlanOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBackupPlanOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBackupPlanDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBackupPlanDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBackupPlanResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBackupPlanResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBackupPlanResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBackupPlanResource(fields);
}

/**
 * The AWSBackupPlan function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBackupPlan = Effect.fn("AWSBackupPlan")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBackupPlanProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBackupPlanPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBackupPlanResourceTypeSchema,
    {
      propsSchema: AWSBackupPlanPropsSchema,
      requestSchema: AWSBackupPlanRequestSchema,
      outputsSchema: AWSBackupPlanOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBackupPlanResource = createAWSBackupPlanDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

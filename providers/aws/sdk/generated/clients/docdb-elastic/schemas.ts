// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DeleteClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterArn: Schema_String,
  }),
);

export type DeleteClusterInput = typeof DeleteClusterInput.Type;

export const DeleteClusterSnapshotInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    snapshotArn: Schema_String,
  }),
);

export type DeleteClusterSnapshotInput = typeof DeleteClusterSnapshotInput.Type;

export const GetClusterInput = DeleteClusterInput;

export type GetClusterInput = typeof GetClusterInput.Type;

export const GetClusterSnapshotInput = DeleteClusterSnapshotInput;

export type GetClusterSnapshotInput = typeof GetClusterSnapshotInput.Type;

export const GetPendingMaintenanceActionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
    }),
  );

export type GetPendingMaintenanceActionInput =
  typeof GetPendingMaintenanceActionInput.Type;

export const ListClusterSnapshotsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(20).annotate({
            expected: "a value greater than or equal to 20",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    snapshotType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListClusterSnapshotsInput = typeof ListClusterSnapshotsInput.Type;

export const ListClustersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListClustersInput = typeof ListClustersInput.Type;

export const ListPendingMaintenanceActionsInput = ListClustersInput;

export type ListPendingMaintenanceActionsInput =
  typeof ListPendingMaintenanceActionsInput.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StartClusterInput = DeleteClusterInput;

export type StartClusterInput = typeof StartClusterInput.Type;

export const StopClusterInput = DeleteClusterInput;

export type StopClusterInput = typeof StopClusterInput.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const OptInType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OptInType" }),
);

export type OptInType = typeof OptInType.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const Auth = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Auth" }),
);

export type Auth = typeof Auth.Type;

export const PendingMaintenanceActionDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      action: Schema_String,
      autoAppliedAfterDate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      forcedApplyDate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      optInStatus: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      currentApplyDate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "PendingMaintenanceActionDetails" }),
);

export type PendingMaintenanceActionDetails =
  typeof PendingMaintenanceActionDetails.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const SnapshotType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SnapshotType" }),
);

export type SnapshotType = typeof SnapshotType.Type;

export const ApplyPendingMaintenanceActionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      applyAction: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      optInType: OptInType,
      applyOn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }),
  );

export type ApplyPendingMaintenanceActionInput =
  typeof ApplyPendingMaintenanceActionInput.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CopyClusterSnapshotInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    snapshotArn: Schema_String,
    targetSnapshotName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
    ),
    kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    copyTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CopyClusterSnapshotInput = typeof CopyClusterSnapshotInput.Type;

export const CreateClusterSnapshotInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterArn: Schema_String,
    snapshotName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateClusterSnapshotInput = typeof CreateClusterSnapshotInput.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const RestoreClusterFromSnapshotInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clusterName: Schema_String,
      snapshotArn: Schema_String,
      vpcSecurityGroupIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      subnetIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      shardCapacity: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      shardInstanceCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type RestoreClusterFromSnapshotInput =
  typeof RestoreClusterFromSnapshotInput.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterName: Schema_String,
    authType: Auth,
    adminUserName: Schema_String,
    adminUserPassword: Schema_String.annotate({ format: "password" }),
    shardCapacity: Schema_Number.check(Schema_isFinite()),
    shardCount: Schema_Number.check(Schema_isFinite()),
    vpcSecurityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    subnetIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    preferredMaintenanceWindow: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    backupRetentionPeriod: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    preferredBackupWindow: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    shardInstanceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type CreateClusterInput = typeof CreateClusterInput.Type;

export const UpdateClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterArn: Schema_String,
    authType: Schema_optionalKey(optionalRestJsonMember(Auth)),
    shardCapacity: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    shardCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    vpcSecurityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    subnetIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    adminUserPassword: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    preferredMaintenanceWindow: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    backupRetentionPeriod: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    preferredBackupWindow: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    shardInstanceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type UpdateClusterInput = typeof UpdateClusterInput.Type;

export const ResourcePendingMaintenanceAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      pendingMaintenanceActionDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PendingMaintenanceActionDetails)),
      ),
    }).annotate({ identifier: "ResourcePendingMaintenanceAction" }),
  );

export type ResourcePendingMaintenanceAction =
  typeof ResourcePendingMaintenanceAction.Type;

export const ClusterSnapshotInList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    snapshotName: Schema_String,
    snapshotArn: Schema_String,
    clusterArn: Schema_String,
    status: Status,
    snapshotCreationTime: Schema_String,
  }).annotate({ identifier: "ClusterSnapshotInList" }),
);

export type ClusterSnapshotInList = typeof ClusterSnapshotInList.Type;

export const ClusterInList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterName: Schema_String,
    clusterArn: Schema_String,
    status: Status,
  }).annotate({ identifier: "ClusterInList" }),
);

export type ClusterInList = typeof ClusterInList.Type;

export const Shard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    shardId: Schema_String,
    createTime: Schema_String,
    status: Status,
  }).annotate({ identifier: "Shard" }),
);

export type Shard = typeof Shard.Type;

export const ClusterSnapshot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subnetIds: Schema_Array(Schema_String),
    snapshotName: Schema_String,
    snapshotArn: Schema_String,
    snapshotCreationTime: Schema_String,
    clusterArn: Schema_String,
    clusterCreationTime: Schema_String,
    status: Status,
    vpcSecurityGroupIds: Schema_Array(Schema_String),
    adminUserName: Schema_String,
    kmsKeyId: Schema_String,
    snapshotType: Schema_optionalKey(optionalRestJsonMember(SnapshotType)),
  }).annotate({ identifier: "ClusterSnapshot" }),
);

export type ClusterSnapshot = typeof ClusterSnapshot.Type;

export const ApplyPendingMaintenanceActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourcePendingMaintenanceAction: ResourcePendingMaintenanceAction,
    }),
  );

export type ApplyPendingMaintenanceActionResponseContent =
  typeof ApplyPendingMaintenanceActionResponseContent.Type;

export const GetPendingMaintenanceActionResponseContent =
  ApplyPendingMaintenanceActionResponseContent;

export type GetPendingMaintenanceActionResponseContent =
  typeof GetPendingMaintenanceActionResponseContent.Type;

export const ListPendingMaintenanceActionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourcePendingMaintenanceActions: Schema_Array(
        ResourcePendingMaintenanceAction,
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPendingMaintenanceActionsResponseContent =
  typeof ListPendingMaintenanceActionsResponseContent.Type;

export const ListClusterSnapshotsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      snapshots: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ClusterSnapshotInList)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListClusterSnapshotsResponseContent =
  typeof ListClusterSnapshotsResponseContent.Type;

export const ListClustersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clusters: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ClusterInList)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListClustersResponseContent =
  typeof ListClustersResponseContent.Type;

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterName: Schema_String,
    clusterArn: Schema_String,
    status: Status,
    clusterEndpoint: Schema_String,
    createTime: Schema_String,
    adminUserName: Schema_String,
    authType: Auth,
    shardCapacity: Schema_Number.check(Schema_isFinite()),
    shardCount: Schema_Number.check(Schema_isFinite()),
    vpcSecurityGroupIds: Schema_Array(Schema_String),
    subnetIds: Schema_Array(Schema_String),
    preferredMaintenanceWindow: Schema_String,
    kmsKeyId: Schema_String,
    shards: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Shard))),
    backupRetentionPeriod: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    preferredBackupWindow: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    shardInstanceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Cluster" }),
);

export type Cluster = typeof Cluster.Type;

export const CopyClusterSnapshotResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      snapshot: ClusterSnapshot,
    }),
  );

export type CopyClusterSnapshotResponseContent =
  typeof CopyClusterSnapshotResponseContent.Type;

export const CreateClusterSnapshotResponseContent =
  CopyClusterSnapshotResponseContent;

export type CreateClusterSnapshotResponseContent =
  typeof CreateClusterSnapshotResponseContent.Type;

export const DeleteClusterSnapshotResponseContent =
  CopyClusterSnapshotResponseContent;

export type DeleteClusterSnapshotResponseContent =
  typeof DeleteClusterSnapshotResponseContent.Type;

export const GetClusterSnapshotResponseContent =
  CopyClusterSnapshotResponseContent;

export type GetClusterSnapshotResponseContent =
  typeof GetClusterSnapshotResponseContent.Type;

export const CreateClusterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      cluster: Cluster,
    }),
);

export type CreateClusterResponseContent =
  typeof CreateClusterResponseContent.Type;

export const DeleteClusterResponseContent = CreateClusterResponseContent;

export type DeleteClusterResponseContent =
  typeof DeleteClusterResponseContent.Type;

export const GetClusterResponseContent = CreateClusterResponseContent;

export type GetClusterResponseContent = typeof GetClusterResponseContent.Type;

export const RestoreClusterFromSnapshotResponseContent =
  CreateClusterResponseContent;

export type RestoreClusterFromSnapshotResponseContent =
  typeof RestoreClusterFromSnapshotResponseContent.Type;

export const StartClusterResponseContent = CreateClusterResponseContent;

export type StartClusterResponseContent =
  typeof StartClusterResponseContent.Type;

export const StopClusterResponseContent = CreateClusterResponseContent;

export type StopClusterResponseContent = typeof StopClusterResponseContent.Type;

export const UpdateClusterResponseContent = CreateClusterResponseContent;

export type UpdateClusterResponseContent =
  typeof UpdateClusterResponseContent.Type;

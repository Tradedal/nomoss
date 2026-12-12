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
  isUnique as Schema_isUnique,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:dataexchange:[\\-a-z0-9]*:(\\d{12}):data-grants\\/[a-zA-Z0-9]{30,40}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{30,40}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]{30,40}$|^arn:aws:dataexchange:[\\-a-z0-9]*:(\\d{12}):data-grants\\/[a-zA-Z0-9]{30,40}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x21-\\x7E]{1,64}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\/^[\\d]{12}$\\/", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws:iam::(\\d{12}):role\\/.+$", "u"),
  ),
);

export const AcceptDataGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataGrantArn: Schema_String.check(schemaPattern),
  }),
);

export type AcceptDataGrantRequest = typeof AcceptDataGrantRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const CancelJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: Schema_String.check(schemaPattern_3),
  }),
);

export type CancelJobRequest = typeof CancelJobRequest.Type;

export const DeleteAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssetId: Schema_String.check(schemaPattern_3),
    DataSetId: Schema_String.check(schemaPattern_3),
    RevisionId: Schema_String.check(schemaPattern_3),
  }),
);

export type DeleteAssetRequest = typeof DeleteAssetRequest.Type;

export const DeleteDataGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataGrantId: Schema_String.check(schemaPattern_4),
  }),
);

export type DeleteDataGrantRequest = typeof DeleteDataGrantRequest.Type;

export const DeleteDataSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSetId: Schema_String.check(schemaPattern_3),
  }),
);

export type DeleteDataSetRequest = typeof DeleteDataSetRequest.Type;

export const DeleteEventActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventActionId: Schema_String,
  }),
);

export type DeleteEventActionRequest = typeof DeleteEventActionRequest.Type;

export const DeleteRevisionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSetId: Schema_String.check(schemaPattern_3),
    RevisionId: Schema_String.check(schemaPattern_3),
  }),
);

export type DeleteRevisionRequest = typeof DeleteRevisionRequest.Type;

export const GetAssetRequest = DeleteAssetRequest;

export type GetAssetRequest = typeof GetAssetRequest.Type;

export const GetDataGrantRequest = DeleteDataGrantRequest;

export type GetDataGrantRequest = typeof GetDataGrantRequest.Type;

export const GetDataSetRequest = DeleteDataSetRequest;

export type GetDataSetRequest = typeof GetDataSetRequest.Type;

export const GetEventActionRequest = DeleteEventActionRequest;

export type GetEventActionRequest = typeof GetEventActionRequest.Type;

export const GetJobRequest = CancelJobRequest;

export type GetJobRequest = typeof GetJobRequest.Type;

export const GetReceivedDataGrantRequest = AcceptDataGrantRequest;

export type GetReceivedDataGrantRequest =
  typeof GetReceivedDataGrantRequest.Type;

export const GetRevisionRequest = DeleteRevisionRequest;

export type GetRevisionRequest = typeof GetRevisionRequest.Type;

export const ListDataGrantsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListDataGrantsRequest = typeof ListDataGrantsRequest.Type;

export const ListDataSetRevisionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataSetId: Schema_String.check(schemaPattern_3),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(200).annotate({
              expected: "a value less than or equal to 200",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDataSetRevisionsRequest =
  typeof ListDataSetRevisionsRequest.Type;

export const ListDataSetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Origin: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListDataSetsRequest = typeof ListDataSetsRequest.Type;

export const ListEventActionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventSourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListEventActionsRequest = typeof ListEventActionsRequest.Type;

export const ListJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSetId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RevisionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListJobsRequest = typeof ListJobsRequest.Type;

export const ListRevisionAssetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSetId: Schema_String.check(schemaPattern_3),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RevisionId: Schema_String.check(schemaPattern_3),
  }),
);

export type ListRevisionAssetsRequest = typeof ListRevisionAssetsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RevokeRevisionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSetId: Schema_String.check(schemaPattern_3),
    RevisionId: Schema_String.check(schemaPattern_3),
    RevocationComment: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(512),
    ),
  }),
);

export type RevokeRevisionRequest = typeof RevokeRevisionRequest.Type;

export const RevokeRevisionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Comment: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(16384),
          ),
        ),
      ),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      DataSetId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      Finalized: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      SourceId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      RevocationComment: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      Revoked: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      RevokedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type RevokeRevisionResponseContent =
  typeof RevokeRevisionResponseContent.Type;

export const StartJobRequest = CancelJobRequest;

export type StartJobRequest = typeof StartJobRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssetId: Schema_String.check(schemaPattern_3),
    DataSetId: Schema_String.check(schemaPattern_3),
    Name: Schema_String,
    RevisionId: Schema_String.check(schemaPattern_3),
  }),
);

export type UpdateAssetRequest = typeof UpdateAssetRequest.Type;

export const UpdateDataSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSetId: Schema_String.check(schemaPattern_3),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateDataSetRequest = typeof UpdateDataSetRequest.Type;

export const UpdateRevisionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Comment: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(16384),
        ),
      ),
    ),
    DataSetId: Schema_String.check(schemaPattern_3),
    Finalized: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    RevisionId: Schema_String.check(schemaPattern_3),
  }),
);

export type UpdateRevisionRequest = typeof UpdateRevisionRequest.Type;

export const UpdateRevisionResponseContent = RevokeRevisionResponseContent;

export type UpdateRevisionResponseContent =
  typeof UpdateRevisionResponseContent.Type;

export const DataGrantAcceptanceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataGrantAcceptanceState" }),
);

export type DataGrantAcceptanceState = typeof DataGrantAcceptanceState.Type;

export const GrantDistributionScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GrantDistributionScope" }),
);

export type GrantDistributionScope = typeof GrantDistributionScope.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const ExceptionCause = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExceptionCause" }),
);

export type ExceptionCause = typeof ExceptionCause.Type;

export const MapOf__string = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MapOf__string",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOf__string = typeof MapOf__string.Type;

export const LimitName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LimitName" }),
);

export type LimitName = typeof LimitName.Type;

export const AssetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssetType" }),
);

export type AssetType = typeof AssetType.Type;

export const Origin = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Origin" }),
);

export type Origin = typeof Origin.Type;

export const OriginDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DataGrantId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "OriginDetails" }),
);

export type OriginDetails = typeof OriginDetails.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Type" }),
);

export type Type = typeof Type.Type;

export const State = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "State" }),
);

export type State = typeof State.Type;

export const RevisionEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String,
    Comment: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(16384),
        ),
      ),
    ),
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    DataSetId: Schema_String.check(schemaPattern_3),
    Finalized: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Id: Schema_String.check(schemaPattern_3),
    SourceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    UpdatedAt: Schema_String.annotate({ format: "date-time" }),
    RevocationComment: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
    Revoked: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    RevokedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "RevisionEntry" }),
);

export type RevisionEntry = typeof RevisionEntry.Type;

export const AcceptanceStateFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AcceptanceStateFilterValue" }),
);

export type AcceptanceStateFilterValue = typeof AcceptanceStateFilterValue.Type;

export const NotificationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationType" }),
);

export type NotificationType = typeof NotificationType.Type;

export const RevisionPublished = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSetId: Schema_String.check(schemaPattern_3),
  }).annotate({ identifier: "RevisionPublished" }),
);

export type RevisionPublished = typeof RevisionPublished.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ExportAssetToSignedUrlRequestDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssetId: Schema_String.check(schemaPattern_3),
      DataSetId: Schema_String.check(schemaPattern_3),
      RevisionId: Schema_String.check(schemaPattern_3),
    }).annotate({ identifier: "ExportAssetToSignedUrlRequestDetails" }),
  );

export type ExportAssetToSignedUrlRequestDetails =
  typeof ExportAssetToSignedUrlRequestDetails.Type;

export const ImportAssetFromSignedUrlRequestDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssetName: Schema_String,
      DataSetId: Schema_String.check(schemaPattern_3),
      Md5Hash: Schema_String.check(
        Schema_isMinCodePoints(24),
        Schema_isMaxCodePoints(24),
        schemaPattern_6,
      ),
      RevisionId: Schema_String.check(schemaPattern_3),
    }).annotate({ identifier: "ImportAssetFromSignedUrlRequestDetails" }),
  );

export type ImportAssetFromSignedUrlRequestDetails =
  typeof ImportAssetFromSignedUrlRequestDetails.Type;

export const ExportAssetToSignedUrlResponseDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssetId: Schema_String.check(schemaPattern_3),
      DataSetId: Schema_String.check(schemaPattern_3),
      RevisionId: Schema_String.check(schemaPattern_3),
      SignedUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SignedUrlExpiresAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "ExportAssetToSignedUrlResponseDetails" }),
  );

export type ExportAssetToSignedUrlResponseDetails =
  typeof ExportAssetToSignedUrlResponseDetails.Type;

export const ImportAssetFromSignedUrlResponseDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssetName: Schema_String,
      DataSetId: Schema_String.check(schemaPattern_3),
      Md5Hash: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(24),
            Schema_isMaxCodePoints(24),
            schemaPattern_6,
          ),
        ),
      ),
      RevisionId: Schema_String.check(schemaPattern_3),
      SignedUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SignedUrlExpiresAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "ImportAssetFromSignedUrlResponseDetails" }),
  );

export type ImportAssetFromSignedUrlResponseDetails =
  typeof ImportAssetFromSignedUrlResponseDetails.Type;

export const Code = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Code" }),
);

export type Code = typeof Code.Type;

export const JobErrorLimitName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobErrorLimitName" }),
);

export type JobErrorLimitName = typeof JobErrorLimitName.Type;

export const JobErrorResourceTypes = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobErrorResourceTypes" }),
);

export type JobErrorResourceTypes = typeof JobErrorResourceTypes.Type;

export const S3SnapshotAsset = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Size: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "S3SnapshotAsset" }),
);

export type S3SnapshotAsset = typeof S3SnapshotAsset.Type;

export const RedshiftDataShareAsset = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String,
  }).annotate({ identifier: "RedshiftDataShareAsset" }),
);

export type RedshiftDataShareAsset = typeof RedshiftDataShareAsset.Type;

export const LakeFormationTagPolicyDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Database: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Table: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "LakeFormationTagPolicyDetails" }),
);

export type LakeFormationTagPolicyDetails =
  typeof LakeFormationTagPolicyDetails.Type;

export const RedshiftDataShareDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String,
    Database: Schema_String,
    Function: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Table: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Schema: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    View: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RedshiftDataShareDetails" }),
);

export type RedshiftDataShareDetails = typeof RedshiftDataShareDetails.Type;

export const S3DataAccessDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyPrefixes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    Keys: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "S3DataAccessDetails" }),
);

export type S3DataAccessDetails = typeof S3DataAccessDetails.Type;

export const DataUpdateRequestDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "DataUpdateRequestDetails" }),
);

export type DataUpdateRequestDetails = typeof DataUpdateRequestDetails.Type;

export const DeprecationRequestDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeprecationAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "DeprecationRequestDetails" }),
);

export type DeprecationRequestDetails = typeof DeprecationRequestDetails.Type;

export const AutoExportRevisionDestinationEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Bucket: Schema_String,
      KeyPattern: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "AutoExportRevisionDestinationEntry" }),
  );

export type AutoExportRevisionDestinationEntry =
  typeof AutoExportRevisionDestinationEntry.Type;

export const AssetDestinationEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssetId: Schema_String.check(schemaPattern_3),
    Bucket: Schema_String,
    Key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AssetDestinationEntry" }),
);

export type AssetDestinationEntry = typeof AssetDestinationEntry.Type;

export const RevisionDestinationEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bucket: Schema_String,
    KeyPattern: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RevisionId: Schema_String.check(schemaPattern_3),
  }).annotate({ identifier: "RevisionDestinationEntry" }),
);

export type RevisionDestinationEntry = typeof RevisionDestinationEntry.Type;

export const AssetSourceEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bucket: Schema_String,
    Key: Schema_String,
  }).annotate({ identifier: "AssetSourceEntry" }),
);

export type AssetSourceEntry = typeof AssetSourceEntry.Type;

export const RedshiftDataShareAssetSourceEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataShareArn: Schema_String,
    }).annotate({ identifier: "RedshiftDataShareAssetSourceEntry" }),
  );

export type RedshiftDataShareAssetSourceEntry =
  typeof RedshiftDataShareAssetSourceEntry.Type;

export const ProtocolType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProtocolType" }),
);

export type ProtocolType = typeof ProtocolType.Type;

export const ImportAssetFromSignedUrlJobErrorDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssetName: Schema_String,
    }).annotate({ identifier: "ImportAssetFromSignedUrlJobErrorDetails" }),
  );

export type ImportAssetFromSignedUrlJobErrorDetails =
  typeof ImportAssetFromSignedUrlJobErrorDetails.Type;

export const KmsKeyToGrant = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KmsKeyArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "KmsKeyToGrant" }),
);

export type KmsKeyToGrant = typeof KmsKeyToGrant.Type;

export const LakeFormationDataPermissionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "LakeFormationDataPermissionType" }),
);

export type LakeFormationDataPermissionType =
  typeof LakeFormationDataPermissionType.Type;

export const LFPermission = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LFPermission" }),
);

export type LFPermission = typeof LFPermission.Type;

export const ServerSideEncryptionTypes = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServerSideEncryptionTypes" }),
);

export type ServerSideEncryptionTypes = typeof ServerSideEncryptionTypes.Type;

export const LFTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TagKey: Schema_String,
    TagValues: Schema_Array(Schema_String),
  }).annotate({ identifier: "LFTag" }),
);

export type LFTag = typeof LFTag.Type;

export const DatabaseLFTagPolicyPermission = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DatabaseLFTagPolicyPermission" }),
);

export type DatabaseLFTagPolicyPermission =
  typeof DatabaseLFTagPolicyPermission.Type;

export const TableTagPolicyLFPermission = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TableTagPolicyLFPermission" }),
);

export type TableTagPolicyLFPermission = typeof TableTagPolicyLFPermission.Type;

export const SchemaChangeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SchemaChangeType" }),
);

export type SchemaChangeType = typeof SchemaChangeType.Type;

export const LFResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LFResourceType" }),
);

export type LFResourceType = typeof LFResourceType.Type;

export const DataGrantSummaryEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    SenderPrincipal: Schema_String.check(schemaPattern_2),
    ReceiverPrincipal: Schema_String.check(schemaPattern_2),
    AcceptanceState: DataGrantAcceptanceState,
    AcceptedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    EndsAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    DataSetId: Schema_String.check(schemaPattern_3),
    SourceDataSetId: Schema_String.check(schemaPattern_3),
    Id: Schema_String.check(schemaPattern_3),
    Arn: Schema_String,
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    UpdatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "DataGrantSummaryEntry" }),
);

export type DataGrantSummaryEntry = typeof DataGrantSummaryEntry.Type;

export const ReceivedDataGrantSummariesEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      SenderPrincipal: Schema_String.check(schemaPattern_2),
      ReceiverPrincipal: Schema_String.check(schemaPattern_2),
      AcceptanceState: DataGrantAcceptanceState,
      AcceptedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      EndsAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      DataSetId: Schema_String.check(schemaPattern_3),
      Id: Schema_String.check(schemaPattern_3),
      Arn: Schema_String,
      CreatedAt: Schema_String.annotate({ format: "date-time" }),
      UpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "ReceivedDataGrantSummariesEntry" }),
);

export type ReceivedDataGrantSummariesEntry =
  typeof ReceivedDataGrantSummariesEntry.Type;

export const AcceptDataGrantResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      SenderPrincipal: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      ReceiverPrincipal: Schema_String.check(schemaPattern_2),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(16384),
          ),
        ),
      ),
      AcceptanceState: DataGrantAcceptanceState,
      AcceptedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      EndsAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      GrantDistributionScope: GrantDistributionScope,
      DataSetId: Schema_String.check(schemaPattern_3),
      Id: Schema_String.check(schemaPattern_3),
      Arn: Schema_String,
      CreatedAt: Schema_String.annotate({ format: "date-time" }),
      UpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type AcceptDataGrantResponseContent =
  typeof AcceptDataGrantResponseContent.Type;

export const GetReceivedDataGrantResponseContent =
  AcceptDataGrantResponseContent;

export type GetReceivedDataGrantResponseContent =
  typeof GetReceivedDataGrantResponseContent.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    ResourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    ExceptionCause: Schema_optionalKey(optionalRestJsonMember(ExceptionCause)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateDataGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    GrantDistributionScope: GrantDistributionScope,
    ReceiverPrincipal: Schema_String.check(schemaPattern_2),
    SourceDataSetId: Schema_String.check(schemaPattern_3),
    EndsAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
  }),
);

export type CreateDataGrantRequest = typeof CreateDataGrantRequest.Type;

export const CreateDataGrantResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      SenderPrincipal: Schema_String.check(schemaPattern_2),
      ReceiverPrincipal: Schema_String.check(schemaPattern_2),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(16384),
          ),
        ),
      ),
      AcceptanceState: DataGrantAcceptanceState,
      AcceptedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      EndsAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      GrantDistributionScope: GrantDistributionScope,
      DataSetId: Schema_String.check(schemaPattern_3),
      SourceDataSetId: Schema_String.check(schemaPattern_3),
      Id: Schema_String.check(schemaPattern_3),
      Arn: Schema_String,
      CreatedAt: Schema_String.annotate({ format: "date-time" }),
      UpdatedAt: Schema_String.annotate({ format: "date-time" }),
      Tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    }),
);

export type CreateDataGrantResponseContent =
  typeof CreateDataGrantResponseContent.Type;

export const CreateRevisionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Comment: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(16384),
        ),
      ),
    ),
    DataSetId: Schema_String.check(schemaPattern_3),
    Tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
  }),
);

export type CreateRevisionRequest = typeof CreateRevisionRequest.Type;

export const CreateRevisionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Comment: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(16384),
          ),
        ),
      ),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      DataSetId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      Finalized: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      SourceId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      RevocationComment: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      Revoked: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      RevokedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type CreateRevisionResponseContent =
  typeof CreateRevisionResponseContent.Type;

export const GetDataGrantResponseContent = CreateDataGrantResponseContent;

export type GetDataGrantResponseContent =
  typeof GetDataGrantResponseContent.Type;

export const GetRevisionResponseContent = CreateRevisionResponseContent;

export type GetRevisionResponseContent = typeof GetRevisionResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const SendApiAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    QueryStringParameters: Schema_optionalKey(
      optionalRestJsonMember(MapOf__string),
    ),
    AssetId: Schema_String,
    DataSetId: Schema_String,
    RequestHeaders: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    Method: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Path: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RevisionId: Schema_String,
  }),
);

export type SendApiAssetRequest = typeof SendApiAssetRequest.Type;

export const SendApiAssetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Body: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResponseHeaders: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
  }),
);

export type SendApiAssetResponse = typeof SendApiAssetResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    tags: MapOf__string,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ServiceLimitExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LimitName: Schema_optionalKey(optionalRestJsonMember(LimitName)),
      LimitValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ),
      ),
      Message: Schema_String,
    }),
);

export type ServiceLimitExceededException =
  typeof ServiceLimitExceededException.Type;

export const CreateDataSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssetType: AssetType,
    Description: Schema_String,
    Name: Schema_String,
    Tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
  }),
);

export type CreateDataSetRequest = typeof CreateDataSetRequest.Type;

export const CreateDataSetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AssetType: Schema_optionalKey(optionalRestJsonMember(AssetType)),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Origin: Schema_optionalKey(optionalRestJsonMember(Origin)),
      OriginDetails: Schema_optionalKey(optionalRestJsonMember(OriginDetails)),
      SourceId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type CreateDataSetResponseContent =
  typeof CreateDataSetResponseContent.Type;

export const GetDataSetResponseContent = CreateDataSetResponseContent;

export type GetDataSetResponseContent = typeof GetDataSetResponseContent.Type;

export const UpdateDataSetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AssetType: Schema_optionalKey(optionalRestJsonMember(AssetType)),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Origin: Schema_optionalKey(optionalRestJsonMember(Origin)),
      OriginDetails: Schema_optionalKey(optionalRestJsonMember(OriginDetails)),
      SourceId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type UpdateDataSetResponseContent =
  typeof UpdateDataSetResponseContent.Type;

export const DataSetEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String,
    AssetType: AssetType,
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    Description: Schema_String,
    Id: Schema_String.check(schemaPattern_3),
    Name: Schema_String,
    Origin: Origin,
    OriginDetails: Schema_optionalKey(optionalRestJsonMember(OriginDetails)),
    SourceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    UpdatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "DataSetEntry" }),
);

export type DataSetEntry = typeof DataSetEntry.Type;

export const ListDataSetRevisionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Revisions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RevisionEntry)),
      ),
    }),
  );

export type ListDataSetRevisionsResponseContent =
  typeof ListDataSetRevisionsResponseContent.Type;

export const ListReceivedDataGrantsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(200).annotate({
              expected: "a value less than or equal to 200",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AcceptanceState: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AcceptanceStateFilterValue)),
      ),
    }),
);

export type ListReceivedDataGrantsRequest =
  typeof ListReceivedDataGrantsRequest.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RevisionPublished: Schema_optionalKey(
      optionalRestJsonMember(RevisionPublished),
    ),
  }).annotate({ identifier: "Event" }),
);

export type Event = typeof Event.Type;

export const AssetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tags: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Tag).check(Schema_isMaxLength(50))),
    ),
  }).annotate({ identifier: "AssetConfiguration" }),
);

export type AssetConfiguration = typeof AssetConfiguration.Type;

export const ScopeDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LakeFormationTagPolicies: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LakeFormationTagPolicyDetails)),
    ),
    RedshiftDataShares: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RedshiftDataShareDetails)),
    ),
    S3DataAccesses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(S3DataAccessDetails)),
    ),
  }).annotate({ identifier: "ScopeDetails" }),
);

export type ScopeDetails = typeof ScopeDetails.Type;

export const ImportAssetsFromS3RequestDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssetSources: Schema_Array(AssetSourceEntry),
      DataSetId: Schema_String.check(schemaPattern_3),
      RevisionId: Schema_String.check(schemaPattern_3),
    }).annotate({ identifier: "ImportAssetsFromS3RequestDetails" }),
  );

export type ImportAssetsFromS3RequestDetails =
  typeof ImportAssetsFromS3RequestDetails.Type;

export const ImportAssetsFromS3ResponseDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssetSources: Schema_Array(AssetSourceEntry),
      DataSetId: Schema_String.check(schemaPattern_3),
      RevisionId: Schema_String.check(schemaPattern_3),
    }).annotate({ identifier: "ImportAssetsFromS3ResponseDetails" }),
  );

export type ImportAssetsFromS3ResponseDetails =
  typeof ImportAssetsFromS3ResponseDetails.Type;

export const ImportAssetsFromRedshiftDataSharesRequestDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssetSources: Schema_Array(RedshiftDataShareAssetSourceEntry),
      DataSetId: Schema_String.check(schemaPattern_3),
      RevisionId: Schema_String.check(schemaPattern_3),
    }).annotate({
      identifier: "ImportAssetsFromRedshiftDataSharesRequestDetails",
    }),
  );

export type ImportAssetsFromRedshiftDataSharesRequestDetails =
  typeof ImportAssetsFromRedshiftDataSharesRequestDetails.Type;

export const ImportAssetsFromRedshiftDataSharesResponseDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssetSources: Schema_Array(RedshiftDataShareAssetSourceEntry),
      DataSetId: Schema_String.check(schemaPattern_3),
      RevisionId: Schema_String.check(schemaPattern_3),
    }).annotate({
      identifier: "ImportAssetsFromRedshiftDataSharesResponseDetails",
    }),
  );

export type ImportAssetsFromRedshiftDataSharesResponseDetails =
  typeof ImportAssetsFromRedshiftDataSharesResponseDetails.Type;

export const ImportAssetFromApiGatewayApiRequestDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApiDescription: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ApiId: Schema_String,
      ApiKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ApiName: Schema_String,
      ApiSpecificationMd5Hash: Schema_String.check(
        Schema_isMinCodePoints(24),
        Schema_isMaxCodePoints(24),
        schemaPattern_6,
      ),
      DataSetId: Schema_String.check(schemaPattern_3),
      ProtocolType: ProtocolType,
      RevisionId: Schema_String.check(schemaPattern_3),
      Stage: Schema_String,
    }).annotate({ identifier: "ImportAssetFromApiGatewayApiRequestDetails" }),
  );

export type ImportAssetFromApiGatewayApiRequestDetails =
  typeof ImportAssetFromApiGatewayApiRequestDetails.Type;

export const ImportAssetFromApiGatewayApiResponseDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApiDescription: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ApiId: Schema_String,
      ApiKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ApiName: Schema_String,
      ApiSpecificationMd5Hash: Schema_String.check(
        Schema_isMinCodePoints(24),
        Schema_isMaxCodePoints(24),
        schemaPattern_6,
      ),
      ApiSpecificationUploadUrl: Schema_String,
      ApiSpecificationUploadUrlExpiresAt: Schema_String.annotate({
        format: "date-time",
      }),
      DataSetId: Schema_String.check(schemaPattern_3),
      ProtocolType: ProtocolType,
      RevisionId: Schema_String.check(schemaPattern_3),
      Stage: Schema_String,
    }).annotate({ identifier: "ImportAssetFromApiGatewayApiResponseDetails" }),
  );

export type ImportAssetFromApiGatewayApiResponseDetails =
  typeof ImportAssetFromApiGatewayApiResponseDetails.Type;

export const ApiGatewayApiAsset = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApiDescription: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ApiEndpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ApiId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ApiKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ApiName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ApiSpecificationDownloadUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ApiSpecificationDownloadUrlExpiresAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    ProtocolType: Schema_optionalKey(optionalRestJsonMember(ProtocolType)),
    Stage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ApiGatewayApiAsset" }),
);

export type ApiGatewayApiAsset = typeof ApiGatewayApiAsset.Type;

export const Details = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImportAssetFromSignedUrlJobErrorDetails: Schema_optionalKey(
      optionalRestJsonMember(ImportAssetFromSignedUrlJobErrorDetails),
    ),
    ImportAssetsFromS3JobErrorDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssetSourceEntry)),
    ),
  }).annotate({ identifier: "Details" }),
);

export type Details = typeof Details.Type;

export const S3DataAccessAsset = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bucket: Schema_String,
    KeyPrefixes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    Keys: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    S3AccessPointAlias: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    S3AccessPointArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    KmsKeysToGrant: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(KmsKeyToGrant).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "S3DataAccessAsset" }),
);

export type S3DataAccessAsset = typeof S3DataAccessAsset.Type;

export const S3DataAccessAssetSourceEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Bucket: Schema_String,
      KeyPrefixes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      Keys: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      KmsKeysToGrant: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(KmsKeyToGrant).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "S3DataAccessAssetSourceEntry" }),
);

export type S3DataAccessAssetSourceEntry =
  typeof S3DataAccessAssetSourceEntry.Type;

export const ExportServerSideEncryption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KmsKeyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: ServerSideEncryptionTypes,
  }).annotate({ identifier: "ExportServerSideEncryption" }),
);

export type ExportServerSideEncryption = typeof ExportServerSideEncryption.Type;

export const DatabaseLFTagPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Expression: Schema_Array(LFTag),
  }).annotate({ identifier: "DatabaseLFTagPolicy" }),
);

export type DatabaseLFTagPolicy = typeof DatabaseLFTagPolicy.Type;

export const TableLFTagPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Expression: Schema_Array(LFTag),
  }).annotate({ identifier: "TableLFTagPolicy" }),
);

export type TableLFTagPolicy = typeof TableLFTagPolicy.Type;

export const DatabaseLFTagPolicyAndPermissions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Expression: Schema_Array(LFTag),
      Permissions: Schema_Array(DatabaseLFTagPolicyPermission),
    }).annotate({ identifier: "DatabaseLFTagPolicyAndPermissions" }),
  );

export type DatabaseLFTagPolicyAndPermissions =
  typeof DatabaseLFTagPolicyAndPermissions.Type;

export const TableLFTagPolicyAndPermissions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Expression: Schema_Array(LFTag),
      Permissions: Schema_Array(TableTagPolicyLFPermission),
    }).annotate({ identifier: "TableLFTagPolicyAndPermissions" }),
);

export type TableLFTagPolicyAndPermissions =
  typeof TableLFTagPolicyAndPermissions.Type;

export const SchemaChangeDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Type: SchemaChangeType,
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SchemaChangeDetails" }),
);

export type SchemaChangeDetails = typeof SchemaChangeDetails.Type;

export const ListDataGrantsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataGrantSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataGrantSummaryEntry)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDataGrantsResponseContent =
  typeof ListDataGrantsResponseContent.Type;

export const ListReceivedDataGrantsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataGrantSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReceivedDataGrantSummariesEntry)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListReceivedDataGrantsResponseContent =
  typeof ListReceivedDataGrantsResponseContent.Type;

export const ListDataSetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataSets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataSetEntry)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDataSetsResponseContent =
  typeof ListDataSetsResponseContent.Type;

export const JobError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Code,
    Details: Schema_optionalKey(optionalRestJsonMember(Details)),
    LimitName: Schema_optionalKey(optionalRestJsonMember(JobErrorLimitName)),
    LimitValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    Message: Schema_String,
    ResourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: Schema_optionalKey(
      optionalRestJsonMember(JobErrorResourceTypes),
    ),
  }).annotate({ identifier: "JobError" }),
);

export type JobError = typeof JobError.Type;

export const CreateS3DataAccessFromS3BucketRequestDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssetSource: S3DataAccessAssetSourceEntry,
      DataSetId: Schema_String.check(schemaPattern_3),
      RevisionId: Schema_String.check(schemaPattern_3),
    }).annotate({ identifier: "CreateS3DataAccessFromS3BucketRequestDetails" }),
  );

export type CreateS3DataAccessFromS3BucketRequestDetails =
  typeof CreateS3DataAccessFromS3BucketRequestDetails.Type;

export const CreateS3DataAccessFromS3BucketResponseDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssetSource: S3DataAccessAssetSourceEntry,
      DataSetId: Schema_String.check(schemaPattern_3),
      RevisionId: Schema_String.check(schemaPattern_3),
    }).annotate({
      identifier: "CreateS3DataAccessFromS3BucketResponseDetails",
    }),
  );

export type CreateS3DataAccessFromS3BucketResponseDetails =
  typeof CreateS3DataAccessFromS3BucketResponseDetails.Type;

export const AutoExportRevisionToS3RequestDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Encryption: Schema_optionalKey(
        optionalRestJsonMember(ExportServerSideEncryption),
      ),
      RevisionDestination: AutoExportRevisionDestinationEntry,
    }).annotate({ identifier: "AutoExportRevisionToS3RequestDetails" }),
  );

export type AutoExportRevisionToS3RequestDetails =
  typeof AutoExportRevisionToS3RequestDetails.Type;

export const ExportAssetsToS3RequestDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AssetDestinations: Schema_Array(AssetDestinationEntry),
      DataSetId: Schema_String.check(schemaPattern_3),
      Encryption: Schema_optionalKey(
        optionalRestJsonMember(ExportServerSideEncryption),
      ),
      RevisionId: Schema_String.check(schemaPattern_3),
    }).annotate({ identifier: "ExportAssetsToS3RequestDetails" }),
);

export type ExportAssetsToS3RequestDetails =
  typeof ExportAssetsToS3RequestDetails.Type;

export const ExportRevisionsToS3RequestDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSetId: Schema_String.check(schemaPattern_3),
      Encryption: Schema_optionalKey(
        optionalRestJsonMember(ExportServerSideEncryption),
      ),
      RevisionDestinations: Schema_Array(RevisionDestinationEntry),
    }).annotate({ identifier: "ExportRevisionsToS3RequestDetails" }),
  );

export type ExportRevisionsToS3RequestDetails =
  typeof ExportRevisionsToS3RequestDetails.Type;

export const ExportAssetsToS3ResponseDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AssetDestinations: Schema_Array(AssetDestinationEntry),
      DataSetId: Schema_String.check(schemaPattern_3),
      Encryption: Schema_optionalKey(
        optionalRestJsonMember(ExportServerSideEncryption),
      ),
      RevisionId: Schema_String.check(schemaPattern_3),
    }).annotate({ identifier: "ExportAssetsToS3ResponseDetails" }),
);

export type ExportAssetsToS3ResponseDetails =
  typeof ExportAssetsToS3ResponseDetails.Type;

export const ExportRevisionsToS3ResponseDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSetId: Schema_String.check(schemaPattern_3),
      Encryption: Schema_optionalKey(
        optionalRestJsonMember(ExportServerSideEncryption),
      ),
      RevisionDestinations: Schema_Array(RevisionDestinationEntry),
      EventActionArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ExportRevisionsToS3ResponseDetails" }),
  );

export type ExportRevisionsToS3ResponseDetails =
  typeof ExportRevisionsToS3ResponseDetails.Type;

export const LFResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Database: Schema_optionalKey(optionalRestJsonMember(DatabaseLFTagPolicy)),
    Table: Schema_optionalKey(optionalRestJsonMember(TableLFTagPolicy)),
  }).annotate({ identifier: "LFResourceDetails" }),
);

export type LFResourceDetails = typeof LFResourceDetails.Type;

export const ImportAssetsFromLakeFormationTagPolicyRequestDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_7,
      ),
      Database: Schema_optionalKey(
        optionalRestJsonMember(DatabaseLFTagPolicyAndPermissions),
      ),
      Table: Schema_optionalKey(
        optionalRestJsonMember(TableLFTagPolicyAndPermissions),
      ),
      RoleArn: Schema_String.check(schemaPattern_8),
      DataSetId: Schema_String.check(schemaPattern_3),
      RevisionId: Schema_String.check(schemaPattern_3),
    }).annotate({
      identifier: "ImportAssetsFromLakeFormationTagPolicyRequestDetails",
    }),
  );

export type ImportAssetsFromLakeFormationTagPolicyRequestDetails =
  typeof ImportAssetsFromLakeFormationTagPolicyRequestDetails.Type;

export const ImportAssetsFromLakeFormationTagPolicyResponseDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_7,
      ),
      Database: Schema_optionalKey(
        optionalRestJsonMember(DatabaseLFTagPolicyAndPermissions),
      ),
      Table: Schema_optionalKey(
        optionalRestJsonMember(TableLFTagPolicyAndPermissions),
      ),
      RoleArn: Schema_String.check(schemaPattern_8),
      DataSetId: Schema_String.check(schemaPattern_3),
      RevisionId: Schema_String.check(schemaPattern_3),
    }).annotate({
      identifier: "ImportAssetsFromLakeFormationTagPolicyResponseDetails",
    }),
  );

export type ImportAssetsFromLakeFormationTagPolicyResponseDetails =
  typeof ImportAssetsFromLakeFormationTagPolicyResponseDetails.Type;

export const SchemaChangeRequestDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Changes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SchemaChangeDetails)),
    ),
    SchemaChangeAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "SchemaChangeRequestDetails" }),
);

export type SchemaChangeRequestDetails = typeof SchemaChangeRequestDetails.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExportRevisionToS3: Schema_optionalKey(
      optionalRestJsonMember(AutoExportRevisionToS3RequestDetails),
    ),
  }).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const LFTagPolicyDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_7,
    ),
    ResourceType: LFResourceType,
    ResourceDetails: LFResourceDetails,
  }).annotate({ identifier: "LFTagPolicyDetails" }),
);

export type LFTagPolicyDetails = typeof LFTagPolicyDetails.Type;

export const RequestDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExportAssetToSignedUrl: Schema_optionalKey(
      optionalRestJsonMember(ExportAssetToSignedUrlRequestDetails),
    ),
    ExportAssetsToS3: Schema_optionalKey(
      optionalRestJsonMember(ExportAssetsToS3RequestDetails),
    ),
    ExportRevisionsToS3: Schema_optionalKey(
      optionalRestJsonMember(ExportRevisionsToS3RequestDetails),
    ),
    ImportAssetFromSignedUrl: Schema_optionalKey(
      optionalRestJsonMember(ImportAssetFromSignedUrlRequestDetails),
    ),
    ImportAssetsFromS3: Schema_optionalKey(
      optionalRestJsonMember(ImportAssetsFromS3RequestDetails),
    ),
    ImportAssetsFromRedshiftDataShares: Schema_optionalKey(
      optionalRestJsonMember(ImportAssetsFromRedshiftDataSharesRequestDetails),
    ),
    ImportAssetFromApiGatewayApi: Schema_optionalKey(
      optionalRestJsonMember(ImportAssetFromApiGatewayApiRequestDetails),
    ),
    CreateS3DataAccessFromS3Bucket: Schema_optionalKey(
      optionalRestJsonMember(CreateS3DataAccessFromS3BucketRequestDetails),
    ),
    ImportAssetsFromLakeFormationTagPolicy: Schema_optionalKey(
      optionalRestJsonMember(
        ImportAssetsFromLakeFormationTagPolicyRequestDetails,
      ),
    ),
  }).annotate({ identifier: "RequestDetails" }),
);

export type RequestDetails = typeof RequestDetails.Type;

export const ResponseDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExportAssetToSignedUrl: Schema_optionalKey(
      optionalRestJsonMember(ExportAssetToSignedUrlResponseDetails),
    ),
    ExportAssetsToS3: Schema_optionalKey(
      optionalRestJsonMember(ExportAssetsToS3ResponseDetails),
    ),
    ExportRevisionsToS3: Schema_optionalKey(
      optionalRestJsonMember(ExportRevisionsToS3ResponseDetails),
    ),
    ImportAssetFromSignedUrl: Schema_optionalKey(
      optionalRestJsonMember(ImportAssetFromSignedUrlResponseDetails),
    ),
    ImportAssetsFromS3: Schema_optionalKey(
      optionalRestJsonMember(ImportAssetsFromS3ResponseDetails),
    ),
    ImportAssetsFromRedshiftDataShares: Schema_optionalKey(
      optionalRestJsonMember(ImportAssetsFromRedshiftDataSharesResponseDetails),
    ),
    ImportAssetFromApiGatewayApi: Schema_optionalKey(
      optionalRestJsonMember(ImportAssetFromApiGatewayApiResponseDetails),
    ),
    CreateS3DataAccessFromS3Bucket: Schema_optionalKey(
      optionalRestJsonMember(CreateS3DataAccessFromS3BucketResponseDetails),
    ),
    ImportAssetsFromLakeFormationTagPolicy: Schema_optionalKey(
      optionalRestJsonMember(
        ImportAssetsFromLakeFormationTagPolicyResponseDetails,
      ),
    ),
  }).annotate({ identifier: "ResponseDetails" }),
);

export type ResponseDetails = typeof ResponseDetails.Type;

export const NotificationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataUpdate: Schema_optionalKey(
      optionalRestJsonMember(DataUpdateRequestDetails),
    ),
    Deprecation: Schema_optionalKey(
      optionalRestJsonMember(DeprecationRequestDetails),
    ),
    SchemaChange: Schema_optionalKey(
      optionalRestJsonMember(SchemaChangeRequestDetails),
    ),
  }).annotate({ identifier: "NotificationDetails" }),
);

export type NotificationDetails = typeof NotificationDetails.Type;

export const CreateEventActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: Action,
    Event: Event,
    Tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
  }),
);

export type CreateEventActionRequest = typeof CreateEventActionRequest.Type;

export const CreateEventActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Action: Schema_optionalKey(optionalRestJsonMember(Action)),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      Event: Schema_optionalKey(optionalRestJsonMember(Event)),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type CreateEventActionResponseContent =
  typeof CreateEventActionResponseContent.Type;

export const GetEventActionResponseContent = CreateEventActionResponseContent;

export type GetEventActionResponseContent =
  typeof GetEventActionResponseContent.Type;

export const UpdateEventActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: Schema_optionalKey(optionalRestJsonMember(Action)),
    EventActionId: Schema_String,
  }),
);

export type UpdateEventActionRequest = typeof UpdateEventActionRequest.Type;

export const UpdateEventActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Action: Schema_optionalKey(optionalRestJsonMember(Action)),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      Event: Schema_optionalKey(optionalRestJsonMember(Event)),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type UpdateEventActionResponseContent =
  typeof UpdateEventActionResponseContent.Type;

export const EventActionEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: Action,
    Arn: Schema_String,
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    Event: Event,
    Id: Schema_String.check(schemaPattern_3),
    UpdatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "EventActionEntry" }),
);

export type EventActionEntry = typeof EventActionEntry.Type;

export const LakeFormationDataPermissionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LFTagPolicy: Schema_optionalKey(
        optionalRestJsonMember(LFTagPolicyDetails),
      ),
    }).annotate({ identifier: "LakeFormationDataPermissionDetails" }),
  );

export type LakeFormationDataPermissionDetails =
  typeof LakeFormationDataPermissionDetails.Type;

export const CreateJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssetConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AssetConfiguration),
    ),
    Details: RequestDetails,
    Type: Type,
  }),
);

export type CreateJobRequest = typeof CreateJobRequest.Type;

export const CreateJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AssetConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AssetConfiguration),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Details: Schema_optionalKey(optionalRestJsonMember(ResponseDetails)),
    Errors: Schema_optionalKey(optionalRestJsonMember(Schema_Array(JobError))),
    Id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(State)),
    Type: Schema_optionalKey(optionalRestJsonMember(Type)),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }),
);

export type CreateJobResponseContent = typeof CreateJobResponseContent.Type;

export const GetJobResponseContent = CreateJobResponseContent;

export type GetJobResponseContent = typeof GetJobResponseContent.Type;

export const JobEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String,
    AssetConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AssetConfiguration),
    ),
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    Details: ResponseDetails,
    Errors: Schema_optionalKey(optionalRestJsonMember(Schema_Array(JobError))),
    Id: Schema_String.check(schemaPattern_3),
    State: State,
    Type: Type,
    UpdatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "JobEntry" }),
);

export type JobEntry = typeof JobEntry.Type;

export const SendDataSetNotificationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Scope: Schema_optionalKey(optionalRestJsonMember(ScopeDetails)),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      Comment: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      DataSetId: Schema_String.check(schemaPattern_3),
      Details: Schema_optionalKey(optionalRestJsonMember(NotificationDetails)),
      Type: NotificationType,
    }),
);

export type SendDataSetNotificationRequest =
  typeof SendDataSetNotificationRequest.Type;

export const ListEventActionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EventActions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EventActionEntry)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListEventActionsResponseContent =
  typeof ListEventActionsResponseContent.Type;

export const LakeFormationDataPermissionAsset =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LakeFormationDataPermissionDetails: LakeFormationDataPermissionDetails,
      LakeFormationDataPermissionType: LakeFormationDataPermissionType,
      Permissions: Schema_Array(LFPermission),
      RoleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
    }).annotate({ identifier: "LakeFormationDataPermissionAsset" }),
  );

export type LakeFormationDataPermissionAsset =
  typeof LakeFormationDataPermissionAsset.Type;

export const ListJobsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Jobs: Schema_optionalKey(optionalRestJsonMember(Schema_Array(JobEntry))),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListJobsResponseContent = typeof ListJobsResponseContent.Type;

export const AssetDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3SnapshotAsset: Schema_optionalKey(
      optionalRestJsonMember(S3SnapshotAsset),
    ),
    RedshiftDataShareAsset: Schema_optionalKey(
      optionalRestJsonMember(RedshiftDataShareAsset),
    ),
    ApiGatewayApiAsset: Schema_optionalKey(
      optionalRestJsonMember(ApiGatewayApiAsset),
    ),
    S3DataAccessAsset: Schema_optionalKey(
      optionalRestJsonMember(S3DataAccessAsset),
    ),
    LakeFormationDataPermissionAsset: Schema_optionalKey(
      optionalRestJsonMember(LakeFormationDataPermissionAsset),
    ),
  }).annotate({ identifier: "AssetDetails" }),
);

export type AssetDetails = typeof AssetDetails.Type;

export const GetAssetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AssetDetails: Schema_optionalKey(optionalRestJsonMember(AssetDetails)),
    AssetType: Schema_optionalKey(optionalRestJsonMember(AssetType)),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    DataSetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    Id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RevisionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    SourceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(MapOf__string)),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }),
);

export type GetAssetResponseContent = typeof GetAssetResponseContent.Type;

export const UpdateAssetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AssetDetails: Schema_optionalKey(optionalRestJsonMember(AssetDetails)),
    AssetType: Schema_optionalKey(optionalRestJsonMember(AssetType)),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    DataSetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    Id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RevisionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    SourceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }),
);

export type UpdateAssetResponseContent = typeof UpdateAssetResponseContent.Type;

export const AssetEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String,
    AssetDetails: AssetDetails,
    AssetType: AssetType,
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    DataSetId: Schema_String.check(schemaPattern_3),
    Id: Schema_String.check(schemaPattern_3),
    Name: Schema_String,
    RevisionId: Schema_String.check(schemaPattern_3),
    SourceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    UpdatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "AssetEntry" }),
);

export type AssetEntry = typeof AssetEntry.Type;

export const ListRevisionAssetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Assets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssetEntry)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRevisionAssetsResponseContent =
  typeof ListRevisionAssetsResponseContent.Type;

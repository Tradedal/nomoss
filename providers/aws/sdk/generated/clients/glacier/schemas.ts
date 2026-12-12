// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { AwsUploadBody } from "@nomoss/aws-sdk-core/model";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Uint8Array as Schema_Uint8Array,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const AbortMultipartUploadInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    vaultName: Schema_String,
    uploadId: Schema_String,
  }),
);

export type AbortMultipartUploadInput = typeof AbortMultipartUploadInput.Type;

export const InvalidParameterValueException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const MissingParameterValueException = InvalidParameterValueException;

export type MissingParameterValueException =
  typeof MissingParameterValueException.Type;

export const NoLongerSupportedException = InvalidParameterValueException;

export type NoLongerSupportedException = typeof NoLongerSupportedException.Type;

export const ResourceNotFoundException = InvalidParameterValueException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceUnavailableException = InvalidParameterValueException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const AbortVaultLockInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    vaultName: Schema_String,
  }),
);

export type AbortVaultLockInput = typeof AbortVaultLockInput.Type;

export const LimitExceededException = InvalidParameterValueException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const CompleteMultipartUploadInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountId: Schema_String,
      vaultName: Schema_String,
      uploadId: Schema_String,
      archiveSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CompleteMultipartUploadInput =
  typeof CompleteMultipartUploadInput.Type;

export const CompleteVaultLockInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    vaultName: Schema_String,
    lockId: Schema_String,
  }),
);

export type CompleteVaultLockInput = typeof CompleteVaultLockInput.Type;

export const CreateVaultInput = AbortVaultLockInput;

export type CreateVaultInput = typeof CreateVaultInput.Type;

export const DeleteArchiveInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    vaultName: Schema_String,
    archiveId: Schema_String,
  }),
);

export type DeleteArchiveInput = typeof DeleteArchiveInput.Type;

export const DeleteVaultInput = AbortVaultLockInput;

export type DeleteVaultInput = typeof DeleteVaultInput.Type;

export const DeleteVaultAccessPolicyInput = AbortVaultLockInput;

export type DeleteVaultAccessPolicyInput =
  typeof DeleteVaultAccessPolicyInput.Type;

export const DeleteVaultNotificationsInput = AbortVaultLockInput;

export type DeleteVaultNotificationsInput =
  typeof DeleteVaultNotificationsInput.Type;

export const DescribeJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    vaultName: Schema_String,
    jobId: Schema_String,
  }),
);

export type DescribeJobInput = typeof DescribeJobInput.Type;

export const DescribeVaultInput = AbortVaultLockInput;

export type DescribeVaultInput = typeof DescribeVaultInput.Type;

export const DescribeVaultResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VaultARN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      VaultName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LastInventoryDate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      NumberOfArchives: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      SizeInBytes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type DescribeVaultResponseContent =
  typeof DescribeVaultResponseContent.Type;

export const GetDataRetrievalPolicyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountId: Schema_String,
    }),
);

export type GetDataRetrievalPolicyInput =
  typeof GetDataRetrievalPolicyInput.Type;

export const GetJobOutputInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    vaultName: Schema_String,
    jobId: Schema_String,
    range: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetJobOutputInput = typeof GetJobOutputInput.Type;

export const GetJobOutputOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    body: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    contentRange: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    acceptRanges: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    contentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    archiveDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }),
);

export type GetJobOutputOutput = typeof GetJobOutputOutput.Type;

export const GetVaultAccessPolicyInput = AbortVaultLockInput;

export type GetVaultAccessPolicyInput = typeof GetVaultAccessPolicyInput.Type;

export const VaultAccessPolicy1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Policy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type VaultAccessPolicy1 = typeof VaultAccessPolicy1.Type;

export const GetVaultLockInput = AbortVaultLockInput;

export type GetVaultLockInput = typeof GetVaultLockInput.Type;

export const GetVaultLockResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Policy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      State: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ExpirationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetVaultLockResponseContent =
  typeof GetVaultLockResponseContent.Type;

export const GetVaultNotificationsInput = AbortVaultLockInput;

export type GetVaultNotificationsInput = typeof GetVaultNotificationsInput.Type;

export const VaultNotificationConfig1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SNSTopic: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Events: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }),
);

export type VaultNotificationConfig1 = typeof VaultNotificationConfig1.Type;

export const InsufficientCapacityException = InvalidParameterValueException;

export type InsufficientCapacityException =
  typeof InsufficientCapacityException.Type;

export const PolicyEnforcedException = InvalidParameterValueException;

export type PolicyEnforcedException = typeof PolicyEnforcedException.Type;

export const InitiateMultipartUploadInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountId: Schema_String,
      vaultName: Schema_String,
      archiveDescription: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      partSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type InitiateMultipartUploadInput =
  typeof InitiateMultipartUploadInput.Type;

export const ListJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    vaultName: Schema_String,
    limit: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    marker: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    statuscode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    completed: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListJobsInput = typeof ListJobsInput.Type;

export const ListMultipartUploadsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    vaultName: Schema_String,
    limit: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    marker: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMultipartUploadsInput = typeof ListMultipartUploadsInput.Type;

export const ListPartsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    vaultName: Schema_String,
    uploadId: Schema_String,
    marker: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    limit: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListPartsInput = typeof ListPartsInput.Type;

export const ListProvisionedCapacityInput = GetDataRetrievalPolicyInput;

export type ListProvisionedCapacityInput =
  typeof ListProvisionedCapacityInput.Type;

export const ListTagsForVaultInput = AbortVaultLockInput;

export type ListTagsForVaultInput = typeof ListTagsForVaultInput.Type;

export const ListVaultsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    marker: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    limit: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListVaultsInput = typeof ListVaultsInput.Type;

export const PurchaseProvisionedCapacityInput = GetDataRetrievalPolicyInput;

export type PurchaseProvisionedCapacityInput =
  typeof PurchaseProvisionedCapacityInput.Type;

export const RemoveTagsFromVaultInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    vaultName: Schema_String,
    TagKeys: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }),
);

export type RemoveTagsFromVaultInput = typeof RemoveTagsFromVaultInput.Type;

export const UploadArchiveInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vaultName: Schema_String,
    accountId: Schema_String,
    archiveDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    body: Schema_optionalKey(AwsUploadBody),
  }),
);

export type UploadArchiveInput = typeof UploadArchiveInput.Type;

export const RequestTimeoutException = InvalidParameterValueException;

export type RequestTimeoutException = typeof RequestTimeoutException.Type;

export const UploadMultipartPartInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    vaultName: Schema_String,
    uploadId: Schema_String,
    checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    range: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    body: Schema_optionalKey(AwsUploadBody),
  }),
);

export type UploadMultipartPartInput = typeof UploadMultipartPartInput.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const ActionCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionCode" }),
);

export type ActionCode = typeof ActionCode.Type;

export const StatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StatusCode" }),
);

export type StatusCode = typeof StatusCode.Type;

export const InventoryRetrievalJobDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Format: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      StartDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      EndDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Limit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Marker: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "InventoryRetrievalJobDescription" }),
  );

export type InventoryRetrievalJobDescription =
  typeof InventoryRetrievalJobDescription.Type;

export const VaultLockPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Policy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VaultLockPolicy" }),
);

export type VaultLockPolicy = typeof VaultLockPolicy.Type;

export const UploadListElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MultipartUploadId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    VaultARN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ArchiveDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    PartSizeInBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UploadListElement" }),
);

export type UploadListElement = typeof UploadListElement.Type;

export const PartListElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RangeInBytes: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SHA256TreeHash: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PartListElement" }),
);

export type PartListElement = typeof PartListElement.Type;

export const ProvisionedCapacityDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CapacityId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      StartDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ExpirationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ProvisionedCapacityDescription" }),
);

export type ProvisionedCapacityDescription =
  typeof ProvisionedCapacityDescription.Type;

export const DescribeVaultOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VaultARN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    VaultName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastInventoryDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    NumberOfArchives: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    SizeInBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DescribeVaultOutput" }),
);

export type DescribeVaultOutput = typeof DescribeVaultOutput.Type;

export const VaultAccessPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Policy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VaultAccessPolicy" }),
);

export type VaultAccessPolicy = typeof VaultAccessPolicy.Type;

export const VaultNotificationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SNSTopic: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Events: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "VaultNotificationConfig" }),
);

export type VaultNotificationConfig = typeof VaultNotificationConfig.Type;

export const ExpressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExpressionType" }),
);

export type ExpressionType = typeof ExpressionType.Type;

export const DataRetrievalRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Strategy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    BytesPerHour: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "DataRetrievalRule" }),
);

export type DataRetrievalRule = typeof DataRetrievalRule.Type;

export const InventoryRetrievalJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EndDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Limit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Marker: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InventoryRetrievalJobInput" }),
);

export type InventoryRetrievalJobInput = typeof InventoryRetrievalJobInput.Type;

export const CannedACL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CannedACL" }),
);

export type CannedACL = typeof CannedACL.Type;

export const Hashmap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "hashmap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Hashmap = typeof Hashmap.Type;

export const StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StorageClass" }),
);

export type StorageClass = typeof StorageClass.Type;

export const FileHeaderInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FileHeaderInfo" }),
);

export type FileHeaderInfo = typeof FileHeaderInfo.Type;

export const QuoteFields = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuoteFields" }),
);

export type QuoteFields = typeof QuoteFields.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Permission" }),
);

export type Permission = typeof Permission.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Type" }),
);

export type Type = typeof Type.Type;

export const AddTagsToVaultInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    vaultName: Schema_String,
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type AddTagsToVaultInput = typeof AddTagsToVaultInput.Type;

export const ListTagsForVaultResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type ListTagsForVaultResponseContent =
  typeof ListTagsForVaultResponseContent.Type;

export const InitiateVaultLockInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    vaultName: Schema_String,
    policy: Schema_optionalKey(optionalRestJsonMember(VaultLockPolicy)),
  }),
);

export type InitiateVaultLockInput = typeof InitiateVaultLockInput.Type;

export const ListMultipartUploadsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UploadsList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UploadListElement)),
      ),
      Marker: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListMultipartUploadsResponseContent =
  typeof ListMultipartUploadsResponseContent.Type;

export const ListPartsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MultipartUploadId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    VaultARN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ArchiveDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    PartSizeInBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Parts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PartListElement)),
    ),
    Marker: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListPartsResponseContent = typeof ListPartsResponseContent.Type;

export const ListProvisionedCapacityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProvisionedCapacityList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ProvisionedCapacityDescription)),
      ),
    }),
  );

export type ListProvisionedCapacityResponseContent =
  typeof ListProvisionedCapacityResponseContent.Type;

export const ListVaultsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VaultList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DescribeVaultOutput)),
    ),
    Marker: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListVaultsResponseContent = typeof ListVaultsResponseContent.Type;

export const SetVaultAccessPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    vaultName: Schema_String,
    policy: Schema_optionalKey(optionalRestJsonMember(VaultAccessPolicy)),
  }),
);

export type SetVaultAccessPolicyInput = typeof SetVaultAccessPolicyInput.Type;

export const SetVaultNotificationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    vaultName: Schema_String,
    vaultNotificationConfig: Schema_optionalKey(
      optionalRestJsonMember(VaultNotificationConfig),
    ),
  }),
);

export type SetVaultNotificationsInput = typeof SetVaultNotificationsInput.Type;

export const DataRetrievalPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Rules: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DataRetrievalRule)),
    ),
  }).annotate({ identifier: "DataRetrievalPolicy" }),
);

export type DataRetrievalPolicy = typeof DataRetrievalPolicy.Type;

export const CSVInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FileHeaderInfo: Schema_optionalKey(optionalRestJsonMember(FileHeaderInfo)),
    Comments: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    QuoteEscapeCharacter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    RecordDelimiter: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FieldDelimiter: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    QuoteCharacter: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CSVInput" }),
);

export type CSVInput = typeof CSVInput.Type;

export const CSVOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuoteFields: Schema_optionalKey(optionalRestJsonMember(QuoteFields)),
    QuoteEscapeCharacter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    RecordDelimiter: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FieldDelimiter: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    QuoteCharacter: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CSVOutput" }),
);

export type CSVOutput = typeof CSVOutput.Type;

export const Encryption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EncryptionType: Schema_optionalKey(optionalRestJsonMember(EncryptionType)),
    KMSKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    KMSContext: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Encryption" }),
);

export type Encryption = typeof Encryption.Type;

export const Grantee = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Type,
    DisplayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    URI: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ID: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EmailAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Grantee" }),
);

export type Grantee = typeof Grantee.Type;

export const GetDataRetrievalPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Policy: Schema_optionalKey(optionalRestJsonMember(DataRetrievalPolicy)),
    }),
  );

export type GetDataRetrievalPolicyResponseContent =
  typeof GetDataRetrievalPolicyResponseContent.Type;

export const SetDataRetrievalPolicyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountId: Schema_String,
      Policy: Schema_optionalKey(optionalRestJsonMember(DataRetrievalPolicy)),
    }),
);

export type SetDataRetrievalPolicyInput =
  typeof SetDataRetrievalPolicyInput.Type;

export const InputSerialization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    csv: Schema_optionalKey(optionalRestJsonMember(CSVInput)),
  }).annotate({ identifier: "InputSerialization" }),
);

export type InputSerialization = typeof InputSerialization.Type;

export const OutputSerialization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    csv: Schema_optionalKey(optionalRestJsonMember(CSVOutput)),
  }).annotate({ identifier: "OutputSerialization" }),
);

export type OutputSerialization = typeof OutputSerialization.Type;

export const Grant = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Grantee: Schema_optionalKey(optionalRestJsonMember(Grantee)),
    Permission: Schema_optionalKey(optionalRestJsonMember(Permission)),
  }).annotate({ identifier: "Grant" }),
);

export type Grant = typeof Grant.Type;

export const SelectParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InputSerialization: Schema_optionalKey(
      optionalRestJsonMember(InputSerialization),
    ),
    ExpressionType: Schema_optionalKey(optionalRestJsonMember(ExpressionType)),
    Expression: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    OutputSerialization: Schema_optionalKey(
      optionalRestJsonMember(OutputSerialization),
    ),
  }).annotate({ identifier: "SelectParameters" }),
);

export type SelectParameters = typeof SelectParameters.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Prefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Encryption: Schema_optionalKey(optionalRestJsonMember(Encryption)),
    CannedACL: Schema_optionalKey(optionalRestJsonMember(CannedACL)),
    AccessControlList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Grant)),
    ),
    Tagging: Schema_optionalKey(optionalRestJsonMember(Hashmap)),
    UserMetadata: Schema_optionalKey(optionalRestJsonMember(Hashmap)),
    StorageClass: Schema_optionalKey(optionalRestJsonMember(StorageClass)),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const OutputLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3: Schema_optionalKey(optionalRestJsonMember(S3Location)),
  }).annotate({ identifier: "OutputLocation" }),
);

export type OutputLocation = typeof OutputLocation.Type;

export const DescribeJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    JobDescription: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Action: Schema_optionalKey(optionalRestJsonMember(ActionCode)),
    ArchiveId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    VaultARN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Completed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    StatusCode: Schema_optionalKey(optionalRestJsonMember(StatusCode)),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ArchiveSizeInBytes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InventorySizeInBytes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SNSTopic: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CompletionDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SHA256TreeHash: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ArchiveSHA256TreeHash: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    RetrievalByteRange: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Tier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InventoryRetrievalParameters: Schema_optionalKey(
      optionalRestJsonMember(InventoryRetrievalJobDescription),
    ),
    JobOutputPath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SelectParameters: Schema_optionalKey(
      optionalRestJsonMember(SelectParameters),
    ),
    OutputLocation: Schema_optionalKey(optionalRestJsonMember(OutputLocation)),
  }),
);

export type DescribeJobResponseContent = typeof DescribeJobResponseContent.Type;

export const JobParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Format: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ArchiveId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SNSTopic: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RetrievalByteRange: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Tier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InventoryRetrievalParameters: Schema_optionalKey(
      optionalRestJsonMember(InventoryRetrievalJobInput),
    ),
    SelectParameters: Schema_optionalKey(
      optionalRestJsonMember(SelectParameters),
    ),
    OutputLocation: Schema_optionalKey(optionalRestJsonMember(OutputLocation)),
  }).annotate({ identifier: "JobParameters" }),
);

export type JobParameters = typeof JobParameters.Type;

export const GlacierJobDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    JobDescription: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Action: Schema_optionalKey(optionalRestJsonMember(ActionCode)),
    ArchiveId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    VaultARN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Completed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    StatusCode: Schema_optionalKey(optionalRestJsonMember(StatusCode)),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ArchiveSizeInBytes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InventorySizeInBytes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SNSTopic: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CompletionDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SHA256TreeHash: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ArchiveSHA256TreeHash: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    RetrievalByteRange: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Tier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InventoryRetrievalParameters: Schema_optionalKey(
      optionalRestJsonMember(InventoryRetrievalJobDescription),
    ),
    JobOutputPath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SelectParameters: Schema_optionalKey(
      optionalRestJsonMember(SelectParameters),
    ),
    OutputLocation: Schema_optionalKey(optionalRestJsonMember(OutputLocation)),
  }).annotate({ identifier: "GlacierJobDescription" }),
);

export type GlacierJobDescription = typeof GlacierJobDescription.Type;

export const InitiateJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    vaultName: Schema_String,
    jobParameters: Schema_optionalKey(optionalRestJsonMember(JobParameters)),
  }),
);

export type InitiateJobInput = typeof InitiateJobInput.Type;

export const ListJobsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GlacierJobDescription)),
    ),
    Marker: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListJobsResponseContent = typeof ListJobsResponseContent.Type;

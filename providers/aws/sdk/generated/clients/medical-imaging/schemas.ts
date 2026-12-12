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
  Uint8Array as Schema_Uint8Array,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-z]{32}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9._/#-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9._-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]{0,16}:kms:[a-z]{2}(-[a-z]{1,16}){1,3}-\\d{1}:\\d{12}:((key\\/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12})|(alias\\/[a-zA-Z0-9:/_-]{1,256}))$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-z]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w -:`]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:medical-imaging:[a-z0-9-]+:[0-9]{12}:datastore\\/[0-9a-z]{32}(\\/imageset\\/[0-9a-z]{32})?$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\p{ASCII}{0,8192}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9.]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9!-~]+([a-zA-Z0-9!-~ ]*[a-zA-Z0-9!-~]+)*$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteDatastoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datastoreId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteDatastoreRequest = typeof DeleteDatastoreRequest.Type;

export const DeleteImageSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datastoreId: Schema_String.check(schemaPattern),
    imageSetId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteImageSetRequest = typeof DeleteImageSetRequest.Type;

export const GetDICOMImportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datastoreId: Schema_String.check(schemaPattern),
    jobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
      schemaPattern_6,
    ),
  }),
);

export type GetDICOMImportJobRequest = typeof GetDICOMImportJobRequest.Type;

export const GetDatastoreRequest = DeleteDatastoreRequest;

export type GetDatastoreRequest = typeof GetDatastoreRequest.Type;

export const GetImageFrameResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageFrameBlob: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    contentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetImageFrameResponse = typeof GetImageFrameResponse.Type;

export const BadRequestException = AccessDeniedException;

export type BadRequestException = typeof BadRequestException.Type;

export const NotAcceptableException = AccessDeniedException;

export type NotAcceptableException = typeof NotAcceptableException.Type;

export const GetImageSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datastoreId: Schema_String.check(schemaPattern),
    imageSetId: Schema_String.check(schemaPattern),
    versionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
  }),
);

export type GetImageSetRequest = typeof GetImageSetRequest.Type;

export const GetImageSetMetadataRequest = GetImageSetRequest;

export type GetImageSetMetadataRequest = typeof GetImageSetMetadataRequest.Type;

export const GetImageSetMetadataResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      imageSetMetadataBlob: Schema_Uint8Array.annotate({
        expected: "Uint8Array",
      }),
      contentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      contentEncoding: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type GetImageSetMetadataResponse =
  typeof GetImageSetMetadataResponse.Type;

export const ListImageSetVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datastoreId: Schema_String.check(schemaPattern),
      imageSetId: Schema_String.check(schemaPattern),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
            schemaPattern_10,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }),
);

export type ListImageSetVersionsRequest =
  typeof ListImageSetVersionsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_9),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_9),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_13,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_13,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const LosslessStorageFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LosslessStorageFormat" }),
);

export type LosslessStorageFormat = typeof LosslessStorageFormat.Type;

export const DatastoreStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatastoreStatus" }),
);

export type DatastoreStatus = typeof DatastoreStatus.Type;

export const ImageSetState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageSetState" }),
);

export type ImageSetState = typeof ImageSetState.Type;

export const ImageSetWorkflowStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageSetWorkflowStatus" }),
);

export type ImageSetWorkflowStatus = typeof ImageSetWorkflowStatus.Type;

export const ImageFrameInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageFrameId: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "ImageFrameInformation" }),
);

export type ImageFrameInformation = typeof ImageFrameInformation.Type;

export const Overrides = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    forced: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Overrides" }),
);

export type Overrides = typeof Overrides.Type;

export const StorageTier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StorageTier" }),
);

export type StorageTier = typeof StorageTier.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const CopyDestinationImageSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageSetId: Schema_String.check(schemaPattern),
    latestVersionId: Schema_String.check(schemaPattern_7),
  }).annotate({ identifier: "CopyDestinationImageSet" }),
);

export type CopyDestinationImageSet = typeof CopyDestinationImageSet.Type;

export const DICOMTags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DICOMPatientId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
    DICOMPatientName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
    DICOMPatientBirthDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(36),
        ),
      ),
    ),
    DICOMPatientSex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(16),
        ),
      ),
    ),
    DICOMStudyInstanceUID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_14,
        ),
      ),
    ),
    DICOMStudyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
    DICOMStudyDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
    DICOMNumberOfStudyRelatedSeries: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000000).annotate({
            expected: "a value less than or equal to 1000000",
          }),
        ),
      ),
    ),
    DICOMNumberOfStudyRelatedInstances: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000000).annotate({
            expected: "a value less than or equal to 1000000",
          }),
        ),
      ),
    ),
    DICOMAccessionNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
    DICOMSeriesInstanceUID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_14,
        ),
      ),
    ),
    DICOMSeriesModality: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(32),
        ),
      ),
    ),
    DICOMSeriesBodyPart: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    DICOMSeriesNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-2147483648).annotate({
            expected: "a value greater than or equal to -2147483648",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    DICOMStudyDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(36),
        ),
      ),
    ),
    DICOMStudyTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(56),
        ),
      ),
    ),
  }).annotate({ identifier: "DICOMTags" }),
);

export type DICOMTags = typeof DICOMTags.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const SortField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortField" }),
);

export type SortField = typeof SortField.Type;

export const DICOMUpdates = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    removableAttributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(30000),
        ),
      ),
    ),
    updatableAttributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(30000),
        ),
      ),
    ),
  }).annotate({ identifier: "DICOMUpdates" }),
);

export type DICOMUpdates = typeof DICOMUpdates.Type;

export const MetadataCopies = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    copiableAttributes: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(260000),
    ),
  }).annotate({ identifier: "MetadataCopies" }),
);

export type MetadataCopies = typeof MetadataCopies.Type;

export const Operator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Operator" }),
);

export type Operator = typeof Operator.Type;

export const DicomMetadataMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    studyInstanceUID: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_14,
    ),
    seriesInstanceUID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_14,
        ),
      ),
    ),
    metadataFilePath: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_15,
    ),
  }).annotate({ identifier: "DicomMetadataMapping" }),
);

export type DicomMetadataMapping = typeof DicomMetadataMapping.Type;

export const DICOMStudyDateAndTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DICOMStudyDate: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(36),
    ),
    DICOMStudyTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(56),
        ),
      ),
    ),
  }).annotate({ identifier: "DICOMStudyDateAndTime" }),
);

export type DICOMStudyDateAndTime = typeof DICOMStudyDateAndTime.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_9),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateDatastoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datastoreName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_4,
        ),
      ),
    ),
    lambdaAuthorizerArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    losslessStorageFormat: Schema_optionalKey(
      optionalRestJsonMember(LosslessStorageFormat),
    ),
  }),
);

export type CreateDatastoreRequest = typeof CreateDatastoreRequest.Type;

export const CreateDatastoreResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datastoreId: Schema_String.check(schemaPattern),
      datastoreStatus: DatastoreStatus,
    }),
);

export type CreateDatastoreResponseContent =
  typeof CreateDatastoreResponseContent.Type;

export const DeleteDatastoreResponseContent = CreateDatastoreResponseContent;

export type DeleteDatastoreResponseContent =
  typeof DeleteDatastoreResponseContent.Type;

export const ListDatastoresRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datastoreStatus: Schema_optionalKey(
      optionalRestJsonMember(DatastoreStatus),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
          schemaPattern_10,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
  }),
);

export type ListDatastoresRequest = typeof ListDatastoresRequest.Type;

export const DatastoreProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datastoreId: Schema_String.check(schemaPattern),
    datastoreName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    datastoreStatus: DatastoreStatus,
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_4,
        ),
      ),
    ),
    lambdaAuthorizerArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    losslessStorageFormat: Schema_optionalKey(
      optionalRestJsonMember(LosslessStorageFormat),
    ),
    datastoreArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DatastoreProperties" }),
);

export type DatastoreProperties = typeof DatastoreProperties.Type;

export const DatastoreSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datastoreId: Schema_String.check(schemaPattern),
    datastoreName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    datastoreStatus: DatastoreStatus,
    datastoreArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DatastoreSummary" }),
);

export type DatastoreSummary = typeof DatastoreSummary.Type;

export const DeleteImageSetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datastoreId: Schema_String.check(schemaPattern),
      imageSetId: Schema_String.check(schemaPattern),
      imageSetState: ImageSetState,
      imageSetWorkflowStatus: ImageSetWorkflowStatus,
    }),
);

export type DeleteImageSetResponseContent =
  typeof DeleteImageSetResponseContent.Type;

export const UpdateImageSetMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datastoreId: Schema_String.check(schemaPattern),
      imageSetId: Schema_String.check(schemaPattern),
      latestVersionId: Schema_String.check(schemaPattern_7),
      imageSetState: ImageSetState,
      imageSetWorkflowStatus: Schema_optionalKey(
        optionalRestJsonMember(ImageSetWorkflowStatus),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      message: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type UpdateImageSetMetadataResponseContent =
  typeof UpdateImageSetMetadataResponseContent.Type;

export const CopySourceImageSetProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      imageSetId: Schema_String.check(schemaPattern),
      latestVersionId: Schema_String.check(schemaPattern_7),
      imageSetState: Schema_optionalKey(optionalRestJsonMember(ImageSetState)),
      imageSetWorkflowStatus: Schema_optionalKey(
        optionalRestJsonMember(ImageSetWorkflowStatus),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      imageSetArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }).annotate({ identifier: "CopySourceImageSetProperties" }),
);

export type CopySourceImageSetProperties =
  typeof CopySourceImageSetProperties.Type;

export const CopyDestinationImageSetProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      imageSetId: Schema_String.check(schemaPattern),
      latestVersionId: Schema_String.check(schemaPattern_7),
      imageSetState: Schema_optionalKey(optionalRestJsonMember(ImageSetState)),
      imageSetWorkflowStatus: Schema_optionalKey(
        optionalRestJsonMember(ImageSetWorkflowStatus),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      imageSetArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }).annotate({ identifier: "CopyDestinationImageSetProperties" }),
  );

export type CopyDestinationImageSetProperties =
  typeof CopyDestinationImageSetProperties.Type;

export const GetImageFrameRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datastoreId: Schema_String.check(schemaPattern),
    imageSetId: Schema_String.check(schemaPattern),
    imageFrameInformation: ImageFrameInformation,
  }),
);

export type GetImageFrameRequest = typeof GetImageFrameRequest.Type;

export const ImageSetProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageSetId: Schema_String.check(schemaPattern),
    versionId: Schema_String.check(schemaPattern_7),
    imageSetState: ImageSetState,
    ImageSetWorkflowStatus: Schema_optionalKey(
      optionalRestJsonMember(ImageSetWorkflowStatus),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    deletedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    overrides: Schema_optionalKey(optionalRestJsonMember(Overrides)),
    isPrimary: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ImageSetProperties" }),
);

export type ImageSetProperties = typeof ImageSetProperties.Type;

export const GetImageSetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datastoreId: Schema_String.check(schemaPattern),
    imageSetId: Schema_String.check(schemaPattern),
    versionId: Schema_String.check(schemaPattern_7),
    imageSetState: ImageSetState,
    imageSetWorkflowStatus: Schema_optionalKey(
      optionalRestJsonMember(ImageSetWorkflowStatus),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    deletedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    imageSetArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    overrides: Schema_optionalKey(optionalRestJsonMember(Overrides)),
    isPrimary: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    lastAccessedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    storageTier: Schema_optionalKey(optionalRestJsonMember(StorageTier)),
  }),
);

export type GetImageSetResponseContent = typeof GetImageSetResponseContent.Type;

export const ListDICOMImportJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datastoreId: Schema_String.check(schemaPattern),
    jobStatus: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
          schemaPattern_10,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
  }),
);

export type ListDICOMImportJobsRequest = typeof ListDICOMImportJobsRequest.Type;

export const StartDICOMImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datastoreId: Schema_String.check(schemaPattern),
      jobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(32),
        schemaPattern_6,
      ),
      jobStatus: JobStatus,
      submittedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type StartDICOMImportJobResponseContent =
  typeof StartDICOMImportJobResponseContent.Type;

export const DICOMImportJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
      schemaPattern_6,
    ),
    jobName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    jobStatus: JobStatus,
    datastoreId: Schema_String.check(schemaPattern),
    dataAccessRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_11,
        ),
      ),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    submittedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
  }).annotate({ identifier: "DICOMImportJobSummary" }),
);

export type DICOMImportJobSummary = typeof DICOMImportJobSummary.Type;

export const ImageSetsMetadataSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageSetId: Schema_String.check(schemaPattern),
    version: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastAccessedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    storageTier: Schema_optionalKey(optionalRestJsonMember(StorageTier)),
    DICOMTags: Schema_optionalKey(optionalRestJsonMember(DICOMTags)),
    isPrimary: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ImageSetsMetadataSummary" }),
);

export type ImageSetsMetadataSummary = typeof ImageSetsMetadataSummary.Type;

export const Sort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sortOrder: SortOrder,
    sortField: SortField,
  }).annotate({ identifier: "Sort" }),
);

export type Sort = typeof Sort.Type;

export const MetadataUpdates = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        DICOMUpdates: DICOMUpdates,
      }).annotate({ title: "DICOMUpdates" }),
      Schema_Struct({
        revertToVersionId: Schema_String.check(schemaPattern_7),
      }).annotate({ title: "revertToVersionId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MetadataUpdates" }),
);

export type MetadataUpdates = typeof MetadataUpdates.Type;

export const CopySourceImageSetInformation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      latestVersionId: Schema_String.check(schemaPattern_7),
      DICOMCopies: Schema_optionalKey(optionalRestJsonMember(MetadataCopies)),
    }).annotate({ identifier: "CopySourceImageSetInformation" }),
);

export type CopySourceImageSetInformation =
  typeof CopySourceImageSetInformation.Type;

export const DicomJsonMetadataImportConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dicomMetadataMappings: Schema_Array(DicomMetadataMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1000),
      ),
    }).annotate({ identifier: "DicomJsonMetadataImportConfiguration" }),
  );

export type DicomJsonMetadataImportConfiguration =
  typeof DicomJsonMetadataImportConfiguration.Type;

export const SearchByAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        DICOMPatientId: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      }).annotate({ title: "DICOMPatientId" }),
      Schema_Struct({
        DICOMAccessionNumber: Schema_String.annotate({
          format: "password",
        }).check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(512)),
      }).annotate({ title: "DICOMAccessionNumber" }),
      Schema_Struct({
        DICOMStudyId: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      }).annotate({ title: "DICOMStudyId" }),
      Schema_Struct({
        DICOMStudyInstanceUID: Schema_String.annotate({
          format: "password",
        }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_14,
        ),
      }).annotate({ title: "DICOMStudyInstanceUID" }),
      Schema_Struct({
        DICOMSeriesInstanceUID: Schema_String.annotate({
          format: "password",
        }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_14,
        ),
      }).annotate({ title: "DICOMSeriesInstanceUID" }),
      Schema_Struct({
        createdAt: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "createdAt" }),
      Schema_Struct({
        updatedAt: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "updatedAt" }),
      Schema_Struct({
        DICOMStudyDateAndTime: DICOMStudyDateAndTime,
      }).annotate({ title: "DICOMStudyDateAndTime" }),
      Schema_Struct({
        isPrimary: Schema_Boolean,
      }).annotate({ title: "isPrimary" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SearchByAttributeValue" }),
);

export type SearchByAttributeValue = typeof SearchByAttributeValue.Type;

export const GetDatastoreResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datastoreProperties: DatastoreProperties,
    }),
);

export type GetDatastoreResponseContent =
  typeof GetDatastoreResponseContent.Type;

export const ListDatastoresResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datastoreSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DatastoreSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListDatastoresResponseContent =
  typeof ListDatastoresResponseContent.Type;

export const CopyImageSetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datastoreId: Schema_String.check(schemaPattern),
      sourceImageSetProperties: CopySourceImageSetProperties,
      destinationImageSetProperties: CopyDestinationImageSetProperties,
    }),
);

export type CopyImageSetResponseContent =
  typeof CopyImageSetResponseContent.Type;

export const ListImageSetVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      imageSetPropertiesList: Schema_Array(ImageSetProperties),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListImageSetVersionsResponseContent =
  typeof ListImageSetVersionsResponseContent.Type;

export const ListDICOMImportJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobSummaries: Schema_Array(DICOMImportJobSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListDICOMImportJobsResponseContent =
  typeof ListDICOMImportJobsResponseContent.Type;

export const SearchImageSetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      imageSetsMetadataSummaries: Schema_Array(ImageSetsMetadataSummary),
      sort: Schema_optionalKey(optionalRestJsonMember(Sort)),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type SearchImageSetsResponseContent =
  typeof SearchImageSetsResponseContent.Type;

export const UpdateImageSetMetadataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datastoreId: Schema_String.check(schemaPattern),
      imageSetId: Schema_String.check(schemaPattern),
      latestVersionId: Schema_String.check(schemaPattern_7),
      force: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      includeStudyImageSets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      updateImageSetMetadataUpdates: MetadataUpdates,
    }),
);

export type UpdateImageSetMetadataRequest =
  typeof UpdateImageSetMetadataRequest.Type;

export const CopyImageSetInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceImageSet: CopySourceImageSetInformation,
    destinationImageSet: Schema_optionalKey(
      optionalRestJsonMember(CopyDestinationImageSet),
    ),
  }).annotate({ identifier: "CopyImageSetInformation" }),
);

export type CopyImageSetInformation = typeof CopyImageSetInformation.Type;

export const ImportConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        dicomJsonMetadataImportConfiguration:
          DicomJsonMetadataImportConfiguration,
      }).annotate({ title: "dicomJsonMetadataImportConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ImportConfiguration" }),
);

export type ImportConfiguration = typeof ImportConfiguration.Type;

export const SearchFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    values: Schema_Array(SearchByAttributeValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
    operator: Operator,
  }).annotate({ identifier: "SearchFilter" }),
);

export type SearchFilter = typeof SearchFilter.Type;

export const CopyImageSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datastoreId: Schema_String.check(schemaPattern),
    sourceImageSetId: Schema_String.check(schemaPattern),
    copyImageSetInformation: CopyImageSetInformation,
    force: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    promoteToPrimary: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type CopyImageSetRequest = typeof CopyImageSetRequest.Type;

export const StartDICOMImportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    dataAccessRoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    datastoreId: Schema_String.check(schemaPattern),
    inputS3Uri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_12,
    ),
    outputS3Uri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_12,
    ),
    inputOwnerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_7,
        ),
      ),
    ),
    importConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImportConfiguration),
    ),
  }),
);

export type StartDICOMImportJobRequest = typeof StartDICOMImportJobRequest.Type;

export const DICOMImportJobProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
      schemaPattern_6,
    ),
    jobName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    jobStatus: JobStatus,
    datastoreId: Schema_String.check(schemaPattern),
    dataAccessRoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    submittedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    inputS3Uri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_12,
    ),
    outputS3Uri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_12,
    ),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    importConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImportConfiguration),
    ),
  }).annotate({ identifier: "DICOMImportJobProperties" }),
);

export type DICOMImportJobProperties = typeof DICOMImportJobProperties.Type;

export const SearchCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    sort: Schema_optionalKey(optionalRestJsonMember(Sort)),
  }).annotate({ identifier: "SearchCriteria", format: "password" }),
);

export type SearchCriteria = typeof SearchCriteria.Type;

export const GetDICOMImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobProperties: DICOMImportJobProperties,
    }),
  );

export type GetDICOMImportJobResponseContent =
  typeof GetDICOMImportJobResponseContent.Type;

export const SearchImageSetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datastoreId: Schema_String.check(schemaPattern),
    searchCriteria: Schema_optionalKey(optionalRestJsonMember(SearchCriteria)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type SearchImageSetsRequest = typeof SearchImageSetsRequest.Type;

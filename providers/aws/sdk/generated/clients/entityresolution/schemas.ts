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
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn):entityresolution:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:((schemamapping|matchingworkflow|idmappingworkflow|idnamespace)\\/[a-zA-Z_0-9-]{1,255})$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(entityresolution:[a-zA-Z0-9]+)$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^((\\d{12})|([a-z0-9\\.]+))$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_0-9-]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn):glue:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(table\\/[a-zA-Z_0-9-]{1,255}\\/[a-zA-Z_0-9-]{1,255})$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_0-9-+=/,]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^$|^arn:aws:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn):entityresolution:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(idmappingworkflow\\/[a-zA-Z_0-9-]{1,255})$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn):entityresolution:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(idnamespace\\/[a-zA-Z_0-9-]{1,255})$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn):entityresolution:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(matchingworkflow\\/[a-zA-Z_0-9-]{1,255})$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn):entityresolution:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(schemamapping\\/[a-zA-Z_0-9-]{1,255})$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z_0-9-=+/]*$|^arn:(aws|aws-us-gov|aws-cn):entityresolution:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(idmappingworkflow\\/[a-zA-Z_0-9-]{1,255})$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-f0-9]{32}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z_0-9-=+/]*$|^arn:(aws|aws-us-gov|aws-cn):entityresolution:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(idnamespace\\/[a-zA-Z_0-9-]{1,255})$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn):(entityresolution):([a-z]{2}-[a-z]{1,10}-[0-9])::providerservice\\/([a-zA-Z0-9_-]{1,255})\\/([a-zA-Z0-9_-]{1,255})$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_0-9-=+/]*$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn):entityresolution:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(idnamespace\\/[a-zA-Z_0-9-]{1,255})$|^arn:(aws|aws-us-gov|aws-cn):entityresolution:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(matchingworkflow\\/[a-zA-Z_0-9-]{1,255})$|^arn:(aws|aws-us-gov|aws-cn):glue:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(table\\/[a-zA-Z_0-9-]{1,255}\\/[a-zA-Z_0-9-]{1,255})$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:aws:kms:.*:[0-9]+:.*$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^$|^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_0-9- ]*$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_0-9-./@ ()+\\t]*$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_0-9- \\t]*$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn):profile:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(domains\\/[a-zA-Z_0-9-]{1,255})$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn):profile:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(domains\\/[a-zA-Z_0-9-]{1,255}\\/object-types\\/[a-zA-Z_0-9-]{1,255})$",
      "u",
    ),
  ),
);

export const AddPolicyStatementResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern),
      token: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_5,
      ),
      policy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(40960),
          ),
        ),
      ),
    }),
  );

export type AddPolicyStatementResponseContent =
  typeof AddPolicyStatementResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const BatchDeleteUniqueIdInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
    inputSource: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    uniqueIds: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(780),
        schemaPattern_8,
      ),
    ),
  }),
);

export type BatchDeleteUniqueIdInput = typeof BatchDeleteUniqueIdInput.Type;

export const ExceedsLimitException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    quotaName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ExceedsLimitException = typeof ExceedsLimitException.Type;

export const DeleteIdMappingWorkflowInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workflowName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
    }),
);

export type DeleteIdMappingWorkflowInput =
  typeof DeleteIdMappingWorkflowInput.Type;

export const DeleteIdMappingWorkflowResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      message: Schema_String,
    }),
  );

export type DeleteIdMappingWorkflowResponseContent =
  typeof DeleteIdMappingWorkflowResponseContent.Type;

export const DeleteIdNamespaceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    idNamespaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
  }),
);

export type DeleteIdNamespaceInput = typeof DeleteIdNamespaceInput.Type;

export const DeleteIdNamespaceResponseContent =
  DeleteIdMappingWorkflowResponseContent;

export type DeleteIdNamespaceResponseContent =
  typeof DeleteIdNamespaceResponseContent.Type;

export const DeleteMatchingWorkflowInput = DeleteIdMappingWorkflowInput;

export type DeleteMatchingWorkflowInput =
  typeof DeleteMatchingWorkflowInput.Type;

export const DeleteMatchingWorkflowResponseContent =
  DeleteIdMappingWorkflowResponseContent;

export type DeleteMatchingWorkflowResponseContent =
  typeof DeleteMatchingWorkflowResponseContent.Type;

export const DeletePolicyStatementInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern),
    statementId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type DeletePolicyStatementInput = typeof DeletePolicyStatementInput.Type;

export const DeletePolicyStatementResponseContent =
  AddPolicyStatementResponseContent;

export type DeletePolicyStatementResponseContent =
  typeof DeletePolicyStatementResponseContent.Type;

export const DeleteSchemaMappingInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemaName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
  }),
);

export type DeleteSchemaMappingInput = typeof DeleteSchemaMappingInput.Type;

export const DeleteSchemaMappingResponseContent =
  DeleteIdMappingWorkflowResponseContent;

export type DeleteSchemaMappingResponseContent =
  typeof DeleteSchemaMappingResponseContent.Type;

export const GetIdMappingJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowName: Schema_String.check(schemaPattern_15),
    jobId: Schema_String.check(schemaPattern_16),
  }),
);

export type GetIdMappingJobInput = typeof GetIdMappingJobInput.Type;

export const GetIdMappingWorkflowInput = DeleteIdMappingWorkflowInput;

export type GetIdMappingWorkflowInput = typeof GetIdMappingWorkflowInput.Type;

export const GetIdNamespaceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    idNamespaceName: Schema_String.check(schemaPattern_17),
  }),
);

export type GetIdNamespaceInput = typeof GetIdNamespaceInput.Type;

export const GetMatchIdResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    matchId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    matchRule: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetMatchIdResponseContent = typeof GetMatchIdResponseContent.Type;

export const GetMatchingJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
    jobId: Schema_String.check(schemaPattern_16),
  }),
);

export type GetMatchingJobInput = typeof GetMatchingJobInput.Type;

export const GetMatchingWorkflowInput = DeleteIdMappingWorkflowInput;

export type GetMatchingWorkflowInput = typeof GetMatchingWorkflowInput.Type;

export const GetPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern),
  }),
);

export type GetPolicyInput = typeof GetPolicyInput.Type;

export const GetPolicyResponseContent = AddPolicyStatementResponseContent;

export type GetPolicyResponseContent = typeof GetPolicyResponseContent.Type;

export const GetProviderServiceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    providerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
    providerServiceName: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(255),
      schemaPattern_18,
    ),
  }),
);

export type GetProviderServiceInput = typeof GetProviderServiceInput.Type;

export const GetSchemaMappingInput = DeleteSchemaMappingInput;

export type GetSchemaMappingInput = typeof GetSchemaMappingInput.Type;

export const ListIdMappingJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowName: Schema_String.check(schemaPattern_15),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_19,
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
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
  }),
);

export type ListIdMappingJobsInput = typeof ListIdMappingJobsInput.Type;

export const ListIdMappingWorkflowsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_19,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
    }),
);

export type ListIdMappingWorkflowsInput =
  typeof ListIdMappingWorkflowsInput.Type;

export const ListIdNamespacesInput = ListIdMappingWorkflowsInput;

export type ListIdNamespacesInput = typeof ListIdNamespacesInput.Type;

export const ListMatchingJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_19,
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
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
  }),
);

export type ListMatchingJobsInput = typeof ListMatchingJobsInput.Type;

export const ListMatchingWorkflowsInput = ListIdMappingWorkflowsInput;

export type ListMatchingWorkflowsInput = typeof ListMatchingWorkflowsInput.Type;

export const ListProviderServicesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_19,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(15).annotate({
            expected: "a value greater than or equal to 15",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    providerName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type ListProviderServicesInput = typeof ListProviderServicesInput.Type;

export const ListSchemaMappingsInput = ListIdMappingWorkflowsInput;

export type ListSchemaMappingsInput = typeof ListSchemaMappingsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const PutPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern),
    token: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_5,
        ),
      ),
    ),
    policy: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(40960),
    ),
  }),
);

export type PutPolicyInput = typeof PutPolicyInput.Type;

export const PutPolicyResponseContent = AddPolicyStatementResponseContent;

export type PutPolicyResponseContent = typeof PutPolicyResponseContent.Type;

export const StartMatchingJobInput = DeleteIdMappingWorkflowInput;

export type StartMatchingJobInput = typeof StartMatchingJobInput.Type;

export const StartMatchingJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobId: Schema_String.check(schemaPattern_16),
    }),
);

export type StartMatchingJobResponseContent =
  typeof StartMatchingJobResponseContent.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const StatementEffect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StatementEffect" }),
);

export type StatementEffect = typeof StatementEffect.Type;

export const DeleteUniqueIdStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeleteUniqueIdStatus" }),
);

export type DeleteUniqueIdStatus = typeof DeleteUniqueIdStatus.Type;

export const DeletedUniqueId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uniqueId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(780),
      schemaPattern_8,
    ),
  }).annotate({ identifier: "DeletedUniqueId" }),
);

export type DeletedUniqueId = typeof DeletedUniqueId.Type;

export const IdMappingWorkflowOutputSource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      KMSArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
      ),
      outputS3Path: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_22,
      ),
    }).annotate({ identifier: "IdMappingWorkflowOutputSource" }),
);

export type IdMappingWorkflowOutputSource =
  typeof IdMappingWorkflowOutputSource.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const IdNamespaceInputSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputSourceARN: Schema_String.check(schemaPattern_20),
    schemaName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "IdNamespaceInputSource" }),
);

export type IdNamespaceInputSource = typeof IdNamespaceInputSource.Type;

export const IdNamespaceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdNamespaceType" }),
);

export type IdNamespaceType = typeof IdNamespaceType.Type;

export const InputSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputSourceARN: Schema_String.check(schemaPattern_20),
    schemaName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
    applyNormalization: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "InputSource" }),
);

export type InputSource = typeof InputSource.Type;

export const ProcessingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProcessingType" }),
);

export type ProcessingType = typeof ProcessingType.Type;

export const FailedRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputSourceARN: Schema_String.check(schemaPattern_20),
    uniqueId: Schema_String,
    errorMessage: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "FailedRecord" }),
);

export type FailedRecord = typeof FailedRecord.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const IdMappingJobMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputRecords: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalRecordsProcessed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    recordsNotProcessed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    deleteRecordsProcessed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalMappedRecords: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalMappedSourceRecords: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalMappedTargetRecords: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    uniqueRecordsLoaded: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    newMappedRecords: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    newMappedSourceRecords: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    newMappedTargetRecords: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    newUniqueRecordsLoaded: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    mappedRecordsRemoved: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    mappedSourceRecordsRemoved: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    mappedTargetRecordsRemoved: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "IdMappingJobMetrics" }),
);

export type IdMappingJobMetrics = typeof IdMappingJobMetrics.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const IdMappingJobOutputSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(512),
      schemaPattern_11,
    ),
    outputS3Path: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_22,
    ),
    KMSArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
  }).annotate({ identifier: "IdMappingJobOutputSource" }),
);

export type IdMappingJobOutputSource = typeof IdMappingJobOutputSource.Type;

export const JobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobType" }),
);

export type JobType = typeof JobType.Type;

export const RecordAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_26),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_27),
      ).annotate({
        identifier: "RecordAttributeMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type RecordAttributeMap = typeof RecordAttributeMap.Type;

export const JobMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputRecords: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalRecordsProcessed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    recordsNotProcessed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    deleteRecordsProcessed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    matchIDs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "JobMetrics" }),
);

export type JobMetrics = typeof JobMetrics.Type;

export const JobOutputSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(512),
      schemaPattern_11,
    ),
    outputS3Path: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_22,
    ),
    KMSArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
  }).annotate({ identifier: "JobOutputSource" }),
);

export type JobOutputSource = typeof JobOutputSource.Type;

export const ServiceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceType" }),
);

export type ServiceType = typeof ServiceType.Type;

export const ProviderIdNameSpaceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      providerTargetConfigurationDefinition: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
      providerSourceConfigurationDefinition: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
    }).annotate({ identifier: "ProviderIdNameSpaceConfiguration" }),
  );

export type ProviderIdNameSpaceConfiguration =
  typeof ProviderIdNameSpaceConfiguration.Type;

export const ProviderIntermediateDataAccessConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      awsAccountIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_28)),
        ),
      ),
      requiredBucketActions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "ProviderIntermediateDataAccessConfiguration" }),
  );

export type ProviderIntermediateDataAccessConfiguration =
  typeof ProviderIntermediateDataAccessConfiguration.Type;

export const IdMappingWorkflowSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
    workflowArn: Schema_String.check(schemaPattern_10),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "IdMappingWorkflowSummary" }),
);

export type IdMappingWorkflowSummary = typeof IdMappingWorkflowSummary.Type;

export const SchemaMappingSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemaName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
    schemaArn: Schema_String.check(schemaPattern_14),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    hasWorkflows: Schema_Boolean,
  }).annotate({ identifier: "SchemaMappingSummary" }),
);

export type SchemaMappingSummary = typeof SchemaMappingSummary.Type;

export const DeleteUniqueIdErrorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeleteUniqueIdErrorType" }),
);

export type DeleteUniqueIdErrorType = typeof DeleteUniqueIdErrorType.Type;

export const IdMappingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdMappingType" }),
);

export type IdMappingType = typeof IdMappingType.Type;

export const IdMappingIncrementalRunType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "IdMappingIncrementalRunType" }),
);

export type IdMappingIncrementalRunType =
  typeof IdMappingIncrementalRunType.Type;

export const NamespaceProviderProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      providerServiceArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(255),
        schemaPattern_18,
      ),
      providerConfiguration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
    }).annotate({ identifier: "NamespaceProviderProperties" }),
);

export type NamespaceProviderProperties =
  typeof NamespaceProviderProperties.Type;

export const OutputAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_24),
    hashed: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "OutputAttribute" }),
);

export type OutputAttribute = typeof OutputAttribute.Type;

export const CustomerProfilesIntegrationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domainArn: Schema_String.check(schemaPattern_29),
      objectTypeArn: Schema_String.check(schemaPattern_30),
    }).annotate({ identifier: "CustomerProfilesIntegrationConfig" }),
  );

export type CustomerProfilesIntegrationConfig =
  typeof CustomerProfilesIntegrationConfig.Type;

export const ResolutionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResolutionType" }),
);

export type ResolutionType = typeof ResolutionType.Type;

export const IncrementalRunType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IncrementalRunType" }),
);

export type IncrementalRunType = typeof IncrementalRunType.Type;

export const SchemaAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SchemaAttributeType" }),
);

export type SchemaAttributeType = typeof SchemaAttributeType.Type;

export const RecordAttributeMapString255 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_String.check(Schema_isMaxCodePoints(255)),
    )
      .annotate({ format: "password" })
      .check(
        Schema_isPropertyNames(
          Schema_String.check(Schema_isMaxCodePoints(255)),
        ).annotate({
          identifier: "RecordAttributeMapString255",
          expected: "an object with property names matching the schema",
        }),
      ),
);

export type RecordAttributeMapString255 =
  typeof RecordAttributeMapString255.Type;

export const MatchedRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputSourceARN: Schema_String.check(schemaPattern_20),
    recordId: Schema_String,
  }).annotate({ identifier: "MatchedRecord" }),
);

export type MatchedRecord = typeof MatchedRecord.Type;

export const ProviderMarketplaceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataSetId: Schema_String,
      revisionId: Schema_String,
      assetId: Schema_String,
      listingId: Schema_String,
    }).annotate({ identifier: "ProviderMarketplaceConfiguration" }),
  );

export type ProviderMarketplaceConfiguration =
  typeof ProviderMarketplaceConfiguration.Type;

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleName: Schema_String.check(
      Schema_isMaxCodePoints(255),
      schemaPattern_24,
    ),
    matchingKeys: Schema_Array(
      Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_24),
    ).check(Schema_isMaxLength(15)),
  }).annotate({ identifier: "Rule" }),
);

export type Rule = typeof Rule.Type;

export const IdMappingWorkflowRuleDefinitionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "IdMappingWorkflowRuleDefinitionType",
    }),
  );

export type IdMappingWorkflowRuleDefinitionType =
  typeof IdMappingWorkflowRuleDefinitionType.Type;

export const AttributeMatchingModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AttributeMatchingModel" }),
);

export type AttributeMatchingModel = typeof AttributeMatchingModel.Type;

export const RecordMatchingModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecordMatchingModel" }),
);

export type RecordMatchingModel = typeof RecordMatchingModel.Type;

export const IntermediateSourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      intermediateS3Path: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_22,
      ),
    }).annotate({ identifier: "IntermediateSourceConfiguration" }),
);

export type IntermediateSourceConfiguration =
  typeof IntermediateSourceConfiguration.Type;

export const MatchPurpose = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MatchPurpose" }),
);

export type MatchPurpose = typeof MatchPurpose.Type;

export const RuleCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleName: Schema_String.check(
      Schema_isMaxCodePoints(255),
      schemaPattern_24,
    ),
    condition: Schema_String.check(Schema_isMaxCodePoints(2048)),
  }).annotate({ identifier: "RuleCondition" }),
);

export type RuleCondition = typeof RuleCondition.Type;

export const MatchingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enableTransitiveMatching: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "MatchingConfig" }),
);

export type MatchingConfig = typeof MatchingConfig.Type;

export const AddPolicyStatementInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern),
    statementId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    effect: StatementEffect,
    action: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
    ).check(Schema_isMinLength(1)),
    principal: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
    ).check(Schema_isMinLength(1)),
    condition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(40960),
        ),
      ),
    ),
  }),
);

export type AddPolicyStatementInput = typeof AddPolicyStatementInput.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern),
    tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const IdMappingWorkflowInputSource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      inputSourceARN: Schema_String.check(schemaPattern_20),
      schemaName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_6,
          ),
        ),
      ),
      type: Schema_optionalKey(optionalRestJsonMember(IdNamespaceType)),
    }).annotate({ identifier: "IdMappingWorkflowInputSource" }),
);

export type IdMappingWorkflowInputSource =
  typeof IdMappingWorkflowInputSource.Type;

export const JobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(schemaPattern_16),
    status: JobStatus,
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "JobSummary" }),
);

export type JobSummary = typeof JobSummary.Type;

export const GetIdMappingJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobId: Schema_String.check(schemaPattern_16),
      status: JobStatus,
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      metrics: Schema_optionalKey(optionalRestJsonMember(IdMappingJobMetrics)),
      errorDetails: Schema_optionalKey(optionalRestJsonMember(ErrorDetails)),
      outputSourceConfig: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IdMappingJobOutputSource).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      jobType: Schema_optionalKey(optionalRestJsonMember(JobType)),
    }),
);

export type GetIdMappingJobResponseContent =
  typeof GetIdMappingJobResponseContent.Type;

export const StartIdMappingJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowName: Schema_String.check(schemaPattern_15),
    outputSourceConfig: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IdMappingJobOutputSource).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    jobType: Schema_optionalKey(optionalRestJsonMember(JobType)),
  }),
);

export type StartIdMappingJobInput = typeof StartIdMappingJobInput.Type;

export const StartIdMappingJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobId: Schema_String.check(schemaPattern_16),
      outputSourceConfig: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IdMappingJobOutputSource).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      jobType: Schema_optionalKey(optionalRestJsonMember(JobType)),
    }),
  );

export type StartIdMappingJobResponseContent =
  typeof StartIdMappingJobResponseContent.Type;

export const GetMatchIdInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
    record: RecordAttributeMap,
    applyNormalization: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
  }),
);

export type GetMatchIdInput = typeof GetMatchIdInput.Type;

export const GetMatchingJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobId: Schema_String.check(schemaPattern_16),
      status: JobStatus,
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      metrics: Schema_optionalKey(optionalRestJsonMember(JobMetrics)),
      errorDetails: Schema_optionalKey(optionalRestJsonMember(ErrorDetails)),
      outputSourceConfig: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(JobOutputSource).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
    }),
);

export type GetMatchingJobResponseContent =
  typeof GetMatchingJobResponseContent.Type;

export const ProviderServiceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    providerServiceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(255),
      schemaPattern_18,
    ),
    providerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
    providerServiceDisplayName: Schema_String.check(
      Schema_isMaxCodePoints(255),
    ),
    providerServiceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
    providerServiceType: ServiceType,
  }).annotate({ identifier: "ProviderServiceSummary" }),
);

export type ProviderServiceSummary = typeof ProviderServiceSummary.Type;

export const ListIdMappingWorkflowsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(IdMappingWorkflowSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_19,
          ),
        ),
      ),
    }),
  );

export type ListIdMappingWorkflowsResponseContent =
  typeof ListIdMappingWorkflowsResponseContent.Type;

export const ListSchemaMappingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      schemaList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SchemaMappingSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_19,
          ),
        ),
      ),
    }),
  );

export type ListSchemaMappingsResponseContent =
  typeof ListSchemaMappingsResponseContent.Type;

export const DeleteUniqueIdError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uniqueId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(780),
      schemaPattern_8,
    ),
    errorType: DeleteUniqueIdErrorType,
  }).annotate({ identifier: "DeleteUniqueIdError" }),
);

export type DeleteUniqueIdError = typeof DeleteUniqueIdError.Type;

export const IdNamespaceIdMappingWorkflowMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      idMappingType: IdMappingType,
    }).annotate({ identifier: "IdNamespaceIdMappingWorkflowMetadata" }),
  );

export type IdNamespaceIdMappingWorkflowMetadata =
  typeof IdNamespaceIdMappingWorkflowMetadata.Type;

export const IdMappingIncrementalRunConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      incrementalRunType: Schema_optionalKey(
        optionalRestJsonMember(IdMappingIncrementalRunType),
      ),
    }).annotate({ identifier: "IdMappingIncrementalRunConfig" }),
);

export type IdMappingIncrementalRunConfig =
  typeof IdMappingIncrementalRunConfig.Type;

export const OutputSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KMSArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    outputS3Path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_23,
        ),
      ),
    ),
    output: Schema_Array(OutputAttribute).check(Schema_isMaxLength(750)),
    applyNormalization: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    customerProfilesIntegrationConfig: Schema_optionalKey(
      optionalRestJsonMember(CustomerProfilesIntegrationConfig),
    ),
  }).annotate({ identifier: "OutputSource" }),
);

export type OutputSource = typeof OutputSource.Type;

export const MatchingWorkflowSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
    workflowArn: Schema_String.check(schemaPattern_13),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    resolutionType: ResolutionType,
  }).annotate({ identifier: "MatchingWorkflowSummary" }),
);

export type MatchingWorkflowSummary = typeof MatchingWorkflowSummary.Type;

export const IncrementalRunConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    incrementalRunType: Schema_optionalKey(
      optionalRestJsonMember(IncrementalRunType),
    ),
  }).annotate({ identifier: "IncrementalRunConfig" }),
);

export type IncrementalRunConfig = typeof IncrementalRunConfig.Type;

export const SchemaInputAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fieldName: Schema_String.check(
      Schema_isMaxCodePoints(255),
      schemaPattern_24,
    ),
    type: SchemaAttributeType,
    groupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_24),
      ),
    ),
    matchKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_24),
      ),
    ),
    subType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_24),
      ),
    ),
    hashed: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "SchemaInputAttribute" }),
);

export type SchemaInputAttribute = typeof SchemaInputAttribute.Type;

export const ProviderSchemaAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fieldName: Schema_String.check(
      Schema_isMaxCodePoints(255),
      schemaPattern_24,
    ),
    type: SchemaAttributeType,
    subType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_24),
      ),
    ),
    hashing: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ProviderSchemaAttribute" }),
);

export type ProviderSchemaAttribute = typeof ProviderSchemaAttribute.Type;

export const Record1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputSourceARN: Schema_String.check(schemaPattern_20),
    uniqueId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(38),
      schemaPattern_25,
    ),
    recordAttributeMap: RecordAttributeMapString255,
  }).annotate({ identifier: "Record" }),
);

export type Record1 = typeof Record1.Type;

export const MatchGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    records: Schema_Array(MatchedRecord),
    matchId: Schema_String,
    matchRule: Schema_String,
  }).annotate({ identifier: "MatchGroup" }),
);

export type MatchGroup = typeof MatchGroup.Type;

export const ProviderEndpointConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          marketplaceConfiguration: ProviderMarketplaceConfiguration,
        }).annotate({ title: "marketplaceConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ProviderEndpointConfiguration" }),
);

export type ProviderEndpointConfiguration =
  typeof ProviderEndpointConfiguration.Type;

export const IdMappingRuleBasedProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      rules: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Rule).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(25),
          ),
        ),
      ),
      ruleDefinitionType: IdMappingWorkflowRuleDefinitionType,
      attributeMatchingModel: AttributeMatchingModel,
      recordMatchingModel: RecordMatchingModel,
    }).annotate({ identifier: "IdMappingRuleBasedProperties" }),
);

export type IdMappingRuleBasedProperties =
  typeof IdMappingRuleBasedProperties.Type;

export const NamespaceRuleBasedProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      rules: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Rule).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(25),
          ),
        ),
      ),
      ruleDefinitionTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IdMappingWorkflowRuleDefinitionType),
        ),
      ),
      attributeMatchingModel: Schema_optionalKey(
        optionalRestJsonMember(AttributeMatchingModel),
      ),
      recordMatchingModels: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RecordMatchingModel)),
      ),
    }).annotate({ identifier: "NamespaceRuleBasedProperties" }),
);

export type NamespaceRuleBasedProperties =
  typeof NamespaceRuleBasedProperties.Type;

export const ProviderProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    providerServiceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(255),
      schemaPattern_18,
    ),
    providerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    intermediateSourceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(IntermediateSourceConfiguration),
    ),
  }).annotate({ identifier: "ProviderProperties" }),
);

export type ProviderProperties = typeof ProviderProperties.Type;

export const RuleBasedProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rules: Schema_Array(Rule).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(25),
    ),
    attributeMatchingModel: AttributeMatchingModel,
    matchPurpose: Schema_optionalKey(optionalRestJsonMember(MatchPurpose)),
  }).annotate({ identifier: "RuleBasedProperties" }),
);

export type RuleBasedProperties = typeof RuleBasedProperties.Type;

export const RuleConditionProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rules: Schema_Array(RuleCondition).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(25),
    ),
    matchingConfig: Schema_optionalKey(optionalRestJsonMember(MatchingConfig)),
  }).annotate({ identifier: "RuleConditionProperties" }),
);

export type RuleConditionProperties = typeof RuleConditionProperties.Type;

export const ListIdMappingJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(JobSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_19,
          ),
        ),
      ),
    }),
  );

export type ListIdMappingJobsResponseContent =
  typeof ListIdMappingJobsResponseContent.Type;

export const ListMatchingJobsResponseContent = ListIdMappingJobsResponseContent;

export type ListMatchingJobsResponseContent =
  typeof ListMatchingJobsResponseContent.Type;

export const ListProviderServicesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      providerServiceSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ProviderServiceSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_19,
          ),
        ),
      ),
    }),
  );

export type ListProviderServicesResponseContent =
  typeof ListProviderServicesResponseContent.Type;

export const BatchDeleteUniqueIdResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: DeleteUniqueIdStatus,
      errors: Schema_Array(DeleteUniqueIdError),
      deleted: Schema_Array(DeletedUniqueId),
      disconnectedUniqueIds: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(780),
          schemaPattern_8,
        ),
      ),
    }),
  );

export type BatchDeleteUniqueIdResponseContent =
  typeof BatchDeleteUniqueIdResponseContent.Type;

export const IdNamespaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    idNamespaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
    idNamespaceArn: Schema_String.check(schemaPattern_12),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(255))),
    ),
    idMappingWorkflowProperties: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IdNamespaceIdMappingWorkflowMetadata).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    type: IdNamespaceType,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "IdNamespaceSummary" }),
);

export type IdNamespaceSummary = typeof IdNamespaceSummary.Type;

export const ListMatchingWorkflowsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MatchingWorkflowSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_19,
          ),
        ),
      ),
    }),
  );

export type ListMatchingWorkflowsResponseContent =
  typeof ListMatchingWorkflowsResponseContent.Type;

export const CreateSchemaMappingInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemaName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(255))),
    ),
    mappedInputFields: Schema_Array(SchemaInputAttribute).check(
      Schema_isMinLength(2),
      Schema_isMaxLength(60),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateSchemaMappingInput = typeof CreateSchemaMappingInput.Type;

export const CreateSchemaMappingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      schemaName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
      schemaArn: Schema_String.check(schemaPattern_14),
      description: Schema_String.check(Schema_isMaxCodePoints(255)),
      mappedInputFields: Schema_Array(SchemaInputAttribute).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(60),
      ),
    }),
  );

export type CreateSchemaMappingResponseContent =
  typeof CreateSchemaMappingResponseContent.Type;

export const GetSchemaMappingResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      schemaName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
      schemaArn: Schema_String.check(schemaPattern_14),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255)),
        ),
      ),
      mappedInputFields: Schema_Array(SchemaInputAttribute).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(60),
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      hasWorkflows: Schema_Boolean,
    }),
);

export type GetSchemaMappingResponseContent =
  typeof GetSchemaMappingResponseContent.Type;

export const UpdateSchemaMappingInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemaName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(255))),
    ),
    mappedInputFields: Schema_Array(SchemaInputAttribute).check(
      Schema_isMinLength(2),
      Schema_isMaxLength(60),
    ),
  }),
);

export type UpdateSchemaMappingInput = typeof UpdateSchemaMappingInput.Type;

export const UpdateSchemaMappingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      schemaName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
      schemaArn: Schema_String.check(schemaPattern_14),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255)),
        ),
      ),
      mappedInputFields: Schema_Array(SchemaInputAttribute).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(60),
      ),
    }),
  );

export type UpdateSchemaMappingResponseContent =
  typeof UpdateSchemaMappingResponseContent.Type;

export const ProviderComponentSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemas: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_Array(Schema_String))),
    ),
    providerSchemaAttributes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ProviderSchemaAttribute)),
    ),
  }).annotate({ identifier: "ProviderComponentSchema" }),
);

export type ProviderComponentSchema = typeof ProviderComponentSchema.Type;

export const GenerateMatchIdInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
    records: Schema_Array(Record1).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
    processingType: Schema_optionalKey(optionalRestJsonMember(ProcessingType)),
  }),
);

export type GenerateMatchIdInput = typeof GenerateMatchIdInput.Type;

export const GenerateMatchIdResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      matchGroups: Schema_Array(MatchGroup),
      failedRecords: Schema_Array(FailedRecord),
    }),
);

export type GenerateMatchIdResponseContent =
  typeof GenerateMatchIdResponseContent.Type;

export const IdNamespaceIdMappingWorkflowProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      idMappingType: IdMappingType,
      ruleBasedProperties: Schema_optionalKey(
        optionalRestJsonMember(NamespaceRuleBasedProperties),
      ),
      providerProperties: Schema_optionalKey(
        optionalRestJsonMember(NamespaceProviderProperties),
      ),
    }).annotate({ identifier: "IdNamespaceIdMappingWorkflowProperties" }),
  );

export type IdNamespaceIdMappingWorkflowProperties =
  typeof IdNamespaceIdMappingWorkflowProperties.Type;

export const IdMappingTechniques = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    idMappingType: IdMappingType,
    ruleBasedProperties: Schema_optionalKey(
      optionalRestJsonMember(IdMappingRuleBasedProperties),
    ),
    providerProperties: Schema_optionalKey(
      optionalRestJsonMember(ProviderProperties),
    ),
  }).annotate({ identifier: "IdMappingTechniques" }),
);

export type IdMappingTechniques = typeof IdMappingTechniques.Type;

export const ResolutionTechniques = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resolutionType: ResolutionType,
    ruleBasedProperties: Schema_optionalKey(
      optionalRestJsonMember(RuleBasedProperties),
    ),
    ruleConditionProperties: Schema_optionalKey(
      optionalRestJsonMember(RuleConditionProperties),
    ),
    enableRealTimeMatching: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    providerProperties: Schema_optionalKey(
      optionalRestJsonMember(ProviderProperties),
    ),
  }).annotate({ identifier: "ResolutionTechniques" }),
);

export type ResolutionTechniques = typeof ResolutionTechniques.Type;

export const ListIdNamespacesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      idNamespaceSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(IdNamespaceSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_19,
          ),
        ),
      ),
    }),
);

export type ListIdNamespacesResponseContent =
  typeof ListIdNamespacesResponseContent.Type;

export const GetProviderServiceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      providerName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
      providerServiceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
      providerServiceDisplayName: Schema_String.check(
        Schema_isMaxCodePoints(255),
      ),
      providerServiceType: ServiceType,
      providerServiceArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(255),
        schemaPattern_18,
      ),
      providerConfigurationDefinition: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
      providerIdNameSpaceConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ProviderIdNameSpaceConfiguration),
      ),
      providerJobConfiguration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
      providerEndpointConfiguration: ProviderEndpointConfiguration,
      anonymizedOutput: Schema_Boolean,
      providerEntityOutputDefinition: Schema_Json.annotate({
        expected: "JSON value",
      }),
      providerIntermediateDataAccessConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ProviderIntermediateDataAccessConfiguration),
      ),
      providerComponentSchema: Schema_optionalKey(
        optionalRestJsonMember(ProviderComponentSchema),
      ),
    }),
  );

export type GetProviderServiceResponseContent =
  typeof GetProviderServiceResponseContent.Type;

export const CreateIdNamespaceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    idNamespaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(255))),
    ),
    inputSourceConfig: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IdNamespaceInputSource).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      ),
    ),
    idMappingWorkflowProperties: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IdNamespaceIdMappingWorkflowProperties).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    type: IdNamespaceType,
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(512),
          schemaPattern_11,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateIdNamespaceInput = typeof CreateIdNamespaceInput.Type;

export const CreateIdNamespaceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      idNamespaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
      idNamespaceArn: Schema_String.check(schemaPattern_12),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255)),
        ),
      ),
      inputSourceConfig: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IdNamespaceInputSource).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
        ),
      ),
      idMappingWorkflowProperties: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IdNamespaceIdMappingWorkflowProperties).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      type: IdNamespaceType,
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(512),
            schemaPattern_11,
          ),
        ),
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateIdNamespaceResponseContent =
  typeof CreateIdNamespaceResponseContent.Type;

export const GetIdNamespaceResponseContent = CreateIdNamespaceResponseContent;

export type GetIdNamespaceResponseContent =
  typeof GetIdNamespaceResponseContent.Type;

export const UpdateIdNamespaceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    idNamespaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(255))),
    ),
    inputSourceConfig: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IdNamespaceInputSource).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      ),
    ),
    idMappingWorkflowProperties: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IdNamespaceIdMappingWorkflowProperties).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(512),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type UpdateIdNamespaceInput = typeof UpdateIdNamespaceInput.Type;

export const UpdateIdNamespaceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      idNamespaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
      idNamespaceArn: Schema_String.check(schemaPattern_12),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255)),
        ),
      ),
      inputSourceConfig: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IdNamespaceInputSource).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
        ),
      ),
      idMappingWorkflowProperties: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IdNamespaceIdMappingWorkflowProperties).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      type: IdNamespaceType,
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(512),
            schemaPattern_11,
          ),
        ),
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type UpdateIdNamespaceResponseContent =
  typeof UpdateIdNamespaceResponseContent.Type;

export const CreateIdMappingWorkflowInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workflowName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255)),
        ),
      ),
      inputSourceConfig: Schema_Array(IdMappingWorkflowInputSource).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
      outputSourceConfig: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IdMappingWorkflowOutputSource).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      idMappingTechniques: IdMappingTechniques,
      incrementalRunConfig: Schema_optionalKey(
        optionalRestJsonMember(IdMappingIncrementalRunConfig),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ default: "" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_9,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateIdMappingWorkflowInput =
  typeof CreateIdMappingWorkflowInput.Type;

export const CreateIdMappingWorkflowResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
      workflowArn: Schema_String.check(schemaPattern_10),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255)),
        ),
      ),
      inputSourceConfig: Schema_Array(IdMappingWorkflowInputSource).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
      outputSourceConfig: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IdMappingWorkflowOutputSource).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      idMappingTechniques: IdMappingTechniques,
      incrementalRunConfig: Schema_optionalKey(
        optionalRestJsonMember(IdMappingIncrementalRunConfig),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ default: "" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_9,
          ),
        ),
      ),
    }),
  );

export type CreateIdMappingWorkflowResponseContent =
  typeof CreateIdMappingWorkflowResponseContent.Type;

export const GetIdMappingWorkflowResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
      workflowArn: Schema_String.check(schemaPattern_10),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255)),
        ),
      ),
      inputSourceConfig: Schema_Array(IdMappingWorkflowInputSource).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
      outputSourceConfig: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IdMappingWorkflowOutputSource).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      idMappingTechniques: IdMappingTechniques,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      incrementalRunConfig: Schema_optionalKey(
        optionalRestJsonMember(IdMappingIncrementalRunConfig),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ default: "" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_9,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetIdMappingWorkflowResponseContent =
  typeof GetIdMappingWorkflowResponseContent.Type;

export const UpdateIdMappingWorkflowInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workflowName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255)),
        ),
      ),
      inputSourceConfig: Schema_Array(IdMappingWorkflowInputSource).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
      outputSourceConfig: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IdMappingWorkflowOutputSource).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      idMappingTechniques: IdMappingTechniques,
      incrementalRunConfig: Schema_optionalKey(
        optionalRestJsonMember(IdMappingIncrementalRunConfig),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ default: "" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_9,
          ),
        ),
      ),
    }),
);

export type UpdateIdMappingWorkflowInput =
  typeof UpdateIdMappingWorkflowInput.Type;

export const UpdateIdMappingWorkflowResponseContent =
  CreateIdMappingWorkflowResponseContent;

export type UpdateIdMappingWorkflowResponseContent =
  typeof UpdateIdMappingWorkflowResponseContent.Type;

export const CreateMatchingWorkflowInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workflowName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255)),
        ),
      ),
      inputSourceConfig: Schema_Array(InputSource).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
      outputSourceConfig: Schema_Array(OutputSource).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      resolutionTechniques: ResolutionTechniques,
      incrementalRunConfig: Schema_optionalKey(
        optionalRestJsonMember(IncrementalRunConfig),
      ),
      roleArn: Schema_String,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateMatchingWorkflowInput =
  typeof CreateMatchingWorkflowInput.Type;

export const CreateMatchingWorkflowResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
      workflowArn: Schema_String.check(schemaPattern_13),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255)),
        ),
      ),
      inputSourceConfig: Schema_Array(InputSource).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
      outputSourceConfig: Schema_Array(OutputSource).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      resolutionTechniques: ResolutionTechniques,
      incrementalRunConfig: Schema_optionalKey(
        optionalRestJsonMember(IncrementalRunConfig),
      ),
      roleArn: Schema_String,
    }),
  );

export type CreateMatchingWorkflowResponseContent =
  typeof CreateMatchingWorkflowResponseContent.Type;

export const GetMatchingWorkflowResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
      workflowArn: Schema_String.check(schemaPattern_13),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255)),
        ),
      ),
      inputSourceConfig: Schema_Array(InputSource).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
      outputSourceConfig: Schema_Array(OutputSource).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      resolutionTechniques: ResolutionTechniques,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      incrementalRunConfig: Schema_optionalKey(
        optionalRestJsonMember(IncrementalRunConfig),
      ),
      roleArn: Schema_String,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetMatchingWorkflowResponseContent =
  typeof GetMatchingWorkflowResponseContent.Type;

export const UpdateMatchingWorkflowInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workflowName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255)),
        ),
      ),
      inputSourceConfig: Schema_Array(InputSource).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
      outputSourceConfig: Schema_Array(OutputSource).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      resolutionTechniques: ResolutionTechniques,
      incrementalRunConfig: Schema_optionalKey(
        optionalRestJsonMember(IncrementalRunConfig),
      ),
      roleArn: Schema_String,
    }),
);

export type UpdateMatchingWorkflowInput =
  typeof UpdateMatchingWorkflowInput.Type;

export const UpdateMatchingWorkflowResponseContent =
  UpdateMatchingWorkflowInput;

export type UpdateMatchingWorkflowResponseContent =
  typeof UpdateMatchingWorkflowResponseContent.Type;

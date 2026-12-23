// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  isUnique,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(^[a-zA-Z0-9-]+$)|(^arn:aws:gameliftstreams:([^:\\n]*):([0-9]{12}):([^:\\n]*)$)$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:gameliftstreams:([^:\\n]*):([0-9]{12}):([^:\\n]*)$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9-_.!+@/][a-zA-Z0-9-_.!+@/ ]*$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^$|^s3:\\/\\/([a-zA-Z0-9][a-zA-Z0-9._-]{1,61}[a-zA-Z0-9])(\\/[a-zA-Z0-9._-]+)*\\/?$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws[a-zA-Z-]*:iam::\\d{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^s3:\\/\\/.*(\\/|\\.zip|\\.ZIP)$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-_a-zA-Z0-9/=+]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\/([0-9]|[1-2][0-9]|3[0-2])$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[_a-zA-Z][_a-zA-Z0-9]*$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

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

export const AssociateApplicationsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    ApplicationIdentifiers: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128), schemaPattern),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type AssociateApplicationsInput = typeof AssociateApplicationsInput.Type;

export const AssociateApplicationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      ApplicationArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(128),
              schemaPattern_2,
            ),
          ),
        ),
      ),
    }),
  );

export type AssociateApplicationsResponseContent =
  typeof AssociateApplicationsResponseContent.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const CreateStreamSessionAdminShellInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Identifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern,
      ),
      StreamSessionIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern,
      ),
    }),
  );

export type CreateStreamSessionAdminShellInput =
  typeof CreateStreamSessionAdminShellInput.Type;

export const CreateStreamSessionAdminShellResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SessionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      StreamUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      TokenValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
  );

export type CreateStreamSessionAdminShellResponseContent =
  typeof CreateStreamSessionAdminShellResponseContent.Type;

export const StreamSessionAccessNotReadyException = AccessDeniedException;

export type StreamSessionAccessNotReadyException =
  typeof StreamSessionAccessNotReadyException.Type;

export const CreateStreamSessionConnectionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      Identifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern,
      ),
      StreamSessionIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern,
      ),
      SignalRequest: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
      ),
    }),
  );

export type CreateStreamSessionConnectionInput =
  typeof CreateStreamSessionConnectionInput.Type;

export const CreateStreamSessionConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SignalResponse: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }),
  );

export type CreateStreamSessionConnectionResponseContent =
  typeof CreateStreamSessionConnectionResponseContent.Type;

export const DeleteApplicationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
  }),
);

export type DeleteApplicationInput = typeof DeleteApplicationInput.Type;

export const DeleteStreamGroupInput = DeleteApplicationInput;

export type DeleteStreamGroupInput = typeof DeleteStreamGroupInput.Type;

export const DisassociateApplicationsInput = AssociateApplicationsInput;

export type DisassociateApplicationsInput =
  typeof DisassociateApplicationsInput.Type;

export const DisassociateApplicationsResponseContent =
  AssociateApplicationsResponseContent;

export type DisassociateApplicationsResponseContent =
  typeof DisassociateApplicationsResponseContent.Type;

export const ExportStreamSessionFilesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Identifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern,
      ),
      StreamSessionIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern,
      ),
      OutputUri: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
        schemaPattern_8,
      ),
    }),
);

export type ExportStreamSessionFilesInput =
  typeof ExportStreamSessionFilesInput.Type;

export const GetApplicationInput = DeleteApplicationInput;

export type GetApplicationInput = typeof GetApplicationInput.Type;

export const GetStreamGroupInput = DeleteApplicationInput;

export type GetStreamGroupInput = typeof GetStreamGroupInput.Type;

export const GetStreamSessionInput = CreateStreamSessionAdminShellInput;

export type GetStreamSessionInput = typeof GetStreamSessionInput.Type;

export const GetStreamUrlInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    StreamUrlIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
  }),
);

export type GetStreamUrlInput = typeof GetStreamUrlInput.Type;

export const ListApplicationShaderCachesInput = DeleteApplicationInput;

export type ListApplicationShaderCachesInput =
  typeof ListApplicationShaderCachesInput.Type;

export const ListApplicationsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListApplicationsInput = typeof ListApplicationsInput.Type;

export const ListStreamGroupsInput = ListApplicationsInput;

export type ListStreamGroupsInput = typeof ListStreamGroupsInput.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RemoveStreamGroupLocationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Identifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern,
      ),
      Locations: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
);

export type RemoveStreamGroupLocationsInput =
  typeof RemoveStreamGroupLocationsInput.Type;

export const TerminateStreamSessionInput = CreateStreamSessionAdminShellInput;

export type TerminateStreamSessionInput =
  typeof TerminateStreamSessionInput.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateApplicationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(80),
          schemaPattern_3,
        ),
      ),
    ),
    ApplicationLogPaths: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    ApplicationLogOutputUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type UpdateApplicationInput = typeof UpdateApplicationInput.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const ApplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationStatus" }),
);

export type ApplicationStatus = typeof ApplicationStatus.Type;

export const ApplicationStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationStatusReason" }),
);

export type ApplicationStatusReason = typeof ApplicationStatusReason.Type;

export const StreamClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamClass" }),
);

export type StreamClass = typeof StreamClass.Type;

export const DefaultApplication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_6,
        ),
      ),
    ),
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "DefaultApplication" }),
);

export type DefaultApplication = typeof DefaultApplication.Type;

export const StreamGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamGroupStatus" }),
);

export type StreamGroupStatus = typeof StreamGroupStatus.Type;

export const StreamGroupStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamGroupStatusReason" }),
);

export type StreamGroupStatusReason = typeof StreamGroupStatusReason.Type;

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Protocol" }),
);

export type Protocol = typeof Protocol.Type;

export const EnvironmentVariables = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_11,
      ),
    ).annotate({
      identifier: "EnvironmentVariables",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EnvironmentVariables = typeof EnvironmentVariables.Type;

export const StreamUrlStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamUrlStatus" }),
);

export type StreamUrlStatus = typeof StreamUrlStatus.Type;

export const StreamUrlStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamUrlStatusReason" }),
);

export type StreamUrlStatusReason = typeof StreamUrlStatusReason.Type;

export const StreamSessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamSessionStatus" }),
);

export type StreamSessionStatus = typeof StreamSessionStatus.Type;

export const StreamSessionStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamSessionStatusReason" }),
);

export type StreamSessionStatusReason = typeof StreamSessionStatusReason.Type;

export const PerformanceStatsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SharedWithClient: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "PerformanceStatsConfiguration" }),
);

export type PerformanceStatsConfiguration =
  typeof PerformanceStatsConfiguration.Type;

export const ExportFilesStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportFilesStatus" }),
);

export type ExportFilesStatus = typeof ExportFilesStatus.Type;

export const RevocationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RevocationMode" }),
);

export type RevocationMode = typeof RevocationMode.Type;

export const VpcTransitConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcId: Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
    Ipv4CidrBlocks: Schema_Array(Schema_String.check(schemaPattern_10)).check(
      isMinLength(1),
      isMaxLength(5),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "VpcTransitConfiguration" }),
);

export type VpcTransitConfiguration = typeof VpcTransitConfiguration.Type;

export const StreamGroupLocationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamGroupLocationStatus" }),
);

export type StreamGroupLocationStatus = typeof StreamGroupLocationStatus.Type;

export const VpcTransitConfigurationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VpcId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
        ),
      ),
      Ipv4CidrBlocks: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_10)).check(
            isMinLength(1),
            isMaxLength(5),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      TransitGatewayId: optionalKey(optionalRestJsonMember(Schema_String)),
      TransitGatewayResourceShareArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "VpcTransitConfigurationResponse" }),
);

export type VpcTransitConfigurationResponse =
  typeof VpcTransitConfigurationResponse.Type;

export const RuntimeEnvironmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuntimeEnvironmentType" }),
);

export type RuntimeEnvironmentType = typeof RuntimeEnvironmentType.Type;

export const ReplicationStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReplicationStatusType" }),
);

export type ReplicationStatusType = typeof ReplicationStatusType.Type;

export const Resolution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Width: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(320).annotate({
        expected: "a value greater than or equal to 320",
      }),
      isLessThanOrEqualTo(4096).annotate({
        expected: "a value less than or equal to 4096",
      }),
    ),
    Height: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(320).annotate({
        expected: "a value greater than or equal to 320",
      }),
      isLessThanOrEqualTo(4096).annotate({
        expected: "a value less than or equal to 4096",
      }),
    ),
  }).annotate({ identifier: "Resolution" }),
);

export type Resolution = typeof Resolution.Type;

export const ShaderCacheStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ShaderCacheStatus" }),
);

export type ShaderCacheStatus = typeof ShaderCacheStatus.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    Tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const StreamGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_6,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(80),
          schemaPattern_3,
        ),
      ),
    ),
    DefaultApplication: optionalKey(optionalRestJsonMember(DefaultApplication)),
    StreamClass: optionalKey(optionalRestJsonMember(StreamClass)),
    Status: optionalKey(optionalRestJsonMember(StreamGroupStatus)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ExpiresAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "StreamGroupSummary" }),
);

export type StreamGroupSummary = typeof StreamGroupSummary.Type;

export const ListStreamUrlsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(optionalRestJsonMember(StreamUrlStatus)),
    StreamGroupIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListStreamUrlsInput = typeof ListStreamUrlsInput.Type;

export const StreamUrlSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    StreamUrlId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_6,
        ),
      ),
    ),
    StreamUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(2048),
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(StreamUrlStatus)),
    StatusReason: optionalKey(optionalRestJsonMember(StreamUrlStatusReason)),
    ExpiresAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UsageLimit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    RemainingUses: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    StreamGroupArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    ApplicationArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    SessionLengthSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(80),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "StreamUrlSummary" }),
);

export type StreamUrlSummary = typeof StreamUrlSummary.Type;

export const ListStreamSessionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(optionalRestJsonMember(StreamSessionStatus)),
    ExportFilesStatus: optionalKey(optionalRestJsonMember(ExportFilesStatus)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    Identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
  }),
);

export type ListStreamSessionsInput = typeof ListStreamSessionsInput.Type;

export const ListStreamSessionsByAccountInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(optionalRestJsonMember(StreamSessionStatus)),
      ExportFilesStatus: optionalKey(optionalRestJsonMember(ExportFilesStatus)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }),
  );

export type ListStreamSessionsByAccountInput =
  typeof ListStreamSessionsByAccountInput.Type;

export const ExportFilesMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(optionalRestJsonMember(ExportFilesStatus)),
    StatusReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    OutputUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_8,
        ),
      ),
    ),
  }).annotate({ identifier: "ExportFilesMetadata" }),
);

export type ExportFilesMetadata = typeof ExportFilesMetadata.Type;

export const RevokeStreamUrlInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    StreamUrlIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    RevocationMode: optionalKey(optionalRestJsonMember(RevocationMode)),
  }),
);

export type RevokeStreamUrlInput = typeof RevokeStreamUrlInput.Type;

export const LocationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocationName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(20),
      schemaPattern_6,
    ),
    AlwaysOnCapacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    OnDemandCapacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    TargetIdleCapacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    MaximumCapacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    VpcTransitConfiguration: optionalKey(
      optionalRestJsonMember(VpcTransitConfiguration),
    ),
  }).annotate({ identifier: "LocationConfiguration" }),
);

export type LocationConfiguration = typeof LocationConfiguration.Type;

export const LocationState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocationName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(20),
          schemaPattern_6,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(StreamGroupLocationStatus)),
    AlwaysOnCapacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    OnDemandCapacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    TargetIdleCapacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    MaximumCapacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    RequestedCapacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    AllocatedCapacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    IdleCapacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    InternalVpcIpv4CidrBlock: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    VpcTransitConfiguration: optionalKey(
      optionalRestJsonMember(VpcTransitConfigurationResponse),
    ),
  }).annotate({ identifier: "LocationState" }),
);

export type LocationState = typeof LocationState.Type;

export const RuntimeEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: RuntimeEnvironmentType,
    Version: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "RuntimeEnvironment" }),
);

export type RuntimeEnvironment = typeof RuntimeEnvironment.Type;

export const ReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Location: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(20),
          schemaPattern_6,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(ReplicationStatusType)),
  }).annotate({ identifier: "ReplicationStatus" }),
);

export type ReplicationStatus = typeof ReplicationStatus.Type;

export const DisplayConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Resolution: optionalKey(optionalRestJsonMember(Resolution)),
  }).annotate({ identifier: "DisplayConfiguration" }),
);

export type DisplayConfiguration = typeof DisplayConfiguration.Type;

export const ShaderCacheSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    ApplicationArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    Status: optionalKey(optionalRestJsonMember(ShaderCacheStatus)),
    LastUpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    StorageBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    AssociatedStreamGroups: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ShaderCacheSummary" }),
);

export type ShaderCacheSummary = typeof ShaderCacheSummary.Type;

export const ListStreamGroupsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(StreamGroupSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListStreamGroupsResponseContent =
  typeof ListStreamGroupsResponseContent.Type;

export const ListStreamUrlsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(StreamUrlSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListStreamUrlsResponseContent =
  typeof ListStreamUrlsResponseContent.Type;

export const StreamSessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    UserId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_9,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(StreamSessionStatus)),
    StatusReason: optionalKey(
      optionalRestJsonMember(StreamSessionStatusReason),
    ),
    Protocol: optionalKey(optionalRestJsonMember(Protocol)),
    LastUpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ApplicationArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    ExportFilesMetadata: optionalKey(
      optionalRestJsonMember(ExportFilesMetadata),
    ),
    Location: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(20),
          schemaPattern_6,
        ),
      ),
    ),
    RoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "StreamSessionSummary" }),
);

export type StreamSessionSummary = typeof StreamSessionSummary.Type;

export const AddStreamGroupLocationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Identifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern,
      ),
      LocationConfigurations: Schema_Array(LocationConfiguration).check(
        isMinLength(1),
        isMaxLength(100),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    }),
);

export type AddStreamGroupLocationsInput =
  typeof AddStreamGroupLocationsInput.Type;

export const CreateStreamGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(80),
      schemaPattern_3,
    ),
    StreamClass: StreamClass,
    DefaultApplicationIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    LocationConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(LocationConfiguration).check(
          isMinLength(1),
          isMaxLength(100),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Tags)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type CreateStreamGroupInput = typeof CreateStreamGroupInput.Type;

export const UpdateStreamGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    LocationConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(LocationConfiguration).check(
          isMinLength(1),
          isMaxLength(100),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(80),
          schemaPattern_3,
        ),
      ),
    ),
    DefaultApplicationIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type UpdateStreamGroupInput = typeof UpdateStreamGroupInput.Type;

export const AddStreamGroupLocationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Identifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern,
      ),
      Locations: Schema_Array(LocationState),
    }),
  );

export type AddStreamGroupLocationsResponseContent =
  typeof AddStreamGroupLocationsResponseContent.Type;

export const CreateStreamGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern,
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(80),
            schemaPattern_3,
          ),
        ),
      ),
      DefaultApplication: optionalKey(
        optionalRestJsonMember(DefaultApplication),
      ),
      LocationStates: optionalKey(
        optionalRestJsonMember(Schema_Array(LocationState)),
      ),
      StreamClass: optionalKey(optionalRestJsonMember(StreamClass)),
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(32),
            schemaPattern_6,
          ),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(StreamGroupStatus)),
      StatusReason: optionalKey(
        optionalRestJsonMember(StreamGroupStatusReason),
      ),
      LastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ExpiresAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AssociatedApplications: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(128),
              schemaPattern_2,
            ),
          ),
        ),
      ),
    }),
  );

export type CreateStreamGroupResponseContent =
  typeof CreateStreamGroupResponseContent.Type;

export const GetStreamGroupResponseContent = CreateStreamGroupResponseContent;

export type GetStreamGroupResponseContent =
  typeof GetStreamGroupResponseContent.Type;

export const UpdateStreamGroupResponseContent =
  CreateStreamGroupResponseContent;

export type UpdateStreamGroupResponseContent =
  typeof UpdateStreamGroupResponseContent.Type;

export const CreateApplicationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(80),
      schemaPattern_3,
    ),
    RuntimeEnvironment: RuntimeEnvironment,
    ExecutablePath: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ApplicationSourceUri: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
    ),
    ApplicationLogPaths: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    ApplicationLogOutputUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Tags)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type CreateApplicationInput = typeof CreateApplicationInput.Type;

export const ApplicationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_6,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(80),
          schemaPattern_3,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(ApplicationStatus)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RuntimeEnvironment: optionalKey(optionalRestJsonMember(RuntimeEnvironment)),
  }).annotate({ identifier: "ApplicationSummary" }),
);

export type ApplicationSummary = typeof ApplicationSummary.Type;

export const CreateApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern,
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(80),
            schemaPattern_3,
          ),
        ),
      ),
      RuntimeEnvironment: optionalKey(
        optionalRestJsonMember(RuntimeEnvironment),
      ),
      ExecutablePath: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      ApplicationLogPaths: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      ApplicationLogOutputUri: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_4,
          ),
        ),
      ),
      ApplicationSourceUri: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(32),
            schemaPattern_6,
          ),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(ApplicationStatus)),
      StatusReason: optionalKey(
        optionalRestJsonMember(ApplicationStatusReason),
      ),
      ReplicationStatuses: optionalKey(
        optionalRestJsonMember(Schema_Array(ReplicationStatus)),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AssociatedStreamGroups: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(128),
              schemaPattern_2,
            ),
          ),
        ),
      ),
    }),
  );

export type CreateApplicationResponseContent =
  typeof CreateApplicationResponseContent.Type;

export const GetApplicationResponseContent = CreateApplicationResponseContent;

export type GetApplicationResponseContent =
  typeof GetApplicationResponseContent.Type;

export const UpdateApplicationResponseContent =
  CreateApplicationResponseContent;

export type UpdateApplicationResponseContent =
  typeof UpdateApplicationResponseContent.Type;

export const CreateStreamUrlInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    ApplicationIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    Protocol: Protocol,
    UrlExpiresAfterMinutes: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    UsageLimit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(80),
          schemaPattern_3,
        ),
      ),
    ),
    Locations: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(20), schemaPattern_6),
    ).check(
      isMinLength(1),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    SessionLengthSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    AdditionalLaunchArgs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
    AdditionalEnvironmentVariables: optionalKey(
      optionalRestJsonMember(EnvironmentVariables),
    ),
    RoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    DisplayConfiguration: optionalKey(
      optionalRestJsonMember(DisplayConfiguration),
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type CreateStreamUrlInput = typeof CreateStreamUrlInput.Type;

export const CreateStreamUrlResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      StreamUrlId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(32),
            schemaPattern_6,
          ),
        ),
      ),
      StreamUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(2048),
          ),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(StreamUrlStatus)),
      StatusReason: optionalKey(optionalRestJsonMember(StreamUrlStatusReason)),
      ExpiresAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      UsageLimit: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      RemainingUses: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      StreamGroupArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      ApplicationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      Protocol: optionalKey(optionalRestJsonMember(Protocol)),
      Locations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(20),
              schemaPattern_6,
            ),
          ).check(
            isMinLength(1),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      SessionLengthSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(86400).annotate({
              expected: "a value less than or equal to 86400",
            }),
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(80),
            schemaPattern_3,
          ),
        ),
      ),
      AdditionalLaunchArgs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      AdditionalEnvironmentVariables: optionalKey(
        optionalRestJsonMember(EnvironmentVariables),
      ),
      RoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
      DisplayConfiguration: optionalKey(
        optionalRestJsonMember(DisplayConfiguration),
      ),
    }),
);

export type CreateStreamUrlResponseContent =
  typeof CreateStreamUrlResponseContent.Type;

export const GetStreamSessionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(80),
            schemaPattern_3,
          ),
        ),
      ),
      StreamGroupId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(32),
            schemaPattern_6,
          ),
        ),
      ),
      UserId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_9,
          ),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(StreamSessionStatus)),
      StatusReason: optionalKey(
        optionalRestJsonMember(StreamSessionStatusReason),
      ),
      Protocol: optionalKey(optionalRestJsonMember(Protocol)),
      Location: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(20),
            schemaPattern_6,
          ),
        ),
      ),
      SignalRequest: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      SignalResponse: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      ConnectionTimeoutSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(3600).annotate({
              expected: "a value less than or equal to 3600",
            }),
          ),
        ),
      ),
      SessionLengthSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(86400).annotate({
              expected: "a value less than or equal to 86400",
            }),
          ),
        ),
      ),
      AdditionalLaunchArgs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      AdditionalEnvironmentVariables: optionalKey(
        optionalRestJsonMember(EnvironmentVariables),
      ),
      PerformanceStatsConfiguration: optionalKey(
        optionalRestJsonMember(PerformanceStatsConfiguration),
      ),
      LogFileLocationUri: optionalKey(optionalRestJsonMember(Schema_String)),
      WebSdkProtocolUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      LastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ApplicationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      ExportFilesMetadata: optionalKey(
        optionalRestJsonMember(ExportFilesMetadata),
      ),
      RoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
      DisplayConfiguration: optionalKey(
        optionalRestJsonMember(DisplayConfiguration),
      ),
      ApplicationStartedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      StreamingStartedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      StreamingEndedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type GetStreamSessionResponseContent =
  typeof GetStreamSessionResponseContent.Type;

export const StartStreamSessionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(80),
          schemaPattern_3,
        ),
      ),
    ),
    Identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    Protocol: Protocol,
    SignalRequest: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
    ),
    ApplicationIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    UserId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_9,
        ),
      ),
    ),
    Locations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(20),
            schemaPattern_6,
          ),
        ).check(
          isMinLength(1),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    ConnectionTimeoutSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
    ),
    SessionLengthSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    AdditionalLaunchArgs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
    AdditionalEnvironmentVariables: optionalKey(
      optionalRestJsonMember(EnvironmentVariables),
    ),
    PerformanceStatsConfiguration: optionalKey(
      optionalRestJsonMember(PerformanceStatsConfiguration),
    ),
    RoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    DisplayConfiguration: optionalKey(
      optionalRestJsonMember(DisplayConfiguration),
    ),
  }),
);

export type StartStreamSessionInput = typeof StartStreamSessionInput.Type;

export const StartStreamSessionResponseContent =
  GetStreamSessionResponseContent;

export type StartStreamSessionResponseContent =
  typeof StartStreamSessionResponseContent.Type;

export const ListApplicationShaderCachesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ShaderCacheSummary).check(
            isMinLength(0),
            isMaxLength(1000),
          ),
        ),
      ),
    }),
  );

export type ListApplicationShaderCachesResponseContent =
  typeof ListApplicationShaderCachesResponseContent.Type;

export const GetStreamUrlResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      StreamUrlId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(32),
            schemaPattern_6,
          ),
        ),
      ),
      StreamUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(2048),
          ),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(StreamUrlStatus)),
      StatusReason: optionalKey(optionalRestJsonMember(StreamUrlStatusReason)),
      ExpiresAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      UsageLimit: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      RemainingUses: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      StreamGroupArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      ApplicationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      Protocol: optionalKey(optionalRestJsonMember(Protocol)),
      Locations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(20),
              schemaPattern_6,
            ),
          ).check(
            isMinLength(1),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      SessionLengthSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(86400).annotate({
              expected: "a value less than or equal to 86400",
            }),
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(80),
            schemaPattern_3,
          ),
        ),
      ),
      AdditionalLaunchArgs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      AdditionalEnvironmentVariables: optionalKey(
        optionalRestJsonMember(EnvironmentVariables),
      ),
      RoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
      DisplayConfiguration: optionalKey(
        optionalRestJsonMember(DisplayConfiguration),
      ),
      StreamSessions: optionalKey(
        optionalRestJsonMember(Schema_Array(StreamSessionSummary)),
      ),
    }),
);

export type GetStreamUrlResponseContent =
  typeof GetStreamUrlResponseContent.Type;

export const ListStreamSessionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(StreamSessionSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListStreamSessionsResponseContent =
  typeof ListStreamSessionsResponseContent.Type;

export const ListStreamSessionsByAccountResponseContent =
  ListStreamSessionsResponseContent;

export type ListStreamSessionsByAccountResponseContent =
  typeof ListStreamSessionsByAccountResponseContent.Type;

export const ListApplicationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(ApplicationSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListApplicationsResponseContent =
  typeof ListApplicationsResponseContent.Type;

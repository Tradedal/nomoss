// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-zA-Z-]*:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:network-connector:[a-zA-Z0-9-_]+(:[1-9][0-9]*)?)|[a-zA-Z0-9_-]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-zA-Z-]*:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:network-connector:[a-zA-Z0-9-_]+(:[1-9][0-9]*)?)$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-z0-9]([a-z0-9_.-]{0,126})?[a-z0-9]$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:runtime\\/[a-z0-9]([a-z0-9_.-]{0,126})?[a-z0-9](\\/(version|alias)\\/[^/]{1,128})?$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z-]*):lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:runtime\\/)?[a-z0-9]([a-z0-9_.-]{0,126})?[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9_]([A-Za-z0-9_.-]{0,126}[A-Za-z0-9_])?$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\p{C}]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{4}-\\d{2}-\\d{2}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[0-9a-z]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[0-9a-zA-Z]*$", "u")),
);

export const InvalidParameterValueException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Type: optionalKey(optionalRestJsonMember(Schema_String)),
      message: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const NetworkConnectorLimitExceededException =
  InvalidParameterValueException;

export type NetworkConnectorLimitExceededException =
  typeof NetworkConnectorLimitExceededException.Type;

export const ResourceConflictException = InvalidParameterValueException;

export type ResourceConflictException = typeof ResourceConflictException.Type;

export const ServiceException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(optionalRestJsonMember(Schema_String)),
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ServiceException = typeof ServiceException.Type;

export const ServiceQuotaExceededException = ServiceException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ResourceNotFoundException = ServiceException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const CreateRuntimeVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RuntimeName: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(2048),
        schemaPattern_6,
      ),
      ImageUri: Schema_String,
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
      ReleaseNotes: optionalKey(optionalRestJsonMember(Schema_String)),
      DryRun: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type CreateRuntimeVersionRequest =
  typeof CreateRuntimeVersionRequest.Type;

export const DeleteNetworkConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Identifier: Schema_String.check(isMinLength(1), isMaxCodePoints(140)),
    }),
);

export type DeleteNetworkConnectorRequest =
  typeof DeleteNetworkConnectorRequest.Type;

export const DeleteRuntimeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuntimeName: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    RecoveryWindowInDays: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
          isLessThanOrEqualTo(30).annotate({
            expected: "a value less than or equal to 30",
          }),
        ),
      ),
    ),
  }),
);

export type DeleteRuntimeRequest = typeof DeleteRuntimeRequest.Type;

export const DeleteRuntimeAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuntimeName: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    RecoveryWindowInDays: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
          isLessThanOrEqualTo(30).annotate({
            expected: "a value less than or equal to 30",
          }),
        ),
      ),
    ),
  }),
);

export type DeleteRuntimeAliasRequest = typeof DeleteRuntimeAliasRequest.Type;

export const DeleteRuntimeVersionRequest = DeleteRuntimeAliasRequest;

export type DeleteRuntimeVersionRequest =
  typeof DeleteRuntimeVersionRequest.Type;

export const GetNetworkConnectorRequest = DeleteNetworkConnectorRequest;

export type GetNetworkConnectorRequest = typeof GetNetworkConnectorRequest.Type;

export const GetRuntimeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuntimeName: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2048),
      schemaPattern_6,
    ),
  }),
);

export type GetRuntimeRequest = typeof GetRuntimeRequest.Type;

export const GetRuntimeAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuntimeName: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
  }),
);

export type GetRuntimeAliasRequest = typeof GetRuntimeAliasRequest.Type;

export const GetRuntimeVersionRequest = GetRuntimeAliasRequest;

export type GetRuntimeVersionRequest = typeof GetRuntimeVersionRequest.Type;

export const ListRuntimeAliasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuntimeName: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2048),
      schemaPattern_6,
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

export type ListRuntimeAliasesRequest = typeof ListRuntimeAliasesRequest.Type;

export const ListRuntimeVersionsRequest = ListRuntimeAliasesRequest;

export type ListRuntimeVersionsRequest = typeof ListRuntimeVersionsRequest.Type;

export const ListRuntimesRequest = /* @__PURE__ */ initializeSchema(() =>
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

export type ListRuntimesRequest = typeof ListRuntimesRequest.Type;

export const RestoreRuntimeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuntimeName: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    RuntimeVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
    RuntimeAlias: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type RestoreRuntimeRequest = typeof RestoreRuntimeRequest.Type;

export const UpdateRuntimeVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RuntimeName: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(2048),
        schemaPattern_6,
      ),
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
      ReleaseNotes: Schema_String,
    }),
);

export type UpdateRuntimeVersionRequest =
  typeof UpdateRuntimeVersionRequest.Type;

export const NetworkConnectorTags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_9,
    ),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_9,
      ),
    ).annotate({
      identifier: "NetworkConnectorTags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type NetworkConnectorTags = typeof NetworkConnectorTags.Type;

export const NetworkConnectorState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkConnectorState" }),
);

export type NetworkConnectorState = typeof NetworkConnectorState.Type;

export const ThrottleReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThrottleReason" }),
);

export type ThrottleReason = typeof ThrottleReason.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const RuntimeAliasState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuntimeAliasState" }),
);

export type RuntimeAliasState = typeof RuntimeAliasState.Type;

export const RuntimeVersionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuntimeVersionState" }),
);

export type RuntimeVersionState = typeof RuntimeVersionState.Type;

export const Platform = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Architecture: Schema_String,
    Os: Schema_String,
    Digest: Schema_String,
  }).annotate({ identifier: "Platform" }),
);

export type Platform = typeof Platform.Type;

export const NetworkConnectorStateReasonCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "NetworkConnectorStateReasonCode" }),
);

export type NetworkConnectorStateReasonCode =
  typeof NetworkConnectorStateReasonCode.Type;

export const NetworkConnectorLastUpdateStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "NetworkConnectorLastUpdateStatus" }),
  );

export type NetworkConnectorLastUpdateStatus =
  typeof NetworkConnectorLastUpdateStatus.Type;

export const NetworkConnectorLastUpdateStatusReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "NetworkConnectorLastUpdateStatusReasonCode",
    }),
  );

export type NetworkConnectorLastUpdateStatusReasonCode =
  typeof NetworkConnectorLastUpdateStatusReasonCode.Type;

export const RuntimeState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuntimeState" }),
);

export type RuntimeState = typeof RuntimeState.Type;

export const RuntimeReleaseState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuntimeReleaseState" }),
);

export type RuntimeReleaseState = typeof RuntimeReleaseState.Type;

export const IntegrationModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntegrationModel" }),
);

export type IntegrationModel = typeof IntegrationModel.Type;

export const RuntimeArchitecture = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuntimeArchitecture" }),
);

export type RuntimeArchitecture = typeof RuntimeArchitecture.Type;

export const CompatibilityPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CompatibilityPolicy" }),
);

export type CompatibilityPolicy = typeof CompatibilityPolicy.Type;

export const NetworkConnectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkConnectorType" }),
);

export type NetworkConnectorType = typeof NetworkConnectorType.Type;

export const NetworkProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkProtocol" }),
);

export type NetworkProtocol = typeof NetworkProtocol.Type;

export const ComputeResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComputeResourceType" }),
);

export type ComputeResourceType = typeof ComputeResourceType.Type;

export const ElasticIpType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ElasticIpType" }),
);

export type ElasticIpType = typeof ElasticIpType.Type;

export const ListNetworkConnectorVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Identifier: Schema_String.check(isMinLength(1), isMaxCodePoints(140)),
      State: optionalKey(optionalRestJsonMember(NetworkConnectorState)),
      Marker: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxItems: optionalKey(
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

export type ListNetworkConnectorVersionsRequest =
  typeof ListNetworkConnectorVersionsRequest.Type;

export const ListNetworkConnectorsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      State: optionalKey(optionalRestJsonMember(NetworkConnectorState)),
      Marker: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxItems: optionalKey(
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

export type ListNetworkConnectorsRequest =
  typeof ListNetworkConnectorsRequest.Type;

export const TooManyRequestsException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    retryAfterSeconds: optionalKey(optionalRestJsonMember(Schema_String)),
    Type: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: optionalKey(optionalRestJsonMember(ThrottleReason)),
  }),
);

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const NetworkConnectorVersionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_3,
      ),
      VersionArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_3,
      ),
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern,
      ),
      Id: Schema_String.check(isMinLength(1), isMaxCodePoints(140)),
      Version: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      State: NetworkConnectorState,
      StateReason: optionalKey(optionalRestJsonMember(Schema_String)),
      StateReasonCode: optionalKey(
        optionalRestJsonMember(NetworkConnectorStateReasonCode),
      ),
      LastModified: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "NetworkConnectorVersionSummary" }),
);

export type NetworkConnectorVersionSummary =
  typeof NetworkConnectorVersionSummary.Type;

export const RestoreRuntimeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RuntimeName: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(2048),
        schemaPattern_6,
      ),
      RuntimeVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_7,
          ),
        ),
      ),
      RuntimeAlias: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_7,
          ),
        ),
      ),
      Arn: Schema_String.check(
        isMinCodePoints(48),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      State: RuntimeState,
      LastModified: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }),
);

export type RestoreRuntimeResponseContent =
  typeof RestoreRuntimeResponseContent.Type;

export const RuntimeReleaseLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReleaseState: optionalKey(optionalRestJsonMember(RuntimeReleaseState)),
    DeprecationDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(10),
          schemaPattern_10,
        ),
      ),
    ),
    FunctionCreateBlockDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(10),
          schemaPattern_10,
        ),
      ),
    ),
    FunctionUpdateBlockDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(10),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "RuntimeReleaseLifecycle" }),
);

export type RuntimeReleaseLifecycle = typeof RuntimeReleaseLifecycle.Type;

export const Compatibility = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IntegrationModels: optionalKey(
      optionalRestJsonMember(Schema_Array(IntegrationModel)),
    ),
    Architectures: optionalKey(
      optionalRestJsonMember(Schema_Array(RuntimeArchitecture)),
    ),
    ManagedInstances: optionalKey(optionalRestJsonMember(CompatibilityPolicy)),
  }).annotate({ identifier: "Compatibility" }),
);

export type Compatibility = typeof Compatibility.Type;

export const NetworkConnectorSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(140),
      schemaPattern_3,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(140),
      schemaPattern,
    ),
    Id: Schema_String.check(isMinLength(1), isMaxCodePoints(140)),
    Type: NetworkConnectorType,
    State: optionalKey(optionalRestJsonMember(NetworkConnectorState)),
    LastModified: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    LatestVersionArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(140),
          schemaPattern_3,
        ),
      ),
    ),
    LatestVersion: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "NetworkConnectorSummary" }),
);

export type NetworkConnectorSummary = typeof NetworkConnectorSummary.Type;

export const ElasticIpConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: ElasticIpType,
  }).annotate({ identifier: "ElasticIpConfiguration" }),
);

export type ElasticIpConfiguration = typeof ElasticIpConfiguration.Type;

export const ListNetworkConnectorVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkConnectorVersions: Schema_Array(
        NetworkConnectorVersionSummary,
      ).check(isMinLength(0), isMaxLength(100)),
      NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListNetworkConnectorVersionsResponseContent =
  typeof ListNetworkConnectorVersionsResponseContent.Type;

export const CreateRuntimeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(128),
      schemaPattern_4,
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    LicenseInfo: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    ReleaseLifecycle: optionalKey(
      optionalRestJsonMember(RuntimeReleaseLifecycle),
    ),
  }),
);

export type CreateRuntimeRequest = typeof CreateRuntimeRequest.Type;

export const CreateRuntimeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: Schema_String.check(
        isMinCodePoints(48),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      Name: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      LicenseInfo: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      ReleaseLifecycle: optionalKey(
        optionalRestJsonMember(RuntimeReleaseLifecycle),
      ),
      Created: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      LastModified: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }),
);

export type CreateRuntimeResponseContent =
  typeof CreateRuntimeResponseContent.Type;

export const CreateRuntimeAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuntimeName: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    RuntimeVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_8,
        ),
      ),
    ),
    ReleaseLifecycle: optionalKey(
      optionalRestJsonMember(RuntimeReleaseLifecycle),
    ),
  }),
);

export type CreateRuntimeAliasRequest = typeof CreateRuntimeAliasRequest.Type;

export const CreateRuntimeAliasResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
      Arn: Schema_String.check(
        isMinCodePoints(48),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      RuntimeVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
      RuntimeVersionArn: Schema_String.check(
        isMinCodePoints(48),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      State: RuntimeAliasState,
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_8,
          ),
        ),
      ),
      ReleaseLifecycle: optionalKey(
        optionalRestJsonMember(RuntimeReleaseLifecycle),
      ),
      Created: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      LastModified: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }),
  );

export type CreateRuntimeAliasResponseContent =
  typeof CreateRuntimeAliasResponseContent.Type;

export const GetRuntimeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(
      isMinCodePoints(48),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    Name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(128),
      schemaPattern_4,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    LicenseInfo: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    ReleaseLifecycle: optionalKey(
      optionalRestJsonMember(RuntimeReleaseLifecycle),
    ),
    State: optionalKey(optionalRestJsonMember(RuntimeState)),
    PendingDeletionAt: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    Created: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    LastModified: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetRuntimeResponseContent = typeof GetRuntimeResponseContent.Type;

export const UpdateRuntimeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuntimeName: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    LicenseInfo: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    ReleaseLifecycle: optionalKey(
      optionalRestJsonMember(RuntimeReleaseLifecycle),
    ),
  }),
);

export type UpdateRuntimeRequest = typeof UpdateRuntimeRequest.Type;

export const UpdateRuntimeResponseContent = CreateRuntimeResponseContent;

export type UpdateRuntimeResponseContent =
  typeof UpdateRuntimeResponseContent.Type;

export const UpdateRuntimeAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuntimeName: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    RuntimeVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_8,
        ),
      ),
    ),
    ReleaseLifecycle: optionalKey(
      optionalRestJsonMember(RuntimeReleaseLifecycle),
    ),
  }),
);

export type UpdateRuntimeAliasRequest = typeof UpdateRuntimeAliasRequest.Type;

export const RuntimeInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(
      isMinCodePoints(48),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    Name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(128),
      schemaPattern_4,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    LicenseInfo: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    ReleaseLifecycle: optionalKey(
      optionalRestJsonMember(RuntimeReleaseLifecycle),
    ),
    State: optionalKey(optionalRestJsonMember(RuntimeState)),
    PendingDeletionAt: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    Created: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    LastModified: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }).annotate({ identifier: "RuntimeInfo" }),
);

export type RuntimeInfo = typeof RuntimeInfo.Type;

export const CreateRuntimeVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
      Arn: Schema_String.check(
        isMinCodePoints(48),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      ResolvedUri: Schema_String,
      State: RuntimeVersionState,
      ReleaseNotes: optionalKey(optionalRestJsonMember(Schema_String)),
      Platforms: optionalKey(optionalRestJsonMember(Schema_Array(Platform))),
      Compatibility: optionalKey(optionalRestJsonMember(Compatibility)),
      Created: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      LastModified: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }),
  );

export type CreateRuntimeVersionResponseContent =
  typeof CreateRuntimeVersionResponseContent.Type;

export const GetRuntimeAliasResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
      Arn: Schema_String.check(
        isMinCodePoints(48),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      RuntimeVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
      RuntimeVersionArn: Schema_String.check(
        isMinCodePoints(48),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      State: RuntimeAliasState,
      PendingDeletionAt: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_8,
          ),
        ),
      ),
      Compatibility: optionalKey(optionalRestJsonMember(Compatibility)),
      ReleaseLifecycle: optionalKey(
        optionalRestJsonMember(RuntimeReleaseLifecycle),
      ),
      Created: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      LastModified: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }),
);

export type GetRuntimeAliasResponseContent =
  typeof GetRuntimeAliasResponseContent.Type;

export const GetRuntimeVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
      Arn: Schema_String.check(
        isMinCodePoints(48),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      ResolvedUri: Schema_String,
      State: RuntimeVersionState,
      PendingDeletionAt: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      ReleaseNotes: optionalKey(optionalRestJsonMember(Schema_String)),
      Platforms: optionalKey(optionalRestJsonMember(Schema_Array(Platform))),
      Compatibility: optionalKey(optionalRestJsonMember(Compatibility)),
      Created: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      LastModified: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }),
  );

export type GetRuntimeVersionResponseContent =
  typeof GetRuntimeVersionResponseContent.Type;

export const UpdateRuntimeAliasResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RuntimeName: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(2048),
        schemaPattern_6,
      ),
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
      Arn: Schema_String.check(
        isMinCodePoints(48),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      RuntimeVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
      RuntimeVersionArn: Schema_String.check(
        isMinCodePoints(48),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      State: RuntimeAliasState,
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_8,
          ),
        ),
      ),
      Compatibility: optionalKey(optionalRestJsonMember(Compatibility)),
      ReleaseLifecycle: optionalKey(
        optionalRestJsonMember(RuntimeReleaseLifecycle),
      ),
      Created: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      LastModified: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }),
  );

export type UpdateRuntimeAliasResponseContent =
  typeof UpdateRuntimeAliasResponseContent.Type;

export const UpdateRuntimeVersionResponseContent =
  CreateRuntimeVersionResponseContent;

export type UpdateRuntimeVersionResponseContent =
  typeof UpdateRuntimeVersionResponseContent.Type;

export const RuntimeAliasInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    Arn: Schema_String.check(
      isMinCodePoints(48),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    RuntimeVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    RuntimeVersionArn: Schema_String.check(
      isMinCodePoints(48),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    State: RuntimeAliasState,
    PendingDeletionAt: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_8,
        ),
      ),
    ),
    Compatibility: optionalKey(optionalRestJsonMember(Compatibility)),
    ReleaseLifecycle: optionalKey(
      optionalRestJsonMember(RuntimeReleaseLifecycle),
    ),
    Created: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    LastModified: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }).annotate({ identifier: "RuntimeAliasInfo" }),
);

export type RuntimeAliasInfo = typeof RuntimeAliasInfo.Type;

export const RuntimeVersionInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    Arn: Schema_String.check(
      isMinCodePoints(48),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    ResolvedUri: Schema_String,
    State: RuntimeVersionState,
    PendingDeletionAt: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    ReleaseNotes: optionalKey(optionalRestJsonMember(Schema_String)),
    Compatibility: optionalKey(optionalRestJsonMember(Compatibility)),
    Created: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    LastModified: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }).annotate({ identifier: "RuntimeVersionInfo" }),
);

export type RuntimeVersionInfo = typeof RuntimeVersionInfo.Type;

export const ListNetworkConnectorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkConnectors: Schema_Array(NetworkConnectorSummary).check(
        isMinLength(0),
        isMaxLength(50),
      ),
      NextMarker: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListNetworkConnectorsResponseContent =
  typeof ListNetworkConnectorsResponseContent.Type;

export const NetworkConnectorVpcEgressConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SubnetIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(1024),
              schemaPattern_11,
            ),
          ).check(isMinLength(1), isMaxLength(16)),
        ),
      ),
      SecurityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(1024),
              schemaPattern_12,
            ),
          ).check(isMinLength(0), isMaxLength(16)),
        ),
      ),
      NetworkProtocol: optionalKey(optionalRestJsonMember(NetworkProtocol)),
      AssociatedComputeResourceTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ComputeResourceType).check(
            isMinLength(1),
            isMaxLength(1),
          ),
        ),
      ),
      ElasticIpConfiguration: optionalKey(
        optionalRestJsonMember(ElasticIpConfiguration),
      ),
    }).annotate({ identifier: "NetworkConnectorVpcEgressConfiguration" }),
  );

export type NetworkConnectorVpcEgressConfiguration =
  typeof NetworkConnectorVpcEgressConfiguration.Type;

export const ListRuntimesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Items: Schema_Array(RuntimeInfo),
    }),
);

export type ListRuntimesResponseContent =
  typeof ListRuntimesResponseContent.Type;

export const ListRuntimeAliasesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: Schema_Array(RuntimeAliasInfo),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRuntimeAliasesResponseContent =
  typeof ListRuntimeAliasesResponseContent.Type;

export const ListRuntimeVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: Schema_Array(RuntimeVersionInfo),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRuntimeVersionsResponseContent =
  typeof ListRuntimeVersionsResponseContent.Type;

export const NetworkConnectorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          VpcEgressConfiguration: NetworkConnectorVpcEgressConfiguration,
        }).annotate({ title: "VpcEgressConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "NetworkConnectorConfiguration" }),
);

export type NetworkConnectorConfiguration =
  typeof NetworkConnectorConfiguration.Type;

export const CreateNetworkConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern,
      ),
      Configuration: NetworkConnectorConfiguration,
      OperatorRole: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_2,
          ),
        ),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(NetworkConnectorTags)),
    }),
);

export type CreateNetworkConnectorRequest =
  typeof CreateNetworkConnectorRequest.Type;

export const CreateNetworkConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_3,
      ),
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern,
      ),
      Id: Schema_String.check(isMinLength(1), isMaxCodePoints(140)),
      VersionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(140),
            schemaPattern_3,
          ),
        ),
      ),
      Version: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      Configuration: optionalKey(
        optionalRestJsonMember(NetworkConnectorConfiguration),
      ),
      OperatorRole: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_2,
          ),
        ),
      ),
      State: optionalKey(optionalRestJsonMember(NetworkConnectorState)),
    }),
  );

export type CreateNetworkConnectorResponseContent =
  typeof CreateNetworkConnectorResponseContent.Type;

export const DeleteNetworkConnectorResponseContent =
  CreateNetworkConnectorResponseContent;

export type DeleteNetworkConnectorResponseContent =
  typeof DeleteNetworkConnectorResponseContent.Type;

export const GetNetworkConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_3,
      ),
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern,
      ),
      Id: Schema_String.check(isMinLength(1), isMaxCodePoints(140)),
      VersionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(140),
            schemaPattern_3,
          ),
        ),
      ),
      Version: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      LatestVersionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(140),
            schemaPattern_3,
          ),
        ),
      ),
      LatestVersion: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      Configuration: optionalKey(
        optionalRestJsonMember(NetworkConnectorConfiguration),
      ),
      OperatorRole: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_2,
          ),
        ),
      ),
      State: optionalKey(optionalRestJsonMember(NetworkConnectorState)),
      StateReason: optionalKey(optionalRestJsonMember(Schema_String)),
      StateReasonCode: optionalKey(
        optionalRestJsonMember(NetworkConnectorStateReasonCode),
      ),
      LastUpdateStatus: optionalKey(
        optionalRestJsonMember(NetworkConnectorLastUpdateStatus),
      ),
      LastUpdateStatusReason: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      LastUpdateStatusReasonCode: optionalKey(
        optionalRestJsonMember(NetworkConnectorLastUpdateStatusReasonCode),
      ),
      LastModified: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetNetworkConnectorResponseContent =
  typeof GetNetworkConnectorResponseContent.Type;

export const UpdateNetworkConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Identifier: Schema_String.check(isMinLength(1), isMaxCodePoints(140)),
      Configuration: optionalKey(
        optionalRestJsonMember(NetworkConnectorConfiguration),
      ),
      OperatorRole: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_2,
          ),
        ),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
    }),
);

export type UpdateNetworkConnectorRequest =
  typeof UpdateNetworkConnectorRequest.Type;

export const UpdateNetworkConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_3,
      ),
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern,
      ),
      Id: Schema_String.check(isMinLength(1), isMaxCodePoints(140)),
      VersionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(140),
            schemaPattern_3,
          ),
        ),
      ),
      Version: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      OperatorRole: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000),
            schemaPattern_2,
          ),
        ),
      ),
      Configuration: optionalKey(
        optionalRestJsonMember(NetworkConnectorConfiguration),
      ),
      State: optionalKey(optionalRestJsonMember(NetworkConnectorState)),
      LastUpdateStatus: optionalKey(
        optionalRestJsonMember(NetworkConnectorLastUpdateStatus),
      ),
      LastUpdateStatusReason: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      LastModified: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type UpdateNetworkConnectorResponseContent =
  typeof UpdateNetworkConnectorResponseContent.Type;

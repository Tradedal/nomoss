// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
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
  isUnique as Schema_isUnique,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([a-z]{2,}-){2,}[0-9]$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([a-z0-9-]+\\.)+[a-z]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-z-]*):kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[^:]+:lambda:[^:]+:\\d{12}:web-function\\/[^/]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-f-]{36}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-f0-9-]{36}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _\\.:/=+\\-@]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _\\.:/=+\\-@]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-z-]*):iam::[0-9]{12}:role\\/[a-zA-Z0-9+=,.@_/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-z-]*):lambda:[a-z0-9-]+:[0-9]{12}:network-connector:[a-zA-Z0-9_-]+:[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z][a-z0-9]*(\\.[a-z0-9]+)*$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z]([a-zA-Z0-9_])*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([a-z0-9][a-z0-9\\.\\-]{1,61}[a-z0-9])$", "u"),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\.\\-_/#]+$", "u")),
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
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
      revisionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DeleteWebFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    functionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }),
);

export type DeleteWebFunctionRequest = typeof DeleteWebFunctionRequest.Type;

export const DeleteWebFunctionEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      functionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      endpointName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
    }),
  );

export type DeleteWebFunctionEndpointRequest =
  typeof DeleteWebFunctionEndpointRequest.Type;

export const DeleteWebFunctionRevisionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      functionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      revisionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
    }),
  );

export type DeleteWebFunctionRevisionRequest =
  typeof DeleteWebFunctionRevisionRequest.Type;

export const GetResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
  }),
);

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Policy: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(20480),
      ),
      RevisionId: Schema_String.check(schemaPattern_5),
    }),
  );

export type GetResourcePolicyResponseContent =
  typeof GetResourcePolicyResponseContent.Type;

export const GetWebAccountSettingsRequest = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Schema_Never),
);

export type GetWebAccountSettingsRequest =
  typeof GetWebAccountSettingsRequest.Type;

export const GetWebFunctionRequest = DeleteWebFunctionRequest;

export type GetWebFunctionRequest = typeof GetWebFunctionRequest.Type;

export const GetWebFunctionEndpointRequest = DeleteWebFunctionEndpointRequest;

export type GetWebFunctionEndpointRequest =
  typeof GetWebFunctionEndpointRequest.Type;

export const GetWebFunctionRevisionRequest = DeleteWebFunctionRevisionRequest;

export type GetWebFunctionRevisionRequest =
  typeof GetWebFunctionRevisionRequest.Type;

export const ListTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resource: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
  }),
);

export type ListTagsRequest = typeof ListTagsRequest.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
    Policy: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20480),
    ),
    RevisionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const PutResourcePolicyResponseContent =
  GetResourcePolicyResponseContent;

export type PutResourcePolicyResponseContent =
  typeof PutResourcePolicyResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resource: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_8,
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const FunctionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FunctionState" }),
);

export type FunctionState = typeof FunctionState.Type;

export const EndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointType" }),
);

export type EndpointType = typeof EndpointType.Type;

export const AuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthType" }),
);

export type AuthType = typeof AuthType.Type;

export const AutoDeploymentMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoDeploymentMode" }),
);

export type AutoDeploymentMode = typeof AutoDeploymentMode.Type;

export const RevisionWeight = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    revisionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    weight: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "RevisionWeight" }),
);

export type RevisionWeight = typeof RevisionWeight.Type;

export const ScalingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxEnvironments: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ScalingConfig" }),
);

export type ScalingConfig = typeof ScalingConfig.Type;

export const ThrottleConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rateLimit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ThrottleConfig" }),
);

export type ThrottleConfig = typeof ThrottleConfig.Type;

export const EndpointState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointState" }),
);

export type EndpointState = typeof EndpointState.Type;

export const EndpointUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointUpdateStatus" }),
);

export type EndpointUpdateStatus = typeof EndpointUpdateStatus.Type;

export const RevisionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RevisionState" }),
);

export type RevisionState = typeof RevisionState.Type;

export const RevisionError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    errorCode: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    errorMessage: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "RevisionError" }),
);

export type RevisionError = typeof RevisionError.Type;

export const AccountQuotas = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxTotalArmVCpus: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    maxTotalRateLimit: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    maxRevisionsPerFunction: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    maxEndpointsPerFunction: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "AccountQuotas" }),
);

export type AccountQuotas = typeof AccountQuotas.Type;

export const AccountUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    functionCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "AccountUsage" }),
);

export type AccountUsage = typeof AccountUsage.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_11,
    ),
    values: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_12,
      ),
    ).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const RuntimeConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    runtime: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(30),
      schemaPattern_13,
    ),
  }).annotate({ identifier: "RuntimeConfig" }),
);

export type RuntimeConfig = typeof RuntimeConfig.Type;

export const EnvironmentVariables = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(Schema_isMinLength(1)))
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_14),
      ).annotate({
        identifier: "EnvironmentVariables",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type EnvironmentVariables = typeof EnvironmentVariables.Type;

export const S3Object = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_15,
    ),
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    versionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "S3Object" }),
);

export type S3Object = typeof S3Object.Type;

export const ApplicationLogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationLogLevel" }),
);

export type ApplicationLogLevel = typeof ApplicationLogLevel.Type;

export const SystemLogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SystemLogLevel" }),
);

export type SystemLogLevel = typeof SystemLogLevel.Type;

export const ListTagsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type ListTagsResponseContent = typeof ListTagsResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resource: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
    Tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const GetWebFunctionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      functionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      functionArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      state: FunctionState,
      stateReason: Schema_String,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type GetWebFunctionResponseContent =
  typeof GetWebFunctionResponseContent.Type;

export const FunctionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    functionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    functionArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    state: FunctionState,
    stateReason: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "FunctionSummary" }),
);

export type FunctionSummary = typeof FunctionSummary.Type;

export const CreateWebFunctionEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      functionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      endpointName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      endpointType: EndpointType,
      authType: AuthType,
      autoDeploymentMode: Schema_optionalKey(
        optionalRestJsonMember(AutoDeploymentMode),
      ),
      revisionWeights: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RevisionWeight).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(2),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      regions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(50),
              schemaPattern,
            ),
          ).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      scalingConfig: Schema_optionalKey(optionalRestJsonMember(ScalingConfig)),
      throttleConfig: Schema_optionalKey(
        optionalRestJsonMember(ThrottleConfig),
      ),
    }),
  );

export type CreateWebFunctionEndpointRequest =
  typeof CreateWebFunctionEndpointRequest.Type;

export const UpdateWebFunctionEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      functionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      endpointName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      authType: Schema_optionalKey(optionalRestJsonMember(AuthType)),
      autoDeploymentMode: Schema_optionalKey(
        optionalRestJsonMember(AutoDeploymentMode),
      ),
      revisionWeights: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RevisionWeight).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(2),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      scalingConfig: Schema_optionalKey(optionalRestJsonMember(ScalingConfig)),
      throttleConfig: Schema_optionalKey(
        optionalRestJsonMember(ThrottleConfig),
      ),
    }),
  );

export type UpdateWebFunctionEndpointRequest =
  typeof UpdateWebFunctionEndpointRequest.Type;

export const EndpointConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    endpointName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    endpointType: EndpointType,
    authType: AuthType,
    autoDeploymentMode: Schema_optionalKey(
      optionalRestJsonMember(AutoDeploymentMode),
    ),
    regions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern,
          ),
        ).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    scalingConfig: Schema_optionalKey(optionalRestJsonMember(ScalingConfig)),
    throttleConfig: Schema_optionalKey(optionalRestJsonMember(ThrottleConfig)),
  }).annotate({ identifier: "EndpointConfig" }),
);

export type EndpointConfig = typeof EndpointConfig.Type;

export const FunctionEndpointSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    endpointArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    endpointName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    endpointType: EndpointType,
    domainName: Schema_String.check(
      Schema_isMinCodePoints(4),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    authType: AuthType,
    autoDeploymentMode: AutoDeploymentMode,
    revisionWeights: Schema_Array(RevisionWeight).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    regions: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
    ).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    scalingConfig: Schema_optionalKey(optionalRestJsonMember(ScalingConfig)),
    throttleConfig: Schema_optionalKey(optionalRestJsonMember(ThrottleConfig)),
    state: EndpointState,
    stateReason: Schema_String,
    updateStatus: Schema_optionalKey(
      optionalRestJsonMember(EndpointUpdateStatus),
    ),
    updateStatusReason: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "FunctionEndpointSummary" }),
);

export type FunctionEndpointSummary = typeof FunctionEndpointSummary.Type;

export const RegionalEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(4),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    authType: AuthType,
    revisionWeights: Schema_Array(RevisionWeight).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    scalingConfig: Schema_optionalKey(optionalRestJsonMember(ScalingConfig)),
    throttleConfig: Schema_optionalKey(optionalRestJsonMember(ThrottleConfig)),
    state: EndpointState,
    stateReason: Schema_String,
    updateStatus: Schema_optionalKey(
      optionalRestJsonMember(EndpointUpdateStatus),
    ),
    updateStatusReason: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "RegionalEndpoint" }),
);

export type RegionalEndpoint = typeof RegionalEndpoint.Type;

export const FunctionRevisionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    revisionArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    revisionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    state: RevisionState,
    stateReason: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "FunctionRevisionSummary" }),
);

export type FunctionRevisionSummary = typeof FunctionRevisionSummary.Type;

export const GetWebAccountSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountQuotas: AccountQuotas,
      accountUsage: AccountUsage,
    }),
  );

export type GetWebAccountSettingsResponseContent =
  typeof GetWebAccountSettingsResponseContent.Type;

export const ListWebFunctionEndpointsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      functionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Filter).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 50 }).check(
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
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
    }),
);

export type ListWebFunctionEndpointsRequest =
  typeof ListWebFunctionEndpointsRequest.Type;

export const ListWebFunctionRevisionsRequest = ListWebFunctionEndpointsRequest;

export type ListWebFunctionRevisionsRequest =
  typeof ListWebFunctionRevisionsRequest.Type;

export const ListWebFunctionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Filter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 50 }).check(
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
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
  }),
);

export type ListWebFunctionsRequest = typeof ListWebFunctionsRequest.Type;

export const CodeConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Object: S3Object,
  }).annotate({ identifier: "CodeConfig" }),
);

export type CodeConfig = typeof CodeConfig.Type;

export const LoggingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logGroup: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
          schemaPattern_16,
        ),
      ),
    ),
    applicationLogLevel: Schema_optionalKey(
      optionalRestJsonMember(ApplicationLogLevel),
    ),
    systemLogLevel: Schema_optionalKey(optionalRestJsonMember(SystemLogLevel)),
  }).annotate({ identifier: "LoggingConfig" }),
);

export type LoggingConfig = typeof LoggingConfig.Type;

export const ListWebFunctionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      functions: Schema_Array(FunctionSummary).check(
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
    }),
);

export type ListWebFunctionsResponseContent =
  typeof ListWebFunctionsResponseContent.Type;

export const ListWebFunctionEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      endpoints: Schema_Array(FunctionEndpointSummary).check(
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
    }),
  );

export type ListWebFunctionEndpointsResponseContent =
  typeof ListWebFunctionEndpointsResponseContent.Type;

export const RegionalEndpoints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RegionalEndpoint).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
    ).annotate({
      identifier: "RegionalEndpoints",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RegionalEndpoints = typeof RegionalEndpoints.Type;

export const CreateWebFunctionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      functionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      functionArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      state: FunctionState,
      stateReason: Schema_String,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      revision: Schema_optionalKey(
        optionalRestJsonMember(FunctionRevisionSummary),
      ),
      endpoint: Schema_optionalKey(
        optionalRestJsonMember(FunctionEndpointSummary),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateWebFunctionResponseContent =
  typeof CreateWebFunctionResponseContent.Type;

export const ListWebFunctionRevisionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      revisions: Schema_Array(FunctionRevisionSummary).check(
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
    }),
  );

export type ListWebFunctionRevisionsResponseContent =
  typeof ListWebFunctionRevisionsResponseContent.Type;

export const BuildConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    codeConfig: CodeConfig,
    runtimeConfig: RuntimeConfig,
  }).annotate({ identifier: "BuildConfig" }),
);

export type BuildConfig = typeof BuildConfig.Type;

export const TelemetryConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    loggingConfig: Schema_optionalKey(optionalRestJsonMember(LoggingConfig)),
  }).annotate({ identifier: "TelemetryConfig" }),
);

export type TelemetryConfig = typeof TelemetryConfig.Type;

export const CreateWebFunctionEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      functionArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      endpointArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      endpointName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      endpointType: EndpointType,
      domainName: Schema_String.check(
        Schema_isMinCodePoints(4),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      authType: AuthType,
      autoDeploymentMode: AutoDeploymentMode,
      revisionWeights: Schema_Array(RevisionWeight).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      regions: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      scalingConfig: Schema_optionalKey(optionalRestJsonMember(ScalingConfig)),
      throttleConfig: Schema_optionalKey(
        optionalRestJsonMember(ThrottleConfig),
      ),
      state: EndpointState,
      stateReason: Schema_String,
      updateStatus: Schema_optionalKey(
        optionalRestJsonMember(EndpointUpdateStatus),
      ),
      updateStatusReason: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      regionalEndpoints: RegionalEndpoints,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateWebFunctionEndpointResponseContent =
  typeof CreateWebFunctionEndpointResponseContent.Type;

export const GetWebFunctionEndpointResponseContent =
  CreateWebFunctionEndpointResponseContent;

export type GetWebFunctionEndpointResponseContent =
  typeof GetWebFunctionEndpointResponseContent.Type;

export const UpdateWebFunctionEndpointResponseContent =
  CreateWebFunctionEndpointResponseContent;

export type UpdateWebFunctionEndpointResponseContent =
  typeof UpdateWebFunctionEndpointResponseContent.Type;

export const ServiceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    executionRoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    timeoutSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 30 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(3).annotate({
            expected: "a value greater than or equal to 3",
          }),
          Schema_isLessThanOrEqualTo(900).annotate({
            expected: "a value less than or equal to 900",
          }),
        ),
      ),
    ),
    egressNetworkConnectorArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
    maxConcurrencyPerEnvironment: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 64 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(128).annotate({
            expected: "a value less than or equal to 128",
          }),
        ),
      ),
    ),
    environmentVariables: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentVariables),
    ),
    telemetryConfig: Schema_optionalKey(
      optionalRestJsonMember(TelemetryConfig),
    ),
  }).annotate({ identifier: "ServiceConfig" }),
);

export type ServiceConfig = typeof ServiceConfig.Type;

export const CreateWebFunctionRevisionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      functionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      buildConfig: BuildConfig,
      serviceConfig: ServiceConfig,
    }),
  );

export type CreateWebFunctionRevisionRequest =
  typeof CreateWebFunctionRevisionRequest.Type;

export const CreateWebFunctionRevisionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      functionArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      revisionArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      revisionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      buildConfig: BuildConfig,
      serviceConfig: ServiceConfig,
      state: RevisionState,
      stateReason: Schema_String,
      errors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RevisionError).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateWebFunctionRevisionResponseContent =
  typeof CreateWebFunctionRevisionResponseContent.Type;

export const GetWebFunctionRevisionResponseContent =
  CreateWebFunctionRevisionResponseContent;

export type GetWebFunctionRevisionResponseContent =
  typeof GetWebFunctionRevisionResponseContent.Type;

export const RevisionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    buildConfig: BuildConfig,
    serviceConfig: ServiceConfig,
  }).annotate({ identifier: "RevisionConfig" }),
);

export type RevisionConfig = typeof RevisionConfig.Type;

export const CreateWebFunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    functionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    revisionConfig: Schema_optionalKey(optionalRestJsonMember(RevisionConfig)),
    endpointConfig: Schema_optionalKey(optionalRestJsonMember(EndpointConfig)),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateWebFunctionRequest = typeof CreateWebFunctionRequest.Type;

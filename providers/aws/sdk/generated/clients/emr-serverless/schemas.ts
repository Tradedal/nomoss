// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-z]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*\\S.*", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9._/#-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9._/-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9._-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):emr-serverless:.+:(\\d{12}):\\/applications\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_=-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):emr-serverless:.+:(\\d{12}):\\/applications\\/[0-9a-zA-Z]+(\\/jobruns\\/[0-9a-zA-Z]+|\\/sessions\\/[0-9a-zA-Z]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):iam::([0-9]{12}):(role((\\u002F)|(\\u002F[\\u0021-\\u007F]+\\u002F))[\\w+=,.@-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):emr-serverless:.+:(\\d{12}):\\/applications\\/[0-9a-zA-Z]+\\/jobruns\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):emr-serverless:.+:(\\d{12}):\\/applications\\/[0-9a-zA-Z]+\\/sessions\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9 /_.:=+@-]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z]+[-_]*[a-zA-Z]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[1-9][0-9]*(\\s)?(vCPU|vcpu|VCPU)?$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[1-9][0-9]*(\\s)?(GB|gb|gB|Gb)?$", "u"),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[1-9][0-9]*(\\s)?(GB|gb|gB|Gb)$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9 /_.:=+@-]*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-0-9a-zA-Z]+", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-9]{12})\\.dkr\\.ecr\\.([a-z0-9-]+).([a-z0-9._-]+)\\/((?:[a-z0-9]+(?:[-._][a-z0-9]+)*\\/)*[a-z0-9]+(?:[-._][a-z0-9]+)*)(?::([a-zA-Z0-9_]+[a-zA-Z0-9-._]*)|@(sha256:[0-9a-f]{64}))$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):kms:[a-zA-Z0-9\\-]*:([0-9]{12}):key\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):(iam|sts)::(\\d{12})?:[\\w/+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([\t\\n\\r -\u00FF]+)$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([\t\\n\\r -~\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]+)$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*\\S.*$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\r\\n\\t]*",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^:*]*$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/aps-workspaces.([a-z]{2}-[a-z-]{1,20}-[1-9]).amazonaws(.[0-9A-Za-z]{2,4})+\\/workspaces\\/[-_.0-9A-Za-z]{1,100}\\/api\\/v1\\/remote_write$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sha256:[0-9a-f]{64}$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(SHUFFLE_OPTIMIZED|[Ss]huffle_[Oo]ptimized|STANDARD|[Ss]tandard)$",
      "u",
    ),
  ),
);

export const CancelJobRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    jobRunId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    shutdownGracePeriodInSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type CancelJobRunRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly jobRunId: typeof Schema_String.Type;
  readonly shutdownGracePeriodInSeconds?: typeof Schema_Number.Type;
};

export const CancelJobRunResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      jobRunId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
    }),
);

export type CancelJobRunResponseContent = {
  readonly applicationId: typeof Schema_String.Type;
  readonly jobRunId: typeof Schema_String.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
    ),
  }),
);

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
};

export const ResourceNotFoundException = InternalServerException;

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
};

export const ValidationException = InternalServerException;

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
};

export const CreateApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      arn: Schema_String.check(
        Schema_isMinCodePoints(60),
        Schema_isMaxCodePoints(1024),
        schemaPattern_6,
      ),
    }),
  );

export type CreateApplicationResponseContent = {
  readonly applicationId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
};

export const ConflictException = InternalServerException;

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
};

export const DeleteApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type DeleteApplicationRequest = {
  readonly applicationId: typeof Schema_String.Type;
};

export const GetApplicationRequest = DeleteApplicationRequest;

export type GetApplicationRequest = {
  readonly applicationId: typeof Schema_String.Type;
};

export const GetDashboardForJobRunRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      jobRunId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      attempt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      accessSystemProfileLogs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
);

export type GetDashboardForJobRunRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly jobRunId: typeof Schema_String.Type;
  readonly attempt?: typeof Schema_Number.Type;
  readonly accessSystemProfileLogs?: typeof Schema_Boolean.Type;
};

export const GetDashboardForJobRunResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      url: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type GetDashboardForJobRunResponseContent = {
  readonly url?: typeof Schema_String.Type;
};

export const GetJobRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    jobRunId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    attempt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }),
);

export type GetJobRunRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly jobRunId: typeof Schema_String.Type;
  readonly attempt?: typeof Schema_Number.Type;
};

export const GetResourceDashboardResponseContent =
  GetDashboardForJobRunResponseContent;

export type GetResourceDashboardResponseContent = {
  readonly url?: typeof Schema_String.Type;
};

export const GetSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    sessionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type GetSessionRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const GetSessionEndpointRequest = GetSessionRequest;

export type GetSessionEndpointRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const GetSessionEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      sessionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      endpoint: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      authToken: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(8000),
      ),
      authTokenExpiresAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetSessionEndpointResponseContent = {
  readonly applicationId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly endpoint: typeof Schema_String.Type;
  readonly authToken: typeof Schema_String.Type;
  readonly authTokenExpiresAt: typeof Schema_Number.Type;
};

export const ListJobRunAttemptsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    jobRunId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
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

export type ListJobRunAttemptsRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly jobRunId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(60),
      Schema_isMaxCodePoints(1024),
      schemaPattern_8,
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const StartApplicationRequest = DeleteApplicationRequest;

export type StartApplicationRequest = {
  readonly applicationId: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = InternalServerException;

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
};

export const StartJobRunResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    jobRunId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(60),
      Schema_isMaxCodePoints(1024),
      schemaPattern_10,
    ),
  }),
);

export type StartJobRunResponseContent = {
  readonly applicationId: typeof Schema_String.Type;
  readonly jobRunId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
};

export const StartSessionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      sessionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      arn: Schema_String.check(
        Schema_isMinCodePoints(60),
        Schema_isMaxCodePoints(1024),
        schemaPattern_11,
      ),
    }),
);

export type StartSessionResponseContent = {
  readonly applicationId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
};

export const StopApplicationRequest = DeleteApplicationRequest;

export type StopApplicationRequest = {
  readonly applicationId: typeof Schema_String.Type;
};

export const TerminateSessionRequest = GetSessionRequest;

export type TerminateSessionRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const TerminateSessionResponseContent = GetSessionRequest;

export type TerminateSessionResponseContent = {
  readonly applicationId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(60),
      Schema_isMaxCodePoints(1024),
      schemaPattern_8,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_12,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const MaximumAllowedResources = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cpu: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(15),
      schemaPattern_14,
    ),
    memory: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(15),
      schemaPattern_15,
    ),
    disk: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(15),
          schemaPattern_16,
        ),
      ),
    ),
  }).annotate({ identifier: "MaximumAllowedResources" }),
);

export type MaximumAllowedResources = {
  readonly cpu: typeof Schema_String.Type;
  readonly memory: typeof Schema_String.Type;
  readonly disk?: typeof Schema_String.Type;
};

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_17,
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
        schemaPattern_12,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const AutoStartConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AutoStartConfig" }),
);

export type AutoStartConfig = {
  readonly enabled?: typeof Schema_Boolean.Type;
};

export const AutoStopConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    idleTimeoutMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10080).annotate({
            expected: "a value less than or equal to 10080",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AutoStopConfig" }),
);

export type AutoStopConfig = {
  readonly enabled?: typeof Schema_Boolean.Type;
  readonly idleTimeoutMinutes?: typeof Schema_Number.Type;
};

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subnetIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
            schemaPattern_18,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(16)),
      ),
    ),
    securityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
            schemaPattern_18,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = {
  readonly subnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroupIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const Architecture = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Architecture" }),
);

export type Architecture = typeof Schema_String.Type;

export const ImageConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageUri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_19,
        ),
      ),
    ),
    applicationLevelDigestResolution: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "ImageConfigurationInput" }),
);

export type ImageConfigurationInput = {
  readonly imageUri?: typeof Schema_String.Type;
  readonly applicationLevelDigestResolution?: typeof Schema_Boolean.Type;
};

export const InteractiveConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    studioEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    livyEndpointEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    sessionEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "InteractiveConfiguration" }),
);

export type InteractiveConfiguration = {
  readonly studioEnabled?: typeof Schema_Boolean.Type;
  readonly livyEndpointEnabled?: typeof Schema_Boolean.Type;
  readonly sessionEnabled?: typeof Schema_Boolean.Type;
};

export const SchedulerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queueTimeoutMinutes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxConcurrentRuns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SchedulerConfiguration" }),
);

export type SchedulerConfiguration = {
  readonly queueTimeoutMinutes?: typeof Schema_Number.Type;
  readonly maxConcurrentRuns?: typeof Schema_Number.Type;
};

export const IdentityCenterConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      identityCenterInstanceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(1024),
            schemaPattern_21,
          ),
        ),
      ),
      userBackgroundSessionsEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "IdentityCenterConfigurationInput" }),
  );

export type IdentityCenterConfigurationInput = {
  readonly identityCenterInstanceArn?: typeof Schema_String.Type;
  readonly userBackgroundSessionsEnabled?: typeof Schema_Boolean.Type;
};

export const JobLevelCostAllocationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "JobLevelCostAllocationConfiguration" }),
  );

export type JobLevelCostAllocationConfiguration = {
  readonly enabled?: typeof Schema_Boolean.Type;
};

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof Schema_String.Type;

export const ApplicationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationState" }),
);

export type ApplicationState = typeof Schema_String.Type;

export const JobRunState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobRunState" }),
);

export type JobRunState = typeof Schema_String.Type;

export const JobRunMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobRunMode" }),
);

export type JobRunMode = typeof Schema_String.Type;

export const SessionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SessionState" }),
);

export type SessionState = typeof Schema_String.Type;

export const JobRunExecutionIamPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_23,
        ),
      ),
    ),
    policyArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_24,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "JobRunExecutionIamPolicy" }),
);

export type JobRunExecutionIamPolicy = {
  readonly policy?: typeof Schema_String.Type;
  readonly policyArns?: ReadonlyArray<typeof Schema_String.Type>;
};

export const RetryPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxAttempts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    maxFailedAttemptsPerHour: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RetryPolicy" }),
);

export type RetryPolicy = {
  readonly maxAttempts?: typeof Schema_Number.Type;
  readonly maxFailedAttemptsPerHour?: typeof Schema_Number.Type;
};

export const SensitivePropertiesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
      schemaPattern_25,
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema_isMaxProperties(100).annotate({
        expected: "a value with at most 100 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_25,
        ),
      ).annotate({
        identifier: "SensitivePropertiesMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type SensitivePropertiesMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const S3MonitoringConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logUri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10280),
          schemaPattern_26,
        ),
      ),
    ),
    encryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_20,
        ),
      ),
    ),
  }).annotate({ identifier: "S3MonitoringConfiguration" }),
);

export type S3MonitoringConfiguration = {
  readonly logUri?: typeof Schema_String.Type;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
};

export const ManagedPersistenceMonitoringConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      encryptionKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_20,
          ),
        ),
      ),
    }).annotate({ identifier: "ManagedPersistenceMonitoringConfiguration" }),
  );

export type ManagedPersistenceMonitoringConfiguration = {
  readonly enabled?: typeof Schema_Boolean.Type;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
};

export const PrometheusMonitoringConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      remoteWriteUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10280),
            schemaPattern_29,
          ),
        ),
      ),
    }).annotate({ identifier: "PrometheusMonitoringConfiguration" }),
  );

export type PrometheusMonitoringConfiguration = {
  readonly remoteWriteUrl?: typeof Schema_String.Type;
};

export const EncryptionContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(384)),
  ).check(
    Schema_isMaxProperties(8).annotate({
      expected: "a value with at most 8 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "EncryptionContext",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EncryptionContext = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ImageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageUri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_19,
    ),
    resolvedImageDigest: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_30)),
    ),
    applicationLevelDigestResolution: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "ImageConfiguration" }),
);

export type ImageConfiguration = {
  readonly imageUri: typeof Schema_String.Type;
  readonly resolvedImageDigest?: typeof Schema_String.Type;
  readonly applicationLevelDigestResolution?: typeof Schema_Boolean.Type;
};

export const IdentityCenterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      identityCenterInstanceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(1024),
            schemaPattern_21,
          ),
        ),
      ),
      identityCenterApplicationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_31)),
      ),
      userBackgroundSessionsEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "IdentityCenterConfiguration" }),
);

export type IdentityCenterConfiguration = {
  readonly identityCenterInstanceArn?: typeof Schema_String.Type;
  readonly identityCenterApplicationArn?: typeof Schema_String.Type;
  readonly userBackgroundSessionsEnabled?: typeof Schema_Boolean.Type;
};

export const TotalResourceUtilization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vCPUHour: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    memoryGBHour: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    storageGBHour: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TotalResourceUtilization" }),
);

export type TotalResourceUtilization = {
  readonly vCPUHour?: typeof Schema_Number.Type;
  readonly memoryGBHour?: typeof Schema_Number.Type;
  readonly storageGBHour?: typeof Schema_Number.Type;
};

export const ResourceUtilization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vCPUHour: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    memoryGBHour: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    storageGBHour: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ResourceUtilization" }),
);

export type ResourceUtilization = {
  readonly vCPUHour?: typeof Schema_Number.Type;
  readonly memoryGBHour?: typeof Schema_Number.Type;
  readonly storageGBHour?: typeof Schema_Number.Type;
};

export const SparkSubmit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entryPoint: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_2,
    ),
    entryPointArguments: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(1024)),
      ),
    ),
    sparkSubmitParameters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(102400),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "SparkSubmit" }),
);

export type SparkSubmit = {
  readonly entryPoint: typeof Schema_String.Type;
  readonly entryPointArguments?: ReadonlyArray<typeof Schema_String.Type>;
  readonly sparkSubmitParameters?: typeof Schema_String.Type;
};

export const Hive = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    query: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10280),
      schemaPattern_2,
    ),
    initQueryFile: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(102400),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "Hive" }),
);

export type Hive = {
  readonly query: typeof Schema_String.Type;
  readonly initQueryFile?: typeof Schema_String.Type;
  readonly parameters?: typeof Schema_String.Type;
};

export const WorkerResourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cpu: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(15),
      schemaPattern_14,
    ),
    memory: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(15),
      schemaPattern_15,
    ),
    disk: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(15),
          schemaPattern_16,
        ),
      ),
    ),
    diskType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_32)),
    ),
  }).annotate({ identifier: "WorkerResourceConfig" }),
);

export type WorkerResourceConfig = {
  readonly cpu: typeof Schema_String.Type;
  readonly memory: typeof Schema_String.Type;
  readonly disk?: typeof Schema_String.Type;
  readonly diskType?: typeof Schema_String.Type;
};

export const LogTypeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_13,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(4).annotate({
      expected: "a value with at most 4 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_13,
      ),
    ).annotate({
      identifier: "LogTypeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LogTypeMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<typeof Schema_String.Type>>
>;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: TagMap;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(60),
      Schema_isMaxCodePoints(1024),
      schemaPattern_8,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagMap;
};

export const WorkerTypeSpecificationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      imageConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ImageConfigurationInput),
      ),
    }).annotate({ identifier: "WorkerTypeSpecificationInput" }),
);

export type WorkerTypeSpecificationInput = {
  readonly imageConfiguration?: ImageConfigurationInput;
};

export const GetResourceDashboardRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      resourceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      resourceType: ResourceType,
      accessSystemProfileLogs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
);

export type GetResourceDashboardRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: ResourceType;
  readonly accessSystemProfileLogs?: typeof Schema_Boolean.Type;
};

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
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
    states: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ApplicationState).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(7),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }),
);

export type ListApplicationsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly states?: ReadonlyArray<ApplicationState>;
};

export const ApplicationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(60),
      Schema_isMaxCodePoints(1024),
      schemaPattern_6,
    ),
    releaseLabel: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    type: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    state: ApplicationState,
    stateDetails: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    architecture: Schema_optionalKey(optionalRestJsonMember(Architecture)),
  }).annotate({ identifier: "ApplicationSummary" }),
);

export type ApplicationSummary = {
  readonly id: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly releaseLabel: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly state: ApplicationState;
  readonly stateDetails?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly architecture?: Architecture;
};

export const ListJobRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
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
    createdAtAfter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdAtBefore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    states: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(JobRunState).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(8),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    mode: Schema_optionalKey(optionalRestJsonMember(JobRunMode)),
  }),
);

export type ListJobRunsRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly createdAtAfter?: typeof Schema_Number.Type;
  readonly createdAtBefore?: typeof Schema_Number.Type;
  readonly states?: ReadonlyArray<JobRunState>;
  readonly mode?: JobRunMode;
};

export const JobRunAttemptSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    mode: Schema_optionalKey(optionalRestJsonMember(JobRunMode)),
    arn: Schema_String.check(
      Schema_isMinCodePoints(60),
      Schema_isMaxCodePoints(1024),
      schemaPattern_10,
    ),
    createdBy: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_22,
    ),
    jobCreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    executionRole: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    state: JobRunState,
    stateDetails: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    releaseLabel: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    attempt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "JobRunAttemptSummary" }),
);

export type JobRunAttemptSummary = {
  readonly applicationId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly mode?: JobRunMode;
  readonly arn: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly jobCreatedAt: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly executionRole: typeof Schema_String.Type;
  readonly state: JobRunState;
  readonly stateDetails: typeof Schema_String.Type;
  readonly releaseLabel: typeof Schema_String.Type;
  readonly type?: typeof Schema_String.Type;
  readonly attempt?: typeof Schema_Number.Type;
};

export const JobRunSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    mode: Schema_optionalKey(optionalRestJsonMember(JobRunMode)),
    arn: Schema_String.check(
      Schema_isMinCodePoints(60),
      Schema_isMaxCodePoints(1024),
      schemaPattern_10,
    ),
    createdBy: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_22,
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    executionRole: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    state: JobRunState,
    stateDetails: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    releaseLabel: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    attempt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    attemptCreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    attemptUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "JobRunSummary" }),
);

export type JobRunSummary = {
  readonly applicationId: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly mode?: JobRunMode;
  readonly arn: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly executionRole: typeof Schema_String.Type;
  readonly state: JobRunState;
  readonly stateDetails: typeof Schema_String.Type;
  readonly releaseLabel: typeof Schema_String.Type;
  readonly type?: typeof Schema_String.Type;
  readonly attempt?: typeof Schema_Number.Type;
  readonly attemptCreatedAt?: typeof Schema_Number.Type;
  readonly attemptUpdatedAt?: typeof Schema_Number.Type;
};

export const ListSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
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
    states: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SessionState).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(8),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    createdAtAfter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdAtBefore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type ListSessionsRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly states?: ReadonlyArray<SessionState>;
  readonly createdAtAfter?: typeof Schema_Number.Type;
  readonly createdAtBefore?: typeof Schema_Number.Type;
};

export const SessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    sessionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(60),
      Schema_isMaxCodePoints(1024),
      schemaPattern_11,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    state: SessionState,
    stateDetails: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
    ),
    releaseLabel: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    executionRoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    createdBy: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_22,
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "SessionSummary" }),
);

export type SessionSummary = {
  readonly applicationId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly state: SessionState;
  readonly stateDetails: typeof Schema_String.Type;
  readonly releaseLabel: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const Configuration: Schema_Codec<Configuration> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      classification: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
      properties: Schema_optionalKey(
        optionalRestJsonMember(SensitivePropertiesMap),
      ),
      configurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_suspend((): Schema_Codec<Configuration> => Configuration),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
        ),
      ),
    }).annotate({ identifier: "Configuration" }),
  );

export type Configuration = {
  readonly classification: typeof Schema_String.Type;
  readonly properties?: SensitivePropertiesMap;
  readonly configurations?: ReadonlyArray<Configuration>;
};

export const DiskEncryptionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      encryptionContext: Schema_optionalKey(
        optionalRestJsonMember(EncryptionContext),
      ),
      encryptionKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_20,
          ),
        ),
      ),
    }).annotate({ identifier: "DiskEncryptionConfiguration" }),
);

export type DiskEncryptionConfiguration = {
  readonly encryptionContext?: EncryptionContext;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
};

export const WorkerTypeSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageConfiguration),
    ),
  }).annotate({ identifier: "WorkerTypeSpecification" }),
);

export type WorkerTypeSpecification = {
  readonly imageConfiguration?: ImageConfiguration;
};

export const JobDriver = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        sparkSubmit: SparkSubmit,
      }).annotate({ title: "sparkSubmit" }),
      Schema_Struct({
        hive: Hive,
      }).annotate({ title: "hive" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "JobDriver" }),
);

export type JobDriver =
  | {
      readonly sparkSubmit: SparkSubmit;
    }
  | {
      readonly hive: Hive;
    };

export const InitialCapacityConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workerCount: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    workerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WorkerResourceConfig),
    ),
  }).annotate({ identifier: "InitialCapacityConfig" }),
);

export type InitialCapacityConfig = {
  readonly workerCount: typeof Schema_Number.Type;
  readonly workerConfiguration?: WorkerResourceConfig;
};

export const CloudWatchLoggingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      enabled: Schema_Boolean,
      logGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_27,
          ),
        ),
      ),
      logStreamNamePrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_28,
          ),
        ),
      ),
      encryptionKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_20,
          ),
        ),
      ),
      logTypes: Schema_optionalKey(optionalRestJsonMember(LogTypeMap)),
    }).annotate({ identifier: "CloudWatchLoggingConfiguration" }),
);

export type CloudWatchLoggingConfiguration = {
  readonly enabled: typeof Schema_Boolean.Type;
  readonly logGroupName?: typeof Schema_String.Type;
  readonly logStreamNamePrefix?: typeof Schema_String.Type;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
  readonly logTypes?: LogTypeMap;
};

export const WorkerTypeSpecificationInputMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, WorkerTypeSpecificationInput).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_13,
        ),
      ).annotate({
        identifier: "WorkerTypeSpecificationInputMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type WorkerTypeSpecificationInputMap = Readonly<
  Record<typeof Schema_String.Type, WorkerTypeSpecificationInput>
>;

export const ListApplicationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applications: Schema_Array(ApplicationSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type ListApplicationsResponseContent = {
  readonly applications: ReadonlyArray<ApplicationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListJobRunAttemptsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobRunAttempts: Schema_Array(JobRunAttemptSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListJobRunAttemptsResponseContent = {
  readonly jobRunAttempts: ReadonlyArray<JobRunAttemptSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListJobRunsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobRuns: Schema_Array(JobRunSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type ListJobRunsResponseContent = {
  readonly jobRuns: ReadonlyArray<JobRunSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSessionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sessions: Schema_Array(SessionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type ListSessionsResponseContent = {
  readonly sessions: ReadonlyArray<SessionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SessionConfigurationOverrides = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      runtimeConfiguration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Configuration).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }).annotate({ identifier: "SessionConfigurationOverrides" }),
);

export type SessionConfigurationOverrides = {
  readonly runtimeConfiguration?: ReadonlyArray<Configuration>;
};

export const WorkerTypeSpecificationMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, WorkerTypeSpecification).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_13,
      ),
    ).annotate({
      identifier: "WorkerTypeSpecificationMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type WorkerTypeSpecificationMap = Readonly<
  Record<typeof Schema_String.Type, WorkerTypeSpecification>
>;

export const InitialCapacityConfigMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, InitialCapacityConfig).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_13,
      ),
    ).annotate({
      identifier: "InitialCapacityConfigMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type InitialCapacityConfigMap = Readonly<
  Record<typeof Schema_String.Type, InitialCapacityConfig>
>;

export const MonitoringConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3MonitoringConfiguration: Schema_optionalKey(
      optionalRestJsonMember(S3MonitoringConfiguration),
    ),
    managedPersistenceMonitoringConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ManagedPersistenceMonitoringConfiguration),
    ),
    cloudWatchLoggingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CloudWatchLoggingConfiguration),
    ),
    prometheusMonitoringConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PrometheusMonitoringConfiguration),
    ),
  }).annotate({ identifier: "MonitoringConfiguration" }),
);

export type MonitoringConfiguration = {
  readonly s3MonitoringConfiguration?: S3MonitoringConfiguration;
  readonly managedPersistenceMonitoringConfiguration?: ManagedPersistenceMonitoringConfiguration;
  readonly cloudWatchLoggingConfiguration?: CloudWatchLoggingConfiguration;
  readonly prometheusMonitoringConfiguration?: PrometheusMonitoringConfiguration;
};

export const StartSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    executionRoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    configurationOverrides: Schema_optionalKey(
      optionalRestJsonMember(SessionConfigurationOverrides),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    idleTimeoutMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type StartSessionRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly clientToken: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly configurationOverrides?: SessionConfigurationOverrides;
  readonly tags?: TagMap;
  readonly idleTimeoutMinutes?: typeof Schema_Number.Type;
  readonly name?: typeof Schema_String.Type;
};

export const Session = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    sessionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(60),
      Schema_isMaxCodePoints(1024),
      schemaPattern_11,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    state: SessionState,
    stateDetails: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
    ),
    releaseLabel: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    executionRoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    createdBy: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_22,
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    idleSince: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    configurationOverrides: Schema_optionalKey(
      optionalRestJsonMember(SessionConfigurationOverrides),
    ),
    networkConfiguration: Schema_optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    idleTimeoutMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    totalResourceUtilization: Schema_optionalKey(
      optionalRestJsonMember(TotalResourceUtilization),
    ),
    billedResourceUtilization: Schema_optionalKey(
      optionalRestJsonMember(ResourceUtilization),
    ),
    totalExecutionDurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Session" }),
);

export type Session = {
  readonly applicationId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly state: SessionState;
  readonly stateDetails: typeof Schema_String.Type;
  readonly releaseLabel: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly startedAt?: typeof Schema_Number.Type;
  readonly endedAt?: typeof Schema_Number.Type;
  readonly idleSince?: typeof Schema_Number.Type;
  readonly configurationOverrides?: SessionConfigurationOverrides;
  readonly networkConfiguration?: NetworkConfiguration;
  readonly idleTimeoutMinutes?: typeof Schema_Number.Type;
  readonly tags?: TagMap;
  readonly totalResourceUtilization?: TotalResourceUtilization;
  readonly billedResourceUtilization?: ResourceUtilization;
  readonly totalExecutionDurationSeconds?: typeof Schema_Number.Type;
};

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    releaseLabel: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    type: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    initialCapacity: Schema_optionalKey(
      optionalRestJsonMember(InitialCapacityConfigMap),
    ),
    maximumCapacity: Schema_optionalKey(
      optionalRestJsonMember(MaximumAllowedResources),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    autoStartConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AutoStartConfig),
    ),
    autoStopConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AutoStopConfig),
    ),
    networkConfiguration: Schema_optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    architecture: Schema_optionalKey(optionalRestJsonMember(Architecture)),
    imageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageConfigurationInput),
    ),
    workerTypeSpecifications: Schema_optionalKey(
      optionalRestJsonMember(WorkerTypeSpecificationInputMap),
    ),
    runtimeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Configuration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    monitoringConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MonitoringConfiguration),
    ),
    diskEncryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DiskEncryptionConfiguration),
    ),
    interactiveConfiguration: Schema_optionalKey(
      optionalRestJsonMember(InteractiveConfiguration),
    ),
    schedulerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SchedulerConfiguration),
    ),
    identityCenterConfiguration: Schema_optionalKey(
      optionalRestJsonMember(IdentityCenterConfigurationInput),
    ),
    jobLevelCostAllocationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(JobLevelCostAllocationConfiguration),
    ),
  }),
);

export type CreateApplicationRequest = {
  readonly name?: typeof Schema_String.Type;
  readonly releaseLabel: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly clientToken: typeof Schema_String.Type;
  readonly initialCapacity?: InitialCapacityConfigMap;
  readonly maximumCapacity?: MaximumAllowedResources;
  readonly tags?: TagMap;
  readonly autoStartConfiguration?: AutoStartConfig;
  readonly autoStopConfiguration?: AutoStopConfig;
  readonly networkConfiguration?: NetworkConfiguration;
  readonly architecture?: Architecture;
  readonly imageConfiguration?: ImageConfigurationInput;
  readonly workerTypeSpecifications?: WorkerTypeSpecificationInputMap;
  readonly runtimeConfiguration?: ReadonlyArray<Configuration>;
  readonly monitoringConfiguration?: MonitoringConfiguration;
  readonly diskEncryptionConfiguration?: DiskEncryptionConfiguration;
  readonly interactiveConfiguration?: InteractiveConfiguration;
  readonly schedulerConfiguration?: SchedulerConfiguration;
  readonly identityCenterConfiguration?: IdentityCenterConfigurationInput;
  readonly jobLevelCostAllocationConfiguration?: JobLevelCostAllocationConfiguration;
};

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    initialCapacity: Schema_optionalKey(
      optionalRestJsonMember(InitialCapacityConfigMap),
    ),
    maximumCapacity: Schema_optionalKey(
      optionalRestJsonMember(MaximumAllowedResources),
    ),
    autoStartConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AutoStartConfig),
    ),
    autoStopConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AutoStopConfig),
    ),
    networkConfiguration: Schema_optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    architecture: Schema_optionalKey(optionalRestJsonMember(Architecture)),
    imageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageConfigurationInput),
    ),
    workerTypeSpecifications: Schema_optionalKey(
      optionalRestJsonMember(WorkerTypeSpecificationInputMap),
    ),
    interactiveConfiguration: Schema_optionalKey(
      optionalRestJsonMember(InteractiveConfiguration),
    ),
    releaseLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    runtimeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Configuration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    monitoringConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MonitoringConfiguration),
    ),
    diskEncryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DiskEncryptionConfiguration),
    ),
    schedulerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SchedulerConfiguration),
    ),
    identityCenterConfiguration: Schema_optionalKey(
      optionalRestJsonMember(IdentityCenterConfigurationInput),
    ),
    jobLevelCostAllocationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(JobLevelCostAllocationConfiguration),
    ),
  }),
);

export type UpdateApplicationRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly clientToken: typeof Schema_String.Type;
  readonly initialCapacity?: InitialCapacityConfigMap;
  readonly maximumCapacity?: MaximumAllowedResources;
  readonly autoStartConfiguration?: AutoStartConfig;
  readonly autoStopConfiguration?: AutoStopConfig;
  readonly networkConfiguration?: NetworkConfiguration;
  readonly architecture?: Architecture;
  readonly imageConfiguration?: ImageConfigurationInput;
  readonly workerTypeSpecifications?: WorkerTypeSpecificationInputMap;
  readonly interactiveConfiguration?: InteractiveConfiguration;
  readonly releaseLabel?: typeof Schema_String.Type;
  readonly runtimeConfiguration?: ReadonlyArray<Configuration>;
  readonly monitoringConfiguration?: MonitoringConfiguration;
  readonly diskEncryptionConfiguration?: DiskEncryptionConfiguration;
  readonly schedulerConfiguration?: SchedulerConfiguration;
  readonly identityCenterConfiguration?: IdentityCenterConfigurationInput;
  readonly jobLevelCostAllocationConfiguration?: JobLevelCostAllocationConfiguration;
};

export const Application = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(60),
      Schema_isMaxCodePoints(1024),
      schemaPattern_6,
    ),
    releaseLabel: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    type: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    state: ApplicationState,
    stateDetails: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    initialCapacity: Schema_optionalKey(
      optionalRestJsonMember(InitialCapacityConfigMap),
    ),
    maximumCapacity: Schema_optionalKey(
      optionalRestJsonMember(MaximumAllowedResources),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    autoStartConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AutoStartConfig),
    ),
    autoStopConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AutoStopConfig),
    ),
    networkConfiguration: Schema_optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    architecture: Schema_optionalKey(optionalRestJsonMember(Architecture)),
    imageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageConfiguration),
    ),
    workerTypeSpecifications: Schema_optionalKey(
      optionalRestJsonMember(WorkerTypeSpecificationMap),
    ),
    runtimeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Configuration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    monitoringConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MonitoringConfiguration),
    ),
    diskEncryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DiskEncryptionConfiguration),
    ),
    interactiveConfiguration: Schema_optionalKey(
      optionalRestJsonMember(InteractiveConfiguration),
    ),
    schedulerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SchedulerConfiguration),
    ),
    identityCenterConfiguration: Schema_optionalKey(
      optionalRestJsonMember(IdentityCenterConfiguration),
    ),
    jobLevelCostAllocationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(JobLevelCostAllocationConfiguration),
    ),
  }).annotate({ identifier: "Application" }),
);

export type Application = {
  readonly applicationId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly releaseLabel: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly state: ApplicationState;
  readonly stateDetails?: typeof Schema_String.Type;
  readonly initialCapacity?: InitialCapacityConfigMap;
  readonly maximumCapacity?: MaximumAllowedResources;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly tags?: TagMap;
  readonly autoStartConfiguration?: AutoStartConfig;
  readonly autoStopConfiguration?: AutoStopConfig;
  readonly networkConfiguration?: NetworkConfiguration;
  readonly architecture?: Architecture;
  readonly imageConfiguration?: ImageConfiguration;
  readonly workerTypeSpecifications?: WorkerTypeSpecificationMap;
  readonly runtimeConfiguration?: ReadonlyArray<Configuration>;
  readonly monitoringConfiguration?: MonitoringConfiguration;
  readonly diskEncryptionConfiguration?: DiskEncryptionConfiguration;
  readonly interactiveConfiguration?: InteractiveConfiguration;
  readonly schedulerConfiguration?: SchedulerConfiguration;
  readonly identityCenterConfiguration?: IdentityCenterConfiguration;
  readonly jobLevelCostAllocationConfiguration?: JobLevelCostAllocationConfiguration;
};

export const ConfigurationOverrides = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Configuration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    monitoringConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MonitoringConfiguration),
    ),
    diskEncryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DiskEncryptionConfiguration),
    ),
  }).annotate({ identifier: "ConfigurationOverrides" }),
);

export type ConfigurationOverrides = {
  readonly applicationConfiguration?: ReadonlyArray<Configuration>;
  readonly monitoringConfiguration?: MonitoringConfiguration;
  readonly diskEncryptionConfiguration?: DiskEncryptionConfiguration;
};

export const GetSessionResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    session: Session,
  }),
);

export type GetSessionResponseContent = {
  readonly session: Session;
};

export const GetApplicationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      application: Application,
    }),
);

export type GetApplicationResponseContent = {
  readonly application: Application;
};

export const UpdateApplicationResponseContent = GetApplicationResponseContent;

export type UpdateApplicationResponseContent = {
  readonly application: Application;
};

export const StartJobRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    executionRoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    executionIamPolicy: Schema_optionalKey(
      optionalRestJsonMember(JobRunExecutionIamPolicy),
    ),
    jobDriver: Schema_optionalKey(optionalRestJsonMember(JobDriver)),
    configurationOverrides: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationOverrides),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    executionTimeoutMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    mode: Schema_optionalKey(optionalRestJsonMember(JobRunMode)),
    retryPolicy: Schema_optionalKey(optionalRestJsonMember(RetryPolicy)),
  }),
);

export type StartJobRunRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly clientToken: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly executionIamPolicy?: JobRunExecutionIamPolicy;
  readonly jobDriver?: JobDriver;
  readonly configurationOverrides?: ConfigurationOverrides;
  readonly tags?: TagMap;
  readonly executionTimeoutMinutes?: typeof Schema_Number.Type;
  readonly name?: typeof Schema_String.Type;
  readonly mode?: JobRunMode;
  readonly retryPolicy?: RetryPolicy;
};

export const JobRun = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    jobRunId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(60),
      Schema_isMaxCodePoints(1024),
      schemaPattern_10,
    ),
    createdBy: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_22,
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    executionRole: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    executionIamPolicy: Schema_optionalKey(
      optionalRestJsonMember(JobRunExecutionIamPolicy),
    ),
    state: JobRunState,
    stateDetails: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    releaseLabel: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    configurationOverrides: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationOverrides),
    ),
    jobDriver: JobDriver,
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    totalResourceUtilization: Schema_optionalKey(
      optionalRestJsonMember(TotalResourceUtilization),
    ),
    networkConfiguration: Schema_optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    totalExecutionDurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    executionTimeoutMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    billedResourceUtilization: Schema_optionalKey(
      optionalRestJsonMember(ResourceUtilization),
    ),
    mode: Schema_optionalKey(optionalRestJsonMember(JobRunMode)),
    retryPolicy: Schema_optionalKey(optionalRestJsonMember(RetryPolicy)),
    attempt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    attemptCreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    attemptUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    queuedDurationMilliseconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    imageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageConfiguration),
    ),
    workerTypeSpecifications: Schema_optionalKey(
      optionalRestJsonMember(WorkerTypeSpecificationMap),
    ),
  }).annotate({ identifier: "JobRun" }),
);

export type JobRun = {
  readonly applicationId: typeof Schema_String.Type;
  readonly jobRunId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly executionRole: typeof Schema_String.Type;
  readonly executionIamPolicy?: JobRunExecutionIamPolicy;
  readonly state: JobRunState;
  readonly stateDetails: typeof Schema_String.Type;
  readonly releaseLabel: typeof Schema_String.Type;
  readonly configurationOverrides?: ConfigurationOverrides;
  readonly jobDriver: JobDriver;
  readonly tags?: TagMap;
  readonly totalResourceUtilization?: TotalResourceUtilization;
  readonly networkConfiguration?: NetworkConfiguration;
  readonly totalExecutionDurationSeconds?: typeof Schema_Number.Type;
  readonly executionTimeoutMinutes?: typeof Schema_Number.Type;
  readonly billedResourceUtilization?: ResourceUtilization;
  readonly mode?: JobRunMode;
  readonly retryPolicy?: RetryPolicy;
  readonly attempt?: typeof Schema_Number.Type;
  readonly attemptCreatedAt?: typeof Schema_Number.Type;
  readonly attemptUpdatedAt?: typeof Schema_Number.Type;
  readonly startedAt?: typeof Schema_Number.Type;
  readonly endedAt?: typeof Schema_Number.Type;
  readonly queuedDurationMilliseconds?: typeof Schema_Number.Type;
  readonly imageConfiguration?: ImageConfiguration;
  readonly workerTypeSpecifications?: WorkerTypeSpecificationMap;
};

export const GetJobRunResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobRun: JobRun,
  }),
);

export type GetJobRunResponseContent = {
  readonly jobRun: JobRun;
};

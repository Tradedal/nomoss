// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  type Codec,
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
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-z]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z0-9-]*):kms:.+:(\\d{12})?:key\\/[(0-9a-zA-Z)-?]+|\\$\\{[a-zA-Z]\\w*\\})$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/jobtemplates\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\.\\-_/A-Za-z0-9]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):iam::(\\d{12})?:(role((\\u002F)|(\\u002F[\\u0021-\\u007F]+\\u002F))[\\w+=,.@-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):acm:.+:(\\d{12}):certificate\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/virtualclusters\\/[0-9a-zA-Z]+\\/endpoints\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/securityconfigurations\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/virtualclusters\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*\\S.*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((?!.*-s3alias)(?!xn--.*)[a-z0-9][-a-z0-9.]*)?[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/virtualclusters\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/virtualclusters\\/[0-9a-zA-Z]+\\/jobruns\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(^arn:(aws[a-zA-Z0-9-]*):iam::(\\d{12})?:(role((\\u002F)|(\\u002F[\\u0021-\\u007F]+\\u002F))[\\w+=,.@-]+)$)|([\\.\\-_#A-Za-z0-9\\$\\{\\}]+)$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([\\.\\-_/A-Za-z0-9]+|\\$\\{[a-zA-Z]\\w*\\})$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z][A-Za-z0-9\\-_]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):(iam|sts)::(\\d{12})?:[\\w/+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\r\\n\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\.\\-_#A-Za-z0-9]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{4}|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{2}==)?$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9\\$\\{\\}]+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d+(\\.\\d+)?[KMG][Bb]?$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]([-a-z0-9]*[a-z0-9])?$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9 ]+$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):sso:::instance\\/ssoins-[0-9a-zA-Z/\\\\-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):sso:::application\\/ssoins-[0-9a-zA-Z/\\\\-_]+\\/apl-[0-9a-zA-Z/\\\\-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):secretsmanager:.+:(\\d{12}):secret:[0-9a-zA-Z/_+=.@-]+$",
      "u",
    ),
  ),
);

export const CancelJobRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
    virtualClusterId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type CancelJobRunRequest = {
  readonly id: typeof Schema_String.Type;
  readonly virtualClusterId: typeof Schema_String.Type;
};

export const CancelJobRunResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      virtualClusterId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type CancelJobRunResponseContent = {
  readonly id?: typeof Schema_String.Type;
  readonly virtualClusterId?: typeof Schema_String.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const ValidationException = InternalServerException;

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
};

export const CreateJobTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(60),
            isMaxCodePoints(1024),
            schemaPattern_5,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type CreateJobTemplateResponseContent = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = InternalServerException;

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const CreateManagedEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(60),
            isMaxCodePoints(1024),
            schemaPattern_9,
          ),
        ),
      ),
      virtualClusterId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type CreateManagedEndpointResponseContent = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly virtualClusterId?: typeof Schema_String.Type;
};

export const CreateSecurityConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(60),
            isMaxCodePoints(1024),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type CreateSecurityConfigurationResponseContent = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
};

export const CreateVirtualClusterResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(60),
            isMaxCodePoints(1024),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type CreateVirtualClusterResponseContent = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
};

export const EKSRequestThrottledException = InternalServerException;

export type EKSRequestThrottledException = {
  readonly message?: typeof Schema_String.Type;
};

export const DeleteJobTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
  }),
);

export type DeleteJobTemplateRequest = {
  readonly id: typeof Schema_String.Type;
};

export const DeleteJobTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type DeleteJobTemplateResponseContent = {
  readonly id?: typeof Schema_String.Type;
};

export const DeleteManagedEndpointRequest = CancelJobRunRequest;

export type DeleteManagedEndpointRequest = {
  readonly id: typeof Schema_String.Type;
  readonly virtualClusterId: typeof Schema_String.Type;
};

export const DeleteManagedEndpointResponseContent = CancelJobRunResponseContent;

export type DeleteManagedEndpointResponseContent = {
  readonly id?: typeof Schema_String.Type;
  readonly virtualClusterId?: typeof Schema_String.Type;
};

export const DeleteSecurityConfigurationRequest = DeleteJobTemplateRequest;

export type DeleteSecurityConfigurationRequest = {
  readonly id: typeof Schema_String.Type;
};

export const DeleteSecurityConfigurationResponseContent =
  DeleteJobTemplateResponseContent;

export type DeleteSecurityConfigurationResponseContent = {
  readonly id?: typeof Schema_String.Type;
};

export const DeleteVirtualClusterRequest = DeleteJobTemplateRequest;

export type DeleteVirtualClusterRequest = {
  readonly id: typeof Schema_String.Type;
};

export const DeleteVirtualClusterResponseContent =
  DeleteJobTemplateResponseContent;

export type DeleteVirtualClusterResponseContent = {
  readonly id?: typeof Schema_String.Type;
};

export const DescribeJobRunRequest = CancelJobRunRequest;

export type DescribeJobRunRequest = {
  readonly id: typeof Schema_String.Type;
  readonly virtualClusterId: typeof Schema_String.Type;
};

export const DescribeJobTemplateRequest = DeleteJobTemplateRequest;

export type DescribeJobTemplateRequest = {
  readonly id: typeof Schema_String.Type;
};

export const DescribeManagedEndpointRequest = CancelJobRunRequest;

export type DescribeManagedEndpointRequest = {
  readonly id: typeof Schema_String.Type;
  readonly virtualClusterId: typeof Schema_String.Type;
};

export const DescribeSecurityConfigurationRequest = DeleteJobTemplateRequest;

export type DescribeSecurityConfigurationRequest = {
  readonly id: typeof Schema_String.Type;
};

export const DescribeVirtualClusterRequest = DeleteJobTemplateRequest;

export type DescribeVirtualClusterRequest = {
  readonly id: typeof Schema_String.Type;
};

export const GetManagedEndpointSessionCredentialsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      endpointIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      virtualClusterIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      executionRoleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      credentialType: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_12,
      ),
      durationInSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      logContext: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(63),
            schemaPattern_13,
          ),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetManagedEndpointSessionCredentialsRequest = {
  readonly endpointIdentifier: typeof Schema_String.Type;
  readonly virtualClusterIdentifier: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly credentialType: typeof Schema_String.Type;
  readonly durationInSeconds?: typeof Schema_Number.Type;
  readonly logContext?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const RequestThrottledException = InternalServerException;

export type RequestThrottledException = {
  readonly message?: typeof Schema_String.Type;
};

export const ListJobTemplatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    createdAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListJobTemplatesRequest = {
  readonly createdAfter?: typeof Schema_String.Type;
  readonly createdBefore?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSecurityConfigurationsRequest = ListJobTemplatesRequest;

export type ListSecurityConfigurationsRequest = {
  readonly createdAfter?: typeof Schema_String.Type;
  readonly createdBefore?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(60),
      isMaxCodePoints(500),
      schemaPattern_14,
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const StartJobRunResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(60),
          isMaxCodePoints(1024),
          schemaPattern_15,
        ),
      ),
    ),
    virtualClusterId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
  }),
);

export type StartJobRunResponseContent = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly virtualClusterId?: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(60),
      isMaxCodePoints(500),
      schemaPattern_14,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
    ).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_2,
    ),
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
        isMaxCodePoints(128),
        schemaPattern_2,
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

export const SchedulerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxInQueueJobRuns: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    maxConcurrentJobRuns: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "SchedulerConfiguration" }),
);

export type SchedulerConfiguration = {
  readonly maxInQueueJobRuns?: typeof Schema_Number.Type;
  readonly maxConcurrentJobRuns?: typeof Schema_Number.Type;
};

export const Credentials = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        token: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          schemaPattern_12,
        ),
      }).annotate({ title: "token" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Credentials" }),
);

export type Credentials = {
  readonly token: typeof Schema_String.Type;
};

export const JobRunState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobRunState" }),
);

export type JobRunState = typeof Schema_String.Type;

export const EndpointState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointState" }),
);

export type EndpointState = typeof Schema_String.Type;

export const ContainerProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContainerProviderType" }),
);

export type ContainerProviderType = typeof Schema_String.Type;

export const VirtualClusterState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VirtualClusterState" }),
);

export type VirtualClusterState = typeof Schema_String.Type;

export const TemplateParameterInputMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(1024), schemaPattern_2),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_21,
      ),
    ).annotate({
      identifier: "TemplateParameterInputMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TemplateParameterInputMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const RetryPolicyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxAttempts: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "RetryPolicyConfiguration" }),
);

export type RetryPolicyConfiguration = {
  readonly maxAttempts: typeof Schema_Number.Type;
};

export const FailureReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FailureReason" }),
);

export type FailureReason = typeof Schema_String.Type;

export const RetryPolicyExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    currentAttemptCount: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "RetryPolicyExecution" }),
);

export type RetryPolicyExecution = {
  readonly currentAttemptCount: typeof Schema_Number.Type;
};

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    certificateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(44),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    certificateData: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(5000),
          schemaPattern_22,
        ),
      ),
    ),
  }).annotate({ identifier: "Certificate" }),
);

export type Certificate = {
  readonly certificateArn?: typeof Schema_String.Type;
  readonly certificateData?: typeof Schema_String.Type;
};

export const SchedulerStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    currentInQueueJobRuns: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    currentConcurrentJobRuns: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "SchedulerStatus" }),
);

export type SchedulerStatus = {
  readonly currentInQueueJobRuns?: typeof Schema_Number.Type;
  readonly currentConcurrentJobRuns?: typeof Schema_Number.Type;
};

export const SparkSubmitJobDriver = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    entryPoint: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_2,
    ),
    entryPointArguments: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(10280),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    sparkSubmitParameters: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(102400),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "SparkSubmitJobDriver" }),
);

export type SparkSubmitJobDriver = {
  readonly entryPoint: typeof Schema_String.Type;
  readonly entryPointArguments?: ReadonlyArray<typeof Schema_String.Type>;
  readonly sparkSubmitParameters?: typeof Schema_String.Type;
};

export const SparkSqlJobDriver = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    entryPoint: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    sparkSqlParameters: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(102400),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "SparkSqlJobDriver" }),
);

export type SparkSqlJobDriver = {
  readonly entryPoint?: typeof Schema_String.Type;
  readonly sparkSqlParameters?: typeof Schema_String.Type;
};

export const SensitivePropertiesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(1024), schemaPattern_2),
  )
    .annotate({ format: "password" })
    .check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(100).annotate({
        expected: "a value with at most 100 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_2,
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

export const PersistentAppUI = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PersistentAppUI" }),
);

export type PersistentAppUI = typeof Schema_String.Type;

export const CloudWatchMonitoringConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      logGroupName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_3,
      ),
      logStreamNamePrefix: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "CloudWatchMonitoringConfiguration" }),
  );

export type CloudWatchMonitoringConfiguration = {
  readonly logGroupName: typeof Schema_String.Type;
  readonly logStreamNamePrefix?: typeof Schema_String.Type;
};

export const S3MonitoringConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logUri: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10280),
      schemaPattern_20,
    ),
    encryptionKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "S3MonitoringConfiguration" }),
);

export type S3MonitoringConfiguration = {
  readonly logUri: typeof Schema_String.Type;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
};

export const ContainerLogRotationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      rotationSize: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(12),
        schemaPattern_24,
      ),
      maxFilesToKeep: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    }).annotate({ identifier: "ContainerLogRotationConfiguration" }),
  );

export type ContainerLogRotationConfiguration = {
  readonly rotationSize: typeof Schema_String.Type;
  readonly maxFilesToKeep: typeof Schema_Number.Type;
};

export const EksInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespace: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_25,
        ),
      ),
    ),
    nodeLabel: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_26,
        ),
      ),
    ),
  }).annotate({ identifier: "EksInfo" }),
);

export type EksInfo = {
  readonly namespace?: typeof Schema_String.Type;
  readonly nodeLabel?: typeof Schema_String.Type;
};

export const IdentityCenterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      enableIdentityCenter: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      identityCenterApplicationAssignmentRequired: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      identityCenterInstanceARN: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(1224),
            schemaPattern_28,
          ),
        ),
      ),
      emrIdentityCenterApplicationARN: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_29)),
      ),
    }).annotate({ identifier: "IdentityCenterConfiguration" }),
);

export type IdentityCenterConfiguration = {
  readonly enableIdentityCenter?: typeof Schema_Boolean.Type;
  readonly identityCenterApplicationAssignmentRequired?: typeof Schema_Boolean.Type;
  readonly identityCenterInstanceARN?: typeof Schema_String.Type;
  readonly emrIdentityCenterApplicationARN?: typeof Schema_String.Type;
};

export const IAMConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    systemRole: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "IAMConfiguration" }),
);

export type IAMConfiguration = {
  readonly systemRole?: typeof Schema_String.Type;
};

export const ParametricCloudWatchMonitoringConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      logGroupName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_23,
          ),
        ),
      ),
      logStreamNamePrefix: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "ParametricCloudWatchMonitoringConfiguration" }),
  );

export type ParametricCloudWatchMonitoringConfiguration = {
  readonly logGroupName?: typeof Schema_String.Type;
  readonly logStreamNamePrefix?: typeof Schema_String.Type;
};

export const ParametricS3MonitoringConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      logUri: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(10280),
            schemaPattern_20,
          ),
        ),
      ),
    }).annotate({ identifier: "ParametricS3MonitoringConfiguration" }),
  );

export type ParametricS3MonitoringConfiguration = {
  readonly logUri?: typeof Schema_String.Type;
};

export const TemplateParameterDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TemplateParameterDataType" }),
);

export type TemplateParameterDataType = typeof Schema_String.Type;

export const AllowAWSToRetainLogs = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AllowAWSToRetainLogs" }),
);

export type AllowAWSToRetainLogs = typeof Schema_String.Type;

export const SecureNamespaceInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_18,
        ),
      ),
    ),
    namespace: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_25,
        ),
      ),
    ),
  }).annotate({ identifier: "SecureNamespaceInfo" }),
);

export type SecureNamespaceInfo = {
  readonly clusterId?: typeof Schema_String.Type;
  readonly namespace?: typeof Schema_String.Type;
};

export const CertificateProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CertificateProviderType" }),
);

export type CertificateProviderType = typeof Schema_String.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: TagMap;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(60),
      isMaxCodePoints(500),
      schemaPattern_14,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagMap;
};

export const UpdateVirtualClusterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      schedulerConfiguration: optionalKey(
        optionalRestJsonMember(SchedulerConfiguration),
      ),
      clientToken: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
    }),
);

export type UpdateVirtualClusterRequest = {
  readonly id: typeof Schema_String.Type;
  readonly schedulerConfiguration?: SchedulerConfiguration;
  readonly clientToken: typeof Schema_String.Type;
};

export const GetManagedEndpointSessionCredentialsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      credentials: optionalKey(optionalRestJsonMember(Credentials)),
      endpointCredentials: optionalKey(optionalRestJsonMember(Credentials)),
      expiresAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetManagedEndpointSessionCredentialsResponseContent = {
  readonly id?: typeof Schema_String.Type;
  readonly credentials?: Credentials;
  readonly endpointCredentials?: Credentials;
  readonly expiresAt?: typeof Schema_String.Type;
};

export const ListJobRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    virtualClusterId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    createdBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    states: optionalKey(
      optionalRestJsonMember(
        Schema_Array(JobRunState).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListJobRunsRequest = {
  readonly virtualClusterId: typeof Schema_String.Type;
  readonly createdBefore?: typeof Schema_String.Type;
  readonly createdAfter?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly states?: ReadonlyArray<JobRunState>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListManagedEndpointsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      virtualClusterId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      createdBefore: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      createdAfter: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      types: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(64),
              schemaPattern_2,
            ),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      states: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EndpointState).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListManagedEndpointsRequest = {
  readonly virtualClusterId: typeof Schema_String.Type;
  readonly createdBefore?: typeof Schema_String.Type;
  readonly createdAfter?: typeof Schema_String.Type;
  readonly types?: ReadonlyArray<typeof Schema_String.Type>;
  readonly states?: ReadonlyArray<EndpointState>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListVirtualClustersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerProviderId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    containerProviderType: optionalKey(
      optionalRestJsonMember(ContainerProviderType),
    ),
    createdAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    states: optionalKey(
      optionalRestJsonMember(
        Schema_Array(VirtualClusterState).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    eksAccessEntryIntegrated: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type ListVirtualClustersRequest = {
  readonly containerProviderId?: typeof Schema_String.Type;
  readonly containerProviderType?: ContainerProviderType;
  readonly createdAfter?: typeof Schema_String.Type;
  readonly createdBefore?: typeof Schema_String.Type;
  readonly states?: ReadonlyArray<VirtualClusterState>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly eksAccessEntryIntegrated?: typeof Schema_Boolean.Type;
};

export const JobDriver = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sparkSubmitJobDriver: optionalKey(
      optionalRestJsonMember(SparkSubmitJobDriver),
    ),
    sparkSqlJobDriver: optionalKey(optionalRestJsonMember(SparkSqlJobDriver)),
  }).annotate({ identifier: "JobDriver" }),
);

export type JobDriver = {
  readonly sparkSubmitJobDriver?: SparkSubmitJobDriver;
  readonly sparkSqlJobDriver?: SparkSqlJobDriver;
};

export const Configuration: Codec<Configuration> =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      classification: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_2,
      ),
      properties: optionalKey(optionalRestJsonMember(SensitivePropertiesMap)),
      configurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            suspend((): Codec<Configuration> => Configuration),
          ).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
    }).annotate({ identifier: "Configuration" }),
  );

export type Configuration = {
  readonly classification: typeof Schema_String.Type;
  readonly properties?: SensitivePropertiesMap;
  readonly configurations?: ReadonlyArray<Configuration>;
};

export const ContainerInfo = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        eksInfo: EksInfo,
      }).annotate({ title: "eksInfo" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ContainerInfo" }),
);

export type ContainerInfo = {
  readonly eksInfo: EksInfo;
};

export const AuthenticationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      identityCenterConfiguration: optionalKey(
        optionalRestJsonMember(IdentityCenterConfiguration),
      ),
      iamConfiguration: optionalKey(optionalRestJsonMember(IAMConfiguration)),
    }).annotate({ identifier: "AuthenticationConfiguration" }),
);

export type AuthenticationConfiguration = {
  readonly identityCenterConfiguration?: IdentityCenterConfiguration;
  readonly iamConfiguration?: IAMConfiguration;
};

export const ParametricMonitoringConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      persistentAppUI: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_23,
          ),
        ),
      ),
      cloudWatchMonitoringConfiguration: optionalKey(
        optionalRestJsonMember(ParametricCloudWatchMonitoringConfiguration),
      ),
      s3MonitoringConfiguration: optionalKey(
        optionalRestJsonMember(ParametricS3MonitoringConfiguration),
      ),
    }).annotate({ identifier: "ParametricMonitoringConfiguration" }),
  );

export type ParametricMonitoringConfiguration = {
  readonly persistentAppUI?: typeof Schema_String.Type;
  readonly cloudWatchMonitoringConfiguration?: ParametricCloudWatchMonitoringConfiguration;
  readonly s3MonitoringConfiguration?: ParametricS3MonitoringConfiguration;
};

export const TemplateParameterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: optionalKey(optionalRestJsonMember(TemplateParameterDataType)),
      defaultValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "TemplateParameterConfiguration" }),
);

export type TemplateParameterConfiguration = {
  readonly type?: TemplateParameterDataType;
  readonly defaultValue?: typeof Schema_String.Type;
};

export const ManagedLogs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    allowAWSToRetainLogs: optionalKey(
      optionalRestJsonMember(AllowAWSToRetainLogs),
    ),
    encryptionKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "ManagedLogs" }),
);

export type ManagedLogs = {
  readonly allowAWSToRetainLogs?: AllowAWSToRetainLogs;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
};

export const LakeFormationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authorizedSessionTagValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_27,
        ),
      ),
    ),
    secureNamespaceInfo: optionalKey(
      optionalRestJsonMember(SecureNamespaceInfo),
    ),
    queryEngineRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "LakeFormationConfiguration" }),
);

export type LakeFormationConfiguration = {
  readonly authorizedSessionTagValue?: typeof Schema_String.Type;
  readonly secureNamespaceInfo?: SecureNamespaceInfo;
  readonly queryEngineRoleArn?: typeof Schema_String.Type;
};

export const TLSCertificateConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      certificateProviderType: optionalKey(
        optionalRestJsonMember(CertificateProviderType),
      ),
      publicCertificateSecretArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(2048),
            schemaPattern_30,
          ),
        ),
      ),
      privateCertificateSecretArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(2048),
            schemaPattern_30,
          ),
        ),
      ),
    }).annotate({ identifier: "TLSCertificateConfiguration" }),
);

export type TLSCertificateConfiguration = {
  readonly certificateProviderType?: CertificateProviderType;
  readonly publicCertificateSecretArn?: typeof Schema_String.Type;
  readonly privateCertificateSecretArn?: typeof Schema_String.Type;
};

export const ContainerProvider = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: ContainerProviderType,
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_18,
    ),
    info: optionalKey(optionalRestJsonMember(ContainerInfo)),
  }).annotate({ identifier: "ContainerProvider" }),
);

export type ContainerProvider = {
  readonly type: ContainerProviderType;
  readonly id: typeof Schema_String.Type;
  readonly info?: ContainerInfo;
};

export const ParametricConfigurationOverrides =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      applicationConfiguration: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Configuration).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      monitoringConfiguration: optionalKey(
        optionalRestJsonMember(ParametricMonitoringConfiguration),
      ),
    }).annotate({ identifier: "ParametricConfigurationOverrides" }),
  );

export type ParametricConfigurationOverrides = {
  readonly applicationConfiguration?: ReadonlyArray<Configuration>;
  readonly monitoringConfiguration?: ParametricMonitoringConfiguration;
};

export const TemplateParameterConfigurationMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, TemplateParameterConfiguration).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(100).annotate({
        expected: "a value with at most 100 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_21,
        ),
      ).annotate({
        identifier: "TemplateParameterConfigurationMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type TemplateParameterConfigurationMap = Readonly<
  Record<typeof Schema_String.Type, TemplateParameterConfiguration>
>;

export const MonitoringConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    managedLogs: optionalKey(optionalRestJsonMember(ManagedLogs)),
    persistentAppUI: optionalKey(optionalRestJsonMember(PersistentAppUI)),
    cloudWatchMonitoringConfiguration: optionalKey(
      optionalRestJsonMember(CloudWatchMonitoringConfiguration),
    ),
    s3MonitoringConfiguration: optionalKey(
      optionalRestJsonMember(S3MonitoringConfiguration),
    ),
    containerLogRotationConfiguration: optionalKey(
      optionalRestJsonMember(ContainerLogRotationConfiguration),
    ),
  }).annotate({ identifier: "MonitoringConfiguration" }),
);

export type MonitoringConfiguration = {
  readonly managedLogs?: ManagedLogs;
  readonly persistentAppUI?: PersistentAppUI;
  readonly cloudWatchMonitoringConfiguration?: CloudWatchMonitoringConfiguration;
  readonly s3MonitoringConfiguration?: S3MonitoringConfiguration;
  readonly containerLogRotationConfiguration?: ContainerLogRotationConfiguration;
};

export const InTransitEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tlsCertificateConfiguration: optionalKey(
        optionalRestJsonMember(TLSCertificateConfiguration),
      ),
    }).annotate({ identifier: "InTransitEncryptionConfiguration" }),
  );

export type InTransitEncryptionConfiguration = {
  readonly tlsCertificateConfiguration?: TLSCertificateConfiguration;
};

export const CreateVirtualClusterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
      containerProvider: ContainerProvider,
      clientToken: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      securityConfigurationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      sessionEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      schedulerConfiguration: optionalKey(
        optionalRestJsonMember(SchedulerConfiguration),
      ),
    }),
);

export type CreateVirtualClusterRequest = {
  readonly name: typeof Schema_String.Type;
  readonly containerProvider: ContainerProvider;
  readonly clientToken: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly securityConfigurationId?: typeof Schema_String.Type;
  readonly sessionEnabled?: typeof Schema_Boolean.Type;
  readonly schedulerConfiguration?: SchedulerConfiguration;
};

export const VirtualCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(60),
          isMaxCodePoints(1024),
          schemaPattern_11,
        ),
      ),
    ),
    state: optionalKey(optionalRestJsonMember(VirtualClusterState)),
    containerProvider: optionalKey(optionalRestJsonMember(ContainerProvider)),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    securityConfigurationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    sessionEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    schedulerConfiguration: optionalKey(
      optionalRestJsonMember(SchedulerConfiguration),
    ),
    schedulerStatus: optionalKey(optionalRestJsonMember(SchedulerStatus)),
    stateDetails: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    failureReason: optionalKey(optionalRestJsonMember(FailureReason)),
  }).annotate({ identifier: "VirtualCluster" }),
);

export type VirtualCluster = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly state?: VirtualClusterState;
  readonly containerProvider?: ContainerProvider;
  readonly createdAt?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly securityConfigurationId?: typeof Schema_String.Type;
  readonly sessionEnabled?: typeof Schema_Boolean.Type;
  readonly schedulerConfiguration?: SchedulerConfiguration;
  readonly schedulerStatus?: SchedulerStatus;
  readonly stateDetails?: typeof Schema_String.Type;
  readonly failureReason?: FailureReason;
};

export const JobTemplateData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    executionRoleArn: Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(2048),
      schemaPattern_16,
    ),
    releaseLabel: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_17,
    ),
    configurationOverrides: optionalKey(
      optionalRestJsonMember(ParametricConfigurationOverrides),
    ),
    jobDriver: JobDriver,
    parameterConfiguration: optionalKey(
      optionalRestJsonMember(TemplateParameterConfigurationMap),
    ),
    jobTags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "JobTemplateData" }),
);

export type JobTemplateData = {
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly releaseLabel: typeof Schema_String.Type;
  readonly configurationOverrides?: ParametricConfigurationOverrides;
  readonly jobDriver: JobDriver;
  readonly parameterConfiguration?: TemplateParameterConfigurationMap;
  readonly jobTags?: TagMap;
};

export const ConfigurationOverrides = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationConfiguration: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Configuration).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
    monitoringConfiguration: optionalKey(
      optionalRestJsonMember(MonitoringConfiguration),
    ),
  }).annotate({ identifier: "ConfigurationOverrides" }),
);

export type ConfigurationOverrides = {
  readonly applicationConfiguration?: ReadonlyArray<Configuration>;
  readonly monitoringConfiguration?: MonitoringConfiguration;
};

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inTransitEncryptionConfiguration: optionalKey(
      optionalRestJsonMember(InTransitEncryptionConfiguration),
    ),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = {
  readonly inTransitEncryptionConfiguration?: InTransitEncryptionConfiguration;
};

export const DescribeVirtualClusterResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      virtualCluster: optionalKey(optionalRestJsonMember(VirtualCluster)),
    }),
  );

export type DescribeVirtualClusterResponseContent = {
  readonly virtualCluster?: VirtualCluster;
};

export const ListVirtualClustersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      virtualClusters: optionalKey(
        optionalRestJsonMember(Schema_Array(VirtualCluster)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListVirtualClustersResponseContent = {
  readonly virtualClusters?: ReadonlyArray<VirtualCluster>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateVirtualClusterResponseContent =
  DescribeVirtualClusterResponseContent;

export type UpdateVirtualClusterResponseContent = {
  readonly virtualCluster?: VirtualCluster;
};

export const CreateJobTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_3,
    ),
    clientToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    jobTemplateData: JobTemplateData,
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type CreateJobTemplateRequest = {
  readonly name: typeof Schema_String.Type;
  readonly clientToken: typeof Schema_String.Type;
  readonly jobTemplateData: JobTemplateData;
  readonly tags?: TagMap;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const JobTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(60),
          isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    jobTemplateData: JobTemplateData,
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    decryptionError: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "JobTemplate" }),
);

export type JobTemplate = {
  readonly name?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly jobTemplateData: JobTemplateData;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly decryptionError?: typeof Schema_String.Type;
};

export const CreateManagedEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
      virtualClusterId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      type: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      releaseLabel: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_6,
      ),
      executionRoleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      certificateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(44),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      configurationOverrides: optionalKey(
        optionalRestJsonMember(ConfigurationOverrides),
      ),
      clientToken: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      sessionIdleTimeoutInMinutes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type CreateManagedEndpointRequest = {
  readonly name: typeof Schema_String.Type;
  readonly virtualClusterId: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly releaseLabel: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly certificateArn?: typeof Schema_String.Type;
  readonly configurationOverrides?: ConfigurationOverrides;
  readonly clientToken: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly sessionIdleTimeoutInMinutes?: typeof Schema_Number.Type;
};

export const StartJobRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    virtualClusterId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    clientToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    executionRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    releaseLabel: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ),
    ),
    jobDriver: optionalKey(optionalRestJsonMember(JobDriver)),
    configurationOverrides: optionalKey(
      optionalRestJsonMember(ConfigurationOverrides),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    jobTemplateId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    jobTemplateParameters: optionalKey(
      optionalRestJsonMember(TemplateParameterInputMap),
    ),
    retryPolicyConfiguration: optionalKey(
      optionalRestJsonMember(RetryPolicyConfiguration),
    ),
  }),
);

export type StartJobRunRequest = {
  readonly name?: typeof Schema_String.Type;
  readonly virtualClusterId: typeof Schema_String.Type;
  readonly clientToken: typeof Schema_String.Type;
  readonly executionRoleArn?: typeof Schema_String.Type;
  readonly releaseLabel?: typeof Schema_String.Type;
  readonly jobDriver?: JobDriver;
  readonly configurationOverrides?: ConfigurationOverrides;
  readonly tags?: TagMap;
  readonly jobTemplateId?: typeof Schema_String.Type;
  readonly jobTemplateParameters?: TemplateParameterInputMap;
  readonly retryPolicyConfiguration?: RetryPolicyConfiguration;
};

export const JobRun = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    virtualClusterId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(60),
          isMaxCodePoints(1024),
          schemaPattern_15,
        ),
      ),
    ),
    state: optionalKey(optionalRestJsonMember(JobRunState)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    executionRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    releaseLabel: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ),
    ),
    configurationOverrides: optionalKey(
      optionalRestJsonMember(ConfigurationOverrides),
    ),
    jobDriver: optionalKey(optionalRestJsonMember(JobDriver)),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    finishedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    stateDetails: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    failureReason: optionalKey(optionalRestJsonMember(FailureReason)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    retryPolicyConfiguration: optionalKey(
      optionalRestJsonMember(RetryPolicyConfiguration),
    ),
    retryPolicyExecution: optionalKey(
      optionalRestJsonMember(RetryPolicyExecution),
    ),
  }).annotate({ identifier: "JobRun" }),
);

export type JobRun = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly virtualClusterId?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly state?: JobRunState;
  readonly clientToken?: typeof Schema_String.Type;
  readonly executionRoleArn?: typeof Schema_String.Type;
  readonly releaseLabel?: typeof Schema_String.Type;
  readonly configurationOverrides?: ConfigurationOverrides;
  readonly jobDriver?: JobDriver;
  readonly createdAt?: typeof Schema_String.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly finishedAt?: typeof Schema_String.Type;
  readonly stateDetails?: typeof Schema_String.Type;
  readonly failureReason?: FailureReason;
  readonly tags?: TagMap;
  readonly retryPolicyConfiguration?: RetryPolicyConfiguration;
  readonly retryPolicyExecution?: RetryPolicyExecution;
};

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(60),
          isMaxCodePoints(1024),
          schemaPattern_9,
        ),
      ),
    ),
    virtualClusterId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    type: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    state: optionalKey(optionalRestJsonMember(EndpointState)),
    releaseLabel: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ),
    ),
    executionRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    certificateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(44),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    certificateAuthority: optionalKey(optionalRestJsonMember(Certificate)),
    configurationOverrides: optionalKey(
      optionalRestJsonMember(ConfigurationOverrides),
    ),
    serverUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(10280),
          schemaPattern_20,
        ),
      ),
    ),
    authProxyUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(10280),
          schemaPattern_20,
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    securityGroup: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    subnetIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    stateDetails: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    failureReason: optionalKey(optionalRestJsonMember(FailureReason)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "Endpoint" }),
);

export type Endpoint = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly virtualClusterId?: typeof Schema_String.Type;
  readonly type?: typeof Schema_String.Type;
  readonly state?: EndpointState;
  readonly releaseLabel?: typeof Schema_String.Type;
  readonly executionRoleArn?: typeof Schema_String.Type;
  readonly certificateArn?: typeof Schema_String.Type;
  readonly certificateAuthority?: Certificate;
  readonly configurationOverrides?: ConfigurationOverrides;
  readonly serverUrl?: typeof Schema_String.Type;
  readonly authProxyUrl?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly securityGroup?: typeof Schema_String.Type;
  readonly subnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly stateDetails?: typeof Schema_String.Type;
  readonly failureReason?: FailureReason;
  readonly tags?: TagMap;
};

export const AuthorizationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lakeFormationConfiguration: optionalKey(
      optionalRestJsonMember(LakeFormationConfiguration),
    ),
    encryptionConfiguration: optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
  }).annotate({ identifier: "AuthorizationConfiguration" }),
);

export type AuthorizationConfiguration = {
  readonly lakeFormationConfiguration?: LakeFormationConfiguration;
  readonly encryptionConfiguration?: EncryptionConfiguration;
};

export const DescribeJobTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobTemplate: optionalKey(optionalRestJsonMember(JobTemplate)),
    }),
  );

export type DescribeJobTemplateResponseContent = {
  readonly jobTemplate?: JobTemplate;
};

export const ListJobTemplatesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      templates: optionalKey(optionalRestJsonMember(Schema_Array(JobTemplate))),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListJobTemplatesResponseContent = {
  readonly templates?: ReadonlyArray<JobTemplate>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const DescribeJobRunResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobRun: optionalKey(optionalRestJsonMember(JobRun)),
    }),
);

export type DescribeJobRunResponseContent = {
  readonly jobRun?: JobRun;
};

export const ListJobRunsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobRuns: optionalKey(optionalRestJsonMember(Schema_Array(JobRun))),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListJobRunsResponseContent = {
  readonly jobRuns?: ReadonlyArray<JobRun>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const DescribeManagedEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      endpoint: optionalKey(optionalRestJsonMember(Endpoint)),
    }),
  );

export type DescribeManagedEndpointResponseContent = {
  readonly endpoint?: Endpoint;
};

export const ListManagedEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      endpoints: optionalKey(optionalRestJsonMember(Schema_Array(Endpoint))),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListManagedEndpointsResponseContent = {
  readonly endpoints?: ReadonlyArray<Endpoint>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SecurityConfigurationData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authorizationConfiguration: optionalKey(
      optionalRestJsonMember(AuthorizationConfiguration),
    ),
    authenticationConfiguration: optionalKey(
      optionalRestJsonMember(AuthenticationConfiguration),
    ),
  }).annotate({ identifier: "SecurityConfigurationData" }),
);

export type SecurityConfigurationData = {
  readonly authorizationConfiguration?: AuthorizationConfiguration;
  readonly authenticationConfiguration?: AuthenticationConfiguration;
};

export const CreateSecurityConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
      containerProvider: optionalKey(optionalRestJsonMember(ContainerProvider)),
      securityConfigurationData: SecurityConfigurationData,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateSecurityConfigurationRequest = {
  readonly clientToken: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly containerProvider?: ContainerProvider;
  readonly securityConfigurationData: SecurityConfigurationData;
  readonly tags?: TagMap;
};

export const SecurityConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(60),
          isMaxCodePoints(1024),
          schemaPattern_10,
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    securityConfigurationData: optionalKey(
      optionalRestJsonMember(SecurityConfigurationData),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "SecurityConfiguration" }),
);

export type SecurityConfiguration = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly securityConfigurationData?: SecurityConfigurationData;
  readonly tags?: TagMap;
};

export const DescribeSecurityConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      securityConfiguration: optionalKey(
        optionalRestJsonMember(SecurityConfiguration),
      ),
    }),
  );

export type DescribeSecurityConfigurationResponseContent = {
  readonly securityConfiguration?: SecurityConfiguration;
};

export const ListSecurityConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      securityConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(SecurityConfiguration)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListSecurityConfigurationsResponseContent = {
  readonly securityConfigurations?: ReadonlyArray<SecurityConfiguration>;
  readonly nextToken?: typeof Schema_String.Type;
};

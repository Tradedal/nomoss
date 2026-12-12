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
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z0-9-]*):kms:.+:(\\d{12})?:key\\/[(0-9a-zA-Z)-?]+|\\$\\{[a-zA-Z]\\w*\\})$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/jobtemplates\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\.\\-_/A-Za-z0-9]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):iam::(\\d{12})?:(role((\\u002F)|(\\u002F[\\u0021-\\u007F]+\\u002F))[\\w+=,.@-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):acm:.+:(\\d{12}):certificate\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/virtualclusters\\/[0-9a-zA-Z]+\\/endpoints\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/securityconfigurations\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/virtualclusters\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*\\S.*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((?!.*-s3alias)(?!xn--.*)[a-z0-9][-a-z0-9.]*)?[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/virtualclusters\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\\d{12}):\\/virtualclusters\\/[0-9a-zA-Z]+\\/jobruns\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(^arn:(aws[a-zA-Z0-9-]*):iam::(\\d{12})?:(role((\\u002F)|(\\u002F[\\u0021-\\u007F]+\\u002F))[\\w+=,.@-]+)$)|([\\.\\-_#A-Za-z0-9\\$\\{\\}]+)$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([\\.\\-_/A-Za-z0-9]+|\\$\\{[a-zA-Z]\\w*\\})$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z][A-Za-z0-9\\-_]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):(iam|sts)::(\\d{12})?:[\\w/+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\r\\n\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\.\\-_#A-Za-z0-9]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{4}|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{2}==)?$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9\\$\\{\\}]+$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d+(\\.\\d+)?[KMG][Bb]?$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9]([-a-z0-9]*[a-z0-9])?$", "u"),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$", "u"),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9 ]+$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):sso:::instance\\/ssoins-[0-9a-zA-Z/\\\\-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):sso:::application\\/ssoins-[0-9a-zA-Z/\\\\-_]+\\/apl-[0-9a-zA-Z/\\\\-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):secretsmanager:.+:(\\d{12}):secret:[0-9a-zA-Z/_+=.@-]+$",
      "u",
    ),
  ),
);

export const CancelJobRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    virtualClusterId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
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
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      virtualClusterId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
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
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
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
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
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
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(60),
            Schema_isMaxCodePoints(1024),
            schemaPattern_5,
          ),
        ),
      ),
      createdAt: Schema_optionalKey(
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
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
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
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(60),
            Schema_isMaxCodePoints(1024),
            schemaPattern_9,
          ),
        ),
      ),
      virtualClusterId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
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
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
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
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(60),
            Schema_isMaxCodePoints(1024),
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
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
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
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(60),
            Schema_isMaxCodePoints(1024),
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
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type DeleteJobTemplateRequest = {
  readonly id: typeof Schema_String.Type;
};

export const DeleteJobTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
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
    Schema_Struct({
      endpointIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      virtualClusterIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      executionRoleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      credentialType: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_12,
      ),
      durationInSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      logContext: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern_13,
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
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
  Schema_Struct({
    createdAfter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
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
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(60),
      Schema_isMaxCodePoints(500),
      schemaPattern_14,
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const StartJobRunResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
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
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(60),
          Schema_isMaxCodePoints(1024),
          schemaPattern_15,
        ),
      ),
    ),
    virtualClusterId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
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
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(60),
      Schema_isMaxCodePoints(500),
      schemaPattern_14,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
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
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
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
  Schema_Struct({
    maxInQueueJobRuns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    maxConcurrentJobRuns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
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
  Schema_Union(
    [
      Schema_Struct({
        token: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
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
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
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
  Schema_Struct({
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
  Schema_Struct({
    currentAttemptCount: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "RetryPolicyExecution" }),
);

export type RetryPolicyExecution = {
  readonly currentAttemptCount: typeof Schema_Number.Type;
};

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(44),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    certificateData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(5000),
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
  Schema_Struct({
    currentInQueueJobRuns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    currentConcurrentJobRuns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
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
  Schema_Struct({
    entryPoint: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    entryPointArguments: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10280),
            schemaPattern_2,
          ),
        ),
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
  }).annotate({ identifier: "SparkSubmitJobDriver" }),
);

export type SparkSubmitJobDriver = {
  readonly entryPoint: typeof Schema_String.Type;
  readonly entryPointArguments?: ReadonlyArray<typeof Schema_String.Type>;
  readonly sparkSubmitParameters?: typeof Schema_String.Type;
};

export const SparkSqlJobDriver = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entryPoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    sparkSqlParameters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(102400),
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
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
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
    Schema_Struct({
      logGroupName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_3,
      ),
      logStreamNamePrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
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
  Schema_Struct({
    logUri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10280),
      schemaPattern_20,
    ),
    encryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(2048),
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
    Schema_Struct({
      rotationSize: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(12),
        schemaPattern_24,
      ),
      maxFilesToKeep: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(50).annotate({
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
  Schema_Struct({
    namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_25,
        ),
      ),
    ),
    nodeLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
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
    Schema_Struct({
      enableIdentityCenter: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      identityCenterApplicationAssignmentRequired: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      identityCenterInstanceARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(1224),
            schemaPattern_28,
          ),
        ),
      ),
      emrIdentityCenterApplicationARN: Schema_optionalKey(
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
  Schema_Struct({
    systemRole: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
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
    Schema_Struct({
      logGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_23,
          ),
        ),
      ),
      logStreamNamePrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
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
    Schema_Struct({
      logUri: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10280),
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
  Schema_Struct({
    clusterId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_18,
        ),
      ),
    ),
    namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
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
      Schema_isMaxCodePoints(500),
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
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      schedulerConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SchedulerConfiguration),
      ),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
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
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      credentials: Schema_optionalKey(optionalRestJsonMember(Credentials)),
      endpointCredentials: Schema_optionalKey(
        optionalRestJsonMember(Credentials),
      ),
      expiresAt: Schema_optionalKey(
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
  Schema_Struct({
    virtualClusterId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    createdBefore: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdAfter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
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
    states: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(JobRunState).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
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
    Schema_Struct({
      virtualClusterId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      createdBefore: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      createdAfter: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      types: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
              schemaPattern_2,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
      states: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(EndpointState).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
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
  Schema_Struct({
    containerProviderId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    containerProviderType: Schema_optionalKey(
      optionalRestJsonMember(ContainerProviderType),
    ),
    createdAfter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    states: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(VirtualClusterState).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    eksAccessEntryIntegrated: Schema_optionalKey(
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
  Schema_Struct({
    sparkSubmitJobDriver: Schema_optionalKey(
      optionalRestJsonMember(SparkSubmitJobDriver),
    ),
    sparkSqlJobDriver: Schema_optionalKey(
      optionalRestJsonMember(SparkSqlJobDriver),
    ),
  }).annotate({ identifier: "JobDriver" }),
);

export type JobDriver = {
  readonly sparkSubmitJobDriver?: SparkSubmitJobDriver;
  readonly sparkSqlJobDriver?: SparkSqlJobDriver;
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

export const ContainerInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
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
    Schema_Struct({
      identityCenterConfiguration: Schema_optionalKey(
        optionalRestJsonMember(IdentityCenterConfiguration),
      ),
      iamConfiguration: Schema_optionalKey(
        optionalRestJsonMember(IAMConfiguration),
      ),
    }).annotate({ identifier: "AuthenticationConfiguration" }),
);

export type AuthenticationConfiguration = {
  readonly identityCenterConfiguration?: IdentityCenterConfiguration;
  readonly iamConfiguration?: IAMConfiguration;
};

export const ParametricMonitoringConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      persistentAppUI: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_23,
          ),
        ),
      ),
      cloudWatchMonitoringConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ParametricCloudWatchMonitoringConfiguration),
      ),
      s3MonitoringConfiguration: Schema_optionalKey(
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
    Schema_Struct({
      type: Schema_optionalKey(
        optionalRestJsonMember(TemplateParameterDataType),
      ),
      defaultValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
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
  Schema_Struct({
    allowAWSToRetainLogs: Schema_optionalKey(
      optionalRestJsonMember(AllowAWSToRetainLogs),
    ),
    encryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(2048),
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
  Schema_Struct({
    authorizedSessionTagValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_27,
        ),
      ),
    ),
    secureNamespaceInfo: Schema_optionalKey(
      optionalRestJsonMember(SecureNamespaceInfo),
    ),
    queryEngineRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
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
    Schema_Struct({
      certificateProviderType: Schema_optionalKey(
        optionalRestJsonMember(CertificateProviderType),
      ),
      publicCertificateSecretArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(2048),
            schemaPattern_30,
          ),
        ),
      ),
      privateCertificateSecretArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(2048),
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
  Schema_Struct({
    type: ContainerProviderType,
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_18,
    ),
    info: Schema_optionalKey(optionalRestJsonMember(ContainerInfo)),
  }).annotate({ identifier: "ContainerProvider" }),
);

export type ContainerProvider = {
  readonly type: ContainerProviderType;
  readonly id: typeof Schema_String.Type;
  readonly info?: ContainerInfo;
};

export const ParametricConfigurationOverrides =
  /* @__PURE__ */ initializeSchema(() =>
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
      Schema_isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema_isMaxProperties(100).annotate({
        expected: "a value with at most 100 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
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
  Schema_Struct({
    managedLogs: Schema_optionalKey(optionalRestJsonMember(ManagedLogs)),
    persistentAppUI: Schema_optionalKey(
      optionalRestJsonMember(PersistentAppUI),
    ),
    cloudWatchMonitoringConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CloudWatchMonitoringConfiguration),
    ),
    s3MonitoringConfiguration: Schema_optionalKey(
      optionalRestJsonMember(S3MonitoringConfiguration),
    ),
    containerLogRotationConfiguration: Schema_optionalKey(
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
    Schema_Struct({
      tlsCertificateConfiguration: Schema_optionalKey(
        optionalRestJsonMember(TLSCertificateConfiguration),
      ),
    }).annotate({ identifier: "InTransitEncryptionConfiguration" }),
  );

export type InTransitEncryptionConfiguration = {
  readonly tlsCertificateConfiguration?: TLSCertificateConfiguration;
};

export const CreateVirtualClusterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      containerProvider: ContainerProvider,
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      securityConfigurationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      sessionEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      schedulerConfiguration: Schema_optionalKey(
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
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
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
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(60),
          Schema_isMaxCodePoints(1024),
          schemaPattern_11,
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(VirtualClusterState)),
    containerProvider: Schema_optionalKey(
      optionalRestJsonMember(ContainerProvider),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    securityConfigurationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    sessionEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    schedulerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SchedulerConfiguration),
    ),
    schedulerStatus: Schema_optionalKey(
      optionalRestJsonMember(SchedulerStatus),
    ),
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
};

export const JobTemplateData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    executionRoleArn: Schema_String.check(
      Schema_isMinCodePoints(4),
      Schema_isMaxCodePoints(2048),
      schemaPattern_16,
    ),
    releaseLabel: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_17,
    ),
    configurationOverrides: Schema_optionalKey(
      optionalRestJsonMember(ParametricConfigurationOverrides),
    ),
    jobDriver: JobDriver,
    parameterConfiguration: Schema_optionalKey(
      optionalRestJsonMember(TemplateParameterConfigurationMap),
    ),
    jobTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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
  }).annotate({ identifier: "ConfigurationOverrides" }),
);

export type ConfigurationOverrides = {
  readonly applicationConfiguration?: ReadonlyArray<Configuration>;
  readonly monitoringConfiguration?: MonitoringConfiguration;
};

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inTransitEncryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(InTransitEncryptionConfiguration),
    ),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = {
  readonly inTransitEncryptionConfiguration?: InTransitEncryptionConfiguration;
};

export const DescribeVirtualClusterResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      virtualCluster: Schema_optionalKey(
        optionalRestJsonMember(VirtualCluster),
      ),
    }),
  );

export type DescribeVirtualClusterResponseContent = {
  readonly virtualCluster?: VirtualCluster;
};

export const ListVirtualClustersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      virtualClusters: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VirtualCluster)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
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
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    jobTemplateData: JobTemplateData,
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(2048),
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
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(60),
          Schema_isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    jobTemplateData: JobTemplateData,
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    decryptionError: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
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
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      virtualClusterId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      type: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      releaseLabel: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
      executionRoleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      certificateArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(44),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      configurationOverrides: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationOverrides),
      ),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      sessionIdleTimeoutInMinutes: Schema_optionalKey(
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
    virtualClusterId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    executionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    releaseLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ),
    ),
    jobDriver: Schema_optionalKey(optionalRestJsonMember(JobDriver)),
    configurationOverrides: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationOverrides),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    jobTemplateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    jobTemplateParameters: Schema_optionalKey(
      optionalRestJsonMember(TemplateParameterInputMap),
    ),
    retryPolicyConfiguration: Schema_optionalKey(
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
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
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
    virtualClusterId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(60),
          Schema_isMaxCodePoints(1024),
          schemaPattern_15,
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(JobRunState)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    executionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    releaseLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ),
    ),
    configurationOverrides: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationOverrides),
    ),
    jobDriver: Schema_optionalKey(optionalRestJsonMember(JobDriver)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    finishedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    stateDetails: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    failureReason: Schema_optionalKey(optionalRestJsonMember(FailureReason)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    retryPolicyConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RetryPolicyConfiguration),
    ),
    retryPolicyExecution: Schema_optionalKey(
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
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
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
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(60),
          Schema_isMaxCodePoints(1024),
          schemaPattern_9,
        ),
      ),
    ),
    virtualClusterId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(EndpointState)),
    releaseLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ),
    ),
    executionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    certificateArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(44),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    certificateAuthority: Schema_optionalKey(
      optionalRestJsonMember(Certificate),
    ),
    configurationOverrides: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationOverrides),
    ),
    serverUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10280),
          schemaPattern_20,
        ),
      ),
    ),
    authProxyUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10280),
          schemaPattern_20,
        ),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    securityGroup: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    subnetIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    stateDetails: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    failureReason: Schema_optionalKey(optionalRestJsonMember(FailureReason)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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
  Schema_Struct({
    lakeFormationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LakeFormationConfiguration),
    ),
    encryptionConfiguration: Schema_optionalKey(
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
    Schema_Struct({
      jobTemplate: Schema_optionalKey(optionalRestJsonMember(JobTemplate)),
    }),
  );

export type DescribeJobTemplateResponseContent = {
  readonly jobTemplate?: JobTemplate;
};

export const ListJobTemplatesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      templates: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(JobTemplate)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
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
    Schema_Struct({
      jobRun: Schema_optionalKey(optionalRestJsonMember(JobRun)),
    }),
);

export type DescribeJobRunResponseContent = {
  readonly jobRun?: JobRun;
};

export const ListJobRunsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobRuns: Schema_optionalKey(optionalRestJsonMember(Schema_Array(JobRun))),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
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
    Schema_Struct({
      endpoint: Schema_optionalKey(optionalRestJsonMember(Endpoint)),
    }),
  );

export type DescribeManagedEndpointResponseContent = {
  readonly endpoint?: Endpoint;
};

export const ListManagedEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      endpoints: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Endpoint)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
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
  Schema_Struct({
    authorizationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AuthorizationConfiguration),
    ),
    authenticationConfiguration: Schema_optionalKey(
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
    Schema_Struct({
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      containerProvider: Schema_optionalKey(
        optionalRestJsonMember(ContainerProvider),
      ),
      securityConfigurationData: SecurityConfigurationData,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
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
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(60),
          Schema_isMaxCodePoints(1024),
          schemaPattern_10,
        ),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    securityConfigurationData: Schema_optionalKey(
      optionalRestJsonMember(SecurityConfigurationData),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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
    Schema_Struct({
      securityConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SecurityConfiguration),
      ),
    }),
  );

export type DescribeSecurityConfigurationResponseContent = {
  readonly securityConfiguration?: SecurityConfiguration;
};

export const ListSecurityConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      securityConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SecurityConfiguration)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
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

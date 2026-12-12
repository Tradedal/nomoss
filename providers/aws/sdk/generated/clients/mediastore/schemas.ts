// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ \\w:\\.\\?-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x00-\\x7F]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z=/+]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:mediastore:[a-z]+-[a-z]+-\\d:\\d{12}:container\\/[\\w-]{1,255}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^\\/?(?:[A-Za-z0-9_=:\\.\\-~\\*]+\\/){0,10}(?:[A-Za-z0-9_=:\\.\\-~\\*]+)?\\/?$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u")),
);

export const ContainerName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "ContainerName" }),
  ),
);

export type ContainerName = typeof ContainerName.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_2.annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const ContainerPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8192),
    schemaPattern_3.annotate({ identifier: "ContainerPolicy" }),
  ),
);

export type ContainerPolicy = typeof ContainerPolicy.Type;

export const LifecyclePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(8192),
    schemaPattern_4.annotate({ identifier: "LifecyclePolicy" }),
  ),
);

export type LifecyclePolicy = typeof LifecyclePolicy.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_5.annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const ContainerARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_6.annotate({ identifier: "ContainerARN" }),
  ),
);

export type ContainerARN = typeof ContainerARN.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_7.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "Endpoint" }),
  ),
);

export type Endpoint = typeof Endpoint.Type;

export const ContainerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("CREATING"),
    Schema_Literal("DELETING"),
  ]).annotate({ identifier: "ContainerStatus" }),
);

export type ContainerStatus = typeof ContainerStatus.Type;

export const Origin = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "Origin" }),
  ),
);

export type Origin = typeof Origin.Type;

export const MethodName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PUT"),
    Schema_Literal("GET"),
    Schema_Literal("DELETE"),
    Schema_Literal("HEAD"),
  ]).annotate({ identifier: "MethodName" }),
);

export type MethodName = typeof MethodName.Type;

export const Header = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8192),
    schemaPattern_4.annotate({ identifier: "Header" }),
  ),
);

export type Header = typeof Header.Type;

export const ContainerLevelMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "ContainerLevelMetrics" }),
);

export type ContainerLevelMetrics = typeof ContainerLevelMetrics.Type;

export const ObjectGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(900),
    schemaPattern_8.annotate({ identifier: "ObjectGroup" }),
  ),
);

export type ObjectGroup = typeof ObjectGroup.Type;

export const ObjectGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(30),
    schemaPattern_9.annotate({ identifier: "ObjectGroupName" }),
  ),
);

export type ObjectGroupName = typeof ObjectGroupName.Type;

export const DeleteContainerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerName: ContainerName,
  }),
);

export type DeleteContainerInput = typeof DeleteContainerInput.Type;

export const DeleteContainerPolicyInput = DeleteContainerInput;

export type DeleteContainerPolicyInput = typeof DeleteContainerPolicyInput.Type;

export const DeleteCorsPolicyInput = DeleteContainerInput;

export type DeleteCorsPolicyInput = typeof DeleteCorsPolicyInput.Type;

export const DeleteLifecyclePolicyInput = DeleteContainerInput;

export type DeleteLifecyclePolicyInput = typeof DeleteLifecyclePolicyInput.Type;

export const DeleteMetricPolicyInput = DeleteContainerInput;

export type DeleteMetricPolicyInput = typeof DeleteMetricPolicyInput.Type;

export const DescribeContainerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerName: Schema_optionalKey(ContainerName),
  }),
);

export type DescribeContainerInput = typeof DescribeContainerInput.Type;

export const GetContainerPolicyInput = DeleteContainerInput;

export type GetContainerPolicyInput = typeof GetContainerPolicyInput.Type;

export const GetCorsPolicyInput = DeleteContainerInput;

export type GetCorsPolicyInput = typeof GetCorsPolicyInput.Type;

export const GetLifecyclePolicyInput = DeleteContainerInput;

export type GetLifecyclePolicyInput = typeof GetLifecyclePolicyInput.Type;

export const GetMetricPolicyInput = DeleteContainerInput;

export type GetMetricPolicyInput = typeof GetMetricPolicyInput.Type;

export const StartAccessLoggingInput = DeleteContainerInput;

export type StartAccessLoggingInput = typeof StartAccessLoggingInput.Type;

export const StopAccessLoggingInput = DeleteContainerInput;

export type StopAccessLoggingInput = typeof StopAccessLoggingInput.Type;

export const ContainerInUseException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(ErrorMessage),
  }),
);

export type ContainerInUseException = typeof ContainerInUseException.Type;

export const LimitExceededException = ContainerInUseException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const InternalServerError = ContainerInUseException;

export type InternalServerError = typeof InternalServerError.Type;

export const ContainerNotFoundException = ContainerInUseException;

export type ContainerNotFoundException = typeof ContainerNotFoundException.Type;

export const PolicyNotFoundException = ContainerInUseException;

export type PolicyNotFoundException = typeof PolicyNotFoundException.Type;

export const CorsPolicyNotFoundException = ContainerInUseException;

export type CorsPolicyNotFoundException =
  typeof CorsPolicyNotFoundException.Type;

export const GetContainerPolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Policy: ContainerPolicy,
  }),
);

export type GetContainerPolicyOutput = typeof GetContainerPolicyOutput.Type;

export const PutContainerPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerName: ContainerName,
    Policy: ContainerPolicy,
  }),
);

export type PutContainerPolicyInput = typeof PutContainerPolicyInput.Type;

export const GetLifecyclePolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LifecyclePolicy: LifecyclePolicy,
  }),
);

export type GetLifecyclePolicyOutput = typeof GetLifecyclePolicyOutput.Type;

export const PutLifecyclePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerName: ContainerName,
    LifecyclePolicy: LifecyclePolicy,
  }),
);

export type PutLifecyclePolicyInput = typeof PutLifecyclePolicyInput.Type;

export const ListContainersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListContainersInput = typeof ListContainersInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Resource: ContainerARN,
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Resource: ContainerARN,
    TagKeys: Schema_Array(TagKey),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: Schema_optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const Container = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Endpoint: Schema_optionalKey(Endpoint),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ARN: Schema_optionalKey(ContainerARN),
    Name: Schema_optionalKey(ContainerName),
    Status: Schema_optionalKey(ContainerStatus),
    AccessLoggingEnabled: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Container" }),
);

export type Container = typeof Container.Type;

export const CorsRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AllowedOrigins: Schema_Array(Origin).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
    AllowedMethods: Schema_optionalKey(
      Schema_Array(MethodName).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    AllowedHeaders: Schema_Array(Header).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
    ),
    MaxAgeSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    ExposeHeaders: Schema_optionalKey(
      Schema_Array(Header).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
  }).annotate({ identifier: "CorsRule" }),
);

export type CorsRule = typeof CorsRule.Type;

export const MetricPolicyRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObjectGroup: ObjectGroup,
    ObjectGroupName: ObjectGroupName,
  }).annotate({ identifier: "MetricPolicyRule" }),
);

export type MetricPolicyRule = typeof MetricPolicyRule.Type;

export const CreateContainerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerName: ContainerName,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateContainerInput = typeof CreateContainerInput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Resource: ContainerARN,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const CreateContainerOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Container: Container,
  }),
);

export type CreateContainerOutput = typeof CreateContainerOutput.Type;

export const DescribeContainerOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Container: Schema_optionalKey(Container),
  }),
);

export type DescribeContainerOutput = typeof DescribeContainerOutput.Type;

export const ListContainersOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Containers: Schema_Array(Container),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListContainersOutput = typeof ListContainersOutput.Type;

export const GetCorsPolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CorsPolicy: Schema_Array(CorsRule).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type GetCorsPolicyOutput = typeof GetCorsPolicyOutput.Type;

export const PutCorsPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerName: ContainerName,
    CorsPolicy: Schema_Array(CorsRule).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type PutCorsPolicyInput = typeof PutCorsPolicyInput.Type;

export const MetricPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerLevelMetrics: ContainerLevelMetrics,
    MetricPolicyRules: Schema_optionalKey(
      Schema_Array(MetricPolicyRule).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(300),
      ),
    ),
  }).annotate({ identifier: "MetricPolicy" }),
);

export type MetricPolicy = typeof MetricPolicy.Type;

export const GetMetricPolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MetricPolicy: MetricPolicy,
  }),
);

export type GetMetricPolicyOutput = typeof GetMetricPolicyOutput.Type;

export const PutMetricPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerName: ContainerName,
    MetricPolicy: MetricPolicy,
  }),
);

export type PutMetricPolicyInput = typeof PutMetricPolicyInput.Type;

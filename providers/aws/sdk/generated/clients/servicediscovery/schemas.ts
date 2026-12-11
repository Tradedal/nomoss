// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!arn:)[!-~]{1,1024}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!arn:)[!-~]{1,253}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?\\.)+[a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((?=^.{1,127}$)^([a-zA-Z0-9_][a-zA-Z0-9-_]{0,61}[a-zA-Z0-9_]|[a-zA-Z0-9])(\\.([a-zA-Z0-9_][a-zA-Z0-9-_]{0,61}[a-zA-Z0-9_]|[a-zA-Z0-9]))*$)|(^\\.$)$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]{1,1024}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9!-~]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z_/:.@-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9!-~][ \\ta-zA-Z0-9!-~]*){0,1}[a-zA-Z0-9!-~]{0,1}$",
      "u",
    ),
  ),
);

export const InvalidInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidInput = typeof InvalidInput.Type;

export const ResourceLimitExceeded = InvalidInput;

export type ResourceLimitExceeded = typeof ResourceLimitExceeded.Type;

export const NamespaceNotFound = InvalidInput;

export type NamespaceNotFound = typeof NamespaceNotFound.Type;

export const ResourceInUse = InvalidInput;

export type ResourceInUse = typeof ResourceInUse.Type;

export const ServiceNotFound = InvalidInput;

export type ServiceNotFound = typeof ServiceNotFound.Type;

export const InstanceNotFound = InvalidInput;

export type InstanceNotFound = typeof InstanceNotFound.Type;

export const RequestLimitExceeded = InvalidInput;

export type RequestLimitExceeded = typeof RequestLimitExceeded.Type;

export const DiscoverInstancesRevisionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstancesRevision: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
    }),
  );

export type DiscoverInstancesRevisionResponse =
  typeof DiscoverInstancesRevisionResponse.Type;

export const OperationNotFound = InvalidInput;

export type OperationNotFound = typeof OperationNotFound.Type;

export const ResourceNotFoundException = InvalidInput;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const CustomHealthNotFound = InvalidInput;

export type CustomHealthNotFound = typeof CustomHealthNotFound.Type;

export const ServiceAttributesLimitExceededException = InvalidInput;

export type ServiceAttributesLimitExceededException =
  typeof ServiceAttributesLimitExceededException.Type;

export const NamespaceNameHttp = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "NamespaceNameHttp" }),
  ),
);

export type NamespaceNameHttp = typeof NamespaceNameHttp.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(64).annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const ResourceDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "ResourceDescription",
    }),
  ),
);

export type ResourceDescription = typeof ResourceDescription.Type;

export const OperationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255).annotate({ identifier: "OperationId" }),
  ),
);

export type OperationId = typeof OperationId.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const NamespaceNamePrivate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(253),
    schemaPattern_2.annotate({ identifier: "NamespaceNamePrivate" }),
  ),
);

export type NamespaceNamePrivate = typeof NamespaceNamePrivate.Type;

export const NamespaceNamePublic = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(253),
    schemaPattern_3.annotate({ identifier: "NamespaceNamePublic" }),
  ),
);

export type NamespaceNamePublic = typeof NamespaceNamePublic.Type;

export const ServiceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_4.annotate({ identifier: "ServiceName" })),
);

export type ServiceName = typeof ServiceName.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255).annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const HealthCheckCustomConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FailureThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
  }).annotate({ identifier: "HealthCheckCustomConfig" }),
);

export type HealthCheckCustomConfig = typeof HealthCheckCustomConfig.Type;

export const ServiceTypeOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("HTTP").annotate({ identifier: "ServiceTypeOption" }),
);

export type ServiceTypeOption = typeof ServiceTypeOption.Type;

export const ServiceAttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255).annotate({ identifier: "ServiceAttributeKey" }),
  ),
);

export type ServiceAttributeKey = typeof ServiceAttributeKey.Type;

export const NamespaceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_5.annotate({ identifier: "NamespaceName" }),
  ),
);

export type NamespaceName = typeof NamespaceName.Type;

export const HealthStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HEALTHY"),
    Schema_Literal("UNHEALTHY"),
    Schema_Literal("ALL"),
    Schema_Literal("HEALTHY_OR_ELSE_ALL"),
  ]).annotate({ identifier: "HealthStatusFilter" }),
);

export type HealthStatusFilter = typeof HealthStatusFilter.Type;

export const AWSAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12).annotate({ identifier: "AWSAccountId" }),
  ),
);

export type AWSAccountId = typeof AWSAccountId.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(4096).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const InstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(64),
    schemaPattern_7.annotate({ identifier: "InstanceId" }),
  ),
);

export type InstanceId = typeof InstanceId.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const CustomHealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HEALTHY"),
    Schema_Literal("UNHEALTHY"),
  ]).annotate({ identifier: "CustomHealthStatus" }),
);

export type CustomHealthStatus = typeof CustomHealthStatus.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const RoutingPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MULTIVALUE"),
    Schema_Literal("WEIGHTED"),
  ]).annotate({ identifier: "RoutingPolicy" }),
);

export type RoutingPolicy = typeof RoutingPolicy.Type;

export const HealthCheckType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HTTP"),
    Schema_Literal("HTTPS"),
    Schema_Literal("TCP"),
  ]).annotate({ identifier: "HealthCheckType" }),
);

export type HealthCheckType = typeof HealthCheckType.Type;

export const ResourcePath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255).annotate({ identifier: "ResourcePath" }),
  ),
);

export type ResourcePath = typeof ResourcePath.Type;

export const ServiceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HTTP"),
    Schema_Literal("DNS_HTTP"),
    Schema_Literal("DNS"),
  ]).annotate({ identifier: "ServiceType" }),
);

export type ServiceType = typeof ServiceType.Type;

export const AttrValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_8.annotate({ identifier: "AttrValue" }),
  ),
);

export type AttrValue = typeof AttrValue.Type;

export const HealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HEALTHY"),
    Schema_Literal("UNHEALTHY"),
    Schema_Literal("UNKNOWN"),
  ]).annotate({ identifier: "HealthStatus" }),
);

export type HealthStatus = typeof HealthStatus.Type;

export const NamespaceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DNS_PUBLIC"),
    Schema_Literal("DNS_PRIVATE"),
    Schema_Literal("HTTP"),
  ]).annotate({ identifier: "NamespaceType" }),
);

export type NamespaceType = typeof NamespaceType.Type;

export const OperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATE_NAMESPACE"),
    Schema_Literal("DELETE_NAMESPACE"),
    Schema_Literal("UPDATE_NAMESPACE"),
    Schema_Literal("UPDATE_SERVICE"),
    Schema_Literal("REGISTER_INSTANCE"),
    Schema_Literal("DEREGISTER_INSTANCE"),
  ]).annotate({ identifier: "OperationType" }),
);

export type OperationType = typeof OperationType.Type;

export const OperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUBMITTED"),
    Schema_Literal("PENDING"),
    Schema_Literal("SUCCESS"),
    Schema_Literal("FAIL"),
  ]).annotate({ identifier: "OperationStatus" }),
);

export type OperationStatus = typeof OperationStatus.Type;

export const NamespaceFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TYPE"),
    Schema_Literal("NAME"),
    Schema_Literal("HTTP_NAME"),
    Schema_Literal("RESOURCE_OWNER"),
  ]).annotate({ identifier: "NamespaceFilterName" }),
);

export type NamespaceFilterName = typeof NamespaceFilterName.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "FilterValue" }),
  ),
);

export type FilterValue = typeof FilterValue.Type;

export const FilterCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQ"),
    Schema_Literal("IN"),
    Schema_Literal("BETWEEN"),
    Schema_Literal("BEGINS_WITH"),
  ]).annotate({ identifier: "FilterCondition" }),
);

export type FilterCondition = typeof FilterCondition.Type;

export const OperationFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NAMESPACE_ID"),
    Schema_Literal("SERVICE_ID"),
    Schema_Literal("STATUS"),
    Schema_Literal("TYPE"),
    Schema_Literal("UPDATE_DATE"),
  ]).annotate({ identifier: "OperationFilterName" }),
);

export type OperationFilterName = typeof OperationFilterName.Type;

export const ServiceFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NAMESPACE_ID"),
    Schema_Literal("RESOURCE_OWNER"),
  ]).annotate({ identifier: "ServiceFilterName" }),
);

export type ServiceFilterName = typeof ServiceFilterName.Type;

export const ServiceAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "ServiceAttributeValue",
    }),
  ),
);

export type ServiceAttributeValue = typeof ServiceAttributeValue.Type;

export const SOA = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TTL: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
  }).annotate({ identifier: "SOA" }),
);

export type SOA = typeof SOA.Type;

export const RecordType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SRV"),
    Schema_Literal("A"),
    Schema_Literal("AAAA"),
    Schema_Literal("CNAME"),
  ]).annotate({ identifier: "RecordType" }),
);

export type RecordType = typeof RecordType.Type;

export const SOAChange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TTL: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
  }).annotate({ identifier: "SOAChange" }),
);

export type SOAChange = typeof SOAChange.Type;

export const NamespaceAlreadyExists = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    CreatorRequestId: Schema_optionalKey(ResourceId),
    NamespaceId: Schema_optionalKey(ResourceId),
  }),
);

export type NamespaceAlreadyExists = typeof NamespaceAlreadyExists.Type;

export const OperationTargetsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ResourceId).check(
    Schema_isPropertyNames(
      Schema_Union([
        Schema_Literal("NAMESPACE"),
        Schema_Literal("SERVICE"),
        Schema_Literal("INSTANCE"),
      ]),
    ).annotate({
      identifier: "OperationTargetsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OperationTargetsMap = typeof OperationTargetsMap.Type;

export const HttpNamespaceChange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: ResourceDescription,
  }).annotate({ identifier: "HttpNamespaceChange" }),
);

export type HttpNamespaceChange = typeof HttpNamespaceChange.Type;

export const CreateHttpNamespaceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OperationId: Schema_optionalKey(OperationId),
    }),
);

export type CreateHttpNamespaceResponse =
  typeof CreateHttpNamespaceResponse.Type;

export const DuplicateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    DuplicateOperationId: Schema_optionalKey(OperationId),
  }),
);

export type DuplicateRequest = typeof DuplicateRequest.Type;

export const CreatePrivateDnsNamespaceResponse = CreateHttpNamespaceResponse;

export type CreatePrivateDnsNamespaceResponse =
  typeof CreatePrivateDnsNamespaceResponse.Type;

export const CreatePublicDnsNamespaceResponse = CreateHttpNamespaceResponse;

export type CreatePublicDnsNamespaceResponse =
  typeof CreatePublicDnsNamespaceResponse.Type;

export const DeleteNamespaceResponse = CreateHttpNamespaceResponse;

export type DeleteNamespaceResponse = typeof DeleteNamespaceResponse.Type;

export const DeregisterInstanceResponse = CreateHttpNamespaceResponse;

export type DeregisterInstanceResponse = typeof DeregisterInstanceResponse.Type;

export const RegisterInstanceResponse = CreateHttpNamespaceResponse;

export type RegisterInstanceResponse = typeof RegisterInstanceResponse.Type;

export const UpdateHttpNamespaceResponse = CreateHttpNamespaceResponse;

export type UpdateHttpNamespaceResponse =
  typeof UpdateHttpNamespaceResponse.Type;

export const UpdatePrivateDnsNamespaceResponse = CreateHttpNamespaceResponse;

export type UpdatePrivateDnsNamespaceResponse =
  typeof UpdatePrivateDnsNamespaceResponse.Type;

export const UpdatePublicDnsNamespaceResponse = CreateHttpNamespaceResponse;

export type UpdatePublicDnsNamespaceResponse =
  typeof UpdatePublicDnsNamespaceResponse.Type;

export const UpdateServiceResponse = CreateHttpNamespaceResponse;

export type UpdateServiceResponse = typeof UpdateServiceResponse.Type;

export const TooManyTagsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    ResourceName: Schema_optionalKey(AmazonResourceName),
  }),
);

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ServiceAlreadyExists = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    CreatorRequestId: Schema_optionalKey(ResourceId),
    ServiceId: Schema_optionalKey(ResourceId),
    ServiceArn: Schema_optionalKey(Arn),
  }),
);

export type ServiceAlreadyExists = typeof ServiceAlreadyExists.Type;

export const DeleteNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Arn,
  }),
);

export type DeleteNamespaceRequest = typeof DeleteNamespaceRequest.Type;

export const DeleteServiceRequest = DeleteNamespaceRequest;

export type DeleteServiceRequest = typeof DeleteServiceRequest.Type;

export const DeregisterInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceId: Arn,
    InstanceId: ResourceId,
  }),
);

export type DeregisterInstanceRequest = typeof DeregisterInstanceRequest.Type;

export const GetInstanceRequest = DeregisterInstanceRequest;

export type GetInstanceRequest = typeof GetInstanceRequest.Type;

export const GetNamespaceRequest = DeleteNamespaceRequest;

export type GetNamespaceRequest = typeof GetNamespaceRequest.Type;

export const GetServiceRequest = DeleteNamespaceRequest;

export type GetServiceRequest = typeof GetServiceRequest.Type;

export const GetServiceAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceId: Arn,
    }),
);

export type GetServiceAttributesRequest =
  typeof GetServiceAttributesRequest.Type;

export const DeleteServiceAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceId: Arn,
      Attributes: Schema_Array(ServiceAttributeKey).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(30),
      ),
    }),
);

export type DeleteServiceAttributesRequest =
  typeof DeleteServiceAttributesRequest.Type;

export const HttpProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HttpName: Schema_optionalKey(NamespaceName),
  }).annotate({ identifier: "HttpProperties" }),
);

export type HttpProperties = typeof HttpProperties.Type;

export const DiscoverInstancesRevisionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NamespaceName: NamespaceName,
      ServiceName: ServiceName,
      OwnerAccount: Schema_optionalKey(AWSAccountId),
    }),
  );

export type DiscoverInstancesRevisionRequest =
  typeof DiscoverInstancesRevisionRequest.Type;

export const GetOperationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OperationId: OperationId,
    OwnerAccount: Schema_optionalKey(AWSAccountId),
  }),
);

export type GetOperationRequest = typeof GetOperationRequest.Type;

export const GetInstancesHealthStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceId: Arn,
      Instances: Schema_optionalKey(
        Schema_Array(ResourceId).check(Schema_isMinLength(1)),
      ),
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
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type GetInstancesHealthStatusRequest =
  typeof GetInstancesHealthStatusRequest.Type;

export const ListInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceId: Arn,
    NextToken: Schema_optionalKey(NextToken),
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

export type ListInstancesRequest = typeof ListInstancesRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateInstanceCustomHealthStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceId: Arn,
      InstanceId: ResourceId,
      Status: CustomHealthStatus,
    }),
  );

export type UpdateInstanceCustomHealthStatusRequest =
  typeof UpdateInstanceCustomHealthStatusRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const HealthCheckConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: HealthCheckType,
    ResourcePath: Schema_optionalKey(ResourcePath),
    FailureThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
  }).annotate({ identifier: "HealthCheckConfig" }),
);

export type HealthCheckConfig = typeof HealthCheckConfig.Type;

export const Attributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttrValue).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
    ).annotate({
      identifier: "Attributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Attributes = typeof Attributes.Type;

export const InstanceHealthStatusMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, HealthStatus).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
      ),
    ).annotate({
      identifier: "InstanceHealthStatusMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type InstanceHealthStatusMap = typeof InstanceHealthStatusMap.Type;

export const OperationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(OperationId),
    Status: Schema_optionalKey(OperationStatus),
  }).annotate({ identifier: "OperationSummary" }),
);

export type OperationSummary = typeof OperationSummary.Type;

export const NamespaceFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NamespaceFilterName,
    Values: Schema_Array(FilterValue),
    Condition: Schema_optionalKey(FilterCondition),
  }).annotate({ identifier: "NamespaceFilter" }),
);

export type NamespaceFilter = typeof NamespaceFilter.Type;

export const OperationFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: OperationFilterName,
    Values: Schema_Array(FilterValue),
    Condition: Schema_optionalKey(FilterCondition),
  }).annotate({ identifier: "OperationFilter" }),
);

export type OperationFilter = typeof OperationFilter.Type;

export const ServiceFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ServiceFilterName,
    Values: Schema_Array(FilterValue),
    Condition: Schema_optionalKey(FilterCondition),
  }).annotate({ identifier: "ServiceFilter" }),
);

export type ServiceFilter = typeof ServiceFilter.Type;

export const ServiceAttributesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ServiceAttributeValue).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(30).annotate({
      expected: "a value with at most 30 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
      ),
    ).annotate({
      identifier: "ServiceAttributesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ServiceAttributesMap = typeof ServiceAttributesMap.Type;

export const PrivateDnsPropertiesMutable = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SOA: SOA,
    }).annotate({ identifier: "PrivateDnsPropertiesMutable" }),
);

export type PrivateDnsPropertiesMutable =
  typeof PrivateDnsPropertiesMutable.Type;

export const PublicDnsPropertiesMutable = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SOA: SOA,
  }).annotate({ identifier: "PublicDnsPropertiesMutable" }),
);

export type PublicDnsPropertiesMutable = typeof PublicDnsPropertiesMutable.Type;

export const DnsProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HostedZoneId: Schema_optionalKey(ResourceId),
    SOA: Schema_optionalKey(SOA),
  }).annotate({ identifier: "DnsProperties" }),
);

export type DnsProperties = typeof DnsProperties.Type;

export const DnsRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: RecordType,
    TTL: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
  }).annotate({ identifier: "DnsRecord" }),
);

export type DnsRecord = typeof DnsRecord.Type;

export const PrivateDnsPropertiesMutableChange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SOA: SOAChange,
    }).annotate({ identifier: "PrivateDnsPropertiesMutableChange" }),
  );

export type PrivateDnsPropertiesMutableChange =
  typeof PrivateDnsPropertiesMutableChange.Type;

export const PublicDnsPropertiesMutableChange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SOA: SOAChange,
    }).annotate({ identifier: "PublicDnsPropertiesMutableChange" }),
  );

export type PublicDnsPropertiesMutableChange =
  typeof PublicDnsPropertiesMutableChange.Type;

export const Operation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(OperationId),
    OwnerAccount: Schema_optionalKey(AWSAccountId),
    Type: Schema_optionalKey(OperationType),
    Status: Schema_optionalKey(OperationStatus),
    ErrorMessage: Schema_optionalKey(Schema_String),
    ErrorCode: Schema_optionalKey(Schema_String),
    CreateDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdateDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Targets: Schema_optionalKey(OperationTargetsMap),
  }).annotate({ identifier: "Operation" }),
);

export type Operation = typeof Operation.Type;

export const UpdateHttpNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Arn,
    UpdaterRequestId: Schema_optionalKey(ResourceId),
    Namespace: HttpNamespaceChange,
  }),
);

export type UpdateHttpNamespaceRequest = typeof UpdateHttpNamespaceRequest.Type;

export const CreateHttpNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NamespaceNameHttp,
    CreatorRequestId: Schema_optionalKey(ResourceId),
    Description: Schema_optionalKey(ResourceDescription),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateHttpNamespaceRequest = typeof CreateHttpNamespaceRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DiscoverInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamespaceName: NamespaceName,
    ServiceName: ServiceName,
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    QueryParameters: Schema_optionalKey(Attributes),
    OptionalParameters: Schema_optionalKey(Attributes),
    HealthStatus: Schema_optionalKey(HealthStatusFilter),
    OwnerAccount: Schema_optionalKey(AWSAccountId),
  }),
);

export type DiscoverInstancesRequest = typeof DiscoverInstancesRequest.Type;

export const RegisterInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceId: Arn,
    InstanceId: InstanceId,
    CreatorRequestId: Schema_optionalKey(ResourceId),
    Attributes: Attributes,
  }),
);

export type RegisterInstanceRequest = typeof RegisterInstanceRequest.Type;

export const HttpInstanceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_optionalKey(ResourceId),
    NamespaceName: Schema_optionalKey(NamespaceNameHttp),
    ServiceName: Schema_optionalKey(ServiceName),
    HealthStatus: Schema_optionalKey(HealthStatus),
    Attributes: Schema_optionalKey(Attributes),
  }).annotate({ identifier: "HttpInstanceSummary" }),
);

export type HttpInstanceSummary = typeof HttpInstanceSummary.Type;

export const Instance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: ResourceId,
    CreatorRequestId: Schema_optionalKey(ResourceId),
    Attributes: Schema_optionalKey(Attributes),
    CreatedByAccount: Schema_optionalKey(AWSAccountId),
  }).annotate({ identifier: "Instance" }),
);

export type Instance = typeof Instance.Type;

export const InstanceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ResourceId),
    Attributes: Schema_optionalKey(Attributes),
    CreatedByAccount: Schema_optionalKey(AWSAccountId),
  }).annotate({ identifier: "InstanceSummary" }),
);

export type InstanceSummary = typeof InstanceSummary.Type;

export const GetInstancesHealthStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(InstanceHealthStatusMap),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type GetInstancesHealthStatusResponse =
  typeof GetInstancesHealthStatusResponse.Type;

export const ListOperationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Operations: Schema_optionalKey(Schema_Array(OperationSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListOperationsResponse = typeof ListOperationsResponse.Type;

export const ListNamespacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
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
    Filters: Schema_optionalKey(Schema_Array(NamespaceFilter)),
  }),
);

export type ListNamespacesRequest = typeof ListNamespacesRequest.Type;

export const ListOperationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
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
    Filters: Schema_optionalKey(Schema_Array(OperationFilter)),
  }),
);

export type ListOperationsRequest = typeof ListOperationsRequest.Type;

export const ListServicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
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
    Filters: Schema_optionalKey(Schema_Array(ServiceFilter)),
  }),
);

export type ListServicesRequest = typeof ListServicesRequest.Type;

export const UpdateServiceAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceId: Arn,
      Attributes: ServiceAttributesMap,
    }),
);

export type UpdateServiceAttributesRequest =
  typeof UpdateServiceAttributesRequest.Type;

export const ServiceAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceArn: Schema_optionalKey(Arn),
    ResourceOwner: Schema_optionalKey(AWSAccountId),
    Attributes: Schema_optionalKey(ServiceAttributesMap),
  }).annotate({ identifier: "ServiceAttributes" }),
);

export type ServiceAttributes = typeof ServiceAttributes.Type;

export const PrivateDnsNamespaceProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DnsProperties: PrivateDnsPropertiesMutable,
    }).annotate({ identifier: "PrivateDnsNamespaceProperties" }),
);

export type PrivateDnsNamespaceProperties =
  typeof PrivateDnsNamespaceProperties.Type;

export const PublicDnsNamespaceProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DnsProperties: PublicDnsPropertiesMutable,
    }).annotate({ identifier: "PublicDnsNamespaceProperties" }),
);

export type PublicDnsNamespaceProperties =
  typeof PublicDnsNamespaceProperties.Type;

export const NamespaceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DnsProperties: Schema_optionalKey(DnsProperties),
    HttpProperties: Schema_optionalKey(HttpProperties),
  }).annotate({ identifier: "NamespaceProperties" }),
);

export type NamespaceProperties = typeof NamespaceProperties.Type;

export const DnsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamespaceId: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
      ),
    ),
    RoutingPolicy: Schema_optionalKey(RoutingPolicy),
    DnsRecords: Schema_Array(DnsRecord),
  }).annotate({ identifier: "DnsConfig" }),
);

export type DnsConfig = typeof DnsConfig.Type;

export const DnsConfigChange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DnsRecords: Schema_Array(DnsRecord),
  }).annotate({ identifier: "DnsConfigChange" }),
);

export type DnsConfigChange = typeof DnsConfigChange.Type;

export const PrivateDnsNamespacePropertiesChange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DnsProperties: PrivateDnsPropertiesMutableChange,
    }).annotate({ identifier: "PrivateDnsNamespacePropertiesChange" }),
  );

export type PrivateDnsNamespacePropertiesChange =
  typeof PrivateDnsNamespacePropertiesChange.Type;

export const PublicDnsNamespacePropertiesChange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DnsProperties: PublicDnsPropertiesMutableChange,
    }).annotate({ identifier: "PublicDnsNamespacePropertiesChange" }),
  );

export type PublicDnsNamespacePropertiesChange =
  typeof PublicDnsNamespacePropertiesChange.Type;

export const GetOperationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Operation: Schema_optionalKey(Operation),
  }),
);

export type GetOperationResponse = typeof GetOperationResponse.Type;

export const DiscoverInstancesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Instances: Schema_optionalKey(Schema_Array(HttpInstanceSummary)),
    InstancesRevision: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }),
);

export type DiscoverInstancesResponse = typeof DiscoverInstancesResponse.Type;

export const GetInstanceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceOwner: Schema_optionalKey(AWSAccountId),
    Instance: Schema_optionalKey(Instance),
  }),
);

export type GetInstanceResponse = typeof GetInstanceResponse.Type;

export const ListInstancesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceOwner: Schema_optionalKey(AWSAccountId),
    Instances: Schema_optionalKey(Schema_Array(InstanceSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListInstancesResponse = typeof ListInstancesResponse.Type;

export const GetServiceAttributesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceAttributes: Schema_optionalKey(ServiceAttributes),
    }),
);

export type GetServiceAttributesResponse =
  typeof GetServiceAttributesResponse.Type;

export const CreatePrivateDnsNamespaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: NamespaceNamePrivate,
      CreatorRequestId: Schema_optionalKey(ResourceId),
      Description: Schema_optionalKey(ResourceDescription),
      Vpc: ResourceId,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
      Properties: Schema_optionalKey(PrivateDnsNamespaceProperties),
    }),
  );

export type CreatePrivateDnsNamespaceRequest =
  typeof CreatePrivateDnsNamespaceRequest.Type;

export const CreatePublicDnsNamespaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: NamespaceNamePublic,
      CreatorRequestId: Schema_optionalKey(ResourceId),
      Description: Schema_optionalKey(ResourceDescription),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
      Properties: Schema_optionalKey(PublicDnsNamespaceProperties),
    }),
);

export type CreatePublicDnsNamespaceRequest =
  typeof CreatePublicDnsNamespaceRequest.Type;

export const Namespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ResourceId),
    Arn: Schema_optionalKey(Arn),
    ResourceOwner: Schema_optionalKey(AWSAccountId),
    Name: Schema_optionalKey(NamespaceName),
    Type: Schema_optionalKey(NamespaceType),
    Description: Schema_optionalKey(ResourceDescription),
    ServiceCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Properties: Schema_optionalKey(NamespaceProperties),
    CreateDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatorRequestId: Schema_optionalKey(ResourceId),
  }).annotate({ identifier: "Namespace" }),
);

export type Namespace = typeof Namespace.Type;

export const NamespaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ResourceId),
    Arn: Schema_optionalKey(Arn),
    ResourceOwner: Schema_optionalKey(AWSAccountId),
    Name: Schema_optionalKey(NamespaceName),
    Type: Schema_optionalKey(NamespaceType),
    Description: Schema_optionalKey(ResourceDescription),
    ServiceCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Properties: Schema_optionalKey(NamespaceProperties),
    CreateDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "NamespaceSummary" }),
);

export type NamespaceSummary = typeof NamespaceSummary.Type;

export const CreateServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ServiceName,
    NamespaceId: Schema_optionalKey(Arn),
    CreatorRequestId: Schema_optionalKey(ResourceId),
    Description: Schema_optionalKey(ResourceDescription),
    DnsConfig: Schema_optionalKey(DnsConfig),
    HealthCheckConfig: Schema_optionalKey(HealthCheckConfig),
    HealthCheckCustomConfig: Schema_optionalKey(HealthCheckCustomConfig),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    Type: Schema_optionalKey(ServiceTypeOption),
  }),
);

export type CreateServiceRequest = typeof CreateServiceRequest.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ResourceId),
    Arn: Schema_optionalKey(Arn),
    ResourceOwner: Schema_optionalKey(AWSAccountId),
    Name: Schema_optionalKey(ServiceName),
    NamespaceId: Schema_optionalKey(ResourceId),
    Description: Schema_optionalKey(ResourceDescription),
    InstanceCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DnsConfig: Schema_optionalKey(DnsConfig),
    Type: Schema_optionalKey(ServiceType),
    HealthCheckConfig: Schema_optionalKey(HealthCheckConfig),
    HealthCheckCustomConfig: Schema_optionalKey(HealthCheckCustomConfig),
    CreateDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatorRequestId: Schema_optionalKey(ResourceId),
    CreatedByAccount: Schema_optionalKey(AWSAccountId),
  }).annotate({ identifier: "Service" }),
);

export type Service = typeof Service.Type;

export const ServiceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ResourceId),
    Arn: Schema_optionalKey(Arn),
    ResourceOwner: Schema_optionalKey(AWSAccountId),
    Name: Schema_optionalKey(ServiceName),
    Type: Schema_optionalKey(ServiceType),
    Description: Schema_optionalKey(ResourceDescription),
    InstanceCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DnsConfig: Schema_optionalKey(DnsConfig),
    HealthCheckConfig: Schema_optionalKey(HealthCheckConfig),
    HealthCheckCustomConfig: Schema_optionalKey(HealthCheckCustomConfig),
    CreateDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedByAccount: Schema_optionalKey(AWSAccountId),
  }).annotate({ identifier: "ServiceSummary" }),
);

export type ServiceSummary = typeof ServiceSummary.Type;

export const ServiceChange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(ResourceDescription),
    DnsConfig: Schema_optionalKey(DnsConfigChange),
    HealthCheckConfig: Schema_optionalKey(HealthCheckConfig),
  }).annotate({ identifier: "ServiceChange" }),
);

export type ServiceChange = typeof ServiceChange.Type;

export const PrivateDnsNamespaceChange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(ResourceDescription),
    Properties: Schema_optionalKey(PrivateDnsNamespacePropertiesChange),
  }).annotate({ identifier: "PrivateDnsNamespaceChange" }),
);

export type PrivateDnsNamespaceChange = typeof PrivateDnsNamespaceChange.Type;

export const PublicDnsNamespaceChange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(ResourceDescription),
    Properties: Schema_optionalKey(PublicDnsNamespacePropertiesChange),
  }).annotate({ identifier: "PublicDnsNamespaceChange" }),
);

export type PublicDnsNamespaceChange = typeof PublicDnsNamespaceChange.Type;

export const GetNamespaceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Namespace: Schema_optionalKey(Namespace),
  }),
);

export type GetNamespaceResponse = typeof GetNamespaceResponse.Type;

export const ListNamespacesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Namespaces: Schema_optionalKey(Schema_Array(NamespaceSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListNamespacesResponse = typeof ListNamespacesResponse.Type;

export const CreateServiceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Service: Schema_optionalKey(Service),
  }),
);

export type CreateServiceResponse = typeof CreateServiceResponse.Type;

export const GetServiceResponse = CreateServiceResponse;

export type GetServiceResponse = typeof GetServiceResponse.Type;

export const ListServicesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Services: Schema_optionalKey(Schema_Array(ServiceSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListServicesResponse = typeof ListServicesResponse.Type;

export const UpdateServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Arn,
    Service: ServiceChange,
  }),
);

export type UpdateServiceRequest = typeof UpdateServiceRequest.Type;

export const UpdatePrivateDnsNamespaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Arn,
      UpdaterRequestId: Schema_optionalKey(ResourceId),
      Namespace: PrivateDnsNamespaceChange,
    }),
  );

export type UpdatePrivateDnsNamespaceRequest =
  typeof UpdatePrivateDnsNamespaceRequest.Type;

export const UpdatePublicDnsNamespaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Arn,
      UpdaterRequestId: Schema_optionalKey(ResourceId),
      Namespace: PublicDnsNamespaceChange,
    }),
);

export type UpdatePublicDnsNamespaceRequest =
  typeof UpdatePublicDnsNamespaceRequest.Type;

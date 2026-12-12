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
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!app-)[a-zA-Z0-9]+[a-zA-Z0-9-_ ]+$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^env-[0-9A-Za-z]{10}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^vpc-[-a-f0-9]{8}([-a-f0-9]{9})?$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x20-\\x7E]{1,64}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:refactor-spaces:[a-zA-Z0-9\\-]+:\\w{12}:[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^app-[0-9A-Za-z]{10}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!env-)[a-zA-Z0-9]+[a-zA-Z0-9-_ ]+$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_\\s\\.!\\*#@']+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^svc-[0-9A-Za-z]{10}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^rte-[0-9A-Za-z]{10}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!svc-)[a-zA-Z0-9]+[a-zA-Z0-9-_ ]+$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^tgw-[-a-f0-9]{17}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*\\S.*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(\\/([a-zA-Z0-9._:-]+|\\{[a-zA-Z0-9._:-]+\\}))+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9/\\+=]{0,2048}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-a-zA-Z0-9_]*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:).+", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^https?:\\/\\/[-a-zA-Z0-9+\\x38@#/%?=~_|!:,.;]*[-a-zA-Z0-9+\\x38@#/%=~_|]$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]{10}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:elasticloadbalancing:[a-zA-Z0-9\\-]+:\\w{12}:[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?!internal-)[a-zA-Z0-9]+[a-zA-Z0-9-_ ]+.*[^-]$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\t -~]*$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("(^(env|svc|pxy|rte|app)-([0-9A-Za-z]{10}$))", "u"),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    ResourceId: Schema_String,
    ResourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_String,
      ResourceId: Schema_String,
      ResourceType: Schema_String,
      QuotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ServiceCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    QuotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ServiceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RetryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnvironmentIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_2,
    ),
    ApplicationIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_7,
    ),
  }),
);

export type DeleteApplicationRequest = typeof DeleteApplicationRequest.Type;

export const DeleteEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnvironmentIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_2,
    ),
  }),
);

export type DeleteEnvironmentRequest = typeof DeleteEnvironmentRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_5,
      ),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DeleteRouteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnvironmentIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_2,
    ),
    ApplicationIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_7,
    ),
    RouteIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_11,
    ),
  }),
);

export type DeleteRouteRequest = typeof DeleteRouteRequest.Type;

export const DeleteServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnvironmentIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_2,
    ),
    ApplicationIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_7,
    ),
    ServiceIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_10,
    ),
  }),
);

export type DeleteServiceRequest = typeof DeleteServiceRequest.Type;

export const GetApplicationRequest = DeleteApplicationRequest;

export type GetApplicationRequest = typeof GetApplicationRequest.Type;

export const GetEnvironmentRequest = DeleteEnvironmentRequest;

export type GetEnvironmentRequest = typeof GetEnvironmentRequest.Type;

export const GetResourcePolicyRequest = DeleteResourcePolicyRequest;

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Policy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300000),
            schemaPattern_14,
          ),
        ),
      ),
    }),
  );

export type GetResourcePolicyResponseContent =
  typeof GetResourcePolicyResponseContent.Type;

export const GetRouteRequest = DeleteRouteRequest;

export type GetRouteRequest = typeof GetRouteRequest.Type;

export const GetServiceRequest = DeleteServiceRequest;

export type GetServiceRequest = typeof GetServiceRequest.Type;

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnvironmentIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_2,
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListApplicationsRequest = typeof ListApplicationsRequest.Type;

export const ListEnvironmentVpcsRequest = ListApplicationsRequest;

export type ListEnvironmentVpcsRequest = typeof ListEnvironmentVpcsRequest.Type;

export const ListEnvironmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListEnvironmentsRequest = typeof ListEnvironmentsRequest.Type;

export const ListRoutesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnvironmentIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_2,
    ),
    ApplicationIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_7,
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListRoutesRequest = typeof ListRoutesRequest.Type;

export const ListServicesRequest = ListRoutesRequest;

export type ListServicesRequest = typeof ListServicesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    Policy: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300000),
      schemaPattern_14,
    ),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const InvalidResourcePolicyException = AccessDeniedException;

export type InvalidResourcePolicyException =
  typeof InvalidResourcePolicyException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String).annotate({ format: "password" }),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ProxyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProxyType" }),
);

export type ProxyType = typeof ProxyType.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(Schema_isMaxCodePoints(256)))
    .annotate({ format: "password" })
    .check(
      Schema_isMaxProperties(50).annotate({
        expected: "a value with at most 50 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_18,
        ),
      ).annotate({
        identifier: "TagMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TagMap = typeof TagMap.Type;

export const ApplicationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationState" }),
);

export type ApplicationState = typeof ApplicationState.Type;

export const NetworkFabricType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkFabricType" }),
);

export type NetworkFabricType = typeof NetworkFabricType.Type;

export const EnvironmentState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnvironmentState" }),
);

export type EnvironmentState = typeof EnvironmentState.Type;

export const RouteType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteType" }),
);

export type RouteType = typeof RouteType.Type;

export const RouteState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteState" }),
);

export type RouteState = typeof RouteState.Type;

export const ServiceEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceEndpointType" }),
);

export type ServiceEndpointType = typeof ServiceEndpointType.Type;

export const UrlEndpointInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Url: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_19,
    ),
    HealthUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
  }).annotate({ identifier: "UrlEndpointInput" }),
);

export type UrlEndpointInput = typeof UrlEndpointInput.Type;

export const LambdaEndpointInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_20,
    ),
  }).annotate({ identifier: "LambdaEndpointInput" }),
);

export type LambdaEndpointInput = typeof LambdaEndpointInput.Type;

export const ServiceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceState" }),
);

export type ServiceState = typeof ServiceState.Type;

export const HttpMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HttpMethod" }),
);

export type HttpMethod = typeof HttpMethod.Type;

export const PathResourceToId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern_21,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ).annotate({
      identifier: "PathResourceToId",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PathResourceToId = typeof PathResourceToId.Type;

export const UrlEndpointConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Url: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    HealthUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
  }).annotate({ identifier: "UrlEndpointConfig" }),
);

export type UrlEndpointConfig = typeof UrlEndpointConfig.Type;

export const LambdaEndpointConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_20,
        ),
      ),
    ),
  }).annotate({ identifier: "LambdaEndpointConfig" }),
);

export type LambdaEndpointConfig = typeof LambdaEndpointConfig.Type;

export const EnvironmentVpc = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnvironmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_2,
        ),
      ),
    ),
    VpcId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(21),
          schemaPattern_3,
        ),
      ),
    ),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_6,
        ),
      ),
    ),
    CidrBlocks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(Schema_isMinLength(1)),
      ),
    ),
    VpcName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_26,
        ),
      ),
    ),
    LastUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "EnvironmentVpc" }),
);

export type EnvironmentVpc = typeof EnvironmentVpc.Type;

export const RouteActivationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteActivationState" }),
);

export type RouteActivationState = typeof RouteActivationState.Type;

export const ApiGatewayEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApiGatewayEndpointType" }),
);

export type ApiGatewayEndpointType = typeof ApiGatewayEndpointType.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const ErrorResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorResourceType" }),
);

export type ErrorResourceType = typeof ErrorResourceType.Type;

export const AdditionalDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(50)),
    ).annotate({
      identifier: "AdditionalDetails",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AdditionalDetails = typeof AdditionalDetails.Type;

export const UrlEndpointSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Url: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    HealthUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
  }).annotate({ identifier: "UrlEndpointSummary" }),
);

export type UrlEndpointSummary = typeof UrlEndpointSummary.Type;

export const LambdaEndpointSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_20,
        ),
      ),
    ),
  }).annotate({ identifier: "LambdaEndpointSummary" }),
);

export type LambdaEndpointSummary = typeof LambdaEndpointSummary.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DeleteApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern,
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      ApplicationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(14),
            Schema_isMaxCodePoints(14),
            schemaPattern_7,
          ),
        ),
      ),
      EnvironmentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(14),
            Schema_isMaxCodePoints(14),
            schemaPattern_2,
          ),
        ),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(ApplicationState)),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DeleteApplicationResponseContent =
  typeof DeleteApplicationResponseContent.Type;

export const CreateEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_8,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
    NetworkFabricType: NetworkFabricType,
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type CreateEnvironmentRequest = typeof CreateEnvironmentRequest.Type;

export const CreateEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern_8,
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_9,
          ),
        ),
      ),
      EnvironmentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(14),
            Schema_isMaxCodePoints(14),
            schemaPattern_2,
          ),
        ),
      ),
      NetworkFabricType: Schema_optionalKey(
        optionalRestJsonMember(NetworkFabricType),
      ),
      OwnerAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_6,
          ),
        ),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(EnvironmentState)),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateEnvironmentResponseContent =
  typeof CreateEnvironmentResponseContent.Type;

export const DeleteEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern_8,
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      EnvironmentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(14),
            Schema_isMaxCodePoints(14),
            schemaPattern_2,
          ),
        ),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(EnvironmentState)),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DeleteEnvironmentResponseContent =
  typeof DeleteEnvironmentResponseContent.Type;

export const DeleteRouteResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RouteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_11,
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    ServiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_10,
        ),
      ),
    ),
    ApplicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_7,
        ),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(RouteState)),
    LastUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type DeleteRouteResponseContent = typeof DeleteRouteResponseContent.Type;

export const UpdateRouteResponseContent = DeleteRouteResponseContent;

export type UpdateRouteResponseContent = typeof UpdateRouteResponseContent.Type;

export const CreateServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_12,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
    EnvironmentIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_2,
    ),
    ApplicationIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_7,
    ),
    VpcId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(21),
          schemaPattern_3,
        ),
      ),
    ),
    EndpointType: ServiceEndpointType,
    UrlEndpoint: Schema_optionalKey(optionalRestJsonMember(UrlEndpointInput)),
    LambdaEndpoint: Schema_optionalKey(
      optionalRestJsonMember(LambdaEndpointInput),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type CreateServiceRequest = typeof CreateServiceRequest.Type;

export const CreateServiceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(14),
            Schema_isMaxCodePoints(14),
            schemaPattern_10,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern_12,
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      OwnerAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_6,
          ),
        ),
      ),
      CreatedByAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_6,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_9,
          ),
        ),
      ),
      EnvironmentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(14),
            Schema_isMaxCodePoints(14),
            schemaPattern_2,
          ),
        ),
      ),
      ApplicationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(14),
            Schema_isMaxCodePoints(14),
            schemaPattern_7,
          ),
        ),
      ),
      VpcId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(21),
            schemaPattern_3,
          ),
        ),
      ),
      EndpointType: Schema_optionalKey(
        optionalRestJsonMember(ServiceEndpointType),
      ),
      UrlEndpoint: Schema_optionalKey(optionalRestJsonMember(UrlEndpointInput)),
      LambdaEndpoint: Schema_optionalKey(
        optionalRestJsonMember(LambdaEndpointInput),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(ServiceState)),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type CreateServiceResponseContent =
  typeof CreateServiceResponseContent.Type;

export const DeleteServiceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(14),
            Schema_isMaxCodePoints(14),
            schemaPattern_10,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern_12,
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      EnvironmentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(14),
            Schema_isMaxCodePoints(14),
            schemaPattern_2,
          ),
        ),
      ),
      ApplicationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(14),
            Schema_isMaxCodePoints(14),
            schemaPattern_7,
          ),
        ),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(ServiceState)),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type DeleteServiceResponseContent =
  typeof DeleteServiceResponseContent.Type;

export const ListEnvironmentVpcsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EnvironmentVpcList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EnvironmentVpc)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
    }),
  );

export type ListEnvironmentVpcsResponseContent =
  typeof ListEnvironmentVpcsResponseContent.Type;

export const UpdateRouteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnvironmentIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_2,
    ),
    ApplicationIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_7,
    ),
    RouteIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_11,
    ),
    ActivationState: RouteActivationState,
  }),
);

export type UpdateRouteRequest = typeof UpdateRouteRequest.Type;

export const DefaultRouteInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActivationState: Schema_optionalKey(
      optionalRestJsonMember(RouteActivationState),
    ),
  }).annotate({ identifier: "DefaultRouteInput" }),
);

export type DefaultRouteInput = typeof DefaultRouteInput.Type;

export const UriPathRouteInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourcePath: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_15,
    ),
    ActivationState: RouteActivationState,
    Methods: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(HttpMethod)),
    ),
    IncludeChildPaths: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    AppendSourcePath: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "UriPathRouteInput" }),
);

export type UriPathRouteInput = typeof UriPathRouteInput.Type;

export const ApiGatewayProxyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointType: Schema_optionalKey(
      optionalRestJsonMember(ApiGatewayEndpointType),
    ),
    StageName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_17,
        ),
      ),
    ),
  }).annotate({ identifier: "ApiGatewayProxyInput" }),
);

export type ApiGatewayProxyInput = typeof ApiGatewayProxyInput.Type;

export const ApiGatewayProxyConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    ApiGatewayId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_21,
        ),
      ),
    ),
    VpcLinkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_21,
        ),
      ),
    ),
    NlbArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_22,
        ),
      ),
    ),
    NlbName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_23,
        ),
      ),
    ),
    EndpointType: Schema_optionalKey(
      optionalRestJsonMember(ApiGatewayEndpointType),
    ),
    StageName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_17,
        ),
      ),
    ),
  }).annotate({ identifier: "ApiGatewayProxyConfig" }),
);

export type ApiGatewayProxyConfig = typeof ApiGatewayProxyConfig.Type;

export const ApiGatewayProxySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProxyUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    ApiGatewayId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_21,
        ),
      ),
    ),
    VpcLinkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_21,
        ),
      ),
    ),
    NlbArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_22,
        ),
      ),
    ),
    NlbName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_23,
        ),
      ),
    ),
    EndpointType: Schema_optionalKey(
      optionalRestJsonMember(ApiGatewayEndpointType),
    ),
    StageName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_17,
        ),
      ),
    ),
  }).annotate({ identifier: "ApiGatewayProxySummary" }),
);

export type ApiGatewayProxySummary = typeof ApiGatewayProxySummary.Type;

export const ErrorResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(optionalRestJsonMember(ErrorCode)),
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_24,
        ),
      ),
    ),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_6,
        ),
      ),
    ),
    ResourceIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
          schemaPattern_25,
        ),
      ),
    ),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(ErrorResourceType)),
    AdditionalDetails: Schema_optionalKey(
      optionalRestJsonMember(AdditionalDetails),
    ),
  }).annotate({ identifier: "ErrorResponse" }),
);

export type ErrorResponse = typeof ErrorResponse.Type;

export const CreateRouteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnvironmentIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_2,
    ),
    ApplicationIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_7,
    ),
    ServiceIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_10,
    ),
    RouteType: RouteType,
    DefaultRoute: Schema_optionalKey(optionalRestJsonMember(DefaultRouteInput)),
    UriPathRoute: Schema_optionalKey(optionalRestJsonMember(UriPathRouteInput)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type CreateRouteRequest = typeof CreateRouteRequest.Type;

export const CreateRouteResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RouteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_11,
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    OwnerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_6,
        ),
      ),
    ),
    CreatedByAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_6,
        ),
      ),
    ),
    RouteType: Schema_optionalKey(optionalRestJsonMember(RouteType)),
    ServiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_10,
        ),
      ),
    ),
    ApplicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_7,
        ),
      ),
    ),
    UriPathRoute: Schema_optionalKey(optionalRestJsonMember(UriPathRouteInput)),
    State: Schema_optionalKey(optionalRestJsonMember(RouteState)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    LastUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type CreateRouteResponseContent = typeof CreateRouteResponseContent.Type;

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    EnvironmentIdentifier: Schema_String.check(
      Schema_isMinCodePoints(14),
      Schema_isMaxCodePoints(14),
      schemaPattern_2,
    ),
    VpcId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(21),
      schemaPattern_3,
    ),
    ProxyType: ProxyType,
    ApiGatewayProxy: Schema_optionalKey(
      optionalRestJsonMember(ApiGatewayProxyInput),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const CreateApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern,
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      OwnerAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_6,
          ),
        ),
      ),
      CreatedByAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_6,
          ),
        ),
      ),
      ApplicationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(14),
            Schema_isMaxCodePoints(14),
            schemaPattern_7,
          ),
        ),
      ),
      EnvironmentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(14),
            Schema_isMaxCodePoints(14),
            schemaPattern_2,
          ),
        ),
      ),
      VpcId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(21),
            schemaPattern_3,
          ),
        ),
      ),
      ProxyType: Schema_optionalKey(optionalRestJsonMember(ProxyType)),
      ApiGatewayProxy: Schema_optionalKey(
        optionalRestJsonMember(ApiGatewayProxyInput),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(ApplicationState)),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateApplicationResponseContent =
  typeof CreateApplicationResponseContent.Type;

export const GetApplicationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern,
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      OwnerAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_6,
          ),
        ),
      ),
      CreatedByAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_6,
          ),
        ),
      ),
      ApplicationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(14),
            Schema_isMaxCodePoints(14),
            schemaPattern_7,
          ),
        ),
      ),
      EnvironmentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(14),
            Schema_isMaxCodePoints(14),
            schemaPattern_2,
          ),
        ),
      ),
      VpcId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(21),
            schemaPattern_3,
          ),
        ),
      ),
      ProxyType: Schema_optionalKey(optionalRestJsonMember(ProxyType)),
      ApiGatewayProxy: Schema_optionalKey(
        optionalRestJsonMember(ApiGatewayProxyConfig),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(ApplicationState)),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      Error: Schema_optionalKey(optionalRestJsonMember(ErrorResponse)),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type GetApplicationResponseContent =
  typeof GetApplicationResponseContent.Type;

export const GetEnvironmentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern_8,
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_9,
          ),
        ),
      ),
      EnvironmentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(14),
            Schema_isMaxCodePoints(14),
            schemaPattern_2,
          ),
        ),
      ),
      NetworkFabricType: Schema_optionalKey(
        optionalRestJsonMember(NetworkFabricType),
      ),
      OwnerAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_6,
          ),
        ),
      ),
      TransitGatewayId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern_13,
          ),
        ),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(EnvironmentState)),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      Error: Schema_optionalKey(optionalRestJsonMember(ErrorResponse)),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type GetEnvironmentResponseContent =
  typeof GetEnvironmentResponseContent.Type;

export const GetRouteResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RouteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_11,
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    OwnerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_6,
        ),
      ),
    ),
    CreatedByAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_6,
        ),
      ),
    ),
    RouteType: Schema_optionalKey(optionalRestJsonMember(RouteType)),
    ServiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_10,
        ),
      ),
    ),
    ApplicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_7,
        ),
      ),
    ),
    EnvironmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_2,
        ),
      ),
    ),
    SourcePath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_15,
        ),
      ),
    ),
    Methods: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(HttpMethod)),
    ),
    IncludeChildPaths: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    PathResourceToId: Schema_optionalKey(
      optionalRestJsonMember(PathResourceToId),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(RouteState)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    Error: Schema_optionalKey(optionalRestJsonMember(ErrorResponse)),
    LastUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    AppendSourcePath: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type GetRouteResponseContent = typeof GetRouteResponseContent.Type;

export const GetServiceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_10,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
          schemaPattern_12,
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    OwnerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_6,
        ),
      ),
    ),
    CreatedByAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_6,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
    EnvironmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_2,
        ),
      ),
    ),
    ApplicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_7,
        ),
      ),
    ),
    VpcId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(21),
          schemaPattern_3,
        ),
      ),
    ),
    EndpointType: Schema_optionalKey(
      optionalRestJsonMember(ServiceEndpointType),
    ),
    UrlEndpoint: Schema_optionalKey(optionalRestJsonMember(UrlEndpointConfig)),
    LambdaEndpoint: Schema_optionalKey(
      optionalRestJsonMember(LambdaEndpointConfig),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(ServiceState)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    Error: Schema_optionalKey(optionalRestJsonMember(ErrorResponse)),
    LastUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type GetServiceResponseContent = typeof GetServiceResponseContent.Type;

export const ApplicationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
          schemaPattern,
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    OwnerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_6,
        ),
      ),
    ),
    CreatedByAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_6,
        ),
      ),
    ),
    ApplicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_7,
        ),
      ),
    ),
    EnvironmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_2,
        ),
      ),
    ),
    VpcId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(21),
          schemaPattern_3,
        ),
      ),
    ),
    ProxyType: Schema_optionalKey(optionalRestJsonMember(ProxyType)),
    ApiGatewayProxy: Schema_optionalKey(
      optionalRestJsonMember(ApiGatewayProxySummary),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(ApplicationState)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    Error: Schema_optionalKey(optionalRestJsonMember(ErrorResponse)),
    LastUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ApplicationSummary" }),
);

export type ApplicationSummary = typeof ApplicationSummary.Type;

export const EnvironmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
          schemaPattern_8,
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
    EnvironmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_2,
        ),
      ),
    ),
    NetworkFabricType: Schema_optionalKey(
      optionalRestJsonMember(NetworkFabricType),
    ),
    OwnerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_6,
        ),
      ),
    ),
    TransitGatewayId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(21),
          Schema_isMaxCodePoints(21),
          schemaPattern_13,
        ),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(EnvironmentState)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    Error: Schema_optionalKey(optionalRestJsonMember(ErrorResponse)),
    LastUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "EnvironmentSummary" }),
);

export type EnvironmentSummary = typeof EnvironmentSummary.Type;

export const RouteSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RouteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_11,
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    OwnerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_6,
        ),
      ),
    ),
    CreatedByAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_6,
        ),
      ),
    ),
    RouteType: Schema_optionalKey(optionalRestJsonMember(RouteType)),
    ServiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_10,
        ),
      ),
    ),
    ApplicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_7,
        ),
      ),
    ),
    EnvironmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_2,
        ),
      ),
    ),
    SourcePath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_15,
        ),
      ),
    ),
    Methods: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(HttpMethod)),
    ),
    IncludeChildPaths: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    PathResourceToId: Schema_optionalKey(
      optionalRestJsonMember(PathResourceToId),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(RouteState)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    Error: Schema_optionalKey(optionalRestJsonMember(ErrorResponse)),
    LastUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    AppendSourcePath: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "RouteSummary" }),
);

export type RouteSummary = typeof RouteSummary.Type;

export const ServiceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_10,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
          schemaPattern_12,
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    OwnerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_6,
        ),
      ),
    ),
    CreatedByAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_6,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
    EnvironmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_2,
        ),
      ),
    ),
    ApplicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(14),
          Schema_isMaxCodePoints(14),
          schemaPattern_7,
        ),
      ),
    ),
    VpcId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(21),
          schemaPattern_3,
        ),
      ),
    ),
    EndpointType: Schema_optionalKey(
      optionalRestJsonMember(ServiceEndpointType),
    ),
    UrlEndpoint: Schema_optionalKey(optionalRestJsonMember(UrlEndpointSummary)),
    LambdaEndpoint: Schema_optionalKey(
      optionalRestJsonMember(LambdaEndpointSummary),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(ServiceState)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    Error: Schema_optionalKey(optionalRestJsonMember(ErrorResponse)),
    LastUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ServiceSummary" }),
);

export type ServiceSummary = typeof ServiceSummary.Type;

export const ListApplicationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ApplicationSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
    }),
);

export type ListApplicationsResponseContent =
  typeof ListApplicationsResponseContent.Type;

export const ListEnvironmentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EnvironmentSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EnvironmentSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
    }),
);

export type ListEnvironmentsResponseContent =
  typeof ListEnvironmentsResponseContent.Type;

export const ListRoutesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RouteSummaryList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RouteSummary)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    ),
  }),
);

export type ListRoutesResponseContent = typeof ListRoutesResponseContent.Type;

export const ListServicesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
    }),
);

export type ListServicesResponseContent =
  typeof ListServicesResponseContent.Type;

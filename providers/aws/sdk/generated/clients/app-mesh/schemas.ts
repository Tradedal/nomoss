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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isUnique as Schema_isUnique,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9!-~]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9!-~][ \ta-zA-Z0-9!-~]*){0,1}[a-zA-Z0-9!-~]{0,1}$",
      "u",
    ),
  ),
);

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const ForbiddenException = BadRequestException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const InternalServerErrorException = BadRequestException;

export type InternalServerErrorException =
  typeof InternalServerErrorException.Type;

export const LimitExceededException = BadRequestException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const ServiceUnavailableException = BadRequestException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const TooManyRequestsException = BadRequestException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const DeleteGatewayRouteInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayRouteName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualGatewayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type DeleteGatewayRouteInput = typeof DeleteGatewayRouteInput.Type;

export const ResourceInUseException = BadRequestException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const DeleteMeshInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }),
);

export type DeleteMeshInput = typeof DeleteMeshInput.Type;

export const DeleteRouteInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    routeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualRouterName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type DeleteRouteInput = typeof DeleteRouteInput.Type;

export const DeleteVirtualGatewayInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    virtualGatewayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type DeleteVirtualGatewayInput = typeof DeleteVirtualGatewayInput.Type;

export const DeleteVirtualNodeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    virtualNodeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type DeleteVirtualNodeInput = typeof DeleteVirtualNodeInput.Type;

export const DeleteVirtualRouterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    virtualRouterName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type DeleteVirtualRouterInput = typeof DeleteVirtualRouterInput.Type;

export const DeleteVirtualServiceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    virtualServiceName: Schema_String,
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type DeleteVirtualServiceInput = typeof DeleteVirtualServiceInput.Type;

export const DescribeGatewayRouteInput = DeleteGatewayRouteInput;

export type DescribeGatewayRouteInput = typeof DescribeGatewayRouteInput.Type;

export const DescribeMeshInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type DescribeMeshInput = typeof DescribeMeshInput.Type;

export const DescribeRouteInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    routeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
    virtualRouterName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }),
);

export type DescribeRouteInput = typeof DescribeRouteInput.Type;

export const DescribeVirtualGatewayInput = DeleteVirtualGatewayInput;

export type DescribeVirtualGatewayInput =
  typeof DescribeVirtualGatewayInput.Type;

export const DescribeVirtualNodeInput = DeleteVirtualNodeInput;

export type DescribeVirtualNodeInput = typeof DescribeVirtualNodeInput.Type;

export const DescribeVirtualRouterInput = DeleteVirtualRouterInput;

export type DescribeVirtualRouterInput = typeof DescribeVirtualRouterInput.Type;

export const DescribeVirtualServiceInput = DeleteVirtualServiceInput;

export type DescribeVirtualServiceInput =
  typeof DescribeVirtualServiceInput.Type;

export const ListGatewayRoutesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualGatewayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    limit: Schema_optionalKey(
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
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type ListGatewayRoutesInput = typeof ListGatewayRoutesInput.Type;

export const ListMeshesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    limit: Schema_optionalKey(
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

export type ListMeshesInput = typeof ListMeshesInput.Type;

export const ListRoutesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualRouterName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    limit: Schema_optionalKey(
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
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type ListRoutesInput = typeof ListRoutesInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    limit: Schema_optionalKey(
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

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const ListVirtualGatewaysInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    limit: Schema_optionalKey(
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
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type ListVirtualGatewaysInput = typeof ListVirtualGatewaysInput.Type;

export const ListVirtualNodesInput = ListVirtualGatewaysInput;

export type ListVirtualNodesInput = typeof ListVirtualNodesInput.Type;

export const ListVirtualRoutersInput = ListVirtualGatewaysInput;

export type ListVirtualRoutersInput = typeof ListVirtualRoutersInput.Type;

export const ListVirtualServicesInput = ListVirtualGatewaysInput;

export type ListVirtualServicesInput = typeof ListVirtualServicesInput.Type;

export const TooManyTagsException = BadRequestException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const TagRef = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "TagRef" }),
);

export type TagRef = typeof TagRef.Type;

export const ResourceMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
    version: Schema_Number.check(Schema_isFinite()),
    uid: Schema_String,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    meshOwner: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    resourceOwner: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
  }).annotate({ identifier: "ResourceMetadata" }),
);

export type ResourceMetadata = typeof ResourceMetadata.Type;

export const GatewayRouteRef = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    gatewayRouteName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualGatewayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshOwner: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    resourceOwner: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    arn: Schema_String,
    version: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "GatewayRouteRef" }),
);

export type GatewayRouteRef = typeof GatewayRouteRef.Type;

export const MeshRef = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshOwner: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    resourceOwner: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    arn: Schema_String,
    version: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "MeshRef" }),
);

export type MeshRef = typeof MeshRef.Type;

export const RouteRef = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualRouterName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    routeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshOwner: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    resourceOwner: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    arn: Schema_String,
    version: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "RouteRef" }),
);

export type RouteRef = typeof RouteRef.Type;

export const VirtualGatewayRef = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualGatewayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshOwner: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    resourceOwner: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    arn: Schema_String,
    version: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "VirtualGatewayRef" }),
);

export type VirtualGatewayRef = typeof VirtualGatewayRef.Type;

export const VirtualNodeRef = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualNodeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshOwner: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    resourceOwner: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    arn: Schema_String,
    version: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "VirtualNodeRef" }),
);

export type VirtualNodeRef = typeof VirtualNodeRef.Type;

export const VirtualRouterRef = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualRouterName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshOwner: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    resourceOwner: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    arn: Schema_String,
    version: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "VirtualRouterRef" }),
);

export type VirtualRouterRef = typeof VirtualRouterRef.Type;

export const VirtualServiceRef = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualServiceName: Schema_String,
    meshOwner: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    resourceOwner: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    arn: Schema_String,
    version: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "VirtualServiceRef" }),
);

export type VirtualServiceRef = typeof VirtualServiceRef.Type;

export const GatewayRouteStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GatewayRouteStatusCode" }),
);

export type GatewayRouteStatusCode = typeof GatewayRouteStatusCode.Type;

export const MeshStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MeshStatusCode" }),
);

export type MeshStatusCode = typeof MeshStatusCode.Type;

export const RouteStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteStatusCode" }),
);

export type RouteStatusCode = typeof RouteStatusCode.Type;

export const VirtualGatewayStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VirtualGatewayStatusCode" }),
);

export type VirtualGatewayStatusCode = typeof VirtualGatewayStatusCode.Type;

export const VirtualNodeStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VirtualNodeStatusCode" }),
);

export type VirtualNodeStatusCode = typeof VirtualNodeStatusCode.Type;

export const VirtualRouterStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VirtualRouterStatusCode" }),
);

export type VirtualRouterStatusCode = typeof VirtualRouterStatusCode.Type;

export const VirtualServiceStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VirtualServiceStatusCode" }),
);

export type VirtualServiceStatusCode = typeof VirtualServiceStatusCode.Type;

export const EgressFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EgressFilterType" }),
);

export type EgressFilterType = typeof EgressFilterType.Type;

export const IpPreference = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IpPreference" }),
);

export type IpPreference = typeof IpPreference.Type;

export const TcpRouteMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    port: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "TcpRouteMatch" }),
);

export type TcpRouteMatch = typeof TcpRouteMatch.Type;

export const VirtualNodeServiceProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    virtualNodeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }).annotate({ identifier: "VirtualNodeServiceProvider" }),
);

export type VirtualNodeServiceProvider = typeof VirtualNodeServiceProvider.Type;

export const VirtualRouterServiceProvider = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      virtualRouterName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
    }).annotate({ identifier: "VirtualRouterServiceProvider" }),
);

export type VirtualRouterServiceProvider =
  typeof VirtualRouterServiceProvider.Type;

export const HttpPathMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exact: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    regex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "HttpPathMatch" }),
);

export type HttpPathMatch = typeof HttpPathMatch.Type;

export const HttpMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HttpMethod" }),
);

export type HttpMethod = typeof HttpMethod.Type;

export const GatewayRouteHostnameMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exact: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(253)),
      ),
    ),
    suffix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(253)),
      ),
    ),
  }).annotate({ identifier: "GatewayRouteHostnameMatch" }),
);

export type GatewayRouteHostnameMatch = typeof GatewayRouteHostnameMatch.Type;

export const HttpScheme = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HttpScheme" }),
);

export type HttpScheme = typeof HttpScheme.Type;

export const WeightedTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    virtualNode: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    weight: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    port: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "WeightedTarget" }),
);

export type WeightedTarget = typeof WeightedTarget.Type;

export const TcpRetryPolicyEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TcpRetryPolicyEvent" }),
);

export type TcpRetryPolicyEvent = typeof TcpRetryPolicyEvent.Type;

export const GrpcRetryPolicyEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GrpcRetryPolicyEvent" }),
);

export type GrpcRetryPolicyEvent = typeof GrpcRetryPolicyEvent.Type;

export const VirtualGatewayPortProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VirtualGatewayPortProtocol" }),
);

export type VirtualGatewayPortProtocol = typeof VirtualGatewayPortProtocol.Type;

export const VirtualGatewayListenerTlsMode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "VirtualGatewayListenerTlsMode" }),
);

export type VirtualGatewayListenerTlsMode =
  typeof VirtualGatewayListenerTlsMode.Type;

export const VirtualGatewayHttpConnectionPool =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxConnections: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      maxPendingRequests: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "VirtualGatewayHttpConnectionPool" }),
  );

export type VirtualGatewayHttpConnectionPool =
  typeof VirtualGatewayHttpConnectionPool.Type;

export const VirtualGatewayHttp2ConnectionPool =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxRequests: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }).annotate({ identifier: "VirtualGatewayHttp2ConnectionPool" }),
  );

export type VirtualGatewayHttp2ConnectionPool =
  typeof VirtualGatewayHttp2ConnectionPool.Type;

export const VirtualGatewayGrpcConnectionPool =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxRequests: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }).annotate({ identifier: "VirtualGatewayGrpcConnectionPool" }),
  );

export type VirtualGatewayGrpcConnectionPool =
  typeof VirtualGatewayGrpcConnectionPool.Type;

export const DnsResponseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DnsResponseType" }),
);

export type DnsResponseType = typeof DnsResponseType.Type;

export const AwsCloudMapInstanceAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      key: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      value: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "AwsCloudMapInstanceAttribute" }),
);

export type AwsCloudMapInstanceAttribute =
  typeof AwsCloudMapInstanceAttribute.Type;

export const PortProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PortProtocol" }),
);

export type PortProtocol = typeof PortProtocol.Type;

export const ListenerTlsMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListenerTlsMode" }),
);

export type ListenerTlsMode = typeof ListenerTlsMode.Type;

export const VirtualNodeTcpConnectionPool = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxConnections: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }).annotate({ identifier: "VirtualNodeTcpConnectionPool" }),
);

export type VirtualNodeTcpConnectionPool =
  typeof VirtualNodeTcpConnectionPool.Type;

export const VirtualNodeHttpConnectionPool = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxConnections: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      maxPendingRequests: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "VirtualNodeHttpConnectionPool" }),
);

export type VirtualNodeHttpConnectionPool =
  typeof VirtualNodeHttpConnectionPool.Type;

export const VirtualNodeHttp2ConnectionPool = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxRequests: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }).annotate({ identifier: "VirtualNodeHttp2ConnectionPool" }),
);

export type VirtualNodeHttp2ConnectionPool =
  typeof VirtualNodeHttp2ConnectionPool.Type;

export const VirtualNodeGrpcConnectionPool = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxRequests: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }).annotate({ identifier: "VirtualNodeGrpcConnectionPool" }),
);

export type VirtualNodeGrpcConnectionPool =
  typeof VirtualNodeGrpcConnectionPool.Type;

export const QueryParameterMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exact: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "QueryParameterMatch" }),
);

export type QueryParameterMatch = typeof QueryParameterMatch.Type;

export const GatewayRouteVirtualService = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    virtualServiceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }).annotate({ identifier: "GatewayRouteVirtualService" }),
);

export type GatewayRouteVirtualService = typeof GatewayRouteVirtualService.Type;

export const HttpGatewayRoutePathRewrite = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      exact: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
    }).annotate({ identifier: "HttpGatewayRoutePathRewrite" }),
);

export type HttpGatewayRoutePathRewrite =
  typeof HttpGatewayRoutePathRewrite.Type;

export const DurationUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DurationUnit" }),
);

export type DurationUnit = typeof DurationUnit.Type;

export const VirtualGatewayListenerTlsAcmCertificate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateArn: Schema_String,
    }).annotate({ identifier: "VirtualGatewayListenerTlsAcmCertificate" }),
  );

export type VirtualGatewayListenerTlsAcmCertificate =
  typeof VirtualGatewayListenerTlsAcmCertificate.Type;

export const VirtualGatewayListenerTlsFileCertificate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateChain: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      privateKey: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
    }).annotate({ identifier: "VirtualGatewayListenerTlsFileCertificate" }),
  );

export type VirtualGatewayListenerTlsFileCertificate =
  typeof VirtualGatewayListenerTlsFileCertificate.Type;

export const VirtualGatewayListenerTlsSdsCertificate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      secretName: Schema_String,
    }).annotate({ identifier: "VirtualGatewayListenerTlsSdsCertificate" }),
  );

export type VirtualGatewayListenerTlsSdsCertificate =
  typeof VirtualGatewayListenerTlsSdsCertificate.Type;

export const ListenerTlsAcmCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateArn: Schema_String,
  }).annotate({ identifier: "ListenerTlsAcmCertificate" }),
);

export type ListenerTlsAcmCertificate = typeof ListenerTlsAcmCertificate.Type;

export const ListenerTlsFileCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateChain: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    privateKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }).annotate({ identifier: "ListenerTlsFileCertificate" }),
);

export type ListenerTlsFileCertificate = typeof ListenerTlsFileCertificate.Type;

export const ListenerTlsSdsCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    secretName: Schema_String,
  }).annotate({ identifier: "ListenerTlsSdsCertificate" }),
);

export type ListenerTlsSdsCertificate = typeof ListenerTlsSdsCertificate.Type;

export const MatchRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    start: Schema_Number.check(Schema_isFinite()),
    end: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "MatchRange" }),
);

export type MatchRange = typeof MatchRange.Type;

export const DefaultGatewayRouteRewrite = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DefaultGatewayRouteRewrite" }),
);

export type DefaultGatewayRouteRewrite = typeof DefaultGatewayRouteRewrite.Type;

export const VirtualGatewayTlsValidationContextFileTrust =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateChain: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
    }).annotate({ identifier: "VirtualGatewayTlsValidationContextFileTrust" }),
  );

export type VirtualGatewayTlsValidationContextFileTrust =
  typeof VirtualGatewayTlsValidationContextFileTrust.Type;

export const VirtualGatewayTlsValidationContextSdsTrust =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      secretName: Schema_String,
    }).annotate({ identifier: "VirtualGatewayTlsValidationContextSdsTrust" }),
  );

export type VirtualGatewayTlsValidationContextSdsTrust =
  typeof VirtualGatewayTlsValidationContextSdsTrust.Type;

export const SubjectAlternativeNameMatchers = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      exact: Schema_Array(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(254)),
      ),
    }).annotate({ identifier: "SubjectAlternativeNameMatchers" }),
);

export type SubjectAlternativeNameMatchers =
  typeof SubjectAlternativeNameMatchers.Type;

export const JsonFormatRef = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
  }).annotate({ identifier: "JsonFormatRef" }),
);

export type JsonFormatRef = typeof JsonFormatRef.Type;

export const TlsValidationContextFileTrust = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      certificateChain: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
    }).annotate({ identifier: "TlsValidationContextFileTrust" }),
);

export type TlsValidationContextFileTrust =
  typeof TlsValidationContextFileTrust.Type;

export const TlsValidationContextSdsTrust = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      secretName: Schema_String,
    }).annotate({ identifier: "TlsValidationContextSdsTrust" }),
);

export type TlsValidationContextSdsTrust =
  typeof TlsValidationContextSdsTrust.Type;

export const VirtualGatewayTlsValidationContextAcmTrust =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateAuthorityArns: Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    }).annotate({ identifier: "VirtualGatewayTlsValidationContextAcmTrust" }),
  );

export type VirtualGatewayTlsValidationContextAcmTrust =
  typeof VirtualGatewayTlsValidationContextAcmTrust.Type;

export const TlsValidationContextAcmTrust = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      certificateAuthorityArns: Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    }).annotate({ identifier: "TlsValidationContextAcmTrust" }),
);

export type TlsValidationContextAcmTrust =
  typeof TlsValidationContextAcmTrust.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_Array(TagRef).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: Schema_Array(TagRef).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ListGatewayRoutesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayRoutes: Schema_Array(GatewayRouteRef),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListGatewayRoutesResponseContent =
  typeof ListGatewayRoutesResponseContent.Type;

export const ListMeshesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshes: Schema_Array(MeshRef),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMeshesResponseContent = typeof ListMeshesResponseContent.Type;

export const ListRoutesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    routes: Schema_Array(RouteRef),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRoutesResponseContent = typeof ListRoutesResponseContent.Type;

export const ListVirtualGatewaysResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      virtualGateways: Schema_Array(VirtualGatewayRef),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListVirtualGatewaysResponseContent =
  typeof ListVirtualGatewaysResponseContent.Type;

export const ListVirtualNodesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      virtualNodes: Schema_Array(VirtualNodeRef),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListVirtualNodesResponseContent =
  typeof ListVirtualNodesResponseContent.Type;

export const ListVirtualRoutersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      virtualRouters: Schema_Array(VirtualRouterRef),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListVirtualRoutersResponseContent =
  typeof ListVirtualRoutersResponseContent.Type;

export const ListVirtualServicesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      virtualServices: Schema_Array(VirtualServiceRef),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListVirtualServicesResponseContent =
  typeof ListVirtualServicesResponseContent.Type;

export const GatewayRouteStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: GatewayRouteStatusCode,
  }).annotate({ identifier: "GatewayRouteStatus" }),
);

export type GatewayRouteStatus = typeof GatewayRouteStatus.Type;

export const MeshStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(MeshStatusCode)),
  }).annotate({ identifier: "MeshStatus" }),
);

export type MeshStatus = typeof MeshStatus.Type;

export const RouteStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: RouteStatusCode,
  }).annotate({ identifier: "RouteStatus" }),
);

export type RouteStatus = typeof RouteStatus.Type;

export const VirtualGatewayStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: VirtualGatewayStatusCode,
  }).annotate({ identifier: "VirtualGatewayStatus" }),
);

export type VirtualGatewayStatus = typeof VirtualGatewayStatus.Type;

export const VirtualNodeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: VirtualNodeStatusCode,
  }).annotate({ identifier: "VirtualNodeStatus" }),
);

export type VirtualNodeStatus = typeof VirtualNodeStatus.Type;

export const VirtualRouterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: VirtualRouterStatusCode,
  }).annotate({ identifier: "VirtualRouterStatus" }),
);

export type VirtualRouterStatus = typeof VirtualRouterStatus.Type;

export const VirtualServiceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: VirtualServiceStatusCode,
  }).annotate({ identifier: "VirtualServiceStatus" }),
);

export type VirtualServiceStatus = typeof VirtualServiceStatus.Type;

export const EgressFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: EgressFilterType,
  }).annotate({ identifier: "EgressFilter" }),
);

export type EgressFilter = typeof EgressFilter.Type;

export const MeshServiceDiscovery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ipPreference: Schema_optionalKey(optionalRestJsonMember(IpPreference)),
  }).annotate({ identifier: "MeshServiceDiscovery" }),
);

export type MeshServiceDiscovery = typeof MeshServiceDiscovery.Type;

export const VirtualServiceProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        virtualNode: VirtualNodeServiceProvider,
      }).annotate({ title: "virtualNode" }),
      Schema_Struct({
        virtualRouter: VirtualRouterServiceProvider,
      }).annotate({ title: "virtualRouter" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "VirtualServiceProvider" }),
);

export type VirtualServiceProvider = typeof VirtualServiceProvider.Type;

export const HttpRouteAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    weightedTargets: Schema_Array(WeightedTarget).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "HttpRouteAction" }),
);

export type HttpRouteAction = typeof HttpRouteAction.Type;

export const TcpRouteAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    weightedTargets: Schema_Array(WeightedTarget).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "TcpRouteAction" }),
);

export type TcpRouteAction = typeof TcpRouteAction.Type;

export const GrpcRouteAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    weightedTargets: Schema_Array(WeightedTarget).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "GrpcRouteAction" }),
);

export type GrpcRouteAction = typeof GrpcRouteAction.Type;

export const VirtualGatewayHealthCheckPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timeoutMillis: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(2000).annotate({
          expected: "a value greater than or equal to 2000",
        }),
        Schema_isLessThanOrEqualTo(60000).annotate({
          expected: "a value less than or equal to 60000",
        }),
      ),
      intervalMillis: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(5000).annotate({
          expected: "a value greater than or equal to 5000",
        }),
        Schema_isLessThanOrEqualTo(300000).annotate({
          expected: "a value less than or equal to 300000",
        }),
      ),
      protocol: VirtualGatewayPortProtocol,
      port: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(65535).annotate({
              expected: "a value less than or equal to 65535",
            }),
          ),
        ),
      ),
      path: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      healthyThreshold: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
      unhealthyThreshold: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    }).annotate({ identifier: "VirtualGatewayHealthCheckPolicy" }),
);

export type VirtualGatewayHealthCheckPolicy =
  typeof VirtualGatewayHealthCheckPolicy.Type;

export const VirtualGatewayPortMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    port: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    protocol: VirtualGatewayPortProtocol,
  }).annotate({ identifier: "VirtualGatewayPortMapping" }),
);

export type VirtualGatewayPortMapping = typeof VirtualGatewayPortMapping.Type;

export const VirtualGatewayConnectionPool = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          http: VirtualGatewayHttpConnectionPool,
        }).annotate({ title: "http" }),
        Schema_Struct({
          http2: VirtualGatewayHttp2ConnectionPool,
        }).annotate({ title: "http2" }),
        Schema_Struct({
          grpc: VirtualGatewayGrpcConnectionPool,
        }).annotate({ title: "grpc" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "VirtualGatewayConnectionPool" }),
);

export type VirtualGatewayConnectionPool =
  typeof VirtualGatewayConnectionPool.Type;

export const DnsServiceDiscovery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hostname: Schema_String,
    responseType: Schema_optionalKey(optionalRestJsonMember(DnsResponseType)),
    ipPreference: Schema_optionalKey(optionalRestJsonMember(IpPreference)),
  }).annotate({ identifier: "DnsServiceDiscovery" }),
);

export type DnsServiceDiscovery = typeof DnsServiceDiscovery.Type;

export const AwsCloudMapServiceDiscovery = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      namespaceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
      serviceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
      attributes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AwsCloudMapInstanceAttribute)),
      ),
      ipPreference: Schema_optionalKey(optionalRestJsonMember(IpPreference)),
    }).annotate({ identifier: "AwsCloudMapServiceDiscovery" }),
);

export type AwsCloudMapServiceDiscovery =
  typeof AwsCloudMapServiceDiscovery.Type;

export const PortMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    port: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    protocol: PortProtocol,
  }).annotate({ identifier: "PortMapping" }),
);

export type PortMapping = typeof PortMapping.Type;

export const HealthCheckPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timeoutMillis: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(2000).annotate({
        expected: "a value greater than or equal to 2000",
      }),
      Schema_isLessThanOrEqualTo(60000).annotate({
        expected: "a value less than or equal to 60000",
      }),
    ),
    intervalMillis: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(5000).annotate({
        expected: "a value greater than or equal to 5000",
      }),
      Schema_isLessThanOrEqualTo(300000).annotate({
        expected: "a value less than or equal to 300000",
      }),
    ),
    protocol: PortProtocol,
    port: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    path: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    healthyThreshold: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(2).annotate({
        expected: "a value greater than or equal to 2",
      }),
      Schema_isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
    unhealthyThreshold: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(2).annotate({
        expected: "a value greater than or equal to 2",
      }),
      Schema_isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  }).annotate({ identifier: "HealthCheckPolicy" }),
);

export type HealthCheckPolicy = typeof HealthCheckPolicy.Type;

export const VirtualNodeConnectionPool = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        tcp: VirtualNodeTcpConnectionPool,
      }).annotate({ title: "tcp" }),
      Schema_Struct({
        http: VirtualNodeHttpConnectionPool,
      }).annotate({ title: "http" }),
      Schema_Struct({
        http2: VirtualNodeHttp2ConnectionPool,
      }).annotate({ title: "http2" }),
      Schema_Struct({
        grpc: VirtualNodeGrpcConnectionPool,
      }).annotate({ title: "grpc" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "VirtualNodeConnectionPool" }),
);

export type VirtualNodeConnectionPool = typeof VirtualNodeConnectionPool.Type;

export const HttpQueryParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    match: Schema_optionalKey(optionalRestJsonMember(QueryParameterMatch)),
  }).annotate({ identifier: "HttpQueryParameter" }),
);

export type HttpQueryParameter = typeof HttpQueryParameter.Type;

export const GatewayRouteTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    virtualService: GatewayRouteVirtualService,
    port: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "GatewayRouteTarget" }),
);

export type GatewayRouteTarget = typeof GatewayRouteTarget.Type;

export const Duration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    unit: Schema_optionalKey(optionalRestJsonMember(DurationUnit)),
  }).annotate({ identifier: "Duration" }),
);

export type Duration = typeof Duration.Type;

export const VirtualGatewayListenerTlsCertificate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          acm: VirtualGatewayListenerTlsAcmCertificate,
        }).annotate({ title: "acm" }),
        Schema_Struct({
          file: VirtualGatewayListenerTlsFileCertificate,
        }).annotate({ title: "file" }),
        Schema_Struct({
          sds: VirtualGatewayListenerTlsSdsCertificate,
        }).annotate({ title: "sds" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "VirtualGatewayListenerTlsCertificate" }),
  );

export type VirtualGatewayListenerTlsCertificate =
  typeof VirtualGatewayListenerTlsCertificate.Type;

export const VirtualGatewayClientTlsCertificate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          file: VirtualGatewayListenerTlsFileCertificate,
        }).annotate({ title: "file" }),
        Schema_Struct({
          sds: VirtualGatewayListenerTlsSdsCertificate,
        }).annotate({ title: "sds" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "VirtualGatewayClientTlsCertificate" }),
  );

export type VirtualGatewayClientTlsCertificate =
  typeof VirtualGatewayClientTlsCertificate.Type;

export const ListenerTlsCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        acm: ListenerTlsAcmCertificate,
      }).annotate({ title: "acm" }),
      Schema_Struct({
        file: ListenerTlsFileCertificate,
      }).annotate({ title: "file" }),
      Schema_Struct({
        sds: ListenerTlsSdsCertificate,
      }).annotate({ title: "sds" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ListenerTlsCertificate" }),
);

export type ListenerTlsCertificate = typeof ListenerTlsCertificate.Type;

export const ClientTlsCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        file: ListenerTlsFileCertificate,
      }).annotate({ title: "file" }),
      Schema_Struct({
        sds: ListenerTlsSdsCertificate,
      }).annotate({ title: "sds" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ClientTlsCertificate" }),
);

export type ClientTlsCertificate = typeof ClientTlsCertificate.Type;

export const HeaderMatchMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        exact: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      }).annotate({ title: "exact" }),
      Schema_Struct({
        regex: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      }).annotate({ title: "regex" }),
      Schema_Struct({
        range: MatchRange,
      }).annotate({ title: "range" }),
      Schema_Struct({
        prefix: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      }).annotate({ title: "prefix" }),
      Schema_Struct({
        suffix: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      }).annotate({ title: "suffix" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "HeaderMatchMethod" }),
);

export type HeaderMatchMethod = typeof HeaderMatchMethod.Type;

export const GrpcMetadataMatchMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        exact: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      }).annotate({ title: "exact" }),
      Schema_Struct({
        regex: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      }).annotate({ title: "regex" }),
      Schema_Struct({
        range: MatchRange,
      }).annotate({ title: "range" }),
      Schema_Struct({
        prefix: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      }).annotate({ title: "prefix" }),
      Schema_Struct({
        suffix: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      }).annotate({ title: "suffix" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GrpcMetadataMatchMethod" }),
);

export type GrpcMetadataMatchMethod = typeof GrpcMetadataMatchMethod.Type;

export const GrpcRouteMetadataMatchMethod = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          exact: Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        }).annotate({ title: "exact" }),
        Schema_Struct({
          regex: Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        }).annotate({ title: "regex" }),
        Schema_Struct({
          range: MatchRange,
        }).annotate({ title: "range" }),
        Schema_Struct({
          prefix: Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        }).annotate({ title: "prefix" }),
        Schema_Struct({
          suffix: Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        }).annotate({ title: "suffix" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "GrpcRouteMetadataMatchMethod" }),
);

export type GrpcRouteMetadataMatchMethod =
  typeof GrpcRouteMetadataMatchMethod.Type;

export const HttpGatewayRoutePrefixRewrite = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      defaultPrefix: Schema_optionalKey(
        optionalRestJsonMember(DefaultGatewayRouteRewrite),
      ),
      value: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
    }).annotate({ identifier: "HttpGatewayRoutePrefixRewrite" }),
);

export type HttpGatewayRoutePrefixRewrite =
  typeof HttpGatewayRoutePrefixRewrite.Type;

export const GatewayRouteHostnameRewrite = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      defaultTargetHostname: Schema_optionalKey(
        optionalRestJsonMember(DefaultGatewayRouteRewrite),
      ),
    }).annotate({ identifier: "GatewayRouteHostnameRewrite" }),
);

export type GatewayRouteHostnameRewrite =
  typeof GatewayRouteHostnameRewrite.Type;

export const VirtualGatewayListenerTlsValidationContextTrust =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          file: VirtualGatewayTlsValidationContextFileTrust,
        }).annotate({ title: "file" }),
        Schema_Struct({
          sds: VirtualGatewayTlsValidationContextSdsTrust,
        }).annotate({ title: "sds" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({
      identifier: "VirtualGatewayListenerTlsValidationContextTrust",
    }),
  );

export type VirtualGatewayListenerTlsValidationContextTrust =
  typeof VirtualGatewayListenerTlsValidationContextTrust.Type;

export const SubjectAlternativeNames = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    match: SubjectAlternativeNameMatchers,
  }).annotate({ identifier: "SubjectAlternativeNames" }),
);

export type SubjectAlternativeNames = typeof SubjectAlternativeNames.Type;

export const LoggingFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
        ),
      }).annotate({ title: "text" }),
      Schema_Struct({
        json: Schema_Array(JsonFormatRef),
      }).annotate({ title: "json" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "LoggingFormat" }),
);

export type LoggingFormat = typeof LoggingFormat.Type;

export const ListenerTlsValidationContextTrust =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          file: TlsValidationContextFileTrust,
        }).annotate({ title: "file" }),
        Schema_Struct({
          sds: TlsValidationContextSdsTrust,
        }).annotate({ title: "sds" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ListenerTlsValidationContextTrust" }),
  );

export type ListenerTlsValidationContextTrust =
  typeof ListenerTlsValidationContextTrust.Type;

export const VirtualGatewayTlsValidationContextTrust =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          acm: VirtualGatewayTlsValidationContextAcmTrust,
        }).annotate({ title: "acm" }),
        Schema_Struct({
          file: VirtualGatewayTlsValidationContextFileTrust,
        }).annotate({ title: "file" }),
        Schema_Struct({
          sds: VirtualGatewayTlsValidationContextSdsTrust,
        }).annotate({ title: "sds" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "VirtualGatewayTlsValidationContextTrust" }),
  );

export type VirtualGatewayTlsValidationContextTrust =
  typeof VirtualGatewayTlsValidationContextTrust.Type;

export const TlsValidationContextTrust = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        acm: TlsValidationContextAcmTrust,
      }).annotate({ title: "acm" }),
      Schema_Struct({
        file: TlsValidationContextFileTrust,
      }).annotate({ title: "file" }),
      Schema_Struct({
        sds: TlsValidationContextSdsTrust,
      }).annotate({ title: "sds" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TlsValidationContextTrust" }),
);

export type TlsValidationContextTrust = typeof TlsValidationContextTrust.Type;

export const MeshSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    egressFilter: Schema_optionalKey(optionalRestJsonMember(EgressFilter)),
    serviceDiscovery: Schema_optionalKey(
      optionalRestJsonMember(MeshServiceDiscovery),
    ),
  }).annotate({ identifier: "MeshSpec" }),
);

export type MeshSpec = typeof MeshSpec.Type;

export const VirtualServiceSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    provider: Schema_optionalKey(
      optionalRestJsonMember(VirtualServiceProvider),
    ),
  }).annotate({ identifier: "VirtualServiceSpec" }),
);

export type VirtualServiceSpec = typeof VirtualServiceSpec.Type;

export const ServiceDiscovery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        dns: DnsServiceDiscovery,
      }).annotate({ title: "dns" }),
      Schema_Struct({
        awsCloudMap: AwsCloudMapServiceDiscovery,
      }).annotate({ title: "awsCloudMap" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ServiceDiscovery" }),
);

export type ServiceDiscovery = typeof ServiceDiscovery.Type;

export const VirtualRouterListener = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portMapping: PortMapping,
  }).annotate({ identifier: "VirtualRouterListener" }),
);

export type VirtualRouterListener = typeof VirtualRouterListener.Type;

export const HttpRetryPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    perRetryTimeout: Duration,
    maxRetries: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    httpRetryEvents: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(25),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
      ),
    ),
    tcpRetryEvents: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TcpRetryPolicyEvent).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "HttpRetryPolicy" }),
);

export type HttpRetryPolicy = typeof HttpRetryPolicy.Type;

export const HttpTimeout = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    perRequest: Schema_optionalKey(optionalRestJsonMember(Duration)),
    idle: Schema_optionalKey(optionalRestJsonMember(Duration)),
  }).annotate({ identifier: "HttpTimeout" }),
);

export type HttpTimeout = typeof HttpTimeout.Type;

export const TcpTimeout = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    idle: Schema_optionalKey(optionalRestJsonMember(Duration)),
  }).annotate({ identifier: "TcpTimeout" }),
);

export type TcpTimeout = typeof TcpTimeout.Type;

export const GrpcRetryPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    perRetryTimeout: Duration,
    maxRetries: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    httpRetryEvents: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(25),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
      ),
    ),
    tcpRetryEvents: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TcpRetryPolicyEvent).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    grpcRetryEvents: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GrpcRetryPolicyEvent).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }).annotate({ identifier: "GrpcRetryPolicy" }),
);

export type GrpcRetryPolicy = typeof GrpcRetryPolicy.Type;

export const GrpcTimeout = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    perRequest: Schema_optionalKey(optionalRestJsonMember(Duration)),
    idle: Schema_optionalKey(optionalRestJsonMember(Duration)),
  }).annotate({ identifier: "GrpcTimeout" }),
);

export type GrpcTimeout = typeof GrpcTimeout.Type;

export const OutlierDetection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxServerErrors: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    interval: Duration,
    baseEjectionDuration: Duration,
    maxEjectionPercent: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "OutlierDetection" }),
);

export type OutlierDetection = typeof OutlierDetection.Type;

export const HttpGatewayRouteHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
    ),
    invert: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    match: Schema_optionalKey(optionalRestJsonMember(HeaderMatchMethod)),
  }).annotate({ identifier: "HttpGatewayRouteHeader" }),
);

export type HttpGatewayRouteHeader = typeof HttpGatewayRouteHeader.Type;

export const HttpRouteHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
    ),
    invert: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    match: Schema_optionalKey(optionalRestJsonMember(HeaderMatchMethod)),
  }).annotate({ identifier: "HttpRouteHeader" }),
);

export type HttpRouteHeader = typeof HttpRouteHeader.Type;

export const GrpcGatewayRouteMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
    ),
    invert: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    match: Schema_optionalKey(optionalRestJsonMember(GrpcMetadataMatchMethod)),
  }).annotate({ identifier: "GrpcGatewayRouteMetadata" }),
);

export type GrpcGatewayRouteMetadata = typeof GrpcGatewayRouteMetadata.Type;

export const GrpcRouteMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
    ),
    invert: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    match: Schema_optionalKey(
      optionalRestJsonMember(GrpcRouteMetadataMatchMethod),
    ),
  }).annotate({ identifier: "GrpcRouteMetadata" }),
);

export type GrpcRouteMetadata = typeof GrpcRouteMetadata.Type;

export const HttpGatewayRouteRewrite = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    prefix: Schema_optionalKey(
      optionalRestJsonMember(HttpGatewayRoutePrefixRewrite),
    ),
    path: Schema_optionalKey(
      optionalRestJsonMember(HttpGatewayRoutePathRewrite),
    ),
    hostname: Schema_optionalKey(
      optionalRestJsonMember(GatewayRouteHostnameRewrite),
    ),
  }).annotate({ identifier: "HttpGatewayRouteRewrite" }),
);

export type HttpGatewayRouteRewrite = typeof HttpGatewayRouteRewrite.Type;

export const GrpcGatewayRouteRewrite = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hostname: Schema_optionalKey(
      optionalRestJsonMember(GatewayRouteHostnameRewrite),
    ),
  }).annotate({ identifier: "GrpcGatewayRouteRewrite" }),
);

export type GrpcGatewayRouteRewrite = typeof GrpcGatewayRouteRewrite.Type;

export const VirtualGatewayListenerTlsValidationContext =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      trust: VirtualGatewayListenerTlsValidationContextTrust,
      subjectAlternativeNames: Schema_optionalKey(
        optionalRestJsonMember(SubjectAlternativeNames),
      ),
    }).annotate({ identifier: "VirtualGatewayListenerTlsValidationContext" }),
  );

export type VirtualGatewayListenerTlsValidationContext =
  typeof VirtualGatewayListenerTlsValidationContext.Type;

export const VirtualGatewayFileAccessLog = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      path: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      format: Schema_optionalKey(optionalRestJsonMember(LoggingFormat)),
    }).annotate({ identifier: "VirtualGatewayFileAccessLog" }),
);

export type VirtualGatewayFileAccessLog =
  typeof VirtualGatewayFileAccessLog.Type;

export const FileAccessLog = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    format: Schema_optionalKey(optionalRestJsonMember(LoggingFormat)),
  }).annotate({ identifier: "FileAccessLog" }),
);

export type FileAccessLog = typeof FileAccessLog.Type;

export const ListenerTlsValidationContext = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      trust: ListenerTlsValidationContextTrust,
      subjectAlternativeNames: Schema_optionalKey(
        optionalRestJsonMember(SubjectAlternativeNames),
      ),
    }).annotate({ identifier: "ListenerTlsValidationContext" }),
);

export type ListenerTlsValidationContext =
  typeof ListenerTlsValidationContext.Type;

export const VirtualGatewayTlsValidationContext =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      trust: VirtualGatewayTlsValidationContextTrust,
      subjectAlternativeNames: Schema_optionalKey(
        optionalRestJsonMember(SubjectAlternativeNames),
      ),
    }).annotate({ identifier: "VirtualGatewayTlsValidationContext" }),
  );

export type VirtualGatewayTlsValidationContext =
  typeof VirtualGatewayTlsValidationContext.Type;

export const TlsValidationContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trust: TlsValidationContextTrust,
    subjectAlternativeNames: Schema_optionalKey(
      optionalRestJsonMember(SubjectAlternativeNames),
    ),
  }).annotate({ identifier: "TlsValidationContext" }),
);

export type TlsValidationContext = typeof TlsValidationContext.Type;

export const CreateMeshInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: Schema_optionalKey(optionalRestJsonMember(MeshSpec)),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TagRef).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateMeshInput = typeof CreateMeshInput.Type;

export const MeshData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: MeshSpec,
    metadata: ResourceMetadata,
    status: MeshStatus,
  }),
);

export type MeshData = typeof MeshData.Type;

export const UpdateMeshInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: Schema_optionalKey(optionalRestJsonMember(MeshSpec)),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateMeshInput = typeof UpdateMeshInput.Type;

export const CreateVirtualServiceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    virtualServiceName: Schema_String,
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: VirtualServiceSpec,
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TagRef).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type CreateVirtualServiceInput = typeof CreateVirtualServiceInput.Type;

export const VirtualServiceData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualServiceName: Schema_String,
    spec: VirtualServiceSpec,
    metadata: ResourceMetadata,
    status: VirtualServiceStatus,
  }),
);

export type VirtualServiceData = typeof VirtualServiceData.Type;

export const UpdateVirtualServiceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    virtualServiceName: Schema_String,
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: VirtualServiceSpec,
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type UpdateVirtualServiceInput = typeof UpdateVirtualServiceInput.Type;

export const VirtualRouterSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    listeners: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(VirtualRouterListener)),
    ),
  }).annotate({ identifier: "VirtualRouterSpec" }),
);

export type VirtualRouterSpec = typeof VirtualRouterSpec.Type;

export const TcpRoute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: TcpRouteAction,
    timeout: Schema_optionalKey(optionalRestJsonMember(TcpTimeout)),
    match: Schema_optionalKey(optionalRestJsonMember(TcpRouteMatch)),
  }).annotate({ identifier: "TcpRoute" }),
);

export type TcpRoute = typeof TcpRoute.Type;

export const ListenerTimeout = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        tcp: TcpTimeout,
      }).annotate({ title: "tcp" }),
      Schema_Struct({
        http: HttpTimeout,
      }).annotate({ title: "http" }),
      Schema_Struct({
        http2: HttpTimeout,
      }).annotate({ title: "http2" }),
      Schema_Struct({
        grpc: GrpcTimeout,
      }).annotate({ title: "grpc" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ListenerTimeout" }),
);

export type ListenerTimeout = typeof ListenerTimeout.Type;

export const HttpGatewayRouteMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    prefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    path: Schema_optionalKey(optionalRestJsonMember(HttpPathMatch)),
    queryParameters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(HttpQueryParameter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    method: Schema_optionalKey(optionalRestJsonMember(HttpMethod)),
    hostname: Schema_optionalKey(
      optionalRestJsonMember(GatewayRouteHostnameMatch),
    ),
    headers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(HttpGatewayRouteHeader).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    port: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "HttpGatewayRouteMatch" }),
);

export type HttpGatewayRouteMatch = typeof HttpGatewayRouteMatch.Type;

export const HttpRouteMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    prefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    path: Schema_optionalKey(optionalRestJsonMember(HttpPathMatch)),
    queryParameters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(HttpQueryParameter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    method: Schema_optionalKey(optionalRestJsonMember(HttpMethod)),
    scheme: Schema_optionalKey(optionalRestJsonMember(HttpScheme)),
    headers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(HttpRouteHeader).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    port: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "HttpRouteMatch" }),
);

export type HttpRouteMatch = typeof HttpRouteMatch.Type;

export const GrpcGatewayRouteMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    hostname: Schema_optionalKey(
      optionalRestJsonMember(GatewayRouteHostnameMatch),
    ),
    metadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GrpcGatewayRouteMetadata).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    port: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "GrpcGatewayRouteMatch" }),
);

export type GrpcGatewayRouteMatch = typeof GrpcGatewayRouteMatch.Type;

export const GrpcRouteMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    methodName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(50)),
      ),
    ),
    metadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GrpcRouteMetadata).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    port: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "GrpcRouteMatch" }),
);

export type GrpcRouteMatch = typeof GrpcRouteMatch.Type;

export const HttpGatewayRouteAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    target: GatewayRouteTarget,
    rewrite: Schema_optionalKey(
      optionalRestJsonMember(HttpGatewayRouteRewrite),
    ),
  }).annotate({ identifier: "HttpGatewayRouteAction" }),
);

export type HttpGatewayRouteAction = typeof HttpGatewayRouteAction.Type;

export const GrpcGatewayRouteAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    target: GatewayRouteTarget,
    rewrite: Schema_optionalKey(
      optionalRestJsonMember(GrpcGatewayRouteRewrite),
    ),
  }).annotate({ identifier: "GrpcGatewayRouteAction" }),
);

export type GrpcGatewayRouteAction = typeof GrpcGatewayRouteAction.Type;

export const VirtualGatewayListenerTls = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mode: VirtualGatewayListenerTlsMode,
    validation: Schema_optionalKey(
      optionalRestJsonMember(VirtualGatewayListenerTlsValidationContext),
    ),
    certificate: VirtualGatewayListenerTlsCertificate,
  }).annotate({ identifier: "VirtualGatewayListenerTls" }),
);

export type VirtualGatewayListenerTls = typeof VirtualGatewayListenerTls.Type;

export const VirtualGatewayAccessLog = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        file: VirtualGatewayFileAccessLog,
      }).annotate({ title: "file" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "VirtualGatewayAccessLog" }),
);

export type VirtualGatewayAccessLog = typeof VirtualGatewayAccessLog.Type;

export const AccessLog = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        file: FileAccessLog,
      }).annotate({ title: "file" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AccessLog" }),
);

export type AccessLog = typeof AccessLog.Type;

export const ListenerTls = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mode: ListenerTlsMode,
    certificate: ListenerTlsCertificate,
    validation: Schema_optionalKey(
      optionalRestJsonMember(ListenerTlsValidationContext),
    ),
  }).annotate({ identifier: "ListenerTls" }),
);

export type ListenerTls = typeof ListenerTls.Type;

export const VirtualGatewayClientPolicyTls = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      enforce: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      ports: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema_isLessThanOrEqualTo(65535).annotate({
                expected: "a value less than or equal to 65535",
              }),
            ),
          ).check(
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      certificate: Schema_optionalKey(
        optionalRestJsonMember(VirtualGatewayClientTlsCertificate),
      ),
      validation: VirtualGatewayTlsValidationContext,
    }).annotate({ identifier: "VirtualGatewayClientPolicyTls" }),
);

export type VirtualGatewayClientPolicyTls =
  typeof VirtualGatewayClientPolicyTls.Type;

export const ClientPolicyTls = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enforce: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ports: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(65535).annotate({
              expected: "a value less than or equal to 65535",
            }),
          ),
        ).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    certificate: Schema_optionalKey(
      optionalRestJsonMember(ClientTlsCertificate),
    ),
    validation: TlsValidationContext,
  }).annotate({ identifier: "ClientPolicyTls" }),
);

export type ClientPolicyTls = typeof ClientPolicyTls.Type;

export const CreateVirtualRouterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    virtualRouterName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: VirtualRouterSpec,
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TagRef).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type CreateVirtualRouterInput = typeof CreateVirtualRouterInput.Type;

export const VirtualRouterData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualRouterName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: VirtualRouterSpec,
    metadata: ResourceMetadata,
    status: VirtualRouterStatus,
  }),
);

export type VirtualRouterData = typeof VirtualRouterData.Type;

export const UpdateVirtualRouterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    virtualRouterName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: VirtualRouterSpec,
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type UpdateVirtualRouterInput = typeof UpdateVirtualRouterInput.Type;

export const HttpRoute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    match: HttpRouteMatch,
    action: HttpRouteAction,
    retryPolicy: Schema_optionalKey(optionalRestJsonMember(HttpRetryPolicy)),
    timeout: Schema_optionalKey(optionalRestJsonMember(HttpTimeout)),
  }).annotate({ identifier: "HttpRoute" }),
);

export type HttpRoute = typeof HttpRoute.Type;

export const GrpcRoute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: GrpcRouteAction,
    match: GrpcRouteMatch,
    retryPolicy: Schema_optionalKey(optionalRestJsonMember(GrpcRetryPolicy)),
    timeout: Schema_optionalKey(optionalRestJsonMember(GrpcTimeout)),
  }).annotate({ identifier: "GrpcRoute" }),
);

export type GrpcRoute = typeof GrpcRoute.Type;

export const HttpGatewayRoute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    match: HttpGatewayRouteMatch,
    action: HttpGatewayRouteAction,
  }).annotate({ identifier: "HttpGatewayRoute" }),
);

export type HttpGatewayRoute = typeof HttpGatewayRoute.Type;

export const GrpcGatewayRoute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    match: GrpcGatewayRouteMatch,
    action: GrpcGatewayRouteAction,
  }).annotate({ identifier: "GrpcGatewayRoute" }),
);

export type GrpcGatewayRoute = typeof GrpcGatewayRoute.Type;

export const VirtualGatewayListener = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    healthCheck: Schema_optionalKey(
      optionalRestJsonMember(VirtualGatewayHealthCheckPolicy),
    ),
    portMapping: VirtualGatewayPortMapping,
    tls: Schema_optionalKey(optionalRestJsonMember(VirtualGatewayListenerTls)),
    connectionPool: Schema_optionalKey(
      optionalRestJsonMember(VirtualGatewayConnectionPool),
    ),
  }).annotate({ identifier: "VirtualGatewayListener" }),
);

export type VirtualGatewayListener = typeof VirtualGatewayListener.Type;

export const VirtualGatewayLogging = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessLog: Schema_optionalKey(
      optionalRestJsonMember(VirtualGatewayAccessLog),
    ),
  }).annotate({ identifier: "VirtualGatewayLogging" }),
);

export type VirtualGatewayLogging = typeof VirtualGatewayLogging.Type;

export const Logging = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessLog: Schema_optionalKey(optionalRestJsonMember(AccessLog)),
  }).annotate({ identifier: "Logging" }),
);

export type Logging = typeof Logging.Type;

export const Listener = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portMapping: PortMapping,
    tls: Schema_optionalKey(optionalRestJsonMember(ListenerTls)),
    healthCheck: Schema_optionalKey(optionalRestJsonMember(HealthCheckPolicy)),
    timeout: Schema_optionalKey(optionalRestJsonMember(ListenerTimeout)),
    outlierDetection: Schema_optionalKey(
      optionalRestJsonMember(OutlierDetection),
    ),
    connectionPool: Schema_optionalKey(
      optionalRestJsonMember(VirtualNodeConnectionPool),
    ),
  }).annotate({ identifier: "Listener" }),
);

export type Listener = typeof Listener.Type;

export const VirtualGatewayClientPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tls: Schema_optionalKey(
      optionalRestJsonMember(VirtualGatewayClientPolicyTls),
    ),
  }).annotate({ identifier: "VirtualGatewayClientPolicy" }),
);

export type VirtualGatewayClientPolicy = typeof VirtualGatewayClientPolicy.Type;

export const ClientPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tls: Schema_optionalKey(optionalRestJsonMember(ClientPolicyTls)),
  }).annotate({ identifier: "ClientPolicy" }),
);

export type ClientPolicy = typeof ClientPolicy.Type;

export const RouteSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    httpRoute: Schema_optionalKey(optionalRestJsonMember(HttpRoute)),
    tcpRoute: Schema_optionalKey(optionalRestJsonMember(TcpRoute)),
    http2Route: Schema_optionalKey(optionalRestJsonMember(HttpRoute)),
    grpcRoute: Schema_optionalKey(optionalRestJsonMember(GrpcRoute)),
  }).annotate({ identifier: "RouteSpec" }),
);

export type RouteSpec = typeof RouteSpec.Type;

export const GatewayRouteSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    httpRoute: Schema_optionalKey(optionalRestJsonMember(HttpGatewayRoute)),
    http2Route: Schema_optionalKey(optionalRestJsonMember(HttpGatewayRoute)),
    grpcRoute: Schema_optionalKey(optionalRestJsonMember(GrpcGatewayRoute)),
  }).annotate({ identifier: "GatewayRouteSpec" }),
);

export type GatewayRouteSpec = typeof GatewayRouteSpec.Type;

export const VirtualGatewayBackendDefaults = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clientPolicy: Schema_optionalKey(
        optionalRestJsonMember(VirtualGatewayClientPolicy),
      ),
    }).annotate({ identifier: "VirtualGatewayBackendDefaults" }),
);

export type VirtualGatewayBackendDefaults =
  typeof VirtualGatewayBackendDefaults.Type;

export const BackendDefaults = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientPolicy: Schema_optionalKey(optionalRestJsonMember(ClientPolicy)),
  }).annotate({ identifier: "BackendDefaults" }),
);

export type BackendDefaults = typeof BackendDefaults.Type;

export const VirtualServiceBackend = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    virtualServiceName: Schema_String,
    clientPolicy: Schema_optionalKey(optionalRestJsonMember(ClientPolicy)),
  }).annotate({ identifier: "VirtualServiceBackend" }),
);

export type VirtualServiceBackend = typeof VirtualServiceBackend.Type;

export const CreateRouteInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    routeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualRouterName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: RouteSpec,
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TagRef).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type CreateRouteInput = typeof CreateRouteInput.Type;

export const RouteData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualRouterName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    routeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: RouteSpec,
    metadata: ResourceMetadata,
    status: RouteStatus,
  }),
);

export type RouteData = typeof RouteData.Type;

export const UpdateRouteInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    routeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualRouterName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: RouteSpec,
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type UpdateRouteInput = typeof UpdateRouteInput.Type;

export const CreateGatewayRouteInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayRouteName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualGatewayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: GatewayRouteSpec,
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TagRef).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type CreateGatewayRouteInput = typeof CreateGatewayRouteInput.Type;

export const GatewayRouteData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    gatewayRouteName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualGatewayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: GatewayRouteSpec,
    metadata: ResourceMetadata,
    status: GatewayRouteStatus,
  }),
);

export type GatewayRouteData = typeof GatewayRouteData.Type;

export const UpdateGatewayRouteInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayRouteName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualGatewayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: GatewayRouteSpec,
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type UpdateGatewayRouteInput = typeof UpdateGatewayRouteInput.Type;

export const VirtualGatewaySpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    backendDefaults: Schema_optionalKey(
      optionalRestJsonMember(VirtualGatewayBackendDefaults),
    ),
    listeners: Schema_Array(VirtualGatewayListener),
    logging: Schema_optionalKey(optionalRestJsonMember(VirtualGatewayLogging)),
  }).annotate({ identifier: "VirtualGatewaySpec" }),
);

export type VirtualGatewaySpec = typeof VirtualGatewaySpec.Type;

export const Backend = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        virtualService: VirtualServiceBackend,
      }).annotate({ title: "virtualService" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Backend" }),
);

export type Backend = typeof Backend.Type;

export const CreateVirtualGatewayInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    virtualGatewayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: VirtualGatewaySpec,
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TagRef).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type CreateVirtualGatewayInput = typeof CreateVirtualGatewayInput.Type;

export const VirtualGatewayData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualGatewayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: VirtualGatewaySpec,
    metadata: ResourceMetadata,
    status: VirtualGatewayStatus,
  }),
);

export type VirtualGatewayData = typeof VirtualGatewayData.Type;

export const UpdateVirtualGatewayInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    virtualGatewayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: VirtualGatewaySpec,
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type UpdateVirtualGatewayInput = typeof UpdateVirtualGatewayInput.Type;

export const VirtualNodeSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceDiscovery: Schema_optionalKey(
      optionalRestJsonMember(ServiceDiscovery),
    ),
    listeners: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Listener)),
    ),
    backends: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Backend))),
    backendDefaults: Schema_optionalKey(
      optionalRestJsonMember(BackendDefaults),
    ),
    logging: Schema_optionalKey(optionalRestJsonMember(Logging)),
  }).annotate({ identifier: "VirtualNodeSpec" }),
);

export type VirtualNodeSpec = typeof VirtualNodeSpec.Type;

export const CreateVirtualNodeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    virtualNodeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: VirtualNodeSpec,
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TagRef).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type CreateVirtualNodeInput = typeof CreateVirtualNodeInput.Type;

export const VirtualNodeData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    virtualNodeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: VirtualNodeSpec,
    metadata: ResourceMetadata,
    status: VirtualNodeStatus,
  }),
);

export type VirtualNodeData = typeof VirtualNodeData.Type;

export const UpdateVirtualNodeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    virtualNodeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    meshName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    spec: VirtualNodeSpec,
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    meshOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type UpdateVirtualNodeInput = typeof UpdateVirtualNodeInput.Type;

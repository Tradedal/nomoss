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
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(^\\d{12}$|arn:.*)$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^\\/[-a-zA-Z0-9@:%_\\\\+.~#?&/=]*$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

export const EndpointAlreadyExistsException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(Schema_String),
    }),
);

export type EndpointAlreadyExistsException =
  typeof EndpointAlreadyExistsException.Type;

export const InvalidArgumentException = EndpointAlreadyExistsException;

export type InvalidArgumentException = typeof InvalidArgumentException.Type;

export const AccessDeniedException = EndpointAlreadyExistsException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const LimitExceededException = EndpointAlreadyExistsException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const EndpointGroupNotFoundException = EndpointAlreadyExistsException;

export type EndpointGroupNotFoundException =
  typeof EndpointGroupNotFoundException.Type;

export const ConflictException = EndpointAlreadyExistsException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServiceErrorException = EndpointAlreadyExistsException;

export type InternalServiceErrorException =
  typeof InternalServiceErrorException.Type;

export const TransactionInProgressException = EndpointAlreadyExistsException;

export type TransactionInProgressException =
  typeof TransactionInProgressException.Type;

export const ByoipCidrNotFoundException = EndpointAlreadyExistsException;

export type ByoipCidrNotFoundException = typeof ByoipCidrNotFoundException.Type;

export const IncorrectCidrStateException = EndpointAlreadyExistsException;

export type IncorrectCidrStateException =
  typeof IncorrectCidrStateException.Type;

export const EndpointGroupAlreadyExistsException =
  EndpointAlreadyExistsException;

export type EndpointGroupAlreadyExistsException =
  typeof EndpointGroupAlreadyExistsException.Type;

export const InvalidPortRangeException = EndpointAlreadyExistsException;

export type InvalidPortRangeException = typeof InvalidPortRangeException.Type;

export const AcceleratorNotFoundException = EndpointAlreadyExistsException;

export type AcceleratorNotFoundException =
  typeof AcceleratorNotFoundException.Type;

export const ListenerNotFoundException = EndpointAlreadyExistsException;

export type ListenerNotFoundException = typeof ListenerNotFoundException.Type;

export const AcceleratorNotDisabledException = EndpointAlreadyExistsException;

export type AcceleratorNotDisabledException =
  typeof AcceleratorNotDisabledException.Type;

export const AssociatedListenerFoundException = EndpointAlreadyExistsException;

export type AssociatedListenerFoundException =
  typeof AssociatedListenerFoundException.Type;

export const AttachmentNotFoundException = EndpointAlreadyExistsException;

export type AttachmentNotFoundException =
  typeof AttachmentNotFoundException.Type;

export const AssociatedEndpointGroupFoundException =
  EndpointAlreadyExistsException;

export type AssociatedEndpointGroupFoundException =
  typeof AssociatedEndpointGroupFoundException.Type;

export const InvalidNextTokenException = EndpointAlreadyExistsException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const ListCrossAccountResourceAccountsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type ListCrossAccountResourceAccountsRequest =
  typeof ListCrossAccountResourceAccountsRequest.Type;

export const EndpointNotFoundException = EndpointAlreadyExistsException;

export type EndpointNotFoundException = typeof EndpointNotFoundException.Type;

export const GenericString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255).annotate({ identifier: "GenericString" }),
  ),
);

export type GenericString = typeof GenericString.Type;

export const IpAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(45).annotate({ identifier: "IpAddress" }),
  ),
);

export type IpAddress = typeof IpAddress.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("IPV4"), Schema_Literal("DUAL_STACK")]).annotate(
    { identifier: "IpAddressType" },
  ),
);

export type IpAddressType = typeof IpAddressType.Type;

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255).annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof IdempotencyToken.Type;

export const AttachmentName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "AttachmentName" }),
  ),
);

export type AttachmentName = typeof AttachmentName.Type;

export const Principal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "Principal" }),
  ),
);

export type Principal = typeof Principal.Type;

export const PortRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FromPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    ToPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
  }).annotate({ identifier: "PortRange" }),
);

export type PortRange = typeof PortRange.Type;

export const HealthCheckProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TCP"),
    Schema_Literal("HTTP"),
    Schema_Literal("HTTPS"),
  ]).annotate({ identifier: "HealthCheckProtocol" }),
);

export type HealthCheckProtocol = typeof HealthCheckProtocol.Type;

export const HealthCheckPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "HealthCheckPath" }),
  ),
);

export type HealthCheckPath = typeof HealthCheckPath.Type;

export const PortOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ListenerPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    EndpointPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
  }).annotate({ identifier: "PortOverride" }),
);

export type PortOverride = typeof PortOverride.Type;

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("TCP"), Schema_Literal("UDP")]).annotate({
    identifier: "Protocol",
  }),
);

export type Protocol = typeof Protocol.Type;

export const ClientAffinity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("NONE"), Schema_Literal("SOURCE_IP")]).annotate({
    identifier: "ClientAffinity",
  }),
);

export type ClientAffinity = typeof ClientAffinity.Type;

export const AwsAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_4.annotate({ identifier: "AwsAccountId" }),
  ),
);

export type AwsAccountId = typeof AwsAccountId.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011).annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const HealthState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INITIAL"),
    Schema_Literal("HEALTHY"),
    Schema_Literal("UNHEALTHY"),
  ]).annotate({ identifier: "HealthState" }),
);

export type HealthState = typeof HealthState.Type;

export const ByoipCidrState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING_PROVISIONING"),
    Schema_Literal("READY"),
    Schema_Literal("PENDING_ADVERTISING"),
    Schema_Literal("ADVERTISING"),
    Schema_Literal("PENDING_WITHDRAWING"),
    Schema_Literal("PENDING_DEPROVISIONING"),
    Schema_Literal("DEPROVISIONED"),
    Schema_Literal("FAILED_PROVISION"),
    Schema_Literal("FAILED_ADVERTISING"),
    Schema_Literal("FAILED_WITHDRAW"),
    Schema_Literal("FAILED_DEPROVISION"),
  ]).annotate({ identifier: "ByoipCidrState" }),
);

export type ByoipCidrState = typeof ByoipCidrState.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const AcceleratorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DEPLOYED"),
    Schema_Literal("IN_PROGRESS"),
  ]).annotate({ identifier: "AcceleratorStatus" }),
);

export type AcceleratorStatus = typeof AcceleratorStatus.Type;

export const CustomRoutingAcceleratorStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("DEPLOYED"),
      Schema_Literal("IN_PROGRESS"),
    ]).annotate({ identifier: "CustomRoutingAcceleratorStatus" }),
);

export type CustomRoutingAcceleratorStatus =
  typeof CustomRoutingAcceleratorStatus.Type;

export const CustomRoutingProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("TCP"), Schema_Literal("UDP")]).annotate({
    identifier: "CustomRoutingProtocol",
  }),
);

export type CustomRoutingProtocol = typeof CustomRoutingProtocol.Type;

export const CustomRoutingDestinationTrafficState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([Schema_Literal("ALLOW"), Schema_Literal("DENY")]).annotate({
      identifier: "CustomRoutingDestinationTrafficState",
    }),
  );

export type CustomRoutingDestinationTrafficState =
  typeof CustomRoutingDestinationTrafficState.Type;

export const IpAddressFamily = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("IPv4"), Schema_Literal("IPv6")]).annotate({
    identifier: "IpAddressFamily",
  }),
);

export type IpAddressFamily = typeof IpAddressFamily.Type;

export const NetworkZone = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(24).annotate({ identifier: "NetworkZone" }),
  ),
);

export type NetworkZone = typeof NetworkZone.Type;

export const AdvertiseByoipCidrRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Cidr: GenericString,
  }),
);

export type AdvertiseByoipCidrRequest = typeof AdvertiseByoipCidrRequest.Type;

export const DeleteAcceleratorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceleratorArn: GenericString,
  }),
);

export type DeleteAcceleratorRequest = typeof DeleteAcceleratorRequest.Type;

export const DeleteCrossAccountAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AttachmentArn: GenericString,
    }),
  );

export type DeleteCrossAccountAttachmentRequest =
  typeof DeleteCrossAccountAttachmentRequest.Type;

export const DeleteCustomRoutingAcceleratorRequest = DeleteAcceleratorRequest;

export type DeleteCustomRoutingAcceleratorRequest =
  typeof DeleteCustomRoutingAcceleratorRequest.Type;

export const DeleteCustomRoutingEndpointGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointGroupArn: GenericString,
    }),
  );

export type DeleteCustomRoutingEndpointGroupRequest =
  typeof DeleteCustomRoutingEndpointGroupRequest.Type;

export const DeleteCustomRoutingListenerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ListenerArn: GenericString,
    }),
  );

export type DeleteCustomRoutingListenerRequest =
  typeof DeleteCustomRoutingListenerRequest.Type;

export const DeleteEndpointGroupRequest =
  DeleteCustomRoutingEndpointGroupRequest;

export type DeleteEndpointGroupRequest = typeof DeleteEndpointGroupRequest.Type;

export const DeleteListenerRequest = DeleteCustomRoutingListenerRequest;

export type DeleteListenerRequest = typeof DeleteListenerRequest.Type;

export const DeprovisionByoipCidrRequest = AdvertiseByoipCidrRequest;

export type DeprovisionByoipCidrRequest =
  typeof DeprovisionByoipCidrRequest.Type;

export const DescribeAcceleratorRequest = DeleteAcceleratorRequest;

export type DescribeAcceleratorRequest = typeof DescribeAcceleratorRequest.Type;

export const DescribeAcceleratorAttributesRequest = DeleteAcceleratorRequest;

export type DescribeAcceleratorAttributesRequest =
  typeof DescribeAcceleratorAttributesRequest.Type;

export const DescribeCrossAccountAttachmentRequest =
  DeleteCrossAccountAttachmentRequest;

export type DescribeCrossAccountAttachmentRequest =
  typeof DescribeCrossAccountAttachmentRequest.Type;

export const DescribeCustomRoutingAcceleratorRequest = DeleteAcceleratorRequest;

export type DescribeCustomRoutingAcceleratorRequest =
  typeof DescribeCustomRoutingAcceleratorRequest.Type;

export const DescribeCustomRoutingAcceleratorAttributesRequest =
  DeleteAcceleratorRequest;

export type DescribeCustomRoutingAcceleratorAttributesRequest =
  typeof DescribeCustomRoutingAcceleratorAttributesRequest.Type;

export const DescribeCustomRoutingEndpointGroupRequest =
  DeleteCustomRoutingEndpointGroupRequest;

export type DescribeCustomRoutingEndpointGroupRequest =
  typeof DescribeCustomRoutingEndpointGroupRequest.Type;

export const DescribeCustomRoutingListenerRequest =
  DeleteCustomRoutingListenerRequest;

export type DescribeCustomRoutingListenerRequest =
  typeof DescribeCustomRoutingListenerRequest.Type;

export const DescribeEndpointGroupRequest =
  DeleteCustomRoutingEndpointGroupRequest;

export type DescribeEndpointGroupRequest =
  typeof DescribeEndpointGroupRequest.Type;

export const DescribeListenerRequest = DeleteCustomRoutingListenerRequest;

export type DescribeListenerRequest = typeof DescribeListenerRequest.Type;

export const ListAcceleratorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    NextToken: Schema_optionalKey(GenericString),
  }),
);

export type ListAcceleratorsRequest = typeof ListAcceleratorsRequest.Type;

export const ListByoipCidrsRequest = ListAcceleratorsRequest;

export type ListByoipCidrsRequest = typeof ListByoipCidrsRequest.Type;

export const ListCrossAccountAttachmentsRequest = ListAcceleratorsRequest;

export type ListCrossAccountAttachmentsRequest =
  typeof ListCrossAccountAttachmentsRequest.Type;

export const ListCustomRoutingAcceleratorsRequest = ListAcceleratorsRequest;

export type ListCustomRoutingAcceleratorsRequest =
  typeof ListCustomRoutingAcceleratorsRequest.Type;

export const ListCustomRoutingEndpointGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ListenerArn: GenericString,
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
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type ListCustomRoutingEndpointGroupsRequest =
  typeof ListCustomRoutingEndpointGroupsRequest.Type;

export const ListCustomRoutingListenersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceleratorArn: GenericString,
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
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type ListCustomRoutingListenersRequest =
  typeof ListCustomRoutingListenersRequest.Type;

export const ListCustomRoutingPortMappingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceleratorArn: GenericString,
      EndpointGroupArn: Schema_optionalKey(GenericString),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(20000).annotate({
            expected: "a value less than or equal to 20000",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type ListCustomRoutingPortMappingsRequest =
  typeof ListCustomRoutingPortMappingsRequest.Type;

export const ListCustomRoutingPortMappingsByDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointId: GenericString,
      DestinationAddress: GenericString,
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(20000).annotate({
            expected: "a value less than or equal to 20000",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type ListCustomRoutingPortMappingsByDestinationRequest =
  typeof ListCustomRoutingPortMappingsByDestinationRequest.Type;

export const ListEndpointGroupsRequest = ListCustomRoutingEndpointGroupsRequest;

export type ListEndpointGroupsRequest = typeof ListEndpointGroupsRequest.Type;

export const ListListenersRequest = ListCustomRoutingListenersRequest;

export type ListListenersRequest = typeof ListListenersRequest.Type;

export const RemoveCustomRoutingEndpointsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointIds: Schema_Array(GenericString),
      EndpointGroupArn: GenericString,
    }),
  );

export type RemoveCustomRoutingEndpointsRequest =
  typeof RemoveCustomRoutingEndpointsRequest.Type;

export const UpdateAcceleratorAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceleratorArn: GenericString,
      FlowLogsEnabled: Schema_optionalKey(Schema_Boolean),
      FlowLogsS3Bucket: Schema_optionalKey(GenericString),
      FlowLogsS3Prefix: Schema_optionalKey(GenericString),
    }),
  );

export type UpdateAcceleratorAttributesRequest =
  typeof UpdateAcceleratorAttributesRequest.Type;

export const UpdateCustomRoutingAcceleratorAttributesRequest =
  UpdateAcceleratorAttributesRequest;

export type UpdateCustomRoutingAcceleratorAttributesRequest =
  typeof UpdateCustomRoutingAcceleratorAttributesRequest.Type;

export const WithdrawByoipCidrRequest = AdvertiseByoipCidrRequest;

export type WithdrawByoipCidrRequest = typeof WithdrawByoipCidrRequest.Type;

export const CustomRoutingEndpointConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointId: Schema_optionalKey(GenericString),
      AttachmentArn: Schema_optionalKey(GenericString),
    }).annotate({ identifier: "CustomRoutingEndpointConfiguration" }),
  );

export type CustomRoutingEndpointConfiguration =
  typeof CustomRoutingEndpointConfiguration.Type;

export const CustomRoutingEndpointDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointId: Schema_optionalKey(GenericString),
    }).annotate({ identifier: "CustomRoutingEndpointDescription" }),
  );

export type CustomRoutingEndpointDescription =
  typeof CustomRoutingEndpointDescription.Type;

export const EndpointConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointId: Schema_optionalKey(GenericString),
    Weight: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(255).annotate({
          expected: "a value less than or equal to 255",
        }),
      ),
    ),
    ClientIPPreservationEnabled: Schema_optionalKey(Schema_Boolean),
    AttachmentArn: Schema_optionalKey(GenericString),
  }).annotate({ identifier: "EndpointConfiguration" }),
);

export type EndpointConfiguration = typeof EndpointConfiguration.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointId: Schema_optionalKey(
      Schema_String.annotate({ default: "" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
      ),
    ),
    Cidr: Schema_optionalKey(GenericString),
    Region: Schema_optionalKey(GenericString),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const AcceleratorAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlowLogsEnabled: Schema_optionalKey(Schema_Boolean),
    FlowLogsS3Bucket: Schema_optionalKey(GenericString),
    FlowLogsS3Prefix: Schema_optionalKey(GenericString),
  }).annotate({ identifier: "AcceleratorAttributes" }),
);

export type AcceleratorAttributes = typeof AcceleratorAttributes.Type;

export const CustomRoutingAcceleratorAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FlowLogsEnabled: Schema_optionalKey(Schema_Boolean),
      FlowLogsS3Bucket: Schema_optionalKey(GenericString),
      FlowLogsS3Prefix: Schema_optionalKey(GenericString),
    }).annotate({ identifier: "CustomRoutingAcceleratorAttributes" }),
  );

export type CustomRoutingAcceleratorAttributes =
  typeof CustomRoutingAcceleratorAttributes.Type;

export const CrossAccountResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointId: Schema_optionalKey(GenericString),
    Cidr: Schema_optionalKey(GenericString),
    AttachmentArn: Schema_optionalKey(GenericString),
  }).annotate({ identifier: "CrossAccountResource" }),
);

export type CrossAccountResource = typeof CrossAccountResource.Type;

export const CidrAuthorizationContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: GenericString,
    Signature: GenericString,
  }).annotate({ identifier: "CidrAuthorizationContext" }),
);

export type CidrAuthorizationContext = typeof CidrAuthorizationContext.Type;

export const EndpointIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointId: GenericString,
    ClientIPPreservationEnabled: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "EndpointIdentifier" }),
);

export type EndpointIdentifier = typeof EndpointIdentifier.Type;

export const ByoipCidrEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(GenericString),
    Timestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ByoipCidrEvent" }),
);

export type ByoipCidrEvent = typeof ByoipCidrEvent.Type;

export const AcceleratorEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(GenericString),
    Timestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AcceleratorEvent" }),
);

export type AcceleratorEvent = typeof AcceleratorEvent.Type;

export const SocketAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IpAddress: Schema_optionalKey(GenericString),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
  }).annotate({ identifier: "SocketAddress" }),
);

export type SocketAddress = typeof SocketAddress.Type;

export const AllowCustomRoutingTrafficRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointGroupArn: GenericString,
      EndpointId: GenericString,
      DestinationAddresses: Schema_optionalKey(
        Schema_Array(IpAddress).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      DestinationPorts: Schema_optionalKey(
        Schema_Array(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(65535).annotate({
              expected: "a value less than or equal to 65535",
            }),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
      ),
      AllowAllTrafficToEndpoint: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type AllowCustomRoutingTrafficRequest =
  typeof AllowCustomRoutingTrafficRequest.Type;

export const DenyCustomRoutingTrafficRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EndpointGroupArn: GenericString,
      EndpointId: GenericString,
      DestinationAddresses: Schema_optionalKey(
        Schema_Array(IpAddress).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      DestinationPorts: Schema_optionalKey(
        Schema_Array(
          Schema_Number.annotate({ format: "int32" }).check(
            Schema_isInt(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(65535).annotate({
              expected: "a value less than or equal to 65535",
            }),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
      ),
      DenyAllTrafficToEndpoint: Schema_optionalKey(Schema_Boolean),
    }),
);

export type DenyCustomRoutingTrafficRequest =
  typeof DenyCustomRoutingTrafficRequest.Type;

export const UpdateAcceleratorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceleratorArn: GenericString,
    Name: Schema_optionalKey(GenericString),
    IpAddressType: Schema_optionalKey(IpAddressType),
    IpAddresses: Schema_optionalKey(
      Schema_Array(IpAddress).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(2),
      ),
    ),
    Enabled: Schema_optionalKey(Schema_Boolean),
  }),
);

export type UpdateAcceleratorRequest = typeof UpdateAcceleratorRequest.Type;

export const UpdateCustomRoutingAcceleratorRequest = UpdateAcceleratorRequest;

export type UpdateCustomRoutingAcceleratorRequest =
  typeof UpdateCustomRoutingAcceleratorRequest.Type;

export const CreateCustomRoutingListenerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceleratorArn: GenericString,
      PortRanges: Schema_Array(PortRange).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      IdempotencyToken: IdempotencyToken,
    }),
  );

export type CreateCustomRoutingListenerRequest =
  typeof CreateCustomRoutingListenerRequest.Type;

export const UpdateCustomRoutingListenerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ListenerArn: GenericString,
      PortRanges: Schema_Array(PortRange).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
  );

export type UpdateCustomRoutingListenerRequest =
  typeof UpdateCustomRoutingListenerRequest.Type;

export const CustomRoutingListener = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ListenerArn: Schema_optionalKey(GenericString),
    PortRanges: Schema_optionalKey(
      Schema_Array(PortRange).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "CustomRoutingListener" }),
);

export type CustomRoutingListener = typeof CustomRoutingListener.Type;

export const CustomRoutingDestinationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FromPort: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      ToPort: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      Protocols: Schema_optionalKey(Schema_Array(Protocol)),
    }).annotate({ identifier: "CustomRoutingDestinationDescription" }),
  );

export type CustomRoutingDestinationDescription =
  typeof CustomRoutingDestinationDescription.Type;

export const CreateListenerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceleratorArn: GenericString,
    PortRanges: Schema_Array(PortRange).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    Protocol: Protocol,
    ClientAffinity: Schema_optionalKey(ClientAffinity),
    IdempotencyToken: IdempotencyToken,
  }),
);

export type CreateListenerRequest = typeof CreateListenerRequest.Type;

export const UpdateListenerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ListenerArn: GenericString,
    PortRanges: Schema_optionalKey(
      Schema_Array(PortRange).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    Protocol: Schema_optionalKey(Protocol),
    ClientAffinity: Schema_optionalKey(ClientAffinity),
  }),
);

export type UpdateListenerRequest = typeof UpdateListenerRequest.Type;

export const Listener = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ListenerArn: Schema_optionalKey(GenericString),
    PortRanges: Schema_optionalKey(
      Schema_Array(PortRange).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    Protocol: Schema_optionalKey(Protocol),
    ClientAffinity: Schema_optionalKey(ClientAffinity),
  }).annotate({ identifier: "Listener" }),
);

export type Listener = typeof Listener.Type;

export const ListCrossAccountResourceAccountsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceOwnerAwsAccountIds: Schema_optionalKey(
        Schema_Array(AwsAccountId),
      ),
    }),
  );

export type ListCrossAccountResourceAccountsResponse =
  typeof ListCrossAccountResourceAccountsResponse.Type;

export const ListCrossAccountResourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceleratorArn: Schema_optionalKey(GenericString),
      ResourceOwnerAwsAccountId: AwsAccountId,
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
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type ListCrossAccountResourcesRequest =
  typeof ListCrossAccountResourcesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const EndpointDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointId: Schema_optionalKey(GenericString),
    Weight: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(255).annotate({
          expected: "a value less than or equal to 255",
        }),
      ),
    ),
    HealthState: Schema_optionalKey(HealthState),
    HealthReason: Schema_optionalKey(GenericString),
    ClientIPPreservationEnabled: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "EndpointDescription" }),
);

export type EndpointDescription = typeof EndpointDescription.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const CustomRoutingDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FromPort: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      ToPort: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      Protocols: Schema_Array(CustomRoutingProtocol).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
    }).annotate({ identifier: "CustomRoutingDestinationConfiguration" }),
  );

export type CustomRoutingDestinationConfiguration =
  typeof CustomRoutingDestinationConfiguration.Type;

export const IpAddressDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IpAddress: Schema_optionalKey(IpAddress),
    NetworkZone: Schema_optionalKey(NetworkZone),
  }).annotate({ identifier: "IpAddressDetail" }),
);

export type IpAddressDetail = typeof IpAddressDetail.Type;

export const AddCustomRoutingEndpointsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointConfigurations: Schema_Array(
        CustomRoutingEndpointConfiguration,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
      EndpointGroupArn: GenericString,
    }),
  );

export type AddCustomRoutingEndpointsRequest =
  typeof AddCustomRoutingEndpointsRequest.Type;

export const AddCustomRoutingEndpointsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointDescriptions: Schema_optionalKey(
        Schema_Array(CustomRoutingEndpointDescription),
      ),
      EndpointGroupArn: Schema_optionalKey(GenericString),
    }),
  );

export type AddCustomRoutingEndpointsResponse =
  typeof AddCustomRoutingEndpointsResponse.Type;

export const AddEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointConfigurations: Schema_Array(EndpointConfiguration).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(10),
    ),
    EndpointGroupArn: GenericString,
  }),
);

export type AddEndpointsRequest = typeof AddEndpointsRequest.Type;

export const CreateEndpointGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ListenerArn: GenericString,
    EndpointGroupRegion: GenericString,
    EndpointConfigurations: Schema_optionalKey(
      Schema_Array(EndpointConfiguration).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    TrafficDialPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    HealthCheckPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    HealthCheckProtocol: Schema_optionalKey(HealthCheckProtocol),
    HealthCheckPath: Schema_optionalKey(HealthCheckPath),
    HealthCheckIntervalSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        Schema_isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
    ThresholdCount: Schema_optionalKey(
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
    IdempotencyToken: IdempotencyToken,
    PortOverrides: Schema_optionalKey(
      Schema_Array(PortOverride).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
  }),
);

export type CreateEndpointGroupRequest = typeof CreateEndpointGroupRequest.Type;

export const UpdateEndpointGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointGroupArn: GenericString,
    EndpointConfigurations: Schema_optionalKey(
      Schema_Array(EndpointConfiguration).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    TrafficDialPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    HealthCheckPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    HealthCheckProtocol: Schema_optionalKey(HealthCheckProtocol),
    HealthCheckPath: Schema_optionalKey(HealthCheckPath),
    HealthCheckIntervalSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        Schema_isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
    ThresholdCount: Schema_optionalKey(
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
    PortOverrides: Schema_optionalKey(
      Schema_Array(PortOverride).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
  }),
);

export type UpdateEndpointGroupRequest = typeof UpdateEndpointGroupRequest.Type;

export const UpdateCrossAccountAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AttachmentArn: GenericString,
      Name: Schema_optionalKey(AttachmentName),
      AddPrincipals: Schema_optionalKey(Schema_Array(Principal)),
      RemovePrincipals: Schema_optionalKey(Schema_Array(Principal)),
      AddResources: Schema_optionalKey(Schema_Array(Resource)),
      RemoveResources: Schema_optionalKey(Schema_Array(Resource)),
    }),
  );

export type UpdateCrossAccountAttachmentRequest =
  typeof UpdateCrossAccountAttachmentRequest.Type;

export const Attachment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttachmentArn: Schema_optionalKey(GenericString),
    Name: Schema_optionalKey(AttachmentName),
    Principals: Schema_optionalKey(Schema_Array(Principal)),
    Resources: Schema_optionalKey(Schema_Array(Resource)),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Attachment" }),
);

export type Attachment = typeof Attachment.Type;

export const DescribeAcceleratorAttributesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceleratorAttributes: Schema_optionalKey(AcceleratorAttributes),
    }),
  );

export type DescribeAcceleratorAttributesResponse =
  typeof DescribeAcceleratorAttributesResponse.Type;

export const UpdateAcceleratorAttributesResponse =
  DescribeAcceleratorAttributesResponse;

export type UpdateAcceleratorAttributesResponse =
  typeof UpdateAcceleratorAttributesResponse.Type;

export const DescribeCustomRoutingAcceleratorAttributesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcceleratorAttributes: Schema_optionalKey(
        CustomRoutingAcceleratorAttributes,
      ),
    }),
  );

export type DescribeCustomRoutingAcceleratorAttributesResponse =
  typeof DescribeCustomRoutingAcceleratorAttributesResponse.Type;

export const UpdateCustomRoutingAcceleratorAttributesResponse =
  DescribeCustomRoutingAcceleratorAttributesResponse;

export type UpdateCustomRoutingAcceleratorAttributesResponse =
  typeof UpdateCustomRoutingAcceleratorAttributesResponse.Type;

export const ListCrossAccountResourcesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CrossAccountResources: Schema_optionalKey(
        Schema_Array(CrossAccountResource),
      ),
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type ListCrossAccountResourcesResponse =
  typeof ListCrossAccountResourcesResponse.Type;

export const ProvisionByoipCidrRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Cidr: GenericString,
    CidrAuthorizationContext: CidrAuthorizationContext,
  }),
);

export type ProvisionByoipCidrRequest = typeof ProvisionByoipCidrRequest.Type;

export const RemoveEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointIdentifiers: Schema_Array(EndpointIdentifier).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    EndpointGroupArn: GenericString,
  }),
);

export type RemoveEndpointsRequest = typeof RemoveEndpointsRequest.Type;

export const ByoipCidr = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Cidr: Schema_optionalKey(GenericString),
    State: Schema_optionalKey(ByoipCidrState),
    Events: Schema_optionalKey(Schema_Array(ByoipCidrEvent)),
  }).annotate({ identifier: "ByoipCidr" }),
);

export type ByoipCidr = typeof ByoipCidr.Type;

export const PortMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceleratorPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    EndpointGroupArn: Schema_optionalKey(GenericString),
    EndpointId: Schema_optionalKey(GenericString),
    DestinationSocketAddress: Schema_optionalKey(SocketAddress),
    Protocols: Schema_optionalKey(
      Schema_Array(CustomRoutingProtocol).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
    ),
    DestinationTrafficState: Schema_optionalKey(
      CustomRoutingDestinationTrafficState,
    ),
  }).annotate({ identifier: "PortMapping" }),
);

export type PortMapping = typeof PortMapping.Type;

export const DestinationPortMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceleratorArn: Schema_optionalKey(GenericString),
    AcceleratorSocketAddresses: Schema_optionalKey(Schema_Array(SocketAddress)),
    EndpointGroupArn: Schema_optionalKey(GenericString),
    EndpointId: Schema_optionalKey(GenericString),
    EndpointGroupRegion: Schema_optionalKey(GenericString),
    DestinationSocketAddress: Schema_optionalKey(SocketAddress),
    IpAddressType: Schema_optionalKey(IpAddressType),
    DestinationTrafficState: Schema_optionalKey(
      CustomRoutingDestinationTrafficState,
    ),
  }).annotate({ identifier: "DestinationPortMapping" }),
);

export type DestinationPortMapping = typeof DestinationPortMapping.Type;

export const CreateCustomRoutingListenerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Listener: Schema_optionalKey(CustomRoutingListener),
    }),
  );

export type CreateCustomRoutingListenerResponse =
  typeof CreateCustomRoutingListenerResponse.Type;

export const DescribeCustomRoutingListenerResponse =
  CreateCustomRoutingListenerResponse;

export type DescribeCustomRoutingListenerResponse =
  typeof DescribeCustomRoutingListenerResponse.Type;

export const ListCustomRoutingListenersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Listeners: Schema_optionalKey(Schema_Array(CustomRoutingListener)),
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type ListCustomRoutingListenersResponse =
  typeof ListCustomRoutingListenersResponse.Type;

export const UpdateCustomRoutingListenerResponse =
  CreateCustomRoutingListenerResponse;

export type UpdateCustomRoutingListenerResponse =
  typeof UpdateCustomRoutingListenerResponse.Type;

export const CustomRoutingEndpointGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointGroupArn: Schema_optionalKey(GenericString),
    EndpointGroupRegion: Schema_optionalKey(GenericString),
    DestinationDescriptions: Schema_optionalKey(
      Schema_Array(CustomRoutingDestinationDescription),
    ),
    EndpointDescriptions: Schema_optionalKey(
      Schema_Array(CustomRoutingEndpointDescription),
    ),
  }).annotate({ identifier: "CustomRoutingEndpointGroup" }),
);

export type CustomRoutingEndpointGroup = typeof CustomRoutingEndpointGroup.Type;

export const CreateListenerResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Listener: Schema_optionalKey(Listener),
  }),
);

export type CreateListenerResponse = typeof CreateListenerResponse.Type;

export const DescribeListenerResponse = CreateListenerResponse;

export type DescribeListenerResponse = typeof DescribeListenerResponse.Type;

export const ListListenersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Listeners: Schema_optionalKey(Schema_Array(Listener)),
    NextToken: Schema_optionalKey(GenericString),
  }),
);

export type ListListenersResponse = typeof ListListenersResponse.Type;

export const UpdateListenerResponse = CreateListenerResponse;

export type UpdateListenerResponse = typeof UpdateListenerResponse.Type;

export const AddEndpointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointDescriptions: Schema_optionalKey(Schema_Array(EndpointDescription)),
    EndpointGroupArn: Schema_optionalKey(GenericString),
  }),
);

export type AddEndpointsResponse = typeof AddEndpointsResponse.Type;

export const EndpointGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointGroupArn: Schema_optionalKey(GenericString),
    EndpointGroupRegion: Schema_optionalKey(GenericString),
    EndpointDescriptions: Schema_optionalKey(Schema_Array(EndpointDescription)),
    TrafficDialPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    HealthCheckPort: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    HealthCheckProtocol: Schema_optionalKey(HealthCheckProtocol),
    HealthCheckPath: Schema_optionalKey(HealthCheckPath),
    HealthCheckIntervalSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        Schema_isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
    ThresholdCount: Schema_optionalKey(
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
    PortOverrides: Schema_optionalKey(
      Schema_Array(PortOverride).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "EndpointGroup" }),
);

export type EndpointGroup = typeof EndpointGroup.Type;

export const CreateAcceleratorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: GenericString,
    IpAddressType: Schema_optionalKey(IpAddressType),
    IpAddresses: Schema_optionalKey(
      Schema_Array(IpAddress).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(2),
      ),
    ),
    Enabled: Schema_optionalKey(Schema_Boolean),
    IdempotencyToken: IdempotencyToken,
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateAcceleratorRequest = typeof CreateAcceleratorRequest.Type;

export const CreateCrossAccountAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: AttachmentName,
      Principals: Schema_optionalKey(Schema_Array(Principal)),
      Resources: Schema_optionalKey(Schema_Array(Resource)),
      IdempotencyToken: IdempotencyToken,
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateCrossAccountAttachmentRequest =
  typeof CreateCrossAccountAttachmentRequest.Type;

export const CreateCustomRoutingAcceleratorRequest = CreateAcceleratorRequest;

export type CreateCustomRoutingAcceleratorRequest =
  typeof CreateCustomRoutingAcceleratorRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateCustomRoutingEndpointGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ListenerArn: GenericString,
      EndpointGroupRegion: GenericString,
      DestinationConfigurations: Schema_Array(
        CustomRoutingDestinationConfiguration,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      IdempotencyToken: IdempotencyToken,
    }),
  );

export type CreateCustomRoutingEndpointGroupRequest =
  typeof CreateCustomRoutingEndpointGroupRequest.Type;

export const IpSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IpFamily: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
      ),
    ),
    IpAddresses: Schema_optionalKey(
      Schema_Array(IpAddress).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(2),
      ),
    ),
    IpAddressFamily: Schema_optionalKey(IpAddressFamily),
    IpAddressDetails: Schema_optionalKey(
      Schema_Array(IpAddressDetail).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(2),
      ),
    ),
  }).annotate({ identifier: "IpSet" }),
);

export type IpSet = typeof IpSet.Type;

export const CreateCrossAccountAttachmentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CrossAccountAttachment: Schema_optionalKey(Attachment),
    }),
  );

export type CreateCrossAccountAttachmentResponse =
  typeof CreateCrossAccountAttachmentResponse.Type;

export const DescribeCrossAccountAttachmentResponse =
  CreateCrossAccountAttachmentResponse;

export type DescribeCrossAccountAttachmentResponse =
  typeof DescribeCrossAccountAttachmentResponse.Type;

export const ListCrossAccountAttachmentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CrossAccountAttachments: Schema_optionalKey(Schema_Array(Attachment)),
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type ListCrossAccountAttachmentsResponse =
  typeof ListCrossAccountAttachmentsResponse.Type;

export const UpdateCrossAccountAttachmentResponse =
  CreateCrossAccountAttachmentResponse;

export type UpdateCrossAccountAttachmentResponse =
  typeof UpdateCrossAccountAttachmentResponse.Type;

export const AdvertiseByoipCidrResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ByoipCidr: Schema_optionalKey(ByoipCidr),
  }),
);

export type AdvertiseByoipCidrResponse = typeof AdvertiseByoipCidrResponse.Type;

export const DeprovisionByoipCidrResponse = AdvertiseByoipCidrResponse;

export type DeprovisionByoipCidrResponse =
  typeof DeprovisionByoipCidrResponse.Type;

export const ListByoipCidrsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ByoipCidrs: Schema_optionalKey(Schema_Array(ByoipCidr)),
    NextToken: Schema_optionalKey(GenericString),
  }),
);

export type ListByoipCidrsResponse = typeof ListByoipCidrsResponse.Type;

export const ProvisionByoipCidrResponse = AdvertiseByoipCidrResponse;

export type ProvisionByoipCidrResponse = typeof ProvisionByoipCidrResponse.Type;

export const WithdrawByoipCidrResponse = AdvertiseByoipCidrResponse;

export type WithdrawByoipCidrResponse = typeof WithdrawByoipCidrResponse.Type;

export const ListCustomRoutingPortMappingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PortMappings: Schema_optionalKey(Schema_Array(PortMapping)),
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type ListCustomRoutingPortMappingsResponse =
  typeof ListCustomRoutingPortMappingsResponse.Type;

export const ListCustomRoutingPortMappingsByDestinationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DestinationPortMappings: Schema_optionalKey(
        Schema_Array(DestinationPortMapping),
      ),
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type ListCustomRoutingPortMappingsByDestinationResponse =
  typeof ListCustomRoutingPortMappingsByDestinationResponse.Type;

export const CreateCustomRoutingEndpointGroupResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointGroup: Schema_optionalKey(CustomRoutingEndpointGroup),
    }),
  );

export type CreateCustomRoutingEndpointGroupResponse =
  typeof CreateCustomRoutingEndpointGroupResponse.Type;

export const DescribeCustomRoutingEndpointGroupResponse =
  CreateCustomRoutingEndpointGroupResponse;

export type DescribeCustomRoutingEndpointGroupResponse =
  typeof DescribeCustomRoutingEndpointGroupResponse.Type;

export const ListCustomRoutingEndpointGroupsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointGroups: Schema_optionalKey(
        Schema_Array(CustomRoutingEndpointGroup),
      ),
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type ListCustomRoutingEndpointGroupsResponse =
  typeof ListCustomRoutingEndpointGroupsResponse.Type;

export const CreateEndpointGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EndpointGroup: Schema_optionalKey(EndpointGroup),
    }),
);

export type CreateEndpointGroupResponse =
  typeof CreateEndpointGroupResponse.Type;

export const DescribeEndpointGroupResponse = CreateEndpointGroupResponse;

export type DescribeEndpointGroupResponse =
  typeof DescribeEndpointGroupResponse.Type;

export const ListEndpointGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointGroups: Schema_optionalKey(Schema_Array(EndpointGroup)),
    NextToken: Schema_optionalKey(GenericString),
  }),
);

export type ListEndpointGroupsResponse = typeof ListEndpointGroupsResponse.Type;

export const UpdateEndpointGroupResponse = CreateEndpointGroupResponse;

export type UpdateEndpointGroupResponse =
  typeof UpdateEndpointGroupResponse.Type;

export const Accelerator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceleratorArn: Schema_optionalKey(GenericString),
    Name: Schema_optionalKey(GenericString),
    IpAddressType: Schema_optionalKey(IpAddressType),
    Enabled: Schema_optionalKey(Schema_Boolean),
    IpSets: Schema_optionalKey(Schema_Array(IpSet)),
    DnsName: Schema_optionalKey(GenericString),
    Status: Schema_optionalKey(AcceleratorStatus),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DualStackDnsName: Schema_optionalKey(GenericString),
    Events: Schema_optionalKey(Schema_Array(AcceleratorEvent)),
  }).annotate({ identifier: "Accelerator" }),
);

export type Accelerator = typeof Accelerator.Type;

export const CustomRoutingAccelerator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceleratorArn: Schema_optionalKey(GenericString),
    Name: Schema_optionalKey(GenericString),
    IpAddressType: Schema_optionalKey(IpAddressType),
    Enabled: Schema_optionalKey(Schema_Boolean),
    IpSets: Schema_optionalKey(Schema_Array(IpSet)),
    DnsName: Schema_optionalKey(GenericString),
    Status: Schema_optionalKey(CustomRoutingAcceleratorStatus),
    CreatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "CustomRoutingAccelerator" }),
);

export type CustomRoutingAccelerator = typeof CustomRoutingAccelerator.Type;

export const CreateAcceleratorResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Accelerator: Schema_optionalKey(Accelerator),
  }),
);

export type CreateAcceleratorResponse = typeof CreateAcceleratorResponse.Type;

export const DescribeAcceleratorResponse = CreateAcceleratorResponse;

export type DescribeAcceleratorResponse =
  typeof DescribeAcceleratorResponse.Type;

export const ListAcceleratorsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Accelerators: Schema_optionalKey(Schema_Array(Accelerator)),
    NextToken: Schema_optionalKey(GenericString),
  }),
);

export type ListAcceleratorsResponse = typeof ListAcceleratorsResponse.Type;

export const UpdateAcceleratorResponse = CreateAcceleratorResponse;

export type UpdateAcceleratorResponse = typeof UpdateAcceleratorResponse.Type;

export const CreateCustomRoutingAcceleratorResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Accelerator: Schema_optionalKey(CustomRoutingAccelerator),
    }),
  );

export type CreateCustomRoutingAcceleratorResponse =
  typeof CreateCustomRoutingAcceleratorResponse.Type;

export const DescribeCustomRoutingAcceleratorResponse =
  CreateCustomRoutingAcceleratorResponse;

export type DescribeCustomRoutingAcceleratorResponse =
  typeof DescribeCustomRoutingAcceleratorResponse.Type;

export const ListCustomRoutingAcceleratorsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Accelerators: Schema_optionalKey(Schema_Array(CustomRoutingAccelerator)),
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type ListCustomRoutingAcceleratorsResponse =
  typeof ListCustomRoutingAcceleratorsResponse.Type;

export const UpdateCustomRoutingAcceleratorResponse =
  CreateCustomRoutingAcceleratorResponse;

export type UpdateCustomRoutingAcceleratorResponse =
  typeof UpdateCustomRoutingAcceleratorResponse.Type;

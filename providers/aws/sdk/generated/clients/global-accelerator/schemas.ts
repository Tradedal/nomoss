// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  Literal,
  Never,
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
  isPattern(new globalThis.RegExp("^[\\S\\s]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(^\\d{12}$|arn:.*)$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/[-a-zA-Z0-9@:%_\\\\+.~#?&/=]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

export const EndpointAlreadyExistsException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(Schema_String),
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
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type ListCrossAccountResourceAccountsRequest =
  typeof ListCrossAccountResourceAccountsRequest.Type;

export const EndpointNotFoundException = EndpointAlreadyExistsException;

export type EndpointNotFoundException = typeof EndpointNotFoundException.Type;

export const GenericString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "GenericString" }),
  ),
);

export type GenericString = typeof GenericString.Type;

export const IpAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(45).annotate({ identifier: "IpAddress" }),
  ),
);

export type IpAddress = typeof IpAddress.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IPV4"), Literal("DUAL_STACK")]).annotate({
    identifier: "IpAddressType",
  }),
);

export type IpAddressType = typeof IpAddressType.Type;

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof IdempotencyToken.Type;

export const AttachmentName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "AttachmentName" }),
  ),
);

export type AttachmentName = typeof AttachmentName.Type;

export const Principal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "Principal" }),
  ),
);

export type Principal = typeof Principal.Type;

export const PortRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FromPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    ToPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
  }).annotate({ identifier: "PortRange" }),
);

export type PortRange = typeof PortRange.Type;

export const HealthCheckProtocol = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TCP"), Literal("HTTP"), Literal("HTTPS")]).annotate({
    identifier: "HealthCheckProtocol",
  }),
);

export type HealthCheckProtocol = typeof HealthCheckProtocol.Type;

export const HealthCheckPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "HealthCheckPath" }),
  ),
);

export type HealthCheckPath = typeof HealthCheckPath.Type;

export const PortOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ListenerPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    EndpointPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
  }).annotate({ identifier: "PortOverride" }),
);

export type PortOverride = typeof PortOverride.Type;

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TCP"), Literal("UDP")]).annotate({ identifier: "Protocol" }),
);

export type Protocol = typeof Protocol.Type;

export const ClientAffinity = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("SOURCE_IP")]).annotate({
    identifier: "ClientAffinity",
  }),
);

export type ClientAffinity = typeof ClientAffinity.Type;

export const AwsAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(12),
    schemaPattern_4.annotate({ identifier: "AwsAccountId" }),
  ),
);

export type AwsAccountId = typeof AwsAccountId.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011).annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const HealthState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("INITIAL"),
    Literal("HEALTHY"),
    Literal("UNHEALTHY"),
  ]).annotate({ identifier: "HealthState" }),
);

export type HealthState = typeof HealthState.Type;

export const ByoipCidrState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING_PROVISIONING"),
    Literal("READY"),
    Literal("PENDING_ADVERTISING"),
    Literal("ADVERTISING"),
    Literal("PENDING_WITHDRAWING"),
    Literal("PENDING_DEPROVISIONING"),
    Literal("DEPROVISIONED"),
    Literal("FAILED_PROVISION"),
    Literal("FAILED_ADVERTISING"),
    Literal("FAILED_WITHDRAW"),
    Literal("FAILED_DEPROVISION"),
  ]).annotate({ identifier: "ByoipCidrState" }),
);

export type ByoipCidrState = typeof ByoipCidrState.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const AcceleratorStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DEPLOYED"), Literal("IN_PROGRESS")]).annotate({
    identifier: "AcceleratorStatus",
  }),
);

export type AcceleratorStatus = typeof AcceleratorStatus.Type;

export const CustomRoutingAcceleratorStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("DEPLOYED"), Literal("IN_PROGRESS")]).annotate({
      identifier: "CustomRoutingAcceleratorStatus",
    }),
);

export type CustomRoutingAcceleratorStatus =
  typeof CustomRoutingAcceleratorStatus.Type;

export const CustomRoutingProtocol = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TCP"), Literal("UDP")]).annotate({
    identifier: "CustomRoutingProtocol",
  }),
);

export type CustomRoutingProtocol = typeof CustomRoutingProtocol.Type;

export const CustomRoutingDestinationTrafficState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ALLOW"), Literal("DENY")]).annotate({
      identifier: "CustomRoutingDestinationTrafficState",
    }),
  );

export type CustomRoutingDestinationTrafficState =
  typeof CustomRoutingDestinationTrafficState.Type;

export const IpAddressFamily = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IPv4"), Literal("IPv6")]).annotate({
    identifier: "IpAddressFamily",
  }),
);

export type IpAddressFamily = typeof IpAddressFamily.Type;

export const NetworkZone = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(24).annotate({ identifier: "NetworkZone" }),
  ),
);

export type NetworkZone = typeof NetworkZone.Type;

export const AdvertiseByoipCidrRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Cidr: GenericString,
  }),
);

export type AdvertiseByoipCidrRequest = typeof AdvertiseByoipCidrRequest.Type;

export const DeleteAcceleratorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceleratorArn: GenericString,
  }),
);

export type DeleteAcceleratorRequest = typeof DeleteAcceleratorRequest.Type;

export const DeleteCrossAccountAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      EndpointGroupArn: GenericString,
    }),
  );

export type DeleteCustomRoutingEndpointGroupRequest =
  typeof DeleteCustomRoutingEndpointGroupRequest.Type;

export const DeleteCustomRoutingListenerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
  Struct({
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(GenericString),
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
    Struct({
      ListenerArn: GenericString,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(GenericString),
    }),
  );

export type ListCustomRoutingEndpointGroupsRequest =
  typeof ListCustomRoutingEndpointGroupsRequest.Type;

export const ListCustomRoutingListenersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceleratorArn: GenericString,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(GenericString),
    }),
  );

export type ListCustomRoutingListenersRequest =
  typeof ListCustomRoutingListenersRequest.Type;

export const ListCustomRoutingPortMappingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceleratorArn: GenericString,
      EndpointGroupArn: optionalKey(GenericString),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20000).annotate({
            expected: "a value less than or equal to 20000",
          }),
        ),
      ),
      NextToken: optionalKey(GenericString),
    }),
  );

export type ListCustomRoutingPortMappingsRequest =
  typeof ListCustomRoutingPortMappingsRequest.Type;

export const ListCustomRoutingPortMappingsByDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EndpointId: GenericString,
      DestinationAddress: GenericString,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20000).annotate({
            expected: "a value less than or equal to 20000",
          }),
        ),
      ),
      NextToken: optionalKey(GenericString),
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
    Struct({
      EndpointIds: Schema_Array(GenericString),
      EndpointGroupArn: GenericString,
    }),
  );

export type RemoveCustomRoutingEndpointsRequest =
  typeof RemoveCustomRoutingEndpointsRequest.Type;

export const UpdateAcceleratorAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceleratorArn: GenericString,
      FlowLogsEnabled: optionalKey(Schema_Boolean),
      FlowLogsS3Bucket: optionalKey(GenericString),
      FlowLogsS3Prefix: optionalKey(GenericString),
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
    Struct({
      EndpointId: optionalKey(GenericString),
      AttachmentArn: optionalKey(GenericString),
    }).annotate({ identifier: "CustomRoutingEndpointConfiguration" }),
  );

export type CustomRoutingEndpointConfiguration =
  typeof CustomRoutingEndpointConfiguration.Type;

export const CustomRoutingEndpointDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EndpointId: optionalKey(GenericString),
    }).annotate({ identifier: "CustomRoutingEndpointDescription" }),
  );

export type CustomRoutingEndpointDescription =
  typeof CustomRoutingEndpointDescription.Type;

export const EndpointConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointId: optionalKey(GenericString),
    Weight: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(255).annotate({
          expected: "a value less than or equal to 255",
        }),
      ),
    ),
    ClientIPPreservationEnabled: optionalKey(Schema_Boolean),
    AttachmentArn: optionalKey(GenericString),
  }).annotate({ identifier: "EndpointConfiguration" }),
);

export type EndpointConfiguration = typeof EndpointConfiguration.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointId: optionalKey(
      Schema_String.annotate({ default: "" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(255),
      ),
    ),
    Cidr: optionalKey(GenericString),
    Region: optionalKey(GenericString),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const AcceleratorAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlowLogsEnabled: optionalKey(Schema_Boolean),
    FlowLogsS3Bucket: optionalKey(GenericString),
    FlowLogsS3Prefix: optionalKey(GenericString),
  }).annotate({ identifier: "AcceleratorAttributes" }),
);

export type AcceleratorAttributes = typeof AcceleratorAttributes.Type;

export const CustomRoutingAcceleratorAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FlowLogsEnabled: optionalKey(Schema_Boolean),
      FlowLogsS3Bucket: optionalKey(GenericString),
      FlowLogsS3Prefix: optionalKey(GenericString),
    }).annotate({ identifier: "CustomRoutingAcceleratorAttributes" }),
  );

export type CustomRoutingAcceleratorAttributes =
  typeof CustomRoutingAcceleratorAttributes.Type;

export const CrossAccountResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointId: optionalKey(GenericString),
    Cidr: optionalKey(GenericString),
    AttachmentArn: optionalKey(GenericString),
  }).annotate({ identifier: "CrossAccountResource" }),
);

export type CrossAccountResource = typeof CrossAccountResource.Type;

export const CidrAuthorizationContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: GenericString,
    Signature: GenericString,
  }).annotate({ identifier: "CidrAuthorizationContext" }),
);

export type CidrAuthorizationContext = typeof CidrAuthorizationContext.Type;

export const EndpointIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointId: GenericString,
    ClientIPPreservationEnabled: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "EndpointIdentifier" }),
);

export type EndpointIdentifier = typeof EndpointIdentifier.Type;

export const ByoipCidrEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(GenericString),
    Timestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ByoipCidrEvent" }),
);

export type ByoipCidrEvent = typeof ByoipCidrEvent.Type;

export const AcceleratorEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(GenericString),
    Timestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AcceleratorEvent" }),
);

export type AcceleratorEvent = typeof AcceleratorEvent.Type;

export const SocketAddress = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IpAddress: optionalKey(GenericString),
    Port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
  }).annotate({ identifier: "SocketAddress" }),
);

export type SocketAddress = typeof SocketAddress.Type;

export const AllowCustomRoutingTrafficRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EndpointGroupArn: GenericString,
      EndpointId: GenericString,
      DestinationAddresses: optionalKey(
        Schema_Array(IpAddress).check(isMinLength(0), isMaxLength(100)),
      ),
      DestinationPorts: optionalKey(
        Schema_Array(
          Schema_Number.annotate({ format: "int32" }).check(
            isInt(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(65535).annotate({
              expected: "a value less than or equal to 65535",
            }),
          ),
        ).check(isMinLength(0), isMaxLength(100)),
      ),
      AllowAllTrafficToEndpoint: optionalKey(Schema_Boolean),
    }),
  );

export type AllowCustomRoutingTrafficRequest =
  typeof AllowCustomRoutingTrafficRequest.Type;

export const DenyCustomRoutingTrafficRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EndpointGroupArn: GenericString,
      EndpointId: GenericString,
      DestinationAddresses: optionalKey(
        Schema_Array(IpAddress).check(isMinLength(0), isMaxLength(100)),
      ),
      DestinationPorts: optionalKey(
        Schema_Array(
          Schema_Number.annotate({ format: "int32" }).check(
            isInt(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(65535).annotate({
              expected: "a value less than or equal to 65535",
            }),
          ),
        ).check(isMinLength(0), isMaxLength(100)),
      ),
      DenyAllTrafficToEndpoint: optionalKey(Schema_Boolean),
    }),
);

export type DenyCustomRoutingTrafficRequest =
  typeof DenyCustomRoutingTrafficRequest.Type;

export const UpdateAcceleratorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceleratorArn: GenericString,
    Name: optionalKey(GenericString),
    IpAddressType: optionalKey(IpAddressType),
    IpAddresses: optionalKey(
      Schema_Array(IpAddress).check(isMinLength(0), isMaxLength(2)),
    ),
    Enabled: optionalKey(Schema_Boolean),
  }),
);

export type UpdateAcceleratorRequest = typeof UpdateAcceleratorRequest.Type;

export const UpdateCustomRoutingAcceleratorRequest = UpdateAcceleratorRequest;

export type UpdateCustomRoutingAcceleratorRequest =
  typeof UpdateCustomRoutingAcceleratorRequest.Type;

export const CreateCustomRoutingListenerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceleratorArn: GenericString,
      PortRanges: Schema_Array(PortRange).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      IdempotencyToken: IdempotencyToken,
    }),
  );

export type CreateCustomRoutingListenerRequest =
  typeof CreateCustomRoutingListenerRequest.Type;

export const UpdateCustomRoutingListenerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ListenerArn: GenericString,
      PortRanges: Schema_Array(PortRange).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
  );

export type UpdateCustomRoutingListenerRequest =
  typeof UpdateCustomRoutingListenerRequest.Type;

export const CustomRoutingListener = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ListenerArn: optionalKey(GenericString),
    PortRanges: optionalKey(
      Schema_Array(PortRange).check(isMinLength(1), isMaxLength(10)),
    ),
  }).annotate({ identifier: "CustomRoutingListener" }),
);

export type CustomRoutingListener = typeof CustomRoutingListener.Type;

export const CustomRoutingDestinationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FromPort: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      ToPort: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      Protocols: optionalKey(Schema_Array(Protocol)),
    }).annotate({ identifier: "CustomRoutingDestinationDescription" }),
  );

export type CustomRoutingDestinationDescription =
  typeof CustomRoutingDestinationDescription.Type;

export const CreateListenerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceleratorArn: GenericString,
    PortRanges: Schema_Array(PortRange).check(isMinLength(1), isMaxLength(10)),
    Protocol: Protocol,
    ClientAffinity: optionalKey(ClientAffinity),
    IdempotencyToken: IdempotencyToken,
  }),
);

export type CreateListenerRequest = typeof CreateListenerRequest.Type;

export const UpdateListenerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ListenerArn: GenericString,
    PortRanges: optionalKey(
      Schema_Array(PortRange).check(isMinLength(1), isMaxLength(10)),
    ),
    Protocol: optionalKey(Protocol),
    ClientAffinity: optionalKey(ClientAffinity),
  }),
);

export type UpdateListenerRequest = typeof UpdateListenerRequest.Type;

export const Listener = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ListenerArn: optionalKey(GenericString),
    PortRanges: optionalKey(
      Schema_Array(PortRange).check(isMinLength(1), isMaxLength(10)),
    ),
    Protocol: optionalKey(Protocol),
    ClientAffinity: optionalKey(ClientAffinity),
  }).annotate({ identifier: "Listener" }),
);

export type Listener = typeof Listener.Type;

export const ListCrossAccountResourceAccountsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceOwnerAwsAccountIds: optionalKey(Schema_Array(AwsAccountId)),
    }),
  );

export type ListCrossAccountResourceAccountsResponse =
  typeof ListCrossAccountResourceAccountsResponse.Type;

export const ListCrossAccountResourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceleratorArn: optionalKey(GenericString),
      ResourceOwnerAwsAccountId: AwsAccountId,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(GenericString),
    }),
  );

export type ListCrossAccountResourcesRequest =
  typeof ListCrossAccountResourcesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArn,
    TagKeys: Schema_Array(TagKey).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const EndpointDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointId: optionalKey(GenericString),
    Weight: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(255).annotate({
          expected: "a value less than or equal to 255",
        }),
      ),
    ),
    HealthState: optionalKey(HealthState),
    HealthReason: optionalKey(GenericString),
    ClientIPPreservationEnabled: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "EndpointDescription" }),
);

export type EndpointDescription = typeof EndpointDescription.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const CustomRoutingDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FromPort: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      ToPort: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      Protocols: Schema_Array(CustomRoutingProtocol).check(
        isMinLength(1),
        isMaxLength(2),
      ),
    }).annotate({ identifier: "CustomRoutingDestinationConfiguration" }),
  );

export type CustomRoutingDestinationConfiguration =
  typeof CustomRoutingDestinationConfiguration.Type;

export const IpAddressDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IpAddress: optionalKey(IpAddress),
    NetworkZone: optionalKey(NetworkZone),
  }).annotate({ identifier: "IpAddressDetail" }),
);

export type IpAddressDetail = typeof IpAddressDetail.Type;

export const AddCustomRoutingEndpointsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EndpointConfigurations: Schema_Array(
        CustomRoutingEndpointConfiguration,
      ).check(isMinLength(1), isMaxLength(20)),
      EndpointGroupArn: GenericString,
    }),
  );

export type AddCustomRoutingEndpointsRequest =
  typeof AddCustomRoutingEndpointsRequest.Type;

export const AddCustomRoutingEndpointsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EndpointDescriptions: optionalKey(
        Schema_Array(CustomRoutingEndpointDescription),
      ),
      EndpointGroupArn: optionalKey(GenericString),
    }),
  );

export type AddCustomRoutingEndpointsResponse =
  typeof AddCustomRoutingEndpointsResponse.Type;

export const AddEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointConfigurations: Schema_Array(EndpointConfiguration).check(
      isMinLength(0),
      isMaxLength(10),
    ),
    EndpointGroupArn: GenericString,
  }),
);

export type AddEndpointsRequest = typeof AddEndpointsRequest.Type;

export const CreateEndpointGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ListenerArn: GenericString,
    EndpointGroupRegion: GenericString,
    EndpointConfigurations: optionalKey(
      Schema_Array(EndpointConfiguration).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    ),
    TrafficDialPercentage: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    HealthCheckPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    HealthCheckProtocol: optionalKey(HealthCheckProtocol),
    HealthCheckPath: optionalKey(HealthCheckPath),
    HealthCheckIntervalSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
    ThresholdCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    IdempotencyToken: IdempotencyToken,
    PortOverrides: optionalKey(
      Schema_Array(PortOverride).check(isMinLength(0), isMaxLength(10)),
    ),
  }),
);

export type CreateEndpointGroupRequest = typeof CreateEndpointGroupRequest.Type;

export const UpdateEndpointGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointGroupArn: GenericString,
    EndpointConfigurations: optionalKey(
      Schema_Array(EndpointConfiguration).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    ),
    TrafficDialPercentage: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    HealthCheckPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    HealthCheckProtocol: optionalKey(HealthCheckProtocol),
    HealthCheckPath: optionalKey(HealthCheckPath),
    HealthCheckIntervalSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
    ThresholdCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    PortOverrides: optionalKey(
      Schema_Array(PortOverride).check(isMinLength(0), isMaxLength(10)),
    ),
  }),
);

export type UpdateEndpointGroupRequest = typeof UpdateEndpointGroupRequest.Type;

export const UpdateCrossAccountAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttachmentArn: GenericString,
      Name: optionalKey(AttachmentName),
      AddPrincipals: optionalKey(Schema_Array(Principal)),
      RemovePrincipals: optionalKey(Schema_Array(Principal)),
      AddResources: optionalKey(Schema_Array(Resource)),
      RemoveResources: optionalKey(Schema_Array(Resource)),
    }),
  );

export type UpdateCrossAccountAttachmentRequest =
  typeof UpdateCrossAccountAttachmentRequest.Type;

export const Attachment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttachmentArn: optionalKey(GenericString),
    Name: optionalKey(AttachmentName),
    Principals: optionalKey(Schema_Array(Principal)),
    Resources: optionalKey(Schema_Array(Resource)),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Attachment" }),
);

export type Attachment = typeof Attachment.Type;

export const DescribeAcceleratorAttributesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcceleratorAttributes: optionalKey(AcceleratorAttributes),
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
    Struct({
      AcceleratorAttributes: optionalKey(CustomRoutingAcceleratorAttributes),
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
    Struct({
      CrossAccountResources: optionalKey(Schema_Array(CrossAccountResource)),
      NextToken: optionalKey(GenericString),
    }),
  );

export type ListCrossAccountResourcesResponse =
  typeof ListCrossAccountResourcesResponse.Type;

export const ProvisionByoipCidrRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Cidr: GenericString,
    CidrAuthorizationContext: CidrAuthorizationContext,
  }),
);

export type ProvisionByoipCidrRequest = typeof ProvisionByoipCidrRequest.Type;

export const RemoveEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointIdentifiers: Schema_Array(EndpointIdentifier).check(
      isMinLength(1),
      isMaxLength(10),
    ),
    EndpointGroupArn: GenericString,
  }),
);

export type RemoveEndpointsRequest = typeof RemoveEndpointsRequest.Type;

export const ByoipCidr = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Cidr: optionalKey(GenericString),
    State: optionalKey(ByoipCidrState),
    Events: optionalKey(Schema_Array(ByoipCidrEvent)),
  }).annotate({ identifier: "ByoipCidr" }),
);

export type ByoipCidr = typeof ByoipCidr.Type;

export const PortMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceleratorPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    EndpointGroupArn: optionalKey(GenericString),
    EndpointId: optionalKey(GenericString),
    DestinationSocketAddress: optionalKey(SocketAddress),
    Protocols: optionalKey(
      Schema_Array(CustomRoutingProtocol).check(isMinLength(1), isMaxLength(2)),
    ),
    DestinationTrafficState: optionalKey(CustomRoutingDestinationTrafficState),
  }).annotate({ identifier: "PortMapping" }),
);

export type PortMapping = typeof PortMapping.Type;

export const DestinationPortMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceleratorArn: optionalKey(GenericString),
    AcceleratorSocketAddresses: optionalKey(Schema_Array(SocketAddress)),
    EndpointGroupArn: optionalKey(GenericString),
    EndpointId: optionalKey(GenericString),
    EndpointGroupRegion: optionalKey(GenericString),
    DestinationSocketAddress: optionalKey(SocketAddress),
    IpAddressType: optionalKey(IpAddressType),
    DestinationTrafficState: optionalKey(CustomRoutingDestinationTrafficState),
  }).annotate({ identifier: "DestinationPortMapping" }),
);

export type DestinationPortMapping = typeof DestinationPortMapping.Type;

export const CreateCustomRoutingListenerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Listener: optionalKey(CustomRoutingListener),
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
    Struct({
      Listeners: optionalKey(Schema_Array(CustomRoutingListener)),
      NextToken: optionalKey(GenericString),
    }),
  );

export type ListCustomRoutingListenersResponse =
  typeof ListCustomRoutingListenersResponse.Type;

export const UpdateCustomRoutingListenerResponse =
  CreateCustomRoutingListenerResponse;

export type UpdateCustomRoutingListenerResponse =
  typeof UpdateCustomRoutingListenerResponse.Type;

export const CustomRoutingEndpointGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointGroupArn: optionalKey(GenericString),
    EndpointGroupRegion: optionalKey(GenericString),
    DestinationDescriptions: optionalKey(
      Schema_Array(CustomRoutingDestinationDescription),
    ),
    EndpointDescriptions: optionalKey(
      Schema_Array(CustomRoutingEndpointDescription),
    ),
  }).annotate({ identifier: "CustomRoutingEndpointGroup" }),
);

export type CustomRoutingEndpointGroup = typeof CustomRoutingEndpointGroup.Type;

export const CreateListenerResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Listener: optionalKey(Listener),
  }),
);

export type CreateListenerResponse = typeof CreateListenerResponse.Type;

export const DescribeListenerResponse = CreateListenerResponse;

export type DescribeListenerResponse = typeof DescribeListenerResponse.Type;

export const ListListenersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Listeners: optionalKey(Schema_Array(Listener)),
    NextToken: optionalKey(GenericString),
  }),
);

export type ListListenersResponse = typeof ListListenersResponse.Type;

export const UpdateListenerResponse = CreateListenerResponse;

export type UpdateListenerResponse = typeof UpdateListenerResponse.Type;

export const AddEndpointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointDescriptions: optionalKey(Schema_Array(EndpointDescription)),
    EndpointGroupArn: optionalKey(GenericString),
  }),
);

export type AddEndpointsResponse = typeof AddEndpointsResponse.Type;

export const EndpointGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointGroupArn: optionalKey(GenericString),
    EndpointGroupRegion: optionalKey(GenericString),
    EndpointDescriptions: optionalKey(Schema_Array(EndpointDescription)),
    TrafficDialPercentage: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    HealthCheckPort: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    HealthCheckProtocol: optionalKey(HealthCheckProtocol),
    HealthCheckPath: optionalKey(HealthCheckPath),
    HealthCheckIntervalSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
    ThresholdCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    PortOverrides: optionalKey(
      Schema_Array(PortOverride).check(isMinLength(0), isMaxLength(10)),
    ),
  }).annotate({ identifier: "EndpointGroup" }),
);

export type EndpointGroup = typeof EndpointGroup.Type;

export const CreateAcceleratorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: GenericString,
    IpAddressType: optionalKey(IpAddressType),
    IpAddresses: optionalKey(
      Schema_Array(IpAddress).check(isMinLength(0), isMaxLength(2)),
    ),
    Enabled: optionalKey(Schema_Boolean),
    IdempotencyToken: IdempotencyToken,
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateAcceleratorRequest = typeof CreateAcceleratorRequest.Type;

export const CreateCrossAccountAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: AttachmentName,
      Principals: optionalKey(Schema_Array(Principal)),
      Resources: optionalKey(Schema_Array(Resource)),
      IdempotencyToken: IdempotencyToken,
      Tags: optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateCrossAccountAttachmentRequest =
  typeof CreateCrossAccountAttachmentRequest.Type;

export const CreateCustomRoutingAcceleratorRequest = CreateAcceleratorRequest;

export type CreateCustomRoutingAcceleratorRequest =
  typeof CreateCustomRoutingAcceleratorRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArn,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateCustomRoutingEndpointGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ListenerArn: GenericString,
      EndpointGroupRegion: GenericString,
      DestinationConfigurations: Schema_Array(
        CustomRoutingDestinationConfiguration,
      ).check(isMinLength(1), isMaxLength(100)),
      IdempotencyToken: IdempotencyToken,
    }),
  );

export type CreateCustomRoutingEndpointGroupRequest =
  typeof CreateCustomRoutingEndpointGroupRequest.Type;

export const IpSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IpFamily: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
    ),
    IpAddresses: optionalKey(
      Schema_Array(IpAddress).check(isMinLength(0), isMaxLength(2)),
    ),
    IpAddressFamily: optionalKey(IpAddressFamily),
    IpAddressDetails: optionalKey(
      Schema_Array(IpAddressDetail).check(isMinLength(0), isMaxLength(2)),
    ),
  }).annotate({ identifier: "IpSet" }),
);

export type IpSet = typeof IpSet.Type;

export const CreateCrossAccountAttachmentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CrossAccountAttachment: optionalKey(Attachment),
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
    Struct({
      CrossAccountAttachments: optionalKey(Schema_Array(Attachment)),
      NextToken: optionalKey(GenericString),
    }),
  );

export type ListCrossAccountAttachmentsResponse =
  typeof ListCrossAccountAttachmentsResponse.Type;

export const UpdateCrossAccountAttachmentResponse =
  CreateCrossAccountAttachmentResponse;

export type UpdateCrossAccountAttachmentResponse =
  typeof UpdateCrossAccountAttachmentResponse.Type;

export const AdvertiseByoipCidrResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ByoipCidr: optionalKey(ByoipCidr),
  }),
);

export type AdvertiseByoipCidrResponse = typeof AdvertiseByoipCidrResponse.Type;

export const DeprovisionByoipCidrResponse = AdvertiseByoipCidrResponse;

export type DeprovisionByoipCidrResponse =
  typeof DeprovisionByoipCidrResponse.Type;

export const ListByoipCidrsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ByoipCidrs: optionalKey(Schema_Array(ByoipCidr)),
    NextToken: optionalKey(GenericString),
  }),
);

export type ListByoipCidrsResponse = typeof ListByoipCidrsResponse.Type;

export const ProvisionByoipCidrResponse = AdvertiseByoipCidrResponse;

export type ProvisionByoipCidrResponse = typeof ProvisionByoipCidrResponse.Type;

export const WithdrawByoipCidrResponse = AdvertiseByoipCidrResponse;

export type WithdrawByoipCidrResponse = typeof WithdrawByoipCidrResponse.Type;

export const ListCustomRoutingPortMappingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PortMappings: optionalKey(Schema_Array(PortMapping)),
      NextToken: optionalKey(GenericString),
    }),
  );

export type ListCustomRoutingPortMappingsResponse =
  typeof ListCustomRoutingPortMappingsResponse.Type;

export const ListCustomRoutingPortMappingsByDestinationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DestinationPortMappings: optionalKey(
        Schema_Array(DestinationPortMapping),
      ),
      NextToken: optionalKey(GenericString),
    }),
  );

export type ListCustomRoutingPortMappingsByDestinationResponse =
  typeof ListCustomRoutingPortMappingsByDestinationResponse.Type;

export const CreateCustomRoutingEndpointGroupResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EndpointGroup: optionalKey(CustomRoutingEndpointGroup),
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
    Struct({
      EndpointGroups: optionalKey(Schema_Array(CustomRoutingEndpointGroup)),
      NextToken: optionalKey(GenericString),
    }),
  );

export type ListCustomRoutingEndpointGroupsResponse =
  typeof ListCustomRoutingEndpointGroupsResponse.Type;

export const CreateEndpointGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EndpointGroup: optionalKey(EndpointGroup),
    }),
);

export type CreateEndpointGroupResponse =
  typeof CreateEndpointGroupResponse.Type;

export const DescribeEndpointGroupResponse = CreateEndpointGroupResponse;

export type DescribeEndpointGroupResponse =
  typeof DescribeEndpointGroupResponse.Type;

export const ListEndpointGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointGroups: optionalKey(Schema_Array(EndpointGroup)),
    NextToken: optionalKey(GenericString),
  }),
);

export type ListEndpointGroupsResponse = typeof ListEndpointGroupsResponse.Type;

export const UpdateEndpointGroupResponse = CreateEndpointGroupResponse;

export type UpdateEndpointGroupResponse =
  typeof UpdateEndpointGroupResponse.Type;

export const Accelerator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceleratorArn: optionalKey(GenericString),
    Name: optionalKey(GenericString),
    IpAddressType: optionalKey(IpAddressType),
    Enabled: optionalKey(Schema_Boolean),
    IpSets: optionalKey(Schema_Array(IpSet)),
    DnsName: optionalKey(GenericString),
    Status: optionalKey(AcceleratorStatus),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DualStackDnsName: optionalKey(GenericString),
    Events: optionalKey(Schema_Array(AcceleratorEvent)),
  }).annotate({ identifier: "Accelerator" }),
);

export type Accelerator = typeof Accelerator.Type;

export const CustomRoutingAccelerator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcceleratorArn: optionalKey(GenericString),
    Name: optionalKey(GenericString),
    IpAddressType: optionalKey(IpAddressType),
    Enabled: optionalKey(Schema_Boolean),
    IpSets: optionalKey(Schema_Array(IpSet)),
    DnsName: optionalKey(GenericString),
    Status: optionalKey(CustomRoutingAcceleratorStatus),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "CustomRoutingAccelerator" }),
);

export type CustomRoutingAccelerator = typeof CustomRoutingAccelerator.Type;

export const CreateAcceleratorResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Accelerator: optionalKey(Accelerator),
  }),
);

export type CreateAcceleratorResponse = typeof CreateAcceleratorResponse.Type;

export const DescribeAcceleratorResponse = CreateAcceleratorResponse;

export type DescribeAcceleratorResponse =
  typeof DescribeAcceleratorResponse.Type;

export const ListAcceleratorsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Accelerators: optionalKey(Schema_Array(Accelerator)),
    NextToken: optionalKey(GenericString),
  }),
);

export type ListAcceleratorsResponse = typeof ListAcceleratorsResponse.Type;

export const UpdateAcceleratorResponse = CreateAcceleratorResponse;

export type UpdateAcceleratorResponse = typeof UpdateAcceleratorResponse.Type;

export const CreateCustomRoutingAcceleratorResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Accelerator: optionalKey(CustomRoutingAccelerator),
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
    Struct({
      Accelerators: optionalKey(Schema_Array(CustomRoutingAccelerator)),
      NextToken: optionalKey(GenericString),
    }),
  );

export type ListCustomRoutingAcceleratorsResponse =
  typeof ListCustomRoutingAcceleratorsResponse.Type;

export const UpdateCustomRoutingAcceleratorResponse =
  CreateCustomRoutingAcceleratorResponse;

export type UpdateCustomRoutingAcceleratorResponse =
  typeof UpdateCustomRoutingAcceleratorResponse.Type;

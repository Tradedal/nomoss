// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Json,
  Literal,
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
  isPattern(new globalThis.RegExp("^(ipv4pool-coip-)[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([a-zA-Z0-9]+-)*[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(ipam-pool-)[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(HTTPS?|#\\{protocol\\})$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(2|4|5)\\d\\d$", "u")),
);

export const CertificateNotFoundException = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Message: optionalKey(Schema_String),
      }),
    ),
);

export type CertificateNotFoundException =
  typeof CertificateNotFoundException.Type;

export const ListenerNotFoundException = CertificateNotFoundException;

export type ListenerNotFoundException = typeof ListenerNotFoundException.Type;

export const TooManyCertificatesException = CertificateNotFoundException;

export type TooManyCertificatesException =
  typeof TooManyCertificatesException.Type;

export const DuplicateTagKeysException = CertificateNotFoundException;

export type DuplicateTagKeysException = typeof DuplicateTagKeysException.Type;

export const LoadBalancerNotFoundException = CertificateNotFoundException;

export type LoadBalancerNotFoundException =
  typeof LoadBalancerNotFoundException.Type;

export const RuleNotFoundException = CertificateNotFoundException;

export type RuleNotFoundException = typeof RuleNotFoundException.Type;

export const TargetGroupNotFoundException = CertificateNotFoundException;

export type TargetGroupNotFoundException =
  typeof TargetGroupNotFoundException.Type;

export const TooManyTagsException = CertificateNotFoundException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const TrustStoreNotFoundException = CertificateNotFoundException;

export type TrustStoreNotFoundException =
  typeof TrustStoreNotFoundException.Type;

export const InvalidRevocationContentException = CertificateNotFoundException;

export type InvalidRevocationContentException =
  typeof InvalidRevocationContentException.Type;

export const RevocationContentNotFoundException = CertificateNotFoundException;

export type RevocationContentNotFoundException =
  typeof RevocationContentNotFoundException.Type;

export const TooManyTrustStoreRevocationEntriesException =
  CertificateNotFoundException;

export type TooManyTrustStoreRevocationEntriesException =
  typeof TooManyTrustStoreRevocationEntriesException.Type;

export const ALPNPolicyNotSupportedException = CertificateNotFoundException;

export type ALPNPolicyNotSupportedException =
  typeof ALPNPolicyNotSupportedException.Type;

export const DuplicateListenerException = CertificateNotFoundException;

export type DuplicateListenerException = typeof DuplicateListenerException.Type;

export const IncompatibleProtocolsException = CertificateNotFoundException;

export type IncompatibleProtocolsException =
  typeof IncompatibleProtocolsException.Type;

export const InvalidConfigurationRequestException =
  CertificateNotFoundException;

export type InvalidConfigurationRequestException =
  typeof InvalidConfigurationRequestException.Type;

export const InvalidLoadBalancerActionException = CertificateNotFoundException;

export type InvalidLoadBalancerActionException =
  typeof InvalidLoadBalancerActionException.Type;

export const SSLPolicyNotFoundException = CertificateNotFoundException;

export type SSLPolicyNotFoundException = typeof SSLPolicyNotFoundException.Type;

export const TargetGroupAssociationLimitException =
  CertificateNotFoundException;

export type TargetGroupAssociationLimitException =
  typeof TargetGroupAssociationLimitException.Type;

export const TooManyActionsException = CertificateNotFoundException;

export type TooManyActionsException = typeof TooManyActionsException.Type;

export const TooManyListenersException = CertificateNotFoundException;

export type TooManyListenersException = typeof TooManyListenersException.Type;

export const TooManyRegistrationsForTargetIdException =
  CertificateNotFoundException;

export type TooManyRegistrationsForTargetIdException =
  typeof TooManyRegistrationsForTargetIdException.Type;

export const TooManyTargetsException = CertificateNotFoundException;

export type TooManyTargetsException = typeof TooManyTargetsException.Type;

export const TooManyUniqueTargetGroupsPerLoadBalancerException =
  CertificateNotFoundException;

export type TooManyUniqueTargetGroupsPerLoadBalancerException =
  typeof TooManyUniqueTargetGroupsPerLoadBalancerException.Type;

export const TrustStoreNotReadyException = CertificateNotFoundException;

export type TrustStoreNotReadyException =
  typeof TrustStoreNotReadyException.Type;

export const UnsupportedProtocolException = CertificateNotFoundException;

export type UnsupportedProtocolException =
  typeof UnsupportedProtocolException.Type;

export const AllocationIdNotFoundException = CertificateNotFoundException;

export type AllocationIdNotFoundException =
  typeof AllocationIdNotFoundException.Type;

export const AvailabilityZoneNotSupportedException =
  CertificateNotFoundException;

export type AvailabilityZoneNotSupportedException =
  typeof AvailabilityZoneNotSupportedException.Type;

export const DuplicateLoadBalancerNameException = CertificateNotFoundException;

export type DuplicateLoadBalancerNameException =
  typeof DuplicateLoadBalancerNameException.Type;

export const InvalidSchemeException = CertificateNotFoundException;

export type InvalidSchemeException = typeof InvalidSchemeException.Type;

export const InvalidSecurityGroupException = CertificateNotFoundException;

export type InvalidSecurityGroupException =
  typeof InvalidSecurityGroupException.Type;

export const InvalidSubnetException = CertificateNotFoundException;

export type InvalidSubnetException = typeof InvalidSubnetException.Type;

export const OperationNotPermittedException = CertificateNotFoundException;

export type OperationNotPermittedException =
  typeof OperationNotPermittedException.Type;

export const ResourceInUseException = CertificateNotFoundException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const SubnetNotFoundException = CertificateNotFoundException;

export type SubnetNotFoundException = typeof SubnetNotFoundException.Type;

export const TooManyLoadBalancersException = CertificateNotFoundException;

export type TooManyLoadBalancersException =
  typeof TooManyLoadBalancersException.Type;

export const PriorityInUseException = CertificateNotFoundException;

export type PriorityInUseException = typeof PriorityInUseException.Type;

export const TooManyRulesException = CertificateNotFoundException;

export type TooManyRulesException = typeof TooManyRulesException.Type;

export const TooManyTargetGroupsException = CertificateNotFoundException;

export type TooManyTargetGroupsException =
  typeof TooManyTargetGroupsException.Type;

export const DuplicateTargetGroupNameException = CertificateNotFoundException;

export type DuplicateTargetGroupNameException =
  typeof DuplicateTargetGroupNameException.Type;

export const CaCertificatesBundleNotFoundException =
  CertificateNotFoundException;

export type CaCertificatesBundleNotFoundException =
  typeof CaCertificatesBundleNotFoundException.Type;

export const DuplicateTrustStoreNameException = CertificateNotFoundException;

export type DuplicateTrustStoreNameException =
  typeof DuplicateTrustStoreNameException.Type;

export const InvalidCaCertificatesBundleException =
  CertificateNotFoundException;

export type InvalidCaCertificatesBundleException =
  typeof InvalidCaCertificatesBundleException.Type;

export const TooManyTrustStoresException = CertificateNotFoundException;

export type TooManyTrustStoresException =
  typeof TooManyTrustStoresException.Type;

export const DeleteListenerInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ListenerArn: Schema_String,
  }),
);

export type DeleteListenerInput = typeof DeleteListenerInput.Type;

export const DeleteListenerOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })),
);

export type DeleteListenerOutput = typeof DeleteListenerOutput.Type;

export const DeleteLoadBalancerInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LoadBalancerArn: Schema_String,
  }),
);

export type DeleteLoadBalancerInput = typeof DeleteLoadBalancerInput.Type;

export const DeleteRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleArn: Schema_String,
  }),
);

export type DeleteRuleInput = typeof DeleteRuleInput.Type;

export const DeleteRuleOutput = DeleteListenerOutput;

export type DeleteRuleOutput = typeof DeleteRuleOutput.Type;

export const DeleteSharedTrustStoreAssociationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrustStoreArn: Schema_String,
      ResourceArn: Schema_String,
    }),
  );

export type DeleteSharedTrustStoreAssociationInput =
  typeof DeleteSharedTrustStoreAssociationInput.Type;

export const DeleteSharedTrustStoreAssociationOutput = DeleteListenerOutput;

export type DeleteSharedTrustStoreAssociationOutput =
  typeof DeleteSharedTrustStoreAssociationOutput.Type;

export const DeleteAssociationSameAccountException =
  CertificateNotFoundException;

export type DeleteAssociationSameAccountException =
  typeof DeleteAssociationSameAccountException.Type;

export const TrustStoreAssociationNotFoundException =
  CertificateNotFoundException;

export type TrustStoreAssociationNotFoundException =
  typeof TrustStoreAssociationNotFoundException.Type;

export const DeleteTargetGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetGroupArn: Schema_String,
  }),
);

export type DeleteTargetGroupInput = typeof DeleteTargetGroupInput.Type;

export const DeleteTargetGroupOutput = DeleteListenerOutput;

export type DeleteTargetGroupOutput = typeof DeleteTargetGroupOutput.Type;

export const DeleteTrustStoreInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrustStoreArn: Schema_String,
  }),
);

export type DeleteTrustStoreInput = typeof DeleteTrustStoreInput.Type;

export const DeleteTrustStoreOutput = DeleteListenerOutput;

export type DeleteTrustStoreOutput = typeof DeleteTrustStoreOutput.Type;

export const TrustStoreInUseException = CertificateNotFoundException;

export type TrustStoreInUseException = typeof TrustStoreInUseException.Type;

export const DeregisterTargetsOutput = DeleteListenerOutput;

export type DeregisterTargetsOutput = typeof DeregisterTargetsOutput.Type;

export const InvalidTargetException = CertificateNotFoundException;

export type InvalidTargetException = typeof InvalidTargetException.Type;

export const DescribeAccountLimitsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(Schema_String),
      PageSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(400).annotate({
            expected: "a value less than or equal to 400",
          }),
        ),
      ),
    }),
  ),
);

export type DescribeAccountLimitsInput = typeof DescribeAccountLimitsInput.Type;

export const DescribeCapacityReservationInput = DeleteLoadBalancerInput;

export type DescribeCapacityReservationInput =
  typeof DescribeCapacityReservationInput.Type;

export const DescribeListenerAttributesInput = DeleteListenerInput;

export type DescribeListenerAttributesInput =
  typeof DescribeListenerAttributesInput.Type;

export const DescribeListenerCertificatesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ListenerArn: Schema_String,
      Marker: optionalKey(Schema_String),
      PageSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(400).annotate({
            expected: "a value less than or equal to 400",
          }),
        ),
      ),
    }),
  );

export type DescribeListenerCertificatesInput =
  typeof DescribeListenerCertificatesInput.Type;

export const DescribeListenersInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LoadBalancerArn: optionalKey(Schema_String),
      ListenerArns: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Marker: optionalKey(Schema_String),
      PageSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(400).annotate({
            expected: "a value less than or equal to 400",
          }),
        ),
      ),
    }),
  ),
);

export type DescribeListenersInput = typeof DescribeListenersInput.Type;

export const DescribeLoadBalancerAttributesInput = DeleteLoadBalancerInput;

export type DescribeLoadBalancerAttributesInput =
  typeof DescribeLoadBalancerAttributesInput.Type;

export const DescribeLoadBalancersInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LoadBalancerArns: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Names: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Marker: optionalKey(Schema_String),
      PageSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(400).annotate({
            expected: "a value less than or equal to 400",
          }),
        ),
      ),
    }),
  ),
);

export type DescribeLoadBalancersInput = typeof DescribeLoadBalancersInput.Type;

export const DescribeRulesInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ListenerArn: optionalKey(Schema_String),
      RuleArns: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Marker: optionalKey(Schema_String),
      PageSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(400).annotate({
            expected: "a value less than or equal to 400",
          }),
        ),
      ),
    }),
  ),
);

export type DescribeRulesInput = typeof DescribeRulesInput.Type;

export const DescribeTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArns: awsXmlList(Schema_Array(Schema_String), "member", true),
  }),
);

export type DescribeTagsInput = typeof DescribeTagsInput.Type;

export const DescribeTargetGroupAttributesInput = DeleteTargetGroupInput;

export type DescribeTargetGroupAttributesInput =
  typeof DescribeTargetGroupAttributesInput.Type;

export const DescribeTargetGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LoadBalancerArn: optionalKey(Schema_String),
      TargetGroupArns: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Names: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Marker: optionalKey(Schema_String),
      PageSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(400).annotate({
            expected: "a value less than or equal to 400",
          }),
        ),
      ),
    }),
  ),
);

export type DescribeTargetGroupsInput = typeof DescribeTargetGroupsInput.Type;

export const HealthUnavailableException = CertificateNotFoundException;

export type HealthUnavailableException = typeof HealthUnavailableException.Type;

export const DescribeTrustStoreAssociationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrustStoreArn: Schema_String,
      Marker: optionalKey(Schema_String),
      PageSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(400).annotate({
            expected: "a value less than or equal to 400",
          }),
        ),
      ),
    }),
  );

export type DescribeTrustStoreAssociationsInput =
  typeof DescribeTrustStoreAssociationsInput.Type;

export const DescribeTrustStoreRevocationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrustStoreArn: Schema_String,
      RevocationIds: optionalKey(
        awsXmlList(
          Schema_Array(Schema_Number.check(Schema_isFinite())),
          "member",
          true,
        ),
      ),
      Marker: optionalKey(Schema_String),
      PageSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(400).annotate({
            expected: "a value less than or equal to 400",
          }),
        ),
      ),
    }),
  );

export type DescribeTrustStoreRevocationsInput =
  typeof DescribeTrustStoreRevocationsInput.Type;

export const RevocationIdNotFoundException = CertificateNotFoundException;

export type RevocationIdNotFoundException =
  typeof RevocationIdNotFoundException.Type;

export const GetResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
  }),
);

export type GetResourcePolicyInput = typeof GetResourcePolicyInput.Type;

export const ResourceNotFoundException = CertificateNotFoundException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const GetTrustStoreCaCertificatesBundleInput = DeleteTrustStoreInput;

export type GetTrustStoreCaCertificatesBundleInput =
  typeof GetTrustStoreCaCertificatesBundleInput.Type;

export const GetTrustStoreCaCertificatesBundleOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Location: optionalKey(Schema_String),
      }),
    ),
  );

export type GetTrustStoreCaCertificatesBundleOutput =
  typeof GetTrustStoreCaCertificatesBundleOutput.Type;

export const GetTrustStoreRevocationContentInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrustStoreArn: Schema_String,
      RevocationId: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type GetTrustStoreRevocationContentInput =
  typeof GetTrustStoreRevocationContentInput.Type;

export const GetTrustStoreRevocationContentOutput =
  GetTrustStoreCaCertificatesBundleOutput;

export type GetTrustStoreRevocationContentOutput =
  typeof GetTrustStoreRevocationContentOutput.Type;

export const CapacityDecreaseRequestsLimitExceededException =
  CertificateNotFoundException;

export type CapacityDecreaseRequestsLimitExceededException =
  typeof CapacityDecreaseRequestsLimitExceededException.Type;

export const CapacityReservationPendingException = CertificateNotFoundException;

export type CapacityReservationPendingException =
  typeof CapacityReservationPendingException.Type;

export const CapacityUnitsLimitExceededException = CertificateNotFoundException;

export type CapacityUnitsLimitExceededException =
  typeof CapacityUnitsLimitExceededException.Type;

export const InsufficientCapacityException = CertificateNotFoundException;

export type InsufficientCapacityException =
  typeof InsufficientCapacityException.Type;

export const PriorRequestNotCompleteException = CertificateNotFoundException;

export type PriorRequestNotCompleteException =
  typeof PriorRequestNotCompleteException.Type;

export const ModifyTrustStoreInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrustStoreArn: Schema_String,
    CaCertificatesBundleS3Bucket: Schema_String,
    CaCertificatesBundleS3Key: Schema_String,
    CaCertificatesBundleS3ObjectVersion: optionalKey(Schema_String),
  }),
);

export type ModifyTrustStoreInput = typeof ModifyTrustStoreInput.Type;

export const RegisterTargetsOutput = DeleteListenerOutput;

export type RegisterTargetsOutput = typeof RegisterTargetsOutput.Type;

export const RemoveListenerCertificatesOutput = DeleteListenerOutput;

export type RemoveListenerCertificatesOutput =
  typeof RemoveListenerCertificatesOutput.Type;

export const RemoveTrustStoreRevocationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrustStoreArn: Schema_String,
      RevocationIds: awsXmlList(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
        "member",
        true,
      ),
    }),
  );

export type RemoveTrustStoreRevocationsInput =
  typeof RemoveTrustStoreRevocationsInput.Type;

export const RemoveTrustStoreRevocationsOutput = DeleteListenerOutput;

export type RemoveTrustStoreRevocationsOutput =
  typeof RemoveTrustStoreRevocationsOutput.Type;

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CertificateArn: optionalKey(Schema_String),
      IsDefault: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "Certificate" }),
  ),
);

export type Certificate = typeof Certificate.Type;

export const ProtocolEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("HTTP"),
    Literal("HTTPS"),
    Literal("TCP"),
    Literal("TLS"),
    Literal("UDP"),
    Literal("TCP_UDP"),
    Literal("GENEVE"),
    Literal("QUIC"),
    Literal("TCP_QUIC"),
  ]).annotate({ identifier: "ProtocolEnum" }),
);

export type ProtocolEnum = typeof ProtocolEnum.Type;

export const SubnetMapping = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SubnetId: optionalKey(Schema_String),
      AllocationId: optionalKey(Schema_String),
      PrivateIPv4Address: optionalKey(Schema_String),
      IPv6Address: optionalKey(Schema_String),
      SourceNatIpv6Prefix: optionalKey(Schema_String),
    }).annotate({ identifier: "SubnetMapping" }),
  ),
);

export type SubnetMapping = typeof SubnetMapping.Type;

export const LoadBalancerSchemeEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("internet-facing"), Literal("internal")]).annotate({
    identifier: "LoadBalancerSchemeEnum",
  }),
);

export type LoadBalancerSchemeEnum = typeof LoadBalancerSchemeEnum.Type;

export const LoadBalancerTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("application"),
    Literal("network"),
    Literal("gateway"),
  ]).annotate({ identifier: "LoadBalancerTypeEnum" }),
);

export type LoadBalancerTypeEnum = typeof LoadBalancerTypeEnum.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ipv4"),
    Literal("dualstack"),
    Literal("dualstack-without-public-ipv4"),
  ]).annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType = typeof IpAddressType.Type;

export const CustomerOwnedIpv4Pool = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "CustomerOwnedIpv4Pool" }),
  ),
);

export type CustomerOwnedIpv4Pool = typeof CustomerOwnedIpv4Pool.Type;

export const EnablePrefixForIpv6SourceNatEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("on"), Literal("off")]).annotate({
      identifier: "EnablePrefixForIpv6SourceNatEnum",
    }),
  );

export type EnablePrefixForIpv6SourceNatEnum =
  typeof EnablePrefixForIpv6SourceNatEnum.Type;

export const Path = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "Path" }),
  ),
);

export type Path = typeof Path.Type;

export const Matcher = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      HttpCode: optionalKey(Schema_String),
      GrpcCode: optionalKey(Schema_String),
    }).annotate({ identifier: "Matcher" }),
  ),
);

export type Matcher = typeof Matcher.Type;

export const TargetTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("instance"),
    Literal("ip"),
    Literal("lambda"),
    Literal("alb"),
  ]).annotate({ identifier: "TargetTypeEnum" }),
);

export type TargetTypeEnum = typeof TargetTypeEnum.Type;

export const TargetGroupIpAddressTypeEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ipv4"), Literal("ipv6")]).annotate({
      identifier: "TargetGroupIpAddressTypeEnum",
    }),
);

export type TargetGroupIpAddressTypeEnum =
  typeof TargetGroupIpAddressTypeEnum.Type;

export const TrustStoreName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_2.annotate({ identifier: "TrustStoreName" }),
  ),
);

export type TrustStoreName = typeof TrustStoreName.Type;

export const Limit = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
      Max: optionalKey(Schema_String),
    }).annotate({ identifier: "Limit" }),
  ),
);

export type Limit = typeof Limit.Type;

export const MinimumLoadBalancerCapacity = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        CapacityUnits: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "MinimumLoadBalancerCapacity" }),
    ),
);

export type MinimumLoadBalancerCapacity =
  typeof MinimumLoadBalancerCapacity.Type;

export const DescribeTargetHealthInputIncludeEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("AnomalyDetection"), Literal("All")]).annotate({
      identifier: "DescribeTargetHealthInputIncludeEnum",
    }),
  );

export type DescribeTargetHealthInputIncludeEnum =
  typeof DescribeTargetHealthInputIncludeEnum.Type;

export const TrustStoreAssociation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResourceArn: optionalKey(Schema_String),
    }).annotate({ identifier: "TrustStoreAssociation" }),
  ),
);

export type TrustStoreAssociation = typeof TrustStoreAssociation.Type;

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "Policy" })),
);

export type Policy = typeof Policy.Type;

export const RemoveIpamPoolEnum = /* @__PURE__ */ initializeSchema(() =>
  Literal("ipv4").annotate({ identifier: "RemoveIpamPoolEnum" }),
);

export type RemoveIpamPoolEnum = typeof RemoveIpamPoolEnum.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const RulePriorityPair = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RuleArn: optionalKey(Schema_String),
      Priority: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50000).annotate({
            expected: "a value less than or equal to 50000",
          }),
        ),
      ),
    }).annotate({ identifier: "RulePriorityPair" }),
  ),
);

export type RulePriorityPair = typeof RulePriorityPair.Type;

export const EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("on"), Literal("off")]).annotate({
      identifier: "EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum",
    }),
  );

export type EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum =
  typeof EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const RevocationType = /* @__PURE__ */ initializeSchema(() =>
  Literal("CRL").annotate({ identifier: "RevocationType" }),
);

export type RevocationType = typeof RevocationType.Type;

export const ActionTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("forward"),
    Literal("authenticate-oidc"),
    Literal("authenticate-cognito"),
    Literal("redirect"),
    Literal("fixed-response"),
    Literal("jwt-validation"),
  ]).annotate({ identifier: "ActionTypeEnum" }),
);

export type ActionTypeEnum = typeof ActionTypeEnum.Type;

export const TrustStoreAssociationStatusEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("active"), Literal("removed")]).annotate({
      identifier: "TrustStoreAssociationStatusEnum",
    }),
);

export type TrustStoreAssociationStatusEnum =
  typeof TrustStoreAssociationStatusEnum.Type;

export const AdvertiseTrustStoreCaNamesEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("on"), Literal("off")]).annotate({
      identifier: "AdvertiseTrustStoreCaNamesEnum",
    }),
);

export type AdvertiseTrustStoreCaNamesEnum =
  typeof AdvertiseTrustStoreCaNamesEnum.Type;

export const IpamPoolId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1000),
    schemaPattern_4.annotate({ identifier: "IpamPoolId" }),
  ),
);

export type IpamPoolId = typeof IpamPoolId.Type;

export const ConditionFieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64).annotate({ identifier: "ConditionFieldName" }),
  ),
);

export type ConditionFieldName = typeof ConditionFieldName.Type;

export const HostHeaderConditionConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Values: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      RegexValues: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "HostHeaderConditionConfig" }),
  ),
);

export type HostHeaderConditionConfig = typeof HostHeaderConditionConfig.Type;

export const PathPatternConditionConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Values: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      RegexValues: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "PathPatternConditionConfig" }),
  ),
);

export type PathPatternConditionConfig = typeof PathPatternConditionConfig.Type;

export const HttpHeaderConditionConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      HttpHeaderName: optionalKey(Schema_String),
      Values: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      RegexValues: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "HttpHeaderConditionConfig" }),
  ),
);

export type HttpHeaderConditionConfig = typeof HttpHeaderConditionConfig.Type;

export const HttpRequestMethodConditionConfig =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Values: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
      }).annotate({ identifier: "HttpRequestMethodConditionConfig" }),
    ),
  );

export type HttpRequestMethodConditionConfig =
  typeof HttpRequestMethodConditionConfig.Type;

export const TransformTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("host-header-rewrite"), Literal("url-rewrite")]).annotate({
    identifier: "TransformTypeEnum",
  }),
);

export type TransformTypeEnum = typeof TransformTypeEnum.Type;

export const TrustStoreStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("CREATING")]).annotate({
    identifier: "TrustStoreStatus",
  }),
);

export type TrustStoreStatus = typeof TrustStoreStatus.Type;

export const QuicServerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "QuicServerId" }),
  ),
);

export type QuicServerId = typeof QuicServerId.Type;

export const ListenerAttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "ListenerAttributeKey" }),
  ),
);

export type ListenerAttributeKey = typeof ListenerAttributeKey.Type;

export const LoadBalancerAttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "LoadBalancerAttributeKey" }),
  ),
);

export type LoadBalancerAttributeKey = typeof LoadBalancerAttributeKey.Type;

export const LoadBalancerAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({
      identifier: "LoadBalancerAttributeValue",
    }),
  ),
);

export type LoadBalancerAttributeValue = typeof LoadBalancerAttributeValue.Type;

export const Cipher = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
      Priority: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "Cipher" }),
  ),
);

export type Cipher = typeof Cipher.Type;

export const TargetGroupAttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "TargetGroupAttributeKey" }),
  ),
);

export type TargetGroupAttributeKey = typeof TargetGroupAttributeKey.Type;

export const LoadBalancerAddress = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IpAddress: optionalKey(Schema_String),
      AllocationId: optionalKey(Schema_String),
      PrivateIPv4Address: optionalKey(Schema_String),
      IPv6Address: optionalKey(Schema_String),
    }).annotate({ identifier: "LoadBalancerAddress" }),
  ),
);

export type LoadBalancerAddress = typeof LoadBalancerAddress.Type;

export const AuthenticateOidcActionAuthenticationRequestExtraParams =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_String).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "AuthenticateOidcActionAuthenticationRequestExtraParams",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type AuthenticateOidcActionAuthenticationRequestExtraParams =
  typeof AuthenticateOidcActionAuthenticationRequestExtraParams.Type;

export const AuthenticateOidcActionConditionalBehaviorEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("deny"),
      Literal("allow"),
      Literal("authenticate"),
    ]).annotate({
      identifier: "AuthenticateOidcActionConditionalBehaviorEnum",
    }),
  );

export type AuthenticateOidcActionConditionalBehaviorEnum =
  typeof AuthenticateOidcActionConditionalBehaviorEnum.Type;

export const AuthenticateCognitoActionAuthenticationRequestExtraParams =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_String).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "AuthenticateCognitoActionAuthenticationRequestExtraParams",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type AuthenticateCognitoActionAuthenticationRequestExtraParams =
  typeof AuthenticateCognitoActionAuthenticationRequestExtraParams.Type;

export const AuthenticateCognitoActionConditionalBehaviorEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("deny"),
      Literal("allow"),
      Literal("authenticate"),
    ]).annotate({
      identifier: "AuthenticateCognitoActionConditionalBehaviorEnum",
    }),
  );

export type AuthenticateCognitoActionConditionalBehaviorEnum =
  typeof AuthenticateCognitoActionConditionalBehaviorEnum.Type;

export const RedirectActionProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_6.annotate({ identifier: "RedirectActionProtocol" }),
  ),
);

export type RedirectActionProtocol = typeof RedirectActionProtocol.Type;

export const RedirectActionHost = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "RedirectActionHost" }),
  ),
);

export type RedirectActionHost = typeof RedirectActionHost.Type;

export const RedirectActionPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "RedirectActionPath" }),
  ),
);

export type RedirectActionPath = typeof RedirectActionPath.Type;

export const RedirectActionQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128).annotate({ identifier: "RedirectActionQuery" }),
  ),
);

export type RedirectActionQuery = typeof RedirectActionQuery.Type;

export const RedirectActionStatusCodeEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("HTTP_301"), Literal("HTTP_302")]).annotate({
      identifier: "RedirectActionStatusCodeEnum",
    }),
);

export type RedirectActionStatusCodeEnum =
  typeof RedirectActionStatusCodeEnum.Type;

export const FixedResponseActionMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({
      identifier: "FixedResponseActionMessage",
    }),
  ),
);

export type FixedResponseActionMessage = typeof FixedResponseActionMessage.Type;

export const FixedResponseActionStatusCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_7.annotate({ identifier: "FixedResponseActionStatusCode" }),
    ),
);

export type FixedResponseActionStatusCode =
  typeof FixedResponseActionStatusCode.Type;

export const FixedResponseActionContentType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(32).annotate({
        identifier: "FixedResponseActionContentType",
      }),
    ),
);

export type FixedResponseActionContentType =
  typeof FixedResponseActionContentType.Type;

export const TargetGroupTuple = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TargetGroupArn: optionalKey(Schema_String),
      Weight: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "TargetGroupTuple" }),
  ),
);

export type TargetGroupTuple = typeof TargetGroupTuple.Type;

export const TargetGroupStickinessConfig = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Enabled: optionalKey(Schema_Boolean),
        DurationSeconds: optionalKey(Schema_Number.check(Schema_isFinite())),
      }).annotate({ identifier: "TargetGroupStickinessConfig" }),
    ),
);

export type TargetGroupStickinessConfig =
  typeof TargetGroupStickinessConfig.Type;

export const ClientCertificateIdentityFilterField =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("subject-cn"),
      Literal("subject-ou"),
      Literal("san-dns"),
      Literal("san-uri"),
    ]).annotate({ identifier: "ClientCertificateIdentityFilterField" }),
  );

export type ClientCertificateIdentityFilterField =
  typeof ClientCertificateIdentityFilterField.Type;

export const ClientCertificateIdentityFilterAction =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("accept").annotate({
      identifier: "ClientCertificateIdentityFilterAction",
    }),
  );

export type ClientCertificateIdentityFilterAction =
  typeof ClientCertificateIdentityFilterAction.Type;

export const ClientCertificateIdentityFilterMatchType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("exact"), Literal("prefix")]).annotate({
      identifier: "ClientCertificateIdentityFilterMatchType",
    }),
  );

export type ClientCertificateIdentityFilterMatchType =
  typeof ClientCertificateIdentityFilterMatchType.Type;

export const ClientCertificateIdentityFilterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256).annotate({
        identifier: "ClientCertificateIdentityFilterValue",
      }),
    ),
  );

export type ClientCertificateIdentityFilterValue =
  typeof ClientCertificateIdentityFilterValue.Type;

export const LoadBalancerStateEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("active"),
    Literal("provisioning"),
    Literal("active_impaired"),
    Literal("failed"),
  ]).annotate({ identifier: "LoadBalancerStateEnum" }),
);

export type LoadBalancerStateEnum = typeof LoadBalancerStateEnum.Type;

export const QueryStringKeyValuePair = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Key: optionalKey(Schema_String),
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "QueryStringKeyValuePair" }),
  ),
);

export type QueryStringKeyValuePair = typeof QueryStringKeyValuePair.Type;

export const SourceIpAddressTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("ipv6")]).annotate({
    identifier: "SourceIpAddressTypeEnum",
  }),
);

export type SourceIpAddressTypeEnum = typeof SourceIpAddressTypeEnum.Type;

export const RewriteConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Regex: Schema_String,
    Replace: Schema_String,
  }).annotate({ identifier: "RewriteConfig" }),
);

export type RewriteConfig = typeof RewriteConfig.Type;

export const QuicCidEncryptionSecretArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({
      identifier: "QuicCidEncryptionSecretArn",
    }),
  ),
);

export type QuicCidEncryptionSecretArn = typeof QuicCidEncryptionSecretArn.Type;

export const QuicCidEncryptionSecretStatusEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("active"), Literal("impaired")]).annotate({
      identifier: "QuicCidEncryptionSecretStatusEnum",
    }),
  );

export type QuicCidEncryptionSecretStatusEnum =
  typeof QuicCidEncryptionSecretStatusEnum.Type;

export const QuicCidEncryptionSecretReasonEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("Secret.AccessDenied"), Literal("Secret.Deleted")]).annotate(
      { identifier: "QuicCidEncryptionSecretReasonEnum" },
    ),
  );

export type QuicCidEncryptionSecretReasonEnum =
  typeof QuicCidEncryptionSecretReasonEnum.Type;

export const CapacityReservationStateEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("provisioned"),
      Literal("pending"),
      Literal("rebalancing"),
      Literal("failed"),
    ]).annotate({ identifier: "CapacityReservationStateEnum" }),
);

export type CapacityReservationStateEnum =
  typeof CapacityReservationStateEnum.Type;

export const TargetHealthStateEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("initial"),
    Literal("healthy"),
    Literal("unhealthy"),
    Literal("unhealthy.draining"),
    Literal("unused"),
    Literal("draining"),
    Literal("unavailable"),
  ]).annotate({ identifier: "TargetHealthStateEnum" }),
);

export type TargetHealthStateEnum = typeof TargetHealthStateEnum.Type;

export const TargetHealthReasonEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Elb.RegistrationInProgress"),
    Literal("Elb.InitialHealthChecking"),
    Literal("Target.ResponseCodeMismatch"),
    Literal("Target.Timeout"),
    Literal("Target.FailedHealthChecks"),
    Literal("Target.NotRegistered"),
    Literal("Target.NotInUse"),
    Literal("Target.DeregistrationInProgress"),
    Literal("Target.InvalidState"),
    Literal("Target.IpUnusable"),
    Literal("Target.HealthCheckDisabled"),
    Literal("Elb.InternalError"),
  ]).annotate({ identifier: "TargetHealthReasonEnum" }),
);

export type TargetHealthReasonEnum = typeof TargetHealthReasonEnum.Type;

export const AnomalyResultEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("anomalous"), Literal("normal")]).annotate({
    identifier: "AnomalyResultEnum",
  }),
);

export type AnomalyResultEnum = typeof AnomalyResultEnum.Type;

export const MitigationInEffectEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("yes"), Literal("no")]).annotate({
    identifier: "MitigationInEffectEnum",
  }),
);

export type MitigationInEffectEnum = typeof MitigationInEffectEnum.Type;

export const TargetAdministrativeOverrideStateEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("unknown"),
      Literal("no_override"),
      Literal("zonal_shift_active"),
      Literal("zonal_shift_delegated_to_dns"),
    ]).annotate({ identifier: "TargetAdministrativeOverrideStateEnum" }),
  );

export type TargetAdministrativeOverrideStateEnum =
  typeof TargetAdministrativeOverrideStateEnum.Type;

export const TargetAdministrativeOverrideReasonEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("AdministrativeOverride.Unknown"),
      Literal("AdministrativeOverride.NoOverride"),
      Literal("AdministrativeOverride.ZonalShiftActive"),
      Literal("AdministrativeOverride.ZonalShiftDelegatedToDns"),
    ]).annotate({ identifier: "TargetAdministrativeOverrideReasonEnum" }),
  );

export type TargetAdministrativeOverrideReasonEnum =
  typeof TargetAdministrativeOverrideReasonEnum.Type;

export const JwtValidationActionAdditionalClaimFormatEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("single-string"),
      Literal("string-array"),
      Literal("space-separated-values"),
    ]).annotate({ identifier: "JwtValidationActionAdditionalClaimFormatEnum" }),
  );

export type JwtValidationActionAdditionalClaimFormatEnum =
  typeof JwtValidationActionAdditionalClaimFormatEnum.Type;

export const AddListenerCertificatesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ListenerArn: Schema_String,
      Certificates: awsXmlList(Schema_Array(Certificate), "member", true),
    }),
);

export type AddListenerCertificatesInput =
  typeof AddListenerCertificatesInput.Type;

export const AddListenerCertificatesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Certificates: optionalKey(
          awsXmlList(Schema_Array(Certificate), "member", true),
        ),
      }),
    ),
);

export type AddListenerCertificatesOutput =
  typeof AddListenerCertificatesOutput.Type;

export const DescribeListenerCertificatesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Certificates: optionalKey(
          awsXmlList(Schema_Array(Certificate), "member", true),
        ),
        NextMarker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeListenerCertificatesOutput =
  typeof DescribeListenerCertificatesOutput.Type;

export const RemoveListenerCertificatesInput = AddListenerCertificatesInput;

export type RemoveListenerCertificatesInput =
  typeof RemoveListenerCertificatesInput.Type;

export const DescribeSSLPoliciesInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Names: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Marker: optionalKey(Schema_String),
      PageSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(400).annotate({
            expected: "a value less than or equal to 400",
          }),
        ),
      ),
      LoadBalancerType: optionalKey(LoadBalancerTypeEnum),
    }),
  ),
);

export type DescribeSSLPoliciesInput = typeof DescribeSSLPoliciesInput.Type;

export const SetIpAddressTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LoadBalancerArn: Schema_String,
    IpAddressType: IpAddressType,
  }),
);

export type SetIpAddressTypeInput = typeof SetIpAddressTypeInput.Type;

export const SetIpAddressTypeOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IpAddressType: optionalKey(IpAddressType),
    }),
  ),
);

export type SetIpAddressTypeOutput = typeof SetIpAddressTypeOutput.Type;

export const SetSubnetsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LoadBalancerArn: Schema_String,
    Subnets: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    SubnetMappings: optionalKey(
      awsXmlList(Schema_Array(SubnetMapping), "member", true),
    ),
    IpAddressType: optionalKey(IpAddressType),
    EnablePrefixForIpv6SourceNat: optionalKey(EnablePrefixForIpv6SourceNatEnum),
  }),
);

export type SetSubnetsInput = typeof SetSubnetsInput.Type;

export const ModifyTargetGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetGroupArn: Schema_String,
    HealthCheckProtocol: optionalKey(ProtocolEnum),
    HealthCheckPort: optionalKey(Schema_String),
    HealthCheckPath: optionalKey(Path),
    HealthCheckEnabled: optionalKey(Schema_Boolean),
    HealthCheckIntervalSeconds: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
    HealthCheckTimeoutSeconds: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        isLessThanOrEqualTo(120).annotate({
          expected: "a value less than or equal to 120",
        }),
      ),
    ),
    HealthyThresholdCount: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    UnhealthyThresholdCount: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    Matcher: optionalKey(Matcher),
  }),
);

export type ModifyTargetGroupInput = typeof ModifyTargetGroupInput.Type;

export const DescribeTrustStoresInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TrustStoreArns: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Names: optionalKey(
        awsXmlList(Schema_Array(TrustStoreName), "member", true),
      ),
      Marker: optionalKey(Schema_String),
      PageSize: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(400).annotate({
            expected: "a value less than or equal to 400",
          }),
        ),
      ),
    }),
  ),
);

export type DescribeTrustStoresInput = typeof DescribeTrustStoresInput.Type;

export const DescribeAccountLimitsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Limits: optionalKey(awsXmlList(Schema_Array(Limit), "member", true)),
        NextMarker: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeAccountLimitsOutput =
  typeof DescribeAccountLimitsOutput.Type;

export const ModifyCapacityReservationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LoadBalancerArn: Schema_String,
      MinimumLoadBalancerCapacity: optionalKey(MinimumLoadBalancerCapacity),
      ResetCapacityReservation: optionalKey(Schema_Boolean),
    }),
);

export type ModifyCapacityReservationInput =
  typeof ModifyCapacityReservationInput.Type;

export const DescribeTrustStoreAssociationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        TrustStoreAssociations: optionalKey(
          awsXmlList(Schema_Array(TrustStoreAssociation), "member", true),
        ),
        NextMarker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeTrustStoreAssociationsOutput =
  typeof DescribeTrustStoreAssociationsOutput.Type;

export const GetResourcePolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Policy: optionalKey(Policy),
    }),
  ),
);

export type GetResourcePolicyOutput = typeof GetResourcePolicyOutput.Type;

export const RemoveTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArns: awsXmlList(Schema_Array(Schema_String), "member", true),
    TagKeys: awsXmlList(Schema_Array(TagKey), "member", true),
  }),
);

export type RemoveTagsInput = typeof RemoveTagsInput.Type;

export const SetRulePrioritiesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RulePriorities: awsXmlList(Schema_Array(RulePriorityPair), "member", true),
  }),
);

export type SetRulePrioritiesInput = typeof SetRulePrioritiesInput.Type;

export const SetSecurityGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LoadBalancerArn: Schema_String,
    SecurityGroups: awsXmlList(Schema_Array(Schema_String), "member", true),
    EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic: optionalKey(
      EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum,
    ),
  }),
);

export type SetSecurityGroupsInput = typeof SetSecurityGroupsInput.Type;

export const SetSecurityGroupsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic: optionalKey(
        EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum,
      ),
    }),
  ),
);

export type SetSecurityGroupsOutput = typeof SetSecurityGroupsOutput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const RevocationContent = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      S3Bucket: optionalKey(Schema_String),
      S3Key: optionalKey(Schema_String),
      S3ObjectVersion: optionalKey(Schema_String),
      RevocationType: optionalKey(RevocationType),
    }).annotate({ identifier: "RevocationContent" }),
  ),
);

export type RevocationContent = typeof RevocationContent.Type;

export const TrustStoreRevocation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TrustStoreArn: optionalKey(Schema_String),
      RevocationId: optionalKey(Schema_Number.check(Schema_isFinite())),
      RevocationType: optionalKey(RevocationType),
      NumberOfRevokedEntries: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "TrustStoreRevocation" }),
  ),
);

export type TrustStoreRevocation = typeof TrustStoreRevocation.Type;

export const DescribeTrustStoreRevocation = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        TrustStoreArn: optionalKey(Schema_String),
        RevocationId: optionalKey(Schema_Number.check(Schema_isFinite())),
        RevocationType: optionalKey(RevocationType),
        NumberOfRevokedEntries: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "DescribeTrustStoreRevocation" }),
    ),
);

export type DescribeTrustStoreRevocation =
  typeof DescribeTrustStoreRevocation.Type;

export const IpamPools = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Ipv4IpamPoolId: optionalKey(IpamPoolId),
    }).annotate({ identifier: "IpamPools" }),
  ),
);

export type IpamPools = typeof IpamPools.Type;

export const TrustStore = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(TrustStoreName),
      TrustStoreArn: optionalKey(Schema_String),
      Status: optionalKey(TrustStoreStatus),
      NumberOfCaCertificates: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      TotalRevokedEntries: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "TrustStore" }),
  ),
);

export type TrustStore = typeof TrustStore.Type;

export const TargetDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String,
    Port: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    AvailabilityZone: optionalKey(Schema_String),
    QuicServerId: optionalKey(QuicServerId),
  }).annotate({ identifier: "TargetDescription" }),
);

export type TargetDescription = typeof TargetDescription.Type;

export const ListenerAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Key: optionalKey(ListenerAttributeKey),
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "ListenerAttribute" }),
  ),
);

export type ListenerAttribute = typeof ListenerAttribute.Type;

export const LoadBalancerAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Key: optionalKey(LoadBalancerAttributeKey),
      Value: optionalKey(LoadBalancerAttributeValue),
    }).annotate({ identifier: "LoadBalancerAttribute" }),
  ),
);

export type LoadBalancerAttribute = typeof LoadBalancerAttribute.Type;

export const SslPolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SslProtocols: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Ciphers: optionalKey(awsXmlList(Schema_Array(Cipher), "member", true)),
      Name: optionalKey(Schema_String),
      SupportedLoadBalancerTypes: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "SslPolicy" }),
  ),
);

export type SslPolicy = typeof SslPolicy.Type;

export const TargetGroupAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Key: optionalKey(TargetGroupAttributeKey),
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "TargetGroupAttribute" }),
  ),
);

export type TargetGroupAttribute = typeof TargetGroupAttribute.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ZoneName: optionalKey(Schema_String),
      SubnetId: optionalKey(Schema_String),
      OutpostId: optionalKey(Schema_String),
      LoadBalancerAddresses: optionalKey(
        awsXmlList(Schema_Array(LoadBalancerAddress), "member", true),
      ),
      SourceNatIpv6Prefixes: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "AvailabilityZone" }),
  ),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const AuthenticateOidcActionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Issuer: Schema_String,
      AuthorizationEndpoint: Schema_String,
      TokenEndpoint: Schema_String,
      UserInfoEndpoint: Schema_String,
      ClientId: Schema_String,
      ClientSecret: optionalKey(Schema_String),
      SessionCookieName: optionalKey(Schema_String),
      Scope: optionalKey(Schema_String),
      SessionTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
      AuthenticationRequestExtraParams: optionalKey(
        awsXmlMap(
          AuthenticateOidcActionAuthenticationRequestExtraParams,
          "key",
          "value",
          false,
          true,
        ),
      ),
      OnUnauthenticatedRequest: optionalKey(
        AuthenticateOidcActionConditionalBehaviorEnum,
      ),
      UseExistingClientSecret: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "AuthenticateOidcActionConfig" }),
);

export type AuthenticateOidcActionConfig =
  typeof AuthenticateOidcActionConfig.Type;

export const AuthenticateCognitoActionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserPoolArn: Schema_String,
      UserPoolClientId: Schema_String,
      UserPoolDomain: Schema_String,
      SessionCookieName: optionalKey(Schema_String),
      Scope: optionalKey(Schema_String),
      SessionTimeout: optionalKey(Schema_Number.check(Schema_isFinite())),
      AuthenticationRequestExtraParams: optionalKey(
        awsXmlMap(
          AuthenticateCognitoActionAuthenticationRequestExtraParams,
          "key",
          "value",
          false,
          true,
        ),
      ),
      OnUnauthenticatedRequest: optionalKey(
        AuthenticateCognitoActionConditionalBehaviorEnum,
      ),
    }).annotate({ identifier: "AuthenticateCognitoActionConfig" }),
);

export type AuthenticateCognitoActionConfig =
  typeof AuthenticateCognitoActionConfig.Type;

export const RedirectActionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Protocol: optionalKey(RedirectActionProtocol),
    Port: optionalKey(Schema_String),
    Host: optionalKey(RedirectActionHost),
    Path: optionalKey(RedirectActionPath),
    Query: optionalKey(RedirectActionQuery),
    StatusCode: RedirectActionStatusCodeEnum,
  }).annotate({ identifier: "RedirectActionConfig" }),
);

export type RedirectActionConfig = typeof RedirectActionConfig.Type;

export const FixedResponseActionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MessageBody: optionalKey(FixedResponseActionMessage),
    StatusCode: FixedResponseActionStatusCode,
    ContentType: optionalKey(FixedResponseActionContentType),
  }).annotate({ identifier: "FixedResponseActionConfig" }),
);

export type FixedResponseActionConfig = typeof FixedResponseActionConfig.Type;

export const ForwardActionConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TargetGroups: optionalKey(
        awsXmlList(Schema_Array(TargetGroupTuple), "member", true),
      ),
      TargetGroupStickinessConfig: optionalKey(TargetGroupStickinessConfig),
    }).annotate({ identifier: "ForwardActionConfig" }),
  ),
);

export type ForwardActionConfig = typeof ForwardActionConfig.Type;

export const ClientCertificateIdentityFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Field: ClientCertificateIdentityFilterField,
      Action: ClientCertificateIdentityFilterAction,
      MatchType: ClientCertificateIdentityFilterMatchType,
      Value: ClientCertificateIdentityFilterValue,
    }).annotate({ identifier: "ClientCertificateIdentityFilter" }),
);

export type ClientCertificateIdentityFilter =
  typeof ClientCertificateIdentityFilter.Type;

export const LoadBalancerState = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Code: optionalKey(LoadBalancerStateEnum),
      Reason: optionalKey(Schema_String),
    }).annotate({ identifier: "LoadBalancerState" }),
  ),
);

export type LoadBalancerState = typeof LoadBalancerState.Type;

export const QueryStringConditionConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Values: optionalKey(
        awsXmlList(Schema_Array(QueryStringKeyValuePair), "member", true),
      ),
    }).annotate({ identifier: "QueryStringConditionConfig" }),
  ),
);

export type QueryStringConditionConfig = typeof QueryStringConditionConfig.Type;

export const SourceIpConditionConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Values: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      IpAddressType: optionalKey(SourceIpAddressTypeEnum),
    }).annotate({ identifier: "SourceIpConditionConfig" }),
  ),
);

export type SourceIpConditionConfig = typeof SourceIpConditionConfig.Type;

export const HostHeaderRewriteConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Rewrites: optionalKey(
        awsXmlList(Schema_Array(RewriteConfig), "member", true),
      ),
    }).annotate({ identifier: "HostHeaderRewriteConfig" }),
  ),
);

export type HostHeaderRewriteConfig = typeof HostHeaderRewriteConfig.Type;

export const UrlRewriteConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Rewrites: optionalKey(
        awsXmlList(Schema_Array(RewriteConfig), "member", true),
      ),
    }).annotate({ identifier: "UrlRewriteConfig" }),
  ),
);

export type UrlRewriteConfig = typeof UrlRewriteConfig.Type;

export const QuicCidEncryption = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SecretArn: optionalKey(QuicCidEncryptionSecretArn),
      SecretStatus: optionalKey(QuicCidEncryptionSecretStatusEnum),
      Reason: optionalKey(QuicCidEncryptionSecretReasonEnum),
    }).annotate({ identifier: "QuicCidEncryption" }),
  ),
);

export type QuicCidEncryption = typeof QuicCidEncryption.Type;

export const CapacityReservationStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Code: optionalKey(CapacityReservationStateEnum),
      Reason: optionalKey(Schema_String),
    }).annotate({ identifier: "CapacityReservationStatus" }),
  ),
);

export type CapacityReservationStatus = typeof CapacityReservationStatus.Type;

export const TargetHealth = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      State: optionalKey(TargetHealthStateEnum),
      Reason: optionalKey(TargetHealthReasonEnum),
      Description: optionalKey(Schema_String),
    }).annotate({ identifier: "TargetHealth" }),
  ),
);

export type TargetHealth = typeof TargetHealth.Type;

export const AnomalyDetection = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Result: optionalKey(AnomalyResultEnum),
      MitigationInEffect: optionalKey(MitigationInEffectEnum),
    }).annotate({ identifier: "AnomalyDetection" }),
  ),
);

export type AnomalyDetection = typeof AnomalyDetection.Type;

export const AdministrativeOverride = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      State: optionalKey(TargetAdministrativeOverrideStateEnum),
      Reason: optionalKey(TargetAdministrativeOverrideReasonEnum),
      Description: optionalKey(Schema_String),
    }).annotate({ identifier: "AdministrativeOverride" }),
  ),
);

export type AdministrativeOverride = typeof AdministrativeOverride.Type;

export const JwtValidationActionAdditionalClaim =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Format: JwtValidationActionAdditionalClaimFormatEnum,
      Name: Schema_String,
      Values: awsXmlList(Schema_Array(Schema_String), "member", true),
    }).annotate({ identifier: "JwtValidationActionAdditionalClaim" }),
  );

export type JwtValidationActionAdditionalClaim =
  typeof JwtValidationActionAdditionalClaim.Type;

export const AddTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArns: awsXmlList(Schema_Array(Schema_String), "member", true),
    Tags: awsXmlList(Schema_Array(Tag).check(isMinLength(1)), "member", true),
  }),
);

export type AddTagsInput = typeof AddTagsInput.Type;

export const CreateTargetGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Protocol: optionalKey(ProtocolEnum),
    ProtocolVersion: optionalKey(Schema_String),
    Port: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    VpcId: optionalKey(Schema_String),
    HealthCheckProtocol: optionalKey(ProtocolEnum),
    HealthCheckPort: optionalKey(Schema_String),
    HealthCheckEnabled: optionalKey(Schema_Boolean),
    HealthCheckPath: optionalKey(Path),
    HealthCheckIntervalSeconds: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
    HealthCheckTimeoutSeconds: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        isLessThanOrEqualTo(120).annotate({
          expected: "a value less than or equal to 120",
        }),
      ),
    ),
    HealthyThresholdCount: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    UnhealthyThresholdCount: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    Matcher: optionalKey(Matcher),
    TargetType: optionalKey(TargetTypeEnum),
    Tags: optionalKey(
      awsXmlList(Schema_Array(Tag).check(isMinLength(1)), "member", true),
    ),
    IpAddressType: optionalKey(TargetGroupIpAddressTypeEnum),
    TargetControlPort: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    QuicCidEncryptionEnabled: optionalKey(Schema_Boolean),
  }),
);

export type CreateTargetGroupInput = typeof CreateTargetGroupInput.Type;

export const CreateTrustStoreInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: TrustStoreName,
    CaCertificatesBundleS3Bucket: Schema_String,
    CaCertificatesBundleS3Key: Schema_String,
    CaCertificatesBundleS3ObjectVersion: optionalKey(Schema_String),
    Tags: optionalKey(
      awsXmlList(Schema_Array(Tag).check(isMinLength(1)), "member", true),
    ),
  }),
);

export type CreateTrustStoreInput = typeof CreateTrustStoreInput.Type;

export const TagDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResourceArn: optionalKey(Schema_String),
      Tags: optionalKey(
        awsXmlList(Schema_Array(Tag).check(isMinLength(0)), "member", true),
      ),
    }).annotate({ identifier: "TagDescription" }),
  ),
);

export type TagDescription = typeof TagDescription.Type;

export const AddTrustStoreRevocationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TrustStoreArn: Schema_String,
      RevocationContents: optionalKey(
        awsXmlList(Schema_Array(RevocationContent), "member", true),
      ),
    }),
);

export type AddTrustStoreRevocationsInput =
  typeof AddTrustStoreRevocationsInput.Type;

export const AddTrustStoreRevocationsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        TrustStoreRevocations: optionalKey(
          awsXmlList(Schema_Array(TrustStoreRevocation), "member", true),
        ),
      }),
    ),
);

export type AddTrustStoreRevocationsOutput =
  typeof AddTrustStoreRevocationsOutput.Type;

export const DescribeTrustStoreRevocationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        TrustStoreRevocations: optionalKey(
          awsXmlList(
            Schema_Array(DescribeTrustStoreRevocation),
            "member",
            true,
          ),
        ),
        NextMarker: optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeTrustStoreRevocationsOutput =
  typeof DescribeTrustStoreRevocationsOutput.Type;

export const CreateLoadBalancerInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Subnets: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    SubnetMappings: optionalKey(
      awsXmlList(Schema_Array(SubnetMapping), "member", true),
    ),
    SecurityGroups: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    Scheme: optionalKey(LoadBalancerSchemeEnum),
    Tags: optionalKey(
      awsXmlList(Schema_Array(Tag).check(isMinLength(1)), "member", true),
    ),
    Type: optionalKey(LoadBalancerTypeEnum),
    IpAddressType: optionalKey(IpAddressType),
    CustomerOwnedIpv4Pool: optionalKey(CustomerOwnedIpv4Pool),
    EnablePrefixForIpv6SourceNat: optionalKey(EnablePrefixForIpv6SourceNatEnum),
    IpamPools: optionalKey(IpamPools),
  }),
);

export type CreateLoadBalancerInput = typeof CreateLoadBalancerInput.Type;

export const ModifyIpPoolsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LoadBalancerArn: Schema_String,
    IpamPools: optionalKey(IpamPools),
    RemoveIpamPools: optionalKey(
      awsXmlList(Schema_Array(RemoveIpamPoolEnum), "member", true),
    ),
  }),
);

export type ModifyIpPoolsInput = typeof ModifyIpPoolsInput.Type;

export const ModifyIpPoolsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IpamPools: optionalKey(IpamPools),
    }),
  ),
);

export type ModifyIpPoolsOutput = typeof ModifyIpPoolsOutput.Type;

export const CreateTrustStoreOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TrustStores: optionalKey(
        awsXmlList(Schema_Array(TrustStore), "member", true),
      ),
    }),
  ),
);

export type CreateTrustStoreOutput = typeof CreateTrustStoreOutput.Type;

export const DescribeTrustStoresOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TrustStores: optionalKey(
        awsXmlList(Schema_Array(TrustStore), "member", true),
      ),
      NextMarker: optionalKey(Schema_String),
    }),
  ),
);

export type DescribeTrustStoresOutput = typeof DescribeTrustStoresOutput.Type;

export const ModifyTrustStoreOutput = CreateTrustStoreOutput;

export type ModifyTrustStoreOutput = typeof ModifyTrustStoreOutput.Type;

export const DeregisterTargetsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetGroupArn: Schema_String,
    Targets: awsXmlList(Schema_Array(TargetDescription), "member", true),
  }),
);

export type DeregisterTargetsInput = typeof DeregisterTargetsInput.Type;

export const DescribeTargetHealthInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetGroupArn: Schema_String,
    Targets: optionalKey(
      awsXmlList(Schema_Array(TargetDescription), "member", true),
    ),
    Include: optionalKey(
      awsXmlList(
        Schema_Array(DescribeTargetHealthInputIncludeEnum),
        "member",
        true,
      ),
    ),
  }),
);

export type DescribeTargetHealthInput = typeof DescribeTargetHealthInput.Type;

export const RegisterTargetsInput = DeregisterTargetsInput;

export type RegisterTargetsInput = typeof RegisterTargetsInput.Type;

export const DescribeListenerAttributesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Attributes: optionalKey(
          awsXmlList(Schema_Array(ListenerAttribute), "member", true),
        ),
      }),
    ),
  );

export type DescribeListenerAttributesOutput =
  typeof DescribeListenerAttributesOutput.Type;

export const ModifyListenerAttributesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ListenerArn: Schema_String,
      Attributes: awsXmlList(Schema_Array(ListenerAttribute), "member", true),
    }),
);

export type ModifyListenerAttributesInput =
  typeof ModifyListenerAttributesInput.Type;

export const ModifyListenerAttributesOutput = DescribeListenerAttributesOutput;

export type ModifyListenerAttributesOutput =
  typeof ModifyListenerAttributesOutput.Type;

export const DescribeLoadBalancerAttributesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Attributes: optionalKey(
          awsXmlList(Schema_Array(LoadBalancerAttribute), "member", true),
        ),
      }),
    ),
  );

export type DescribeLoadBalancerAttributesOutput =
  typeof DescribeLoadBalancerAttributesOutput.Type;

export const ModifyLoadBalancerAttributesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LoadBalancerArn: Schema_String,
      Attributes: awsXmlList(
        Schema_Array(LoadBalancerAttribute).check(
          isMinLength(0),
          isMaxLength(20),
        ),
        "member",
        true,
      ),
    }),
  );

export type ModifyLoadBalancerAttributesInput =
  typeof ModifyLoadBalancerAttributesInput.Type;

export const ModifyLoadBalancerAttributesOutput =
  DescribeLoadBalancerAttributesOutput;

export type ModifyLoadBalancerAttributesOutput =
  typeof ModifyLoadBalancerAttributesOutput.Type;

export const DescribeSSLPoliciesOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SslPolicies: optionalKey(
        awsXmlList(Schema_Array(SslPolicy), "member", true),
      ),
      NextMarker: optionalKey(Schema_String),
    }),
  ),
);

export type DescribeSSLPoliciesOutput = typeof DescribeSSLPoliciesOutput.Type;

export const DescribeTargetGroupAttributesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Attributes: optionalKey(
          awsXmlList(Schema_Array(TargetGroupAttribute), "member", true),
        ),
      }),
    ),
  );

export type DescribeTargetGroupAttributesOutput =
  typeof DescribeTargetGroupAttributesOutput.Type;

export const ModifyTargetGroupAttributesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TargetGroupArn: Schema_String,
      Attributes: awsXmlList(
        Schema_Array(TargetGroupAttribute),
        "member",
        true,
      ),
    }),
  );

export type ModifyTargetGroupAttributesInput =
  typeof ModifyTargetGroupAttributesInput.Type;

export const ModifyTargetGroupAttributesOutput =
  DescribeTargetGroupAttributesOutput;

export type ModifyTargetGroupAttributesOutput =
  typeof ModifyTargetGroupAttributesOutput.Type;

export const SetSubnetsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AvailabilityZones: optionalKey(
        awsXmlList(Schema_Array(AvailabilityZone), "member", true),
      ),
      IpAddressType: optionalKey(IpAddressType),
      EnablePrefixForIpv6SourceNat: optionalKey(
        EnablePrefixForIpv6SourceNatEnum,
      ),
    }),
  ),
);

export type SetSubnetsOutput = typeof SetSubnetsOutput.Type;

export const MutualAuthenticationAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Mode: optionalKey(Schema_String),
        TrustStoreArn: optionalKey(Schema_String),
        IgnoreClientCertificateExpiry: optionalKey(Schema_Boolean),
        TrustStoreAssociationStatus: optionalKey(
          TrustStoreAssociationStatusEnum,
        ),
        AdvertiseTrustStoreCaNames: optionalKey(AdvertiseTrustStoreCaNamesEnum),
        ClientCertificateIdentityFilters: optionalKey(
          awsXmlList(
            Schema_Array(ClientCertificateIdentityFilter).check(
              isMinLength(0),
              isMaxLength(100),
            ),
            "member",
            true,
          ),
        ),
      }).annotate({ identifier: "MutualAuthenticationAttributes" }),
    ),
);

export type MutualAuthenticationAttributes =
  typeof MutualAuthenticationAttributes.Type;

export const LoadBalancer = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LoadBalancerArn: optionalKey(Schema_String),
      DNSName: optionalKey(Schema_String),
      CanonicalHostedZoneId: optionalKey(Schema_String),
      CreatedTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      LoadBalancerName: optionalKey(Schema_String),
      Scheme: optionalKey(LoadBalancerSchemeEnum),
      VpcId: optionalKey(Schema_String),
      State: optionalKey(LoadBalancerState),
      Type: optionalKey(LoadBalancerTypeEnum),
      AvailabilityZones: optionalKey(
        awsXmlList(Schema_Array(AvailabilityZone), "member", true),
      ),
      SecurityGroups: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      IpAddressType: optionalKey(IpAddressType),
      CustomerOwnedIpv4Pool: optionalKey(CustomerOwnedIpv4Pool),
      EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic:
        optionalKey(Schema_String),
      EnablePrefixForIpv6SourceNat: optionalKey(
        EnablePrefixForIpv6SourceNatEnum,
      ),
      IpamPools: optionalKey(IpamPools),
    }).annotate({ identifier: "LoadBalancer" }),
  ),
);

export type LoadBalancer = typeof LoadBalancer.Type;

export const RuleCondition = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Field: optionalKey(ConditionFieldName),
      Values: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      HostHeaderConfig: optionalKey(HostHeaderConditionConfig),
      PathPatternConfig: optionalKey(PathPatternConditionConfig),
      HttpHeaderConfig: optionalKey(HttpHeaderConditionConfig),
      QueryStringConfig: optionalKey(QueryStringConditionConfig),
      HttpRequestMethodConfig: optionalKey(HttpRequestMethodConditionConfig),
      SourceIpConfig: optionalKey(SourceIpConditionConfig),
      RegexValues: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "RuleCondition" }),
  ),
);

export type RuleCondition = typeof RuleCondition.Type;

export const RuleTransform = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: TransformTypeEnum,
    HostHeaderRewriteConfig: optionalKey(HostHeaderRewriteConfig),
    UrlRewriteConfig: optionalKey(UrlRewriteConfig),
  }).annotate({ identifier: "RuleTransform" }),
);

export type RuleTransform = typeof RuleTransform.Type;

export const TargetGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TargetGroupArn: optionalKey(Schema_String),
      TargetGroupName: optionalKey(Schema_String),
      Protocol: optionalKey(ProtocolEnum),
      Port: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      VpcId: optionalKey(Schema_String),
      HealthCheckProtocol: optionalKey(ProtocolEnum),
      HealthCheckPort: optionalKey(Schema_String),
      HealthCheckEnabled: optionalKey(Schema_Boolean),
      HealthCheckIntervalSeconds: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
      HealthCheckTimeoutSeconds: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          isLessThanOrEqualTo(120).annotate({
            expected: "a value less than or equal to 120",
          }),
        ),
      ),
      HealthyThresholdCount: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      UnhealthyThresholdCount: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      HealthCheckPath: optionalKey(Path),
      Matcher: optionalKey(Matcher),
      LoadBalancerArns: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      TargetType: optionalKey(TargetTypeEnum),
      ProtocolVersion: optionalKey(Schema_String),
      IpAddressType: optionalKey(TargetGroupIpAddressTypeEnum),
      TargetControlPort: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      QuicCidEncryption: optionalKey(QuicCidEncryption),
    }).annotate({ identifier: "TargetGroup" }),
  ),
);

export type TargetGroup = typeof TargetGroup.Type;

export const ZonalCapacityReservationState = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        State: optionalKey(CapacityReservationStatus),
        AvailabilityZone: optionalKey(Schema_String),
        EffectiveCapacityUnits: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "ZonalCapacityReservationState" }),
    ),
);

export type ZonalCapacityReservationState =
  typeof ZonalCapacityReservationState.Type;

export const TargetHealthDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Target: optionalKey(TargetDescription),
      HealthCheckPort: optionalKey(Schema_String),
      TargetHealth: optionalKey(TargetHealth),
      AnomalyDetection: optionalKey(AnomalyDetection),
      AdministrativeOverride: optionalKey(AdministrativeOverride),
    }).annotate({ identifier: "TargetHealthDescription" }),
  ),
);

export type TargetHealthDescription = typeof TargetHealthDescription.Type;

export const JwtValidationActionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JwksEndpoint: Schema_String,
    Issuer: Schema_String,
    AdditionalClaims: optionalKey(
      awsXmlList(
        Schema_Array(JwtValidationActionAdditionalClaim),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "JwtValidationActionConfig" }),
);

export type JwtValidationActionConfig = typeof JwtValidationActionConfig.Type;

export const DescribeTagsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TagDescriptions: optionalKey(
        awsXmlList(Schema_Array(TagDescription), "member", true),
      ),
    }),
  ),
);

export type DescribeTagsOutput = typeof DescribeTagsOutput.Type;

export const CreateLoadBalancerOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LoadBalancers: optionalKey(
        awsXmlList(Schema_Array(LoadBalancer), "member", true),
      ),
    }),
  ),
);

export type CreateLoadBalancerOutput = typeof CreateLoadBalancerOutput.Type;

export const DescribeLoadBalancersOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        LoadBalancers: optionalKey(
          awsXmlList(Schema_Array(LoadBalancer), "member", true),
        ),
        NextMarker: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeLoadBalancersOutput =
  typeof DescribeLoadBalancersOutput.Type;

export const CreateTargetGroupOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TargetGroups: optionalKey(
        awsXmlList(Schema_Array(TargetGroup), "member", true),
      ),
    }),
  ),
);

export type CreateTargetGroupOutput = typeof CreateTargetGroupOutput.Type;

export const DescribeTargetGroupsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TargetGroups: optionalKey(
        awsXmlList(Schema_Array(TargetGroup), "member", true),
      ),
      NextMarker: optionalKey(Schema_String),
    }),
  ),
);

export type DescribeTargetGroupsOutput = typeof DescribeTargetGroupsOutput.Type;

export const ModifyTargetGroupOutput = CreateTargetGroupOutput;

export type ModifyTargetGroupOutput = typeof ModifyTargetGroupOutput.Type;

export const DescribeCapacityReservationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        LastModifiedTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        DecreaseRequestsRemaining: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        MinimumLoadBalancerCapacity: optionalKey(MinimumLoadBalancerCapacity),
        CapacityReservationState: optionalKey(
          awsXmlList(
            Schema_Array(ZonalCapacityReservationState),
            "member",
            true,
          ),
        ),
      }),
    ),
  );

export type DescribeCapacityReservationOutput =
  typeof DescribeCapacityReservationOutput.Type;

export const ModifyCapacityReservationOutput =
  DescribeCapacityReservationOutput;

export type ModifyCapacityReservationOutput =
  typeof ModifyCapacityReservationOutput.Type;

export const DescribeTargetHealthOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TargetHealthDescriptions: optionalKey(
        awsXmlList(Schema_Array(TargetHealthDescription), "member", true),
      ),
    }),
  ),
);

export type DescribeTargetHealthOutput = typeof DescribeTargetHealthOutput.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: ActionTypeEnum,
    TargetGroupArn: optionalKey(Schema_String),
    AuthenticateOidcConfig: optionalKey(AuthenticateOidcActionConfig),
    AuthenticateCognitoConfig: optionalKey(AuthenticateCognitoActionConfig),
    Order: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(50000).annotate({
          expected: "a value less than or equal to 50000",
        }),
      ),
    ),
    RedirectConfig: optionalKey(RedirectActionConfig),
    FixedResponseConfig: optionalKey(FixedResponseActionConfig),
    ForwardConfig: optionalKey(ForwardActionConfig),
    JwtValidationConfig: optionalKey(JwtValidationActionConfig),
  }).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const CreateListenerInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LoadBalancerArn: Schema_String,
    Protocol: optionalKey(ProtocolEnum),
    Port: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    SslPolicy: optionalKey(Schema_String),
    Certificates: optionalKey(
      awsXmlList(Schema_Array(Certificate), "member", true),
    ),
    DefaultActions: awsXmlList(Schema_Array(Action), "member", true),
    AlpnPolicy: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    Tags: optionalKey(
      awsXmlList(Schema_Array(Tag).check(isMinLength(1)), "member", true),
    ),
    MutualAuthentication: optionalKey(MutualAuthenticationAttributes),
  }),
);

export type CreateListenerInput = typeof CreateListenerInput.Type;

export const CreateRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ListenerArn: Schema_String,
    Conditions: awsXmlList(Schema_Array(RuleCondition), "member", true),
    Priority: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(50000).annotate({
        expected: "a value less than or equal to 50000",
      }),
    ),
    Actions: awsXmlList(Schema_Array(Action), "member", true),
    Tags: optionalKey(
      awsXmlList(Schema_Array(Tag).check(isMinLength(1)), "member", true),
    ),
    Transforms: optionalKey(
      awsXmlList(Schema_Array(RuleTransform), "member", true),
    ),
  }),
);

export type CreateRuleInput = typeof CreateRuleInput.Type;

export const ModifyListenerInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ListenerArn: Schema_String,
    Port: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    Protocol: optionalKey(ProtocolEnum),
    SslPolicy: optionalKey(Schema_String),
    Certificates: optionalKey(
      awsXmlList(Schema_Array(Certificate), "member", true),
    ),
    DefaultActions: optionalKey(
      awsXmlList(Schema_Array(Action), "member", true),
    ),
    AlpnPolicy: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    MutualAuthentication: optionalKey(MutualAuthenticationAttributes),
  }),
);

export type ModifyListenerInput = typeof ModifyListenerInput.Type;

export const ModifyRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleArn: Schema_String,
    Conditions: optionalKey(
      awsXmlList(Schema_Array(RuleCondition), "member", true),
    ),
    Actions: optionalKey(awsXmlList(Schema_Array(Action), "member", true)),
    Transforms: optionalKey(
      awsXmlList(Schema_Array(RuleTransform), "member", true),
    ),
    ResetTransforms: optionalKey(Schema_Boolean),
  }),
);

export type ModifyRuleInput = typeof ModifyRuleInput.Type;

export const Listener = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ListenerArn: optionalKey(Schema_String),
      LoadBalancerArn: optionalKey(Schema_String),
      Port: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      Protocol: optionalKey(ProtocolEnum),
      Certificates: optionalKey(
        awsXmlList(Schema_Array(Certificate), "member", true),
      ),
      SslPolicy: optionalKey(Schema_String),
      DefaultActions: optionalKey(
        awsXmlList(Schema_Array(Action), "member", true),
      ),
      AlpnPolicy: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      MutualAuthentication: optionalKey(MutualAuthenticationAttributes),
    }).annotate({ identifier: "Listener" }),
  ),
);

export type Listener = typeof Listener.Type;

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RuleArn: optionalKey(Schema_String),
      Priority: optionalKey(Schema_String),
      Conditions: optionalKey(
        awsXmlList(Schema_Array(RuleCondition), "member", true),
      ),
      Actions: optionalKey(awsXmlList(Schema_Array(Action), "member", true)),
      IsDefault: optionalKey(Schema_Boolean),
      Transforms: optionalKey(
        awsXmlList(Schema_Array(RuleTransform), "member", true),
      ),
    }).annotate({ identifier: "Rule" }),
  ),
);

export type Rule = typeof Rule.Type;

export const CreateListenerOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Listeners: optionalKey(
        awsXmlList(Schema_Array(Listener), "member", true),
      ),
    }),
  ),
);

export type CreateListenerOutput = typeof CreateListenerOutput.Type;

export const DescribeListenersOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Listeners: optionalKey(
        awsXmlList(Schema_Array(Listener), "member", true),
      ),
      NextMarker: optionalKey(Schema_String),
    }),
  ),
);

export type DescribeListenersOutput = typeof DescribeListenersOutput.Type;

export const ModifyListenerOutput = CreateListenerOutput;

export type ModifyListenerOutput = typeof ModifyListenerOutput.Type;

export const CreateRuleOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Rules: optionalKey(awsXmlList(Schema_Array(Rule), "member", true)),
    }),
  ),
);

export type CreateRuleOutput = typeof CreateRuleOutput.Type;

export const DescribeRulesOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Rules: optionalKey(awsXmlList(Schema_Array(Rule), "member", true)),
      NextMarker: optionalKey(Schema_String),
    }),
  ),
);

export type DescribeRulesOutput = typeof DescribeRulesOutput.Type;

export const ModifyRuleOutput = CreateRuleOutput;

export type ModifyRuleOutput = typeof ModifyRuleOutput.Type;

export const SetRulePrioritiesOutput = CreateRuleOutput;

export type SetRulePrioritiesOutput = typeof SetRulePrioritiesOutput.Type;

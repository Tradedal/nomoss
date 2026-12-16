// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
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
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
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
  Schema_isPattern(
    new globalThis.RegExp("^(ipv4pool-coip-)[a-zA-Z0-9]+$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([a-zA-Z0-9]+-)*[a-zA-Z0-9]+$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(ipam-pool-)[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9._]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(HTTPS?|#\\{protocol\\})$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(2|4|5)\\d\\d$", "u")),
);

export const CertificateNotFoundException = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Message: Schema_optionalKey(Schema_String),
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
  Schema_Struct({
    ListenerArn: Schema_String,
  }),
);

export type DeleteListenerInput = typeof DeleteListenerInput.Type;

export const DeleteListenerOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ),
);

export type DeleteListenerOutput = typeof DeleteListenerOutput.Type;

export const DeleteLoadBalancerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LoadBalancerArn: Schema_String,
  }),
);

export type DeleteLoadBalancerInput = typeof DeleteLoadBalancerInput.Type;

export const DeleteRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleArn: Schema_String,
  }),
);

export type DeleteRuleInput = typeof DeleteRuleInput.Type;

export const DeleteRuleOutput = DeleteListenerOutput;

export type DeleteRuleOutput = typeof DeleteRuleOutput.Type;

export const DeleteSharedTrustStoreAssociationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
  Schema_Struct({
    TargetGroupArn: Schema_String,
  }),
);

export type DeleteTargetGroupInput = typeof DeleteTargetGroupInput.Type;

export const DeleteTargetGroupOutput = DeleteListenerOutput;

export type DeleteTargetGroupOutput = typeof DeleteTargetGroupOutput.Type;

export const DeleteTrustStoreInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      PageSize: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(400).annotate({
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
    Schema_Struct({
      ListenerArn: Schema_String,
      Marker: Schema_optionalKey(Schema_String),
      PageSize: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(400).annotate({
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
    Schema_Struct({
      LoadBalancerArn: Schema_optionalKey(Schema_String),
      ListenerArns: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Marker: Schema_optionalKey(Schema_String),
      PageSize: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(400).annotate({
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
    Schema_Struct({
      LoadBalancerArns: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Names: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Marker: Schema_optionalKey(Schema_String),
      PageSize: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(400).annotate({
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
    Schema_Struct({
      ListenerArn: Schema_optionalKey(Schema_String),
      RuleArns: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Marker: Schema_optionalKey(Schema_String),
      PageSize: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(400).annotate({
            expected: "a value less than or equal to 400",
          }),
        ),
      ),
    }),
  ),
);

export type DescribeRulesInput = typeof DescribeRulesInput.Type;

export const DescribeTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArns: awsXmlList(Schema_Array(Schema_String), "member", true),
  }),
);

export type DescribeTagsInput = typeof DescribeTagsInput.Type;

export const DescribeTargetGroupAttributesInput = DeleteTargetGroupInput;

export type DescribeTargetGroupAttributesInput =
  typeof DescribeTargetGroupAttributesInput.Type;

export const DescribeTargetGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      LoadBalancerArn: Schema_optionalKey(Schema_String),
      TargetGroupArns: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Names: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Marker: Schema_optionalKey(Schema_String),
      PageSize: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(400).annotate({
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
    Schema_Struct({
      TrustStoreArn: Schema_String,
      Marker: Schema_optionalKey(Schema_String),
      PageSize: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(400).annotate({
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
    Schema_Struct({
      TrustStoreArn: Schema_String,
      RevocationIds: Schema_optionalKey(
        awsXmlList(
          Schema_Array(Schema_Number.check(Schema_isFinite())),
          "member",
          true,
        ),
      ),
      Marker: Schema_optionalKey(Schema_String),
      PageSize: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(400).annotate({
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
  Schema_Struct({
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
      Schema_Struct({
        Location: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type GetTrustStoreCaCertificatesBundleOutput =
  typeof GetTrustStoreCaCertificatesBundleOutput.Type;

export const GetTrustStoreRevocationContentInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
  Schema_Struct({
    TrustStoreArn: Schema_String,
    CaCertificatesBundleS3Bucket: Schema_String,
    CaCertificatesBundleS3Key: Schema_String,
    CaCertificatesBundleS3ObjectVersion: Schema_optionalKey(Schema_String),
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
    Schema_Struct({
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
    Schema_Struct({
      CertificateArn: Schema_optionalKey(Schema_String),
      IsDefault: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "Certificate" }),
  ),
);

export type Certificate = typeof Certificate.Type;

export const ProtocolEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HTTP"),
    Schema_Literal("HTTPS"),
    Schema_Literal("TCP"),
    Schema_Literal("TLS"),
    Schema_Literal("UDP"),
    Schema_Literal("TCP_UDP"),
    Schema_Literal("GENEVE"),
    Schema_Literal("QUIC"),
    Schema_Literal("TCP_QUIC"),
  ]).annotate({ identifier: "ProtocolEnum" }),
);

export type ProtocolEnum = typeof ProtocolEnum.Type;

export const SubnetMapping = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SubnetId: Schema_optionalKey(Schema_String),
      AllocationId: Schema_optionalKey(Schema_String),
      PrivateIPv4Address: Schema_optionalKey(Schema_String),
      IPv6Address: Schema_optionalKey(Schema_String),
      SourceNatIpv6Prefix: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "SubnetMapping" }),
  ),
);

export type SubnetMapping = typeof SubnetMapping.Type;

export const LoadBalancerSchemeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("internet-facing"),
    Schema_Literal("internal"),
  ]).annotate({ identifier: "LoadBalancerSchemeEnum" }),
);

export type LoadBalancerSchemeEnum = typeof LoadBalancerSchemeEnum.Type;

export const LoadBalancerTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("application"),
    Schema_Literal("network"),
    Schema_Literal("gateway"),
  ]).annotate({ identifier: "LoadBalancerTypeEnum" }),
);

export type LoadBalancerTypeEnum = typeof LoadBalancerTypeEnum.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ipv4"),
    Schema_Literal("dualstack"),
    Schema_Literal("dualstack-without-public-ipv4"),
  ]).annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType = typeof IpAddressType.Type;

export const CustomerOwnedIpv4Pool = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "CustomerOwnedIpv4Pool" }),
  ),
);

export type CustomerOwnedIpv4Pool = typeof CustomerOwnedIpv4Pool.Type;

export const EnablePrefixForIpv6SourceNatEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([Schema_Literal("on"), Schema_Literal("off")]).annotate({
      identifier: "EnablePrefixForIpv6SourceNatEnum",
    }),
  );

export type EnablePrefixForIpv6SourceNatEnum =
  typeof EnablePrefixForIpv6SourceNatEnum.Type;

export const Path = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "Path" }),
  ),
);

export type Path = typeof Path.Type;

export const Matcher = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      HttpCode: Schema_optionalKey(Schema_String),
      GrpcCode: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "Matcher" }),
  ),
);

export type Matcher = typeof Matcher.Type;

export const TargetTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("instance"),
    Schema_Literal("ip"),
    Schema_Literal("lambda"),
    Schema_Literal("alb"),
  ]).annotate({ identifier: "TargetTypeEnum" }),
);

export type TargetTypeEnum = typeof TargetTypeEnum.Type;

export const TargetGroupIpAddressTypeEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Schema_Literal("ipv4"), Schema_Literal("ipv6")]).annotate({
      identifier: "TargetGroupIpAddressTypeEnum",
    }),
);

export type TargetGroupIpAddressTypeEnum =
  typeof TargetGroupIpAddressTypeEnum.Type;

export const TrustStoreName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern_2.annotate({ identifier: "TrustStoreName" }),
  ),
);

export type TrustStoreName = typeof TrustStoreName.Type;

export const Limit = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Name: Schema_optionalKey(Schema_String),
      Max: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "Limit" }),
  ),
);

export type Limit = typeof Limit.Type;

export const MinimumLoadBalancerCapacity = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        CapacityUnits: Schema_optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "MinimumLoadBalancerCapacity" }),
    ),
);

export type MinimumLoadBalancerCapacity =
  typeof MinimumLoadBalancerCapacity.Type;

export const DescribeTargetHealthInputIncludeEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("AnomalyDetection"),
      Schema_Literal("All"),
    ]).annotate({ identifier: "DescribeTargetHealthInputIncludeEnum" }),
  );

export type DescribeTargetHealthInputIncludeEnum =
  typeof DescribeTargetHealthInputIncludeEnum.Type;

export const TrustStoreAssociation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ResourceArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "TrustStoreAssociation" }),
  ),
);

export type TrustStoreAssociation = typeof TrustStoreAssociation.Type;

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(Schema_isMinLength(1).annotate({ identifier: "Policy" })),
);

export type Policy = typeof Policy.Type;

export const RemoveIpamPoolEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("ipv4").annotate({ identifier: "RemoveIpamPoolEnum" }),
);

export type RemoveIpamPoolEnum = typeof RemoveIpamPoolEnum.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const RulePriorityPair = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      RuleArn: Schema_optionalKey(Schema_String),
      Priority: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50000).annotate({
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
    Schema_Union([Schema_Literal("on"), Schema_Literal("off")]).annotate({
      identifier: "EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum",
    }),
  );

export type EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum =
  typeof EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const RevocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CRL").annotate({ identifier: "RevocationType" }),
);

export type RevocationType = typeof RevocationType.Type;

export const ActionTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("forward"),
    Schema_Literal("authenticate-oidc"),
    Schema_Literal("authenticate-cognito"),
    Schema_Literal("redirect"),
    Schema_Literal("fixed-response"),
    Schema_Literal("jwt-validation"),
  ]).annotate({ identifier: "ActionTypeEnum" }),
);

export type ActionTypeEnum = typeof ActionTypeEnum.Type;

export const TrustStoreAssociationStatusEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("active"),
      Schema_Literal("removed"),
    ]).annotate({ identifier: "TrustStoreAssociationStatusEnum" }),
);

export type TrustStoreAssociationStatusEnum =
  typeof TrustStoreAssociationStatusEnum.Type;

export const AdvertiseTrustStoreCaNamesEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Schema_Literal("on"), Schema_Literal("off")]).annotate({
      identifier: "AdvertiseTrustStoreCaNamesEnum",
    }),
);

export type AdvertiseTrustStoreCaNamesEnum =
  typeof AdvertiseTrustStoreCaNamesEnum.Type;

export const IpamPoolId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000),
    schemaPattern_4.annotate({ identifier: "IpamPoolId" }),
  ),
);

export type IpamPoolId = typeof IpamPoolId.Type;

export const ConditionFieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(64).annotate({ identifier: "ConditionFieldName" }),
  ),
);

export type ConditionFieldName = typeof ConditionFieldName.Type;

export const HostHeaderConditionConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Values: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      RegexValues: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "HostHeaderConditionConfig" }),
  ),
);

export type HostHeaderConditionConfig = typeof HostHeaderConditionConfig.Type;

export const PathPatternConditionConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Values: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      RegexValues: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "PathPatternConditionConfig" }),
  ),
);

export type PathPatternConditionConfig = typeof PathPatternConditionConfig.Type;

export const HttpHeaderConditionConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      HttpHeaderName: Schema_optionalKey(Schema_String),
      Values: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      RegexValues: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "HttpHeaderConditionConfig" }),
  ),
);

export type HttpHeaderConditionConfig = typeof HttpHeaderConditionConfig.Type;

export const HttpRequestMethodConditionConfig =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        Values: Schema_optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
      }).annotate({ identifier: "HttpRequestMethodConditionConfig" }),
    ),
  );

export type HttpRequestMethodConditionConfig =
  typeof HttpRequestMethodConditionConfig.Type;

export const TransformTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("host-header-rewrite"),
    Schema_Literal("url-rewrite"),
  ]).annotate({ identifier: "TransformTypeEnum" }),
);

export type TransformTypeEnum = typeof TransformTypeEnum.Type;

export const TrustStoreStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACTIVE"), Schema_Literal("CREATING")]).annotate(
    { identifier: "TrustStoreStatus" },
  ),
);

export type TrustStoreStatus = typeof TrustStoreStatus.Type;

export const QuicServerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "QuicServerId" }),
  ),
);

export type QuicServerId = typeof QuicServerId.Type;

export const ListenerAttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "ListenerAttributeKey" }),
  ),
);

export type ListenerAttributeKey = typeof ListenerAttributeKey.Type;

export const LoadBalancerAttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "LoadBalancerAttributeKey" }),
  ),
);

export type LoadBalancerAttributeKey = typeof LoadBalancerAttributeKey.Type;

export const LoadBalancerAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "LoadBalancerAttributeValue",
    }),
  ),
);

export type LoadBalancerAttributeValue = typeof LoadBalancerAttributeValue.Type;

export const Cipher = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Name: Schema_optionalKey(Schema_String),
      Priority: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "Cipher" }),
  ),
);

export type Cipher = typeof Cipher.Type;

export const TargetGroupAttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "TargetGroupAttributeKey" }),
  ),
);

export type TargetGroupAttributeKey = typeof TargetGroupAttributeKey.Type;

export const LoadBalancerAddress = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      IpAddress: Schema_optionalKey(Schema_String),
      AllocationId: Schema_optionalKey(Schema_String),
      PrivateIPv4Address: Schema_optionalKey(Schema_String),
      IPv6Address: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "LoadBalancerAddress" }),
  ),
);

export type LoadBalancerAddress = typeof LoadBalancerAddress.Type;

export const AuthenticateOidcActionAuthenticationRequestExtraParams =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_String).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "AuthenticateOidcActionAuthenticationRequestExtraParams",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type AuthenticateOidcActionAuthenticationRequestExtraParams =
  typeof AuthenticateOidcActionAuthenticationRequestExtraParams.Type;

export const AuthenticateOidcActionConditionalBehaviorEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("deny"),
      Schema_Literal("allow"),
      Schema_Literal("authenticate"),
    ]).annotate({
      identifier: "AuthenticateOidcActionConditionalBehaviorEnum",
    }),
  );

export type AuthenticateOidcActionConditionalBehaviorEnum =
  typeof AuthenticateOidcActionConditionalBehaviorEnum.Type;

export const AuthenticateCognitoActionAuthenticationRequestExtraParams =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_String).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "AuthenticateCognitoActionAuthenticationRequestExtraParams",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type AuthenticateCognitoActionAuthenticationRequestExtraParams =
  typeof AuthenticateCognitoActionAuthenticationRequestExtraParams.Type;

export const AuthenticateCognitoActionConditionalBehaviorEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("deny"),
      Schema_Literal("allow"),
      Schema_Literal("authenticate"),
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
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "RedirectActionHost" }),
  ),
);

export type RedirectActionHost = typeof RedirectActionHost.Type;

export const RedirectActionPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "RedirectActionPath" }),
  ),
);

export type RedirectActionPath = typeof RedirectActionPath.Type;

export const RedirectActionQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128).annotate({ identifier: "RedirectActionQuery" }),
  ),
);

export type RedirectActionQuery = typeof RedirectActionQuery.Type;

export const RedirectActionStatusCodeEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("HTTP_301"),
      Schema_Literal("HTTP_302"),
    ]).annotate({ identifier: "RedirectActionStatusCodeEnum" }),
);

export type RedirectActionStatusCodeEnum =
  typeof RedirectActionStatusCodeEnum.Type;

export const FixedResponseActionMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({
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
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(32).annotate({
        identifier: "FixedResponseActionContentType",
      }),
    ),
);

export type FixedResponseActionContentType =
  typeof FixedResponseActionContentType.Type;

export const TargetGroupTuple = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TargetGroupArn: Schema_optionalKey(Schema_String),
      Weight: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "TargetGroupTuple" }),
  ),
);

export type TargetGroupTuple = typeof TargetGroupTuple.Type;

export const TargetGroupStickinessConfig = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Enabled: Schema_optionalKey(Schema_Boolean),
        DurationSeconds: Schema_optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "TargetGroupStickinessConfig" }),
    ),
);

export type TargetGroupStickinessConfig =
  typeof TargetGroupStickinessConfig.Type;

export const LoadBalancerStateEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("active"),
    Schema_Literal("provisioning"),
    Schema_Literal("active_impaired"),
    Schema_Literal("failed"),
  ]).annotate({ identifier: "LoadBalancerStateEnum" }),
);

export type LoadBalancerStateEnum = typeof LoadBalancerStateEnum.Type;

export const QueryStringKeyValuePair = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Key: Schema_optionalKey(Schema_String),
      Value: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "QueryStringKeyValuePair" }),
  ),
);

export type QueryStringKeyValuePair = typeof QueryStringKeyValuePair.Type;

export const SourceIpAddressTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ipv4"), Schema_Literal("ipv6")]).annotate({
    identifier: "SourceIpAddressTypeEnum",
  }),
);

export type SourceIpAddressTypeEnum = typeof SourceIpAddressTypeEnum.Type;

export const RewriteConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Regex: Schema_String,
    Replace: Schema_String,
  }).annotate({ identifier: "RewriteConfig" }),
);

export type RewriteConfig = typeof RewriteConfig.Type;

export const CapacityReservationStateEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("provisioned"),
      Schema_Literal("pending"),
      Schema_Literal("rebalancing"),
      Schema_Literal("failed"),
    ]).annotate({ identifier: "CapacityReservationStateEnum" }),
);

export type CapacityReservationStateEnum =
  typeof CapacityReservationStateEnum.Type;

export const TargetHealthStateEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("initial"),
    Schema_Literal("healthy"),
    Schema_Literal("unhealthy"),
    Schema_Literal("unhealthy.draining"),
    Schema_Literal("unused"),
    Schema_Literal("draining"),
    Schema_Literal("unavailable"),
  ]).annotate({ identifier: "TargetHealthStateEnum" }),
);

export type TargetHealthStateEnum = typeof TargetHealthStateEnum.Type;

export const TargetHealthReasonEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Elb.RegistrationInProgress"),
    Schema_Literal("Elb.InitialHealthChecking"),
    Schema_Literal("Target.ResponseCodeMismatch"),
    Schema_Literal("Target.Timeout"),
    Schema_Literal("Target.FailedHealthChecks"),
    Schema_Literal("Target.NotRegistered"),
    Schema_Literal("Target.NotInUse"),
    Schema_Literal("Target.DeregistrationInProgress"),
    Schema_Literal("Target.InvalidState"),
    Schema_Literal("Target.IpUnusable"),
    Schema_Literal("Target.HealthCheckDisabled"),
    Schema_Literal("Elb.InternalError"),
  ]).annotate({ identifier: "TargetHealthReasonEnum" }),
);

export type TargetHealthReasonEnum = typeof TargetHealthReasonEnum.Type;

export const AnomalyResultEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("anomalous"),
    Schema_Literal("normal"),
  ]).annotate({ identifier: "AnomalyResultEnum" }),
);

export type AnomalyResultEnum = typeof AnomalyResultEnum.Type;

export const MitigationInEffectEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("yes"), Schema_Literal("no")]).annotate({
    identifier: "MitigationInEffectEnum",
  }),
);

export type MitigationInEffectEnum = typeof MitigationInEffectEnum.Type;

export const TargetAdministrativeOverrideStateEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("unknown"),
      Schema_Literal("no_override"),
      Schema_Literal("zonal_shift_active"),
      Schema_Literal("zonal_shift_delegated_to_dns"),
    ]).annotate({ identifier: "TargetAdministrativeOverrideStateEnum" }),
  );

export type TargetAdministrativeOverrideStateEnum =
  typeof TargetAdministrativeOverrideStateEnum.Type;

export const TargetAdministrativeOverrideReasonEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("AdministrativeOverride.Unknown"),
      Schema_Literal("AdministrativeOverride.NoOverride"),
      Schema_Literal("AdministrativeOverride.ZonalShiftActive"),
      Schema_Literal("AdministrativeOverride.ZonalShiftDelegatedToDns"),
    ]).annotate({ identifier: "TargetAdministrativeOverrideReasonEnum" }),
  );

export type TargetAdministrativeOverrideReasonEnum =
  typeof TargetAdministrativeOverrideReasonEnum.Type;

export const JwtValidationActionAdditionalClaimFormatEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("single-string"),
      Schema_Literal("string-array"),
      Schema_Literal("space-separated-values"),
    ]).annotate({ identifier: "JwtValidationActionAdditionalClaimFormatEnum" }),
  );

export type JwtValidationActionAdditionalClaimFormatEnum =
  typeof JwtValidationActionAdditionalClaimFormatEnum.Type;

export const AddListenerCertificatesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ListenerArn: Schema_String,
      Certificates: awsXmlList(Schema_Array(Certificate), "member", true),
    }),
);

export type AddListenerCertificatesInput =
  typeof AddListenerCertificatesInput.Type;

export const AddListenerCertificatesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Certificates: Schema_optionalKey(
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
      Schema_Struct({
        Certificates: Schema_optionalKey(
          awsXmlList(Schema_Array(Certificate), "member", true),
        ),
        NextMarker: Schema_optionalKey(Schema_String),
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
    Schema_Struct({
      Names: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Marker: Schema_optionalKey(Schema_String),
      PageSize: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(400).annotate({
            expected: "a value less than or equal to 400",
          }),
        ),
      ),
      LoadBalancerType: Schema_optionalKey(LoadBalancerTypeEnum),
    }),
  ),
);

export type DescribeSSLPoliciesInput = typeof DescribeSSLPoliciesInput.Type;

export const SetIpAddressTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LoadBalancerArn: Schema_String,
    IpAddressType: IpAddressType,
  }),
);

export type SetIpAddressTypeInput = typeof SetIpAddressTypeInput.Type;

export const SetIpAddressTypeOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      IpAddressType: Schema_optionalKey(IpAddressType),
    }),
  ),
);

export type SetIpAddressTypeOutput = typeof SetIpAddressTypeOutput.Type;

export const SetSubnetsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LoadBalancerArn: Schema_String,
    Subnets: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    SubnetMappings: Schema_optionalKey(
      awsXmlList(Schema_Array(SubnetMapping), "member", true),
    ),
    IpAddressType: Schema_optionalKey(IpAddressType),
    EnablePrefixForIpv6SourceNat: Schema_optionalKey(
      EnablePrefixForIpv6SourceNatEnum,
    ),
  }),
);

export type SetSubnetsInput = typeof SetSubnetsInput.Type;

export const ModifyTargetGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetGroupArn: Schema_String,
    HealthCheckProtocol: Schema_optionalKey(ProtocolEnum),
    HealthCheckPort: Schema_optionalKey(Schema_String),
    HealthCheckPath: Schema_optionalKey(Path),
    HealthCheckEnabled: Schema_optionalKey(Schema_Boolean),
    HealthCheckIntervalSeconds: Schema_optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema_isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
    HealthCheckTimeoutSeconds: Schema_optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema_isLessThanOrEqualTo(120).annotate({
          expected: "a value less than or equal to 120",
        }),
      ),
    ),
    HealthyThresholdCount: Schema_optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    UnhealthyThresholdCount: Schema_optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    Matcher: Schema_optionalKey(Matcher),
  }),
);

export type ModifyTargetGroupInput = typeof ModifyTargetGroupInput.Type;

export const TargetGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TargetGroupArn: Schema_optionalKey(Schema_String),
      TargetGroupName: Schema_optionalKey(Schema_String),
      Protocol: Schema_optionalKey(ProtocolEnum),
      Port: Schema_optionalKey(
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
      VpcId: Schema_optionalKey(Schema_String),
      HealthCheckProtocol: Schema_optionalKey(ProtocolEnum),
      HealthCheckPort: Schema_optionalKey(Schema_String),
      HealthCheckEnabled: Schema_optionalKey(Schema_Boolean),
      HealthCheckIntervalSeconds: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
      HealthCheckTimeoutSeconds: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema_isLessThanOrEqualTo(120).annotate({
            expected: "a value less than or equal to 120",
          }),
        ),
      ),
      HealthyThresholdCount: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      UnhealthyThresholdCount: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      HealthCheckPath: Schema_optionalKey(Path),
      Matcher: Schema_optionalKey(Matcher),
      LoadBalancerArns: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      TargetType: Schema_optionalKey(TargetTypeEnum),
      ProtocolVersion: Schema_optionalKey(Schema_String),
      IpAddressType: Schema_optionalKey(TargetGroupIpAddressTypeEnum),
      TargetControlPort: Schema_optionalKey(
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
    }).annotate({ identifier: "TargetGroup" }),
  ),
);

export type TargetGroup = typeof TargetGroup.Type;

export const DescribeTrustStoresInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TrustStoreArns: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Names: Schema_optionalKey(
        awsXmlList(Schema_Array(TrustStoreName), "member", true),
      ),
      Marker: Schema_optionalKey(Schema_String),
      PageSize: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(400).annotate({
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
      Schema_Struct({
        Limits: Schema_optionalKey(
          awsXmlList(Schema_Array(Limit), "member", true),
        ),
        NextMarker: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type DescribeAccountLimitsOutput =
  typeof DescribeAccountLimitsOutput.Type;

export const ModifyCapacityReservationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LoadBalancerArn: Schema_String,
      MinimumLoadBalancerCapacity: Schema_optionalKey(
        MinimumLoadBalancerCapacity,
      ),
      ResetCapacityReservation: Schema_optionalKey(Schema_Boolean),
    }),
);

export type ModifyCapacityReservationInput =
  typeof ModifyCapacityReservationInput.Type;

export const DescribeTrustStoreAssociationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        TrustStoreAssociations: Schema_optionalKey(
          awsXmlList(Schema_Array(TrustStoreAssociation), "member", true),
        ),
        NextMarker: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeTrustStoreAssociationsOutput =
  typeof DescribeTrustStoreAssociationsOutput.Type;

export const GetResourcePolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Policy: Schema_optionalKey(Policy),
    }),
  ),
);

export type GetResourcePolicyOutput = typeof GetResourcePolicyOutput.Type;

export const RemoveTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArns: awsXmlList(Schema_Array(Schema_String), "member", true),
    TagKeys: awsXmlList(Schema_Array(TagKey), "member", true),
  }),
);

export type RemoveTagsInput = typeof RemoveTagsInput.Type;

export const SetRulePrioritiesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RulePriorities: awsXmlList(Schema_Array(RulePriorityPair), "member", true),
  }),
);

export type SetRulePrioritiesInput = typeof SetRulePrioritiesInput.Type;

export const SetSecurityGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LoadBalancerArn: Schema_String,
    SecurityGroups: awsXmlList(Schema_Array(Schema_String), "member", true),
    EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic: Schema_optionalKey(
      EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum,
    ),
  }),
);

export type SetSecurityGroupsInput = typeof SetSecurityGroupsInput.Type;

export const SetSecurityGroupsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SecurityGroupIds: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic: Schema_optionalKey(
        EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum,
      ),
    }),
  ),
);

export type SetSecurityGroupsOutput = typeof SetSecurityGroupsOutput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: Schema_optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const RevocationContent = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      S3Bucket: Schema_optionalKey(Schema_String),
      S3Key: Schema_optionalKey(Schema_String),
      S3ObjectVersion: Schema_optionalKey(Schema_String),
      RevocationType: Schema_optionalKey(RevocationType),
    }).annotate({ identifier: "RevocationContent" }),
  ),
);

export type RevocationContent = typeof RevocationContent.Type;

export const TrustStoreRevocation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TrustStoreArn: Schema_optionalKey(Schema_String),
      RevocationId: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      RevocationType: Schema_optionalKey(RevocationType),
      NumberOfRevokedEntries: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "TrustStoreRevocation" }),
  ),
);

export type TrustStoreRevocation = typeof TrustStoreRevocation.Type;

export const DescribeTrustStoreRevocation = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        TrustStoreArn: Schema_optionalKey(Schema_String),
        RevocationId: Schema_optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        RevocationType: Schema_optionalKey(RevocationType),
        NumberOfRevokedEntries: Schema_optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "DescribeTrustStoreRevocation" }),
    ),
);

export type DescribeTrustStoreRevocation =
  typeof DescribeTrustStoreRevocation.Type;

export const MutualAuthenticationAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Mode: Schema_optionalKey(Schema_String),
        TrustStoreArn: Schema_optionalKey(Schema_String),
        IgnoreClientCertificateExpiry: Schema_optionalKey(Schema_Boolean),
        TrustStoreAssociationStatus: Schema_optionalKey(
          TrustStoreAssociationStatusEnum,
        ),
        AdvertiseTrustStoreCaNames: Schema_optionalKey(
          AdvertiseTrustStoreCaNamesEnum,
        ),
      }).annotate({ identifier: "MutualAuthenticationAttributes" }),
    ),
);

export type MutualAuthenticationAttributes =
  typeof MutualAuthenticationAttributes.Type;

export const IpamPools = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Ipv4IpamPoolId: Schema_optionalKey(IpamPoolId),
    }).annotate({ identifier: "IpamPools" }),
  ),
);

export type IpamPools = typeof IpamPools.Type;

export const TrustStore = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Name: Schema_optionalKey(TrustStoreName),
      TrustStoreArn: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(TrustStoreStatus),
      NumberOfCaCertificates: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      TotalRevokedEntries: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "TrustStore" }),
  ),
);

export type TrustStore = typeof TrustStore.Type;

export const TargetDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String,
    Port: Schema_optionalKey(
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
    AvailabilityZone: Schema_optionalKey(Schema_String),
    QuicServerId: Schema_optionalKey(QuicServerId),
  }).annotate({ identifier: "TargetDescription" }),
);

export type TargetDescription = typeof TargetDescription.Type;

export const ListenerAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Key: Schema_optionalKey(ListenerAttributeKey),
      Value: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ListenerAttribute" }),
  ),
);

export type ListenerAttribute = typeof ListenerAttribute.Type;

export const LoadBalancerAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Key: Schema_optionalKey(LoadBalancerAttributeKey),
      Value: Schema_optionalKey(LoadBalancerAttributeValue),
    }).annotate({ identifier: "LoadBalancerAttribute" }),
  ),
);

export type LoadBalancerAttribute = typeof LoadBalancerAttribute.Type;

export const SslPolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SslProtocols: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Ciphers: Schema_optionalKey(
        awsXmlList(Schema_Array(Cipher), "member", true),
      ),
      Name: Schema_optionalKey(Schema_String),
      SupportedLoadBalancerTypes: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "SslPolicy" }),
  ),
);

export type SslPolicy = typeof SslPolicy.Type;

export const TargetGroupAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Key: Schema_optionalKey(TargetGroupAttributeKey),
      Value: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "TargetGroupAttribute" }),
  ),
);

export type TargetGroupAttribute = typeof TargetGroupAttribute.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ZoneName: Schema_optionalKey(Schema_String),
      SubnetId: Schema_optionalKey(Schema_String),
      OutpostId: Schema_optionalKey(Schema_String),
      LoadBalancerAddresses: Schema_optionalKey(
        awsXmlList(Schema_Array(LoadBalancerAddress), "member", true),
      ),
      SourceNatIpv6Prefixes: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "AvailabilityZone" }),
  ),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const AuthenticateOidcActionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Issuer: Schema_String,
      AuthorizationEndpoint: Schema_String,
      TokenEndpoint: Schema_String,
      UserInfoEndpoint: Schema_String,
      ClientId: Schema_String,
      ClientSecret: Schema_optionalKey(Schema_String),
      SessionCookieName: Schema_optionalKey(Schema_String),
      Scope: Schema_optionalKey(Schema_String),
      SessionTimeout: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      AuthenticationRequestExtraParams: Schema_optionalKey(
        awsXmlMap(
          AuthenticateOidcActionAuthenticationRequestExtraParams,
          "key",
          "value",
          false,
          true,
        ),
      ),
      OnUnauthenticatedRequest: Schema_optionalKey(
        AuthenticateOidcActionConditionalBehaviorEnum,
      ),
      UseExistingClientSecret: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "AuthenticateOidcActionConfig" }),
);

export type AuthenticateOidcActionConfig =
  typeof AuthenticateOidcActionConfig.Type;

export const AuthenticateCognitoActionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UserPoolArn: Schema_String,
      UserPoolClientId: Schema_String,
      UserPoolDomain: Schema_String,
      SessionCookieName: Schema_optionalKey(Schema_String),
      Scope: Schema_optionalKey(Schema_String),
      SessionTimeout: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      AuthenticationRequestExtraParams: Schema_optionalKey(
        awsXmlMap(
          AuthenticateCognitoActionAuthenticationRequestExtraParams,
          "key",
          "value",
          false,
          true,
        ),
      ),
      OnUnauthenticatedRequest: Schema_optionalKey(
        AuthenticateCognitoActionConditionalBehaviorEnum,
      ),
    }).annotate({ identifier: "AuthenticateCognitoActionConfig" }),
);

export type AuthenticateCognitoActionConfig =
  typeof AuthenticateCognitoActionConfig.Type;

export const RedirectActionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Protocol: Schema_optionalKey(RedirectActionProtocol),
    Port: Schema_optionalKey(Schema_String),
    Host: Schema_optionalKey(RedirectActionHost),
    Path: Schema_optionalKey(RedirectActionPath),
    Query: Schema_optionalKey(RedirectActionQuery),
    StatusCode: RedirectActionStatusCodeEnum,
  }).annotate({ identifier: "RedirectActionConfig" }),
);

export type RedirectActionConfig = typeof RedirectActionConfig.Type;

export const FixedResponseActionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageBody: Schema_optionalKey(FixedResponseActionMessage),
    StatusCode: FixedResponseActionStatusCode,
    ContentType: Schema_optionalKey(FixedResponseActionContentType),
  }).annotate({ identifier: "FixedResponseActionConfig" }),
);

export type FixedResponseActionConfig = typeof FixedResponseActionConfig.Type;

export const ForwardActionConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TargetGroups: Schema_optionalKey(
        awsXmlList(Schema_Array(TargetGroupTuple), "member", true),
      ),
      TargetGroupStickinessConfig: Schema_optionalKey(
        TargetGroupStickinessConfig,
      ),
    }).annotate({ identifier: "ForwardActionConfig" }),
  ),
);

export type ForwardActionConfig = typeof ForwardActionConfig.Type;

export const LoadBalancerState = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Code: Schema_optionalKey(LoadBalancerStateEnum),
      Reason: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "LoadBalancerState" }),
  ),
);

export type LoadBalancerState = typeof LoadBalancerState.Type;

export const QueryStringConditionConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Values: Schema_optionalKey(
        awsXmlList(Schema_Array(QueryStringKeyValuePair), "member", true),
      ),
    }).annotate({ identifier: "QueryStringConditionConfig" }),
  ),
);

export type QueryStringConditionConfig = typeof QueryStringConditionConfig.Type;

export const SourceIpConditionConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Values: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      IpAddressType: Schema_optionalKey(SourceIpAddressTypeEnum),
    }).annotate({ identifier: "SourceIpConditionConfig" }),
  ),
);

export type SourceIpConditionConfig = typeof SourceIpConditionConfig.Type;

export const HostHeaderRewriteConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Rewrites: Schema_optionalKey(
        awsXmlList(Schema_Array(RewriteConfig), "member", true),
      ),
    }).annotate({ identifier: "HostHeaderRewriteConfig" }),
  ),
);

export type HostHeaderRewriteConfig = typeof HostHeaderRewriteConfig.Type;

export const UrlRewriteConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Rewrites: Schema_optionalKey(
        awsXmlList(Schema_Array(RewriteConfig), "member", true),
      ),
    }).annotate({ identifier: "UrlRewriteConfig" }),
  ),
);

export type UrlRewriteConfig = typeof UrlRewriteConfig.Type;

export const CapacityReservationStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Code: Schema_optionalKey(CapacityReservationStateEnum),
      Reason: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "CapacityReservationStatus" }),
  ),
);

export type CapacityReservationStatus = typeof CapacityReservationStatus.Type;

export const TargetHealth = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      State: Schema_optionalKey(TargetHealthStateEnum),
      Reason: Schema_optionalKey(TargetHealthReasonEnum),
      Description: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "TargetHealth" }),
  ),
);

export type TargetHealth = typeof TargetHealth.Type;

export const AnomalyDetection = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Result: Schema_optionalKey(AnomalyResultEnum),
      MitigationInEffect: Schema_optionalKey(MitigationInEffectEnum),
    }).annotate({ identifier: "AnomalyDetection" }),
  ),
);

export type AnomalyDetection = typeof AnomalyDetection.Type;

export const AdministrativeOverride = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      State: Schema_optionalKey(TargetAdministrativeOverrideStateEnum),
      Reason: Schema_optionalKey(TargetAdministrativeOverrideReasonEnum),
      Description: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "AdministrativeOverride" }),
  ),
);

export type AdministrativeOverride = typeof AdministrativeOverride.Type;

export const JwtValidationActionAdditionalClaim =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Format: JwtValidationActionAdditionalClaimFormatEnum,
      Name: Schema_String,
      Values: awsXmlList(Schema_Array(Schema_String), "member", true),
    }).annotate({ identifier: "JwtValidationActionAdditionalClaim" }),
  );

export type JwtValidationActionAdditionalClaim =
  typeof JwtValidationActionAdditionalClaim.Type;

export const CreateTargetGroupOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TargetGroups: Schema_optionalKey(
        awsXmlList(Schema_Array(TargetGroup), "member", true),
      ),
    }),
  ),
);

export type CreateTargetGroupOutput = typeof CreateTargetGroupOutput.Type;

export const DescribeTargetGroupsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TargetGroups: Schema_optionalKey(
        awsXmlList(Schema_Array(TargetGroup), "member", true),
      ),
      NextMarker: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type DescribeTargetGroupsOutput = typeof DescribeTargetGroupsOutput.Type;

export const ModifyTargetGroupOutput = CreateTargetGroupOutput;

export type ModifyTargetGroupOutput = typeof ModifyTargetGroupOutput.Type;

export const AddTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArns: awsXmlList(Schema_Array(Schema_String), "member", true),
    Tags: awsXmlList(
      Schema_Array(Tag).check(Schema_isMinLength(1)),
      "member",
      true,
    ),
  }),
);

export type AddTagsInput = typeof AddTagsInput.Type;

export const CreateTargetGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Protocol: Schema_optionalKey(ProtocolEnum),
    ProtocolVersion: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(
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
    VpcId: Schema_optionalKey(Schema_String),
    HealthCheckProtocol: Schema_optionalKey(ProtocolEnum),
    HealthCheckPort: Schema_optionalKey(Schema_String),
    HealthCheckEnabled: Schema_optionalKey(Schema_Boolean),
    HealthCheckPath: Schema_optionalKey(Path),
    HealthCheckIntervalSeconds: Schema_optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema_isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
    HealthCheckTimeoutSeconds: Schema_optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema_isLessThanOrEqualTo(120).annotate({
          expected: "a value less than or equal to 120",
        }),
      ),
    ),
    HealthyThresholdCount: Schema_optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    UnhealthyThresholdCount: Schema_optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    Matcher: Schema_optionalKey(Matcher),
    TargetType: Schema_optionalKey(TargetTypeEnum),
    Tags: Schema_optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(Schema_isMinLength(1)),
        "member",
        true,
      ),
    ),
    IpAddressType: Schema_optionalKey(TargetGroupIpAddressTypeEnum),
    TargetControlPort: Schema_optionalKey(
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
  }),
);

export type CreateTargetGroupInput = typeof CreateTargetGroupInput.Type;

export const CreateTrustStoreInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: TrustStoreName,
    CaCertificatesBundleS3Bucket: Schema_String,
    CaCertificatesBundleS3Key: Schema_String,
    CaCertificatesBundleS3ObjectVersion: Schema_optionalKey(Schema_String),
    Tags: Schema_optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(Schema_isMinLength(1)),
        "member",
        true,
      ),
    ),
  }),
);

export type CreateTrustStoreInput = typeof CreateTrustStoreInput.Type;

export const TagDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ResourceArn: Schema_optionalKey(Schema_String),
      Tags: Schema_optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(Schema_isMinLength(0)),
          "member",
          true,
        ),
      ),
    }).annotate({ identifier: "TagDescription" }),
  ),
);

export type TagDescription = typeof TagDescription.Type;

export const AddTrustStoreRevocationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrustStoreArn: Schema_String,
      RevocationContents: Schema_optionalKey(
        awsXmlList(Schema_Array(RevocationContent), "member", true),
      ),
    }),
);

export type AddTrustStoreRevocationsInput =
  typeof AddTrustStoreRevocationsInput.Type;

export const AddTrustStoreRevocationsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        TrustStoreRevocations: Schema_optionalKey(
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
      Schema_Struct({
        TrustStoreRevocations: Schema_optionalKey(
          awsXmlList(
            Schema_Array(DescribeTrustStoreRevocation),
            "member",
            true,
          ),
        ),
        NextMarker: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type DescribeTrustStoreRevocationsOutput =
  typeof DescribeTrustStoreRevocationsOutput.Type;

export const CreateLoadBalancerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Subnets: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    SubnetMappings: Schema_optionalKey(
      awsXmlList(Schema_Array(SubnetMapping), "member", true),
    ),
    SecurityGroups: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    Scheme: Schema_optionalKey(LoadBalancerSchemeEnum),
    Tags: Schema_optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(Schema_isMinLength(1)),
        "member",
        true,
      ),
    ),
    Type: Schema_optionalKey(LoadBalancerTypeEnum),
    IpAddressType: Schema_optionalKey(IpAddressType),
    CustomerOwnedIpv4Pool: Schema_optionalKey(CustomerOwnedIpv4Pool),
    EnablePrefixForIpv6SourceNat: Schema_optionalKey(
      EnablePrefixForIpv6SourceNatEnum,
    ),
    IpamPools: Schema_optionalKey(IpamPools),
  }),
);

export type CreateLoadBalancerInput = typeof CreateLoadBalancerInput.Type;

export const ModifyIpPoolsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LoadBalancerArn: Schema_String,
    IpamPools: Schema_optionalKey(IpamPools),
    RemoveIpamPools: Schema_optionalKey(
      awsXmlList(Schema_Array(RemoveIpamPoolEnum), "member", true),
    ),
  }),
);

export type ModifyIpPoolsInput = typeof ModifyIpPoolsInput.Type;

export const ModifyIpPoolsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      IpamPools: Schema_optionalKey(IpamPools),
    }),
  ),
);

export type ModifyIpPoolsOutput = typeof ModifyIpPoolsOutput.Type;

export const CreateTrustStoreOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TrustStores: Schema_optionalKey(
        awsXmlList(Schema_Array(TrustStore), "member", true),
      ),
    }),
  ),
);

export type CreateTrustStoreOutput = typeof CreateTrustStoreOutput.Type;

export const DescribeTrustStoresOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TrustStores: Schema_optionalKey(
        awsXmlList(Schema_Array(TrustStore), "member", true),
      ),
      NextMarker: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type DescribeTrustStoresOutput = typeof DescribeTrustStoresOutput.Type;

export const ModifyTrustStoreOutput = CreateTrustStoreOutput;

export type ModifyTrustStoreOutput = typeof ModifyTrustStoreOutput.Type;

export const DeregisterTargetsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetGroupArn: Schema_String,
    Targets: awsXmlList(Schema_Array(TargetDescription), "member", true),
  }),
);

export type DeregisterTargetsInput = typeof DeregisterTargetsInput.Type;

export const DescribeTargetHealthInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetGroupArn: Schema_String,
    Targets: Schema_optionalKey(
      awsXmlList(Schema_Array(TargetDescription), "member", true),
    ),
    Include: Schema_optionalKey(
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
      Schema_Struct({
        Attributes: Schema_optionalKey(
          awsXmlList(Schema_Array(ListenerAttribute), "member", true),
        ),
      }),
    ),
  );

export type DescribeListenerAttributesOutput =
  typeof DescribeListenerAttributesOutput.Type;

export const ModifyListenerAttributesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
      Schema_Struct({
        Attributes: Schema_optionalKey(
          awsXmlList(Schema_Array(LoadBalancerAttribute), "member", true),
        ),
      }),
    ),
  );

export type DescribeLoadBalancerAttributesOutput =
  typeof DescribeLoadBalancerAttributesOutput.Type;

export const ModifyLoadBalancerAttributesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LoadBalancerArn: Schema_String,
      Attributes: awsXmlList(
        Schema_Array(LoadBalancerAttribute).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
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
    Schema_Struct({
      SslPolicies: Schema_optionalKey(
        awsXmlList(Schema_Array(SslPolicy), "member", true),
      ),
      NextMarker: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type DescribeSSLPoliciesOutput = typeof DescribeSSLPoliciesOutput.Type;

export const DescribeTargetGroupAttributesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        Attributes: Schema_optionalKey(
          awsXmlList(Schema_Array(TargetGroupAttribute), "member", true),
        ),
      }),
    ),
  );

export type DescribeTargetGroupAttributesOutput =
  typeof DescribeTargetGroupAttributesOutput.Type;

export const ModifyTargetGroupAttributesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
      AvailabilityZones: Schema_optionalKey(
        awsXmlList(Schema_Array(AvailabilityZone), "member", true),
      ),
      IpAddressType: Schema_optionalKey(IpAddressType),
      EnablePrefixForIpv6SourceNat: Schema_optionalKey(
        EnablePrefixForIpv6SourceNatEnum,
      ),
    }),
  ),
);

export type SetSubnetsOutput = typeof SetSubnetsOutput.Type;

export const LoadBalancer = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      LoadBalancerArn: Schema_optionalKey(Schema_String),
      DNSName: Schema_optionalKey(Schema_String),
      CanonicalHostedZoneId: Schema_optionalKey(Schema_String),
      CreatedTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      LoadBalancerName: Schema_optionalKey(Schema_String),
      Scheme: Schema_optionalKey(LoadBalancerSchemeEnum),
      VpcId: Schema_optionalKey(Schema_String),
      State: Schema_optionalKey(LoadBalancerState),
      Type: Schema_optionalKey(LoadBalancerTypeEnum),
      AvailabilityZones: Schema_optionalKey(
        awsXmlList(Schema_Array(AvailabilityZone), "member", true),
      ),
      SecurityGroups: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      IpAddressType: Schema_optionalKey(IpAddressType),
      CustomerOwnedIpv4Pool: Schema_optionalKey(CustomerOwnedIpv4Pool),
      EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic:
        Schema_optionalKey(Schema_String),
      EnablePrefixForIpv6SourceNat: Schema_optionalKey(
        EnablePrefixForIpv6SourceNatEnum,
      ),
      IpamPools: Schema_optionalKey(IpamPools),
    }).annotate({ identifier: "LoadBalancer" }),
  ),
);

export type LoadBalancer = typeof LoadBalancer.Type;

export const RuleCondition = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Field: Schema_optionalKey(ConditionFieldName),
      Values: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      HostHeaderConfig: Schema_optionalKey(HostHeaderConditionConfig),
      PathPatternConfig: Schema_optionalKey(PathPatternConditionConfig),
      HttpHeaderConfig: Schema_optionalKey(HttpHeaderConditionConfig),
      QueryStringConfig: Schema_optionalKey(QueryStringConditionConfig),
      HttpRequestMethodConfig: Schema_optionalKey(
        HttpRequestMethodConditionConfig,
      ),
      SourceIpConfig: Schema_optionalKey(SourceIpConditionConfig),
      RegexValues: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "RuleCondition" }),
  ),
);

export type RuleCondition = typeof RuleCondition.Type;

export const RuleTransform = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: TransformTypeEnum,
    HostHeaderRewriteConfig: Schema_optionalKey(HostHeaderRewriteConfig),
    UrlRewriteConfig: Schema_optionalKey(UrlRewriteConfig),
  }).annotate({ identifier: "RuleTransform" }),
);

export type RuleTransform = typeof RuleTransform.Type;

export const ZonalCapacityReservationState = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        State: Schema_optionalKey(CapacityReservationStatus),
        AvailabilityZone: Schema_optionalKey(Schema_String),
        EffectiveCapacityUnits: Schema_optionalKey(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "ZonalCapacityReservationState" }),
    ),
);

export type ZonalCapacityReservationState =
  typeof ZonalCapacityReservationState.Type;

export const TargetHealthDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Target: Schema_optionalKey(TargetDescription),
      HealthCheckPort: Schema_optionalKey(Schema_String),
      TargetHealth: Schema_optionalKey(TargetHealth),
      AnomalyDetection: Schema_optionalKey(AnomalyDetection),
      AdministrativeOverride: Schema_optionalKey(AdministrativeOverride),
    }).annotate({ identifier: "TargetHealthDescription" }),
  ),
);

export type TargetHealthDescription = typeof TargetHealthDescription.Type;

export const JwtValidationActionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JwksEndpoint: Schema_String,
    Issuer: Schema_String,
    AdditionalClaims: Schema_optionalKey(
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
    Schema_Struct({
      TagDescriptions: Schema_optionalKey(
        awsXmlList(Schema_Array(TagDescription), "member", true),
      ),
    }),
  ),
);

export type DescribeTagsOutput = typeof DescribeTagsOutput.Type;

export const CreateLoadBalancerOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      LoadBalancers: Schema_optionalKey(
        awsXmlList(Schema_Array(LoadBalancer), "member", true),
      ),
    }),
  ),
);

export type CreateLoadBalancerOutput = typeof CreateLoadBalancerOutput.Type;

export const DescribeLoadBalancersOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        LoadBalancers: Schema_optionalKey(
          awsXmlList(Schema_Array(LoadBalancer), "member", true),
        ),
        NextMarker: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type DescribeLoadBalancersOutput =
  typeof DescribeLoadBalancersOutput.Type;

export const DescribeCapacityReservationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        LastModifiedTime: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        DecreaseRequestsRemaining: Schema_optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        MinimumLoadBalancerCapacity: Schema_optionalKey(
          MinimumLoadBalancerCapacity,
        ),
        CapacityReservationState: Schema_optionalKey(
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
    Schema_Struct({
      TargetHealthDescriptions: Schema_optionalKey(
        awsXmlList(Schema_Array(TargetHealthDescription), "member", true),
      ),
    }),
  ),
);

export type DescribeTargetHealthOutput = typeof DescribeTargetHealthOutput.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: ActionTypeEnum,
    TargetGroupArn: Schema_optionalKey(Schema_String),
    AuthenticateOidcConfig: Schema_optionalKey(AuthenticateOidcActionConfig),
    AuthenticateCognitoConfig: Schema_optionalKey(
      AuthenticateCognitoActionConfig,
    ),
    Order: Schema_optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(50000).annotate({
          expected: "a value less than or equal to 50000",
        }),
      ),
    ),
    RedirectConfig: Schema_optionalKey(RedirectActionConfig),
    FixedResponseConfig: Schema_optionalKey(FixedResponseActionConfig),
    ForwardConfig: Schema_optionalKey(ForwardActionConfig),
    JwtValidationConfig: Schema_optionalKey(JwtValidationActionConfig),
  }).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const CreateListenerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LoadBalancerArn: Schema_String,
    Protocol: Schema_optionalKey(ProtocolEnum),
    Port: Schema_optionalKey(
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
    SslPolicy: Schema_optionalKey(Schema_String),
    Certificates: Schema_optionalKey(
      awsXmlList(Schema_Array(Certificate), "member", true),
    ),
    DefaultActions: awsXmlList(Schema_Array(Action), "member", true),
    AlpnPolicy: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    Tags: Schema_optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(Schema_isMinLength(1)),
        "member",
        true,
      ),
    ),
    MutualAuthentication: Schema_optionalKey(MutualAuthenticationAttributes),
  }),
);

export type CreateListenerInput = typeof CreateListenerInput.Type;

export const CreateRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ListenerArn: Schema_String,
    Conditions: awsXmlList(Schema_Array(RuleCondition), "member", true),
    Priority: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(50000).annotate({
        expected: "a value less than or equal to 50000",
      }),
    ),
    Actions: awsXmlList(Schema_Array(Action), "member", true),
    Tags: Schema_optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(Schema_isMinLength(1)),
        "member",
        true,
      ),
    ),
    Transforms: Schema_optionalKey(
      awsXmlList(Schema_Array(RuleTransform), "member", true),
    ),
  }),
);

export type CreateRuleInput = typeof CreateRuleInput.Type;

export const ModifyListenerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ListenerArn: Schema_String,
    Port: Schema_optionalKey(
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
    Protocol: Schema_optionalKey(ProtocolEnum),
    SslPolicy: Schema_optionalKey(Schema_String),
    Certificates: Schema_optionalKey(
      awsXmlList(Schema_Array(Certificate), "member", true),
    ),
    DefaultActions: Schema_optionalKey(
      awsXmlList(Schema_Array(Action), "member", true),
    ),
    AlpnPolicy: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    MutualAuthentication: Schema_optionalKey(MutualAuthenticationAttributes),
  }),
);

export type ModifyListenerInput = typeof ModifyListenerInput.Type;

export const ModifyRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleArn: Schema_String,
    Conditions: Schema_optionalKey(
      awsXmlList(Schema_Array(RuleCondition), "member", true),
    ),
    Actions: Schema_optionalKey(
      awsXmlList(Schema_Array(Action), "member", true),
    ),
    Transforms: Schema_optionalKey(
      awsXmlList(Schema_Array(RuleTransform), "member", true),
    ),
    ResetTransforms: Schema_optionalKey(Schema_Boolean),
  }),
);

export type ModifyRuleInput = typeof ModifyRuleInput.Type;

export const Listener = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ListenerArn: Schema_optionalKey(Schema_String),
      LoadBalancerArn: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(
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
      Protocol: Schema_optionalKey(ProtocolEnum),
      Certificates: Schema_optionalKey(
        awsXmlList(Schema_Array(Certificate), "member", true),
      ),
      SslPolicy: Schema_optionalKey(Schema_String),
      DefaultActions: Schema_optionalKey(
        awsXmlList(Schema_Array(Action), "member", true),
      ),
      AlpnPolicy: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      MutualAuthentication: Schema_optionalKey(MutualAuthenticationAttributes),
    }).annotate({ identifier: "Listener" }),
  ),
);

export type Listener = typeof Listener.Type;

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      RuleArn: Schema_optionalKey(Schema_String),
      Priority: Schema_optionalKey(Schema_String),
      Conditions: Schema_optionalKey(
        awsXmlList(Schema_Array(RuleCondition), "member", true),
      ),
      Actions: Schema_optionalKey(
        awsXmlList(Schema_Array(Action), "member", true),
      ),
      IsDefault: Schema_optionalKey(Schema_Boolean),
      Transforms: Schema_optionalKey(
        awsXmlList(Schema_Array(RuleTransform), "member", true),
      ),
    }).annotate({ identifier: "Rule" }),
  ),
);

export type Rule = typeof Rule.Type;

export const CreateListenerOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Listeners: Schema_optionalKey(
        awsXmlList(Schema_Array(Listener), "member", true),
      ),
    }),
  ),
);

export type CreateListenerOutput = typeof CreateListenerOutput.Type;

export const DescribeListenersOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Listeners: Schema_optionalKey(
        awsXmlList(Schema_Array(Listener), "member", true),
      ),
      NextMarker: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type DescribeListenersOutput = typeof DescribeListenersOutput.Type;

export const ModifyListenerOutput = CreateListenerOutput;

export type ModifyListenerOutput = typeof ModifyListenerOutput.Type;

export const CreateRuleOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Rules: Schema_optionalKey(awsXmlList(Schema_Array(Rule), "member", true)),
    }),
  ),
);

export type CreateRuleOutput = typeof CreateRuleOutput.Type;

export const DescribeRulesOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Rules: Schema_optionalKey(awsXmlList(Schema_Array(Rule), "member", true)),
      NextMarker: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type DescribeRulesOutput = typeof DescribeRulesOutput.Type;

export const ModifyRuleOutput = CreateRuleOutput;

export type ModifyRuleOutput = typeof ModifyRuleOutput.Type;

export const SetRulePrioritiesOutput = CreateRuleOutput;

export type SetRulePrioritiesOutput = typeof SetRulePrioritiesOutput.Type;

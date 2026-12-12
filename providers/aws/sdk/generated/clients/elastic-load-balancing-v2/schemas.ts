// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(ipv4pool-coip-)[a-zA-Z0-9]+$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([a-zA-Z0-9]+-)*[a-zA-Z0-9]+$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(ipam-pool-)[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9._]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(HTTPS?|#\\{protocol\\})$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(2|4|5)\\d\\d$", "u")),
);

export const CertificateNotFoundException = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Message: Schema.optionalKey(Schema.String),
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

export const AddTagsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
);

export type AddTagsOutput = typeof AddTagsOutput.Type;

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
  Schema.Struct({
    ListenerArn: Schema.String,
  }),
);

export type DeleteListenerInput = typeof DeleteListenerInput.Type;

export const DeleteListenerOutput = AddTagsOutput;

export type DeleteListenerOutput = typeof DeleteListenerOutput.Type;

export const DeleteLoadBalancerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LoadBalancerArn: Schema.String,
  }),
);

export type DeleteLoadBalancerInput = typeof DeleteLoadBalancerInput.Type;

export const DeleteLoadBalancerOutput = AddTagsOutput;

export type DeleteLoadBalancerOutput = typeof DeleteLoadBalancerOutput.Type;

export const DeleteRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RuleArn: Schema.String,
  }),
);

export type DeleteRuleInput = typeof DeleteRuleInput.Type;

export const DeleteRuleOutput = AddTagsOutput;

export type DeleteRuleOutput = typeof DeleteRuleOutput.Type;

export const DeleteSharedTrustStoreAssociationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TrustStoreArn: Schema.String,
      ResourceArn: Schema.String,
    }),
  );

export type DeleteSharedTrustStoreAssociationInput =
  typeof DeleteSharedTrustStoreAssociationInput.Type;

export const DeleteSharedTrustStoreAssociationOutput = AddTagsOutput;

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
  Schema.Struct({
    TargetGroupArn: Schema.String,
  }),
);

export type DeleteTargetGroupInput = typeof DeleteTargetGroupInput.Type;

export const DeleteTargetGroupOutput = AddTagsOutput;

export type DeleteTargetGroupOutput = typeof DeleteTargetGroupOutput.Type;

export const DeleteTrustStoreInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TrustStoreArn: Schema.String,
  }),
);

export type DeleteTrustStoreInput = typeof DeleteTrustStoreInput.Type;

export const DeleteTrustStoreOutput = AddTagsOutput;

export type DeleteTrustStoreOutput = typeof DeleteTrustStoreOutput.Type;

export const TrustStoreInUseException = CertificateNotFoundException;

export type TrustStoreInUseException = typeof TrustStoreInUseException.Type;

export const DeregisterTargetsOutput = AddTagsOutput;

export type DeregisterTargetsOutput = typeof DeregisterTargetsOutput.Type;

export const InvalidTargetException = CertificateNotFoundException;

export type InvalidTargetException = typeof InvalidTargetException.Type;

export const DescribeAccountLimitsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      PageSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(400).annotate({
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
    Schema.Struct({
      ListenerArn: Schema.String,
      Marker: Schema.optionalKey(Schema.String),
      PageSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(400).annotate({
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
    Schema.Struct({
      LoadBalancerArn: Schema.optionalKey(Schema.String),
      ListenerArns: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      Marker: Schema.optionalKey(Schema.String),
      PageSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(400).annotate({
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
    Schema.Struct({
      LoadBalancerArns: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      Names: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      Marker: Schema.optionalKey(Schema.String),
      PageSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(400).annotate({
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
    Schema.Struct({
      ListenerArn: Schema.optionalKey(Schema.String),
      RuleArns: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      Marker: Schema.optionalKey(Schema.String),
      PageSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(400).annotate({
            expected: "a value less than or equal to 400",
          }),
        ),
      ),
    }),
  ),
);

export type DescribeRulesInput = typeof DescribeRulesInput.Type;

export const DescribeTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArns: awsXmlList(Schema.Array(Schema.String), "member", true),
  }),
);

export type DescribeTagsInput = typeof DescribeTagsInput.Type;

export const DescribeTargetGroupAttributesInput = DeleteTargetGroupInput;

export type DescribeTargetGroupAttributesInput =
  typeof DescribeTargetGroupAttributesInput.Type;

export const DescribeTargetGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      LoadBalancerArn: Schema.optionalKey(Schema.String),
      TargetGroupArns: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      Names: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      Marker: Schema.optionalKey(Schema.String),
      PageSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(400).annotate({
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
    Schema.Struct({
      TrustStoreArn: Schema.String,
      Marker: Schema.optionalKey(Schema.String),
      PageSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(400).annotate({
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
    Schema.Struct({
      TrustStoreArn: Schema.String,
      RevocationIds: Schema.optionalKey(
        awsXmlList(
          Schema.Array(
            Schema.Number.check(
              Schema.isFinite().annotate({ expected: "a finite number" }),
            ),
          ),
          "member",
          true,
        ),
      ),
      Marker: Schema.optionalKey(Schema.String),
      PageSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(400).annotate({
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
  Schema.Struct({
    ResourceArn: Schema.String,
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
      Schema.Struct({
        Location: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type GetTrustStoreCaCertificatesBundleOutput =
  typeof GetTrustStoreCaCertificatesBundleOutput.Type;

export const GetTrustStoreRevocationContentInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TrustStoreArn: Schema.String,
      RevocationId: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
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
  Schema.Struct({
    TrustStoreArn: Schema.String,
    CaCertificatesBundleS3Bucket: Schema.String,
    CaCertificatesBundleS3Key: Schema.String,
    CaCertificatesBundleS3ObjectVersion: Schema.optionalKey(Schema.String),
  }),
);

export type ModifyTrustStoreInput = typeof ModifyTrustStoreInput.Type;

export const RegisterTargetsOutput = AddTagsOutput;

export type RegisterTargetsOutput = typeof RegisterTargetsOutput.Type;

export const RemoveListenerCertificatesOutput = AddTagsOutput;

export type RemoveListenerCertificatesOutput =
  typeof RemoveListenerCertificatesOutput.Type;

export const RemoveTagsOutput = AddTagsOutput;

export type RemoveTagsOutput = typeof RemoveTagsOutput.Type;

export const RemoveTrustStoreRevocationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TrustStoreArn: Schema.String,
      RevocationIds: awsXmlList(
        Schema.Array(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        "member",
        true,
      ),
    }),
  );

export type RemoveTrustStoreRevocationsInput =
  typeof RemoveTrustStoreRevocationsInput.Type;

export const RemoveTrustStoreRevocationsOutput = AddTagsOutput;

export type RemoveTrustStoreRevocationsOutput =
  typeof RemoveTrustStoreRevocationsOutput.Type;

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CertificateArn: Schema.optionalKey(Schema.String),
      IsDefault: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "Certificate" }),
  ),
);

export type Certificate = typeof Certificate.Type;

export const ProtocolEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("HTTP"),
    Schema.Literal("HTTPS"),
    Schema.Literal("TCP"),
    Schema.Literal("TLS"),
    Schema.Literal("UDP"),
    Schema.Literal("TCP_UDP"),
    Schema.Literal("GENEVE"),
    Schema.Literal("QUIC"),
    Schema.Literal("TCP_QUIC"),
  ]).annotate({ identifier: "ProtocolEnum" }),
);

export type ProtocolEnum = typeof ProtocolEnum.Type;

export const SubnetMapping = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SubnetId: Schema.optionalKey(Schema.String),
      AllocationId: Schema.optionalKey(Schema.String),
      PrivateIPv4Address: Schema.optionalKey(Schema.String),
      IPv6Address: Schema.optionalKey(Schema.String),
      SourceNatIpv6Prefix: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "SubnetMapping" }),
  ),
);

export type SubnetMapping = typeof SubnetMapping.Type;

export const LoadBalancerSchemeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("internet-facing"),
    Schema.Literal("internal"),
  ]).annotate({ identifier: "LoadBalancerSchemeEnum" }),
);

export type LoadBalancerSchemeEnum = typeof LoadBalancerSchemeEnum.Type;

export const LoadBalancerTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("application"),
    Schema.Literal("network"),
    Schema.Literal("gateway"),
  ]).annotate({ identifier: "LoadBalancerTypeEnum" }),
);

export type LoadBalancerTypeEnum = typeof LoadBalancerTypeEnum.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ipv4"),
    Schema.Literal("dualstack"),
    Schema.Literal("dualstack-without-public-ipv4"),
  ]).annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType = typeof IpAddressType.Type;

export const CustomerOwnedIpv4Pool = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern.annotate({ identifier: "CustomerOwnedIpv4Pool" }),
  ),
);

export type CustomerOwnedIpv4Pool = typeof CustomerOwnedIpv4Pool.Type;

export const EnablePrefixForIpv6SourceNatEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([Schema.Literal("on"), Schema.Literal("off")]).annotate({
      identifier: "EnablePrefixForIpv6SourceNatEnum",
    }),
  );

export type EnablePrefixForIpv6SourceNatEnum =
  typeof EnablePrefixForIpv6SourceNatEnum.Type;

export const Path = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "Path",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type Path = typeof Path.Type;

export const Matcher = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      HttpCode: Schema.optionalKey(Schema.String),
      GrpcCode: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Matcher" }),
  ),
);

export type Matcher = typeof Matcher.Type;

export const TargetTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("instance"),
    Schema.Literal("ip"),
    Schema.Literal("lambda"),
    Schema.Literal("alb"),
  ]).annotate({ identifier: "TargetTypeEnum" }),
);

export type TargetTypeEnum = typeof TargetTypeEnum.Type;

export const TargetGroupIpAddressTypeEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([Schema.Literal("ipv4"), Schema.Literal("ipv6")]).annotate({
      identifier: "TargetGroupIpAddressTypeEnum",
    }),
);

export type TargetGroupIpAddressTypeEnum =
  typeof TargetGroupIpAddressTypeEnum.Type;

export const TrustStoreName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
    schemaPattern_2.annotate({ identifier: "TrustStoreName" }),
  ),
);

export type TrustStoreName = typeof TrustStoreName.Type;

export const Limit = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String),
      Max: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Limit" }),
  ),
);

export type Limit = typeof Limit.Type;

export const MinimumLoadBalancerCapacity = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        CapacityUnits: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }).annotate({ identifier: "MinimumLoadBalancerCapacity" }),
    ),
);

export type MinimumLoadBalancerCapacity =
  typeof MinimumLoadBalancerCapacity.Type;

export const DescribeTargetHealthInputIncludeEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("AnomalyDetection"),
      Schema.Literal("All"),
    ]).annotate({ identifier: "DescribeTargetHealthInputIncludeEnum" }),
  );

export type DescribeTargetHealthInputIncludeEnum =
  typeof DescribeTargetHealthInputIncludeEnum.Type;

export const TrustStoreAssociation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ResourceArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "TrustStoreAssociation" }),
  ),
);

export type TrustStoreAssociation = typeof TrustStoreAssociation.Type;

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "Policy",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type Policy = typeof Policy.Type;

export const RemoveIpamPoolEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("ipv4").annotate({ identifier: "RemoveIpamPoolEnum" }),
);

export type RemoveIpamPoolEnum = typeof RemoveIpamPoolEnum.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_3.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const RulePriorityPair = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      RuleArn: Schema.optionalKey(Schema.String),
      Priority: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50000).annotate({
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
    Schema.Union([Schema.Literal("on"), Schema.Literal("off")]).annotate({
      identifier: "EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum",
    }),
  );

export type EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum =
  typeof EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_3.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const RevocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("CRL").annotate({ identifier: "RevocationType" }),
);

export type RevocationType = typeof RevocationType.Type;

export const ActionTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("forward"),
    Schema.Literal("authenticate-oidc"),
    Schema.Literal("authenticate-cognito"),
    Schema.Literal("redirect"),
    Schema.Literal("fixed-response"),
    Schema.Literal("jwt-validation"),
  ]).annotate({ identifier: "ActionTypeEnum" }),
);

export type ActionTypeEnum = typeof ActionTypeEnum.Type;

export const TrustStoreAssociationStatusEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("active"),
      Schema.Literal("removed"),
    ]).annotate({ identifier: "TrustStoreAssociationStatusEnum" }),
);

export type TrustStoreAssociationStatusEnum =
  typeof TrustStoreAssociationStatusEnum.Type;

export const AdvertiseTrustStoreCaNamesEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([Schema.Literal("on"), Schema.Literal("off")]).annotate({
      identifier: "AdvertiseTrustStoreCaNamesEnum",
    }),
);

export type AdvertiseTrustStoreCaNamesEnum =
  typeof AdvertiseTrustStoreCaNamesEnum.Type;

export const IpamPoolId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
    schemaPattern_4.annotate({ identifier: "IpamPoolId" }),
  ),
);

export type IpamPoolId = typeof IpamPoolId.Type;

export const ConditionFieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "ConditionFieldName",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type ConditionFieldName = typeof ConditionFieldName.Type;

export const HostHeaderConditionConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Values: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      RegexValues: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
    }).annotate({ identifier: "HostHeaderConditionConfig" }),
  ),
);

export type HostHeaderConditionConfig = typeof HostHeaderConditionConfig.Type;

export const PathPatternConditionConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Values: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      RegexValues: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
    }).annotate({ identifier: "PathPatternConditionConfig" }),
  ),
);

export type PathPatternConditionConfig = typeof PathPatternConditionConfig.Type;

export const HttpHeaderConditionConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      HttpHeaderName: Schema.optionalKey(Schema.String),
      Values: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      RegexValues: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
    }).annotate({ identifier: "HttpHeaderConditionConfig" }),
  ),
);

export type HttpHeaderConditionConfig = typeof HttpHeaderConditionConfig.Type;

export const HttpRequestMethodConditionConfig =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Values: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "member", true),
        ),
      }).annotate({ identifier: "HttpRequestMethodConditionConfig" }),
    ),
  );

export type HttpRequestMethodConditionConfig =
  typeof HttpRequestMethodConditionConfig.Type;

export const TransformTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("host-header-rewrite"),
    Schema.Literal("url-rewrite"),
  ]).annotate({ identifier: "TransformTypeEnum" }),
);

export type TransformTypeEnum = typeof TransformTypeEnum.Type;

export const TrustStoreStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ACTIVE"), Schema.Literal("CREATING")]).annotate(
    { identifier: "TrustStoreStatus" },
  ),
);

export type TrustStoreStatus = typeof TrustStoreStatus.Type;

export const QuicServerId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "QuicServerId",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type QuicServerId = typeof QuicServerId.Type;

export const ListenerAttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_5.annotate({ identifier: "ListenerAttributeKey" }),
  ),
);

export type ListenerAttributeKey = typeof ListenerAttributeKey.Type;

export const LoadBalancerAttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_5.annotate({ identifier: "LoadBalancerAttributeKey" }),
  ),
);

export type LoadBalancerAttributeKey = typeof LoadBalancerAttributeKey.Type;

export const LoadBalancerAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "LoadBalancerAttributeValue",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type LoadBalancerAttributeValue = typeof LoadBalancerAttributeValue.Type;

export const Cipher = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String),
      Priority: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "Cipher" }),
  ),
);

export type Cipher = typeof Cipher.Type;

export const TargetGroupAttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_5.annotate({ identifier: "TargetGroupAttributeKey" }),
  ),
);

export type TargetGroupAttributeKey = typeof TargetGroupAttributeKey.Type;

export const LoadBalancerAddress = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      IpAddress: Schema.optionalKey(Schema.String),
      AllocationId: Schema.optionalKey(Schema.String),
      PrivateIPv4Address: Schema.optionalKey(Schema.String),
      IPv6Address: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "LoadBalancerAddress" }),
  ),
);

export type LoadBalancerAddress = typeof LoadBalancerAddress.Type;

export const AuthenticateOidcActionAuthenticationRequestExtraParams =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(Schema.String, Schema.String).check(
      Schema.isPropertyNames(Schema.String).annotate({
        identifier: "AuthenticateOidcActionAuthenticationRequestExtraParams",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type AuthenticateOidcActionAuthenticationRequestExtraParams =
  typeof AuthenticateOidcActionAuthenticationRequestExtraParams.Type;

export const AuthenticateOidcActionConditionalBehaviorEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("deny"),
      Schema.Literal("allow"),
      Schema.Literal("authenticate"),
    ]).annotate({
      identifier: "AuthenticateOidcActionConditionalBehaviorEnum",
    }),
  );

export type AuthenticateOidcActionConditionalBehaviorEnum =
  typeof AuthenticateOidcActionConditionalBehaviorEnum.Type;

export const AuthenticateCognitoActionAuthenticationRequestExtraParams =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(Schema.String, Schema.String).check(
      Schema.isPropertyNames(Schema.String).annotate({
        identifier: "AuthenticateCognitoActionAuthenticationRequestExtraParams",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type AuthenticateCognitoActionAuthenticationRequestExtraParams =
  typeof AuthenticateCognitoActionAuthenticationRequestExtraParams.Type;

export const AuthenticateCognitoActionConditionalBehaviorEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("deny"),
      Schema.Literal("allow"),
      Schema.Literal("authenticate"),
    ]).annotate({
      identifier: "AuthenticateCognitoActionConditionalBehaviorEnum",
    }),
  );

export type AuthenticateCognitoActionConditionalBehaviorEnum =
  typeof AuthenticateCognitoActionConditionalBehaviorEnum.Type;

export const RedirectActionProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_6.annotate({ identifier: "RedirectActionProtocol" }),
  ),
);

export type RedirectActionProtocol = typeof RedirectActionProtocol.Type;

export const RedirectActionHost = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "RedirectActionHost",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type RedirectActionHost = typeof RedirectActionHost.Type;

export const RedirectActionPath = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "RedirectActionPath",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type RedirectActionPath = typeof RedirectActionPath.Type;

export const RedirectActionQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "RedirectActionQuery",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type RedirectActionQuery = typeof RedirectActionQuery.Type;

export const RedirectActionStatusCodeEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("HTTP_301"),
      Schema.Literal("HTTP_302"),
    ]).annotate({ identifier: "RedirectActionStatusCodeEnum" }),
);

export type RedirectActionStatusCodeEnum =
  typeof RedirectActionStatusCodeEnum.Type;

export const FixedResponseActionMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "FixedResponseActionMessage",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type FixedResponseActionMessage = typeof FixedResponseActionMessage.Type;

export const FixedResponseActionStatusCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      schemaPattern_7.annotate({ identifier: "FixedResponseActionStatusCode" }),
    ),
);

export type FixedResponseActionStatusCode =
  typeof FixedResponseActionStatusCode.Type;

export const FixedResponseActionContentType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(32).annotate({
        identifier: "FixedResponseActionContentType",
        expected: "a string with at most 32 code points",
      }),
    ),
);

export type FixedResponseActionContentType =
  typeof FixedResponseActionContentType.Type;

export const TargetGroupTuple = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TargetGroupArn: Schema.optionalKey(Schema.String),
      Weight: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "TargetGroupTuple" }),
  ),
);

export type TargetGroupTuple = typeof TargetGroupTuple.Type;

export const TargetGroupStickinessConfig = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Enabled: Schema.optionalKey(Schema.Boolean),
        DurationSeconds: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }).annotate({ identifier: "TargetGroupStickinessConfig" }),
    ),
);

export type TargetGroupStickinessConfig =
  typeof TargetGroupStickinessConfig.Type;

export const LoadBalancerStateEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("active"),
    Schema.Literal("provisioning"),
    Schema.Literal("active_impaired"),
    Schema.Literal("failed"),
  ]).annotate({ identifier: "LoadBalancerStateEnum" }),
);

export type LoadBalancerStateEnum = typeof LoadBalancerStateEnum.Type;

export const QueryStringKeyValuePair = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Key: Schema.optionalKey(Schema.String),
      Value: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "QueryStringKeyValuePair" }),
  ),
);

export type QueryStringKeyValuePair = typeof QueryStringKeyValuePair.Type;

export const SourceIpAddressTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ipv4"), Schema.Literal("ipv6")]).annotate({
    identifier: "SourceIpAddressTypeEnum",
  }),
);

export type SourceIpAddressTypeEnum = typeof SourceIpAddressTypeEnum.Type;

export const RewriteConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Regex: Schema.String,
    Replace: Schema.String,
  }).annotate({ identifier: "RewriteConfig" }),
);

export type RewriteConfig = typeof RewriteConfig.Type;

export const CapacityReservationStateEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("provisioned"),
      Schema.Literal("pending"),
      Schema.Literal("rebalancing"),
      Schema.Literal("failed"),
    ]).annotate({ identifier: "CapacityReservationStateEnum" }),
);

export type CapacityReservationStateEnum =
  typeof CapacityReservationStateEnum.Type;

export const TargetHealthStateEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("initial"),
    Schema.Literal("healthy"),
    Schema.Literal("unhealthy"),
    Schema.Literal("unhealthy.draining"),
    Schema.Literal("unused"),
    Schema.Literal("draining"),
    Schema.Literal("unavailable"),
  ]).annotate({ identifier: "TargetHealthStateEnum" }),
);

export type TargetHealthStateEnum = typeof TargetHealthStateEnum.Type;

export const TargetHealthReasonEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Elb.RegistrationInProgress"),
    Schema.Literal("Elb.InitialHealthChecking"),
    Schema.Literal("Target.ResponseCodeMismatch"),
    Schema.Literal("Target.Timeout"),
    Schema.Literal("Target.FailedHealthChecks"),
    Schema.Literal("Target.NotRegistered"),
    Schema.Literal("Target.NotInUse"),
    Schema.Literal("Target.DeregistrationInProgress"),
    Schema.Literal("Target.InvalidState"),
    Schema.Literal("Target.IpUnusable"),
    Schema.Literal("Target.HealthCheckDisabled"),
    Schema.Literal("Elb.InternalError"),
  ]).annotate({ identifier: "TargetHealthReasonEnum" }),
);

export type TargetHealthReasonEnum = typeof TargetHealthReasonEnum.Type;

export const AnomalyResultEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("anomalous"),
    Schema.Literal("normal"),
  ]).annotate({ identifier: "AnomalyResultEnum" }),
);

export type AnomalyResultEnum = typeof AnomalyResultEnum.Type;

export const MitigationInEffectEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("yes"), Schema.Literal("no")]).annotate({
    identifier: "MitigationInEffectEnum",
  }),
);

export type MitigationInEffectEnum = typeof MitigationInEffectEnum.Type;

export const TargetAdministrativeOverrideStateEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("unknown"),
      Schema.Literal("no_override"),
      Schema.Literal("zonal_shift_active"),
      Schema.Literal("zonal_shift_delegated_to_dns"),
    ]).annotate({ identifier: "TargetAdministrativeOverrideStateEnum" }),
  );

export type TargetAdministrativeOverrideStateEnum =
  typeof TargetAdministrativeOverrideStateEnum.Type;

export const TargetAdministrativeOverrideReasonEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("AdministrativeOverride.Unknown"),
      Schema.Literal("AdministrativeOverride.NoOverride"),
      Schema.Literal("AdministrativeOverride.ZonalShiftActive"),
      Schema.Literal("AdministrativeOverride.ZonalShiftDelegatedToDns"),
    ]).annotate({ identifier: "TargetAdministrativeOverrideReasonEnum" }),
  );

export type TargetAdministrativeOverrideReasonEnum =
  typeof TargetAdministrativeOverrideReasonEnum.Type;

export const JwtValidationActionAdditionalClaimFormatEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("single-string"),
      Schema.Literal("string-array"),
      Schema.Literal("space-separated-values"),
    ]).annotate({ identifier: "JwtValidationActionAdditionalClaimFormatEnum" }),
  );

export type JwtValidationActionAdditionalClaimFormatEnum =
  typeof JwtValidationActionAdditionalClaimFormatEnum.Type;

export const AddListenerCertificatesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ListenerArn: Schema.String,
      Certificates: awsXmlList(Schema.Array(Certificate), "member", true),
    }),
);

export type AddListenerCertificatesInput =
  typeof AddListenerCertificatesInput.Type;

export const AddListenerCertificatesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Certificates: Schema.optionalKey(
          awsXmlList(Schema.Array(Certificate), "member", true),
        ),
      }),
    ),
);

export type AddListenerCertificatesOutput =
  typeof AddListenerCertificatesOutput.Type;

export const DescribeListenerCertificatesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Certificates: Schema.optionalKey(
          awsXmlList(Schema.Array(Certificate), "member", true),
        ),
        NextMarker: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      Names: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      Marker: Schema.optionalKey(Schema.String),
      PageSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(400).annotate({
            expected: "a value less than or equal to 400",
          }),
        ),
      ),
      LoadBalancerType: Schema.optionalKey(LoadBalancerTypeEnum),
    }),
  ),
);

export type DescribeSSLPoliciesInput = typeof DescribeSSLPoliciesInput.Type;

export const SetIpAddressTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LoadBalancerArn: Schema.String,
    IpAddressType: IpAddressType,
  }),
);

export type SetIpAddressTypeInput = typeof SetIpAddressTypeInput.Type;

export const SetIpAddressTypeOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      IpAddressType: Schema.optionalKey(IpAddressType),
    }),
  ),
);

export type SetIpAddressTypeOutput = typeof SetIpAddressTypeOutput.Type;

export const SetSubnetsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LoadBalancerArn: Schema.String,
    Subnets: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    SubnetMappings: Schema.optionalKey(
      awsXmlList(Schema.Array(SubnetMapping), "member", true),
    ),
    IpAddressType: Schema.optionalKey(IpAddressType),
    EnablePrefixForIpv6SourceNat: Schema.optionalKey(
      EnablePrefixForIpv6SourceNatEnum,
    ),
  }),
);

export type SetSubnetsInput = typeof SetSubnetsInput.Type;

export const ModifyTargetGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TargetGroupArn: Schema.String,
    HealthCheckProtocol: Schema.optionalKey(ProtocolEnum),
    HealthCheckPort: Schema.optionalKey(Schema.String),
    HealthCheckPath: Schema.optionalKey(Path),
    HealthCheckEnabled: Schema.optionalKey(Schema.Boolean),
    HealthCheckIntervalSeconds: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
    HealthCheckTimeoutSeconds: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema.isLessThanOrEqualTo(120).annotate({
          expected: "a value less than or equal to 120",
        }),
      ),
    ),
    HealthyThresholdCount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    UnhealthyThresholdCount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    Matcher: Schema.optionalKey(Matcher),
  }),
);

export type ModifyTargetGroupInput = typeof ModifyTargetGroupInput.Type;

export const TargetGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TargetGroupArn: Schema.optionalKey(Schema.String),
      TargetGroupName: Schema.optionalKey(Schema.String),
      Protocol: Schema.optionalKey(ProtocolEnum),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      VpcId: Schema.optionalKey(Schema.String),
      HealthCheckProtocol: Schema.optionalKey(ProtocolEnum),
      HealthCheckPort: Schema.optionalKey(Schema.String),
      HealthCheckEnabled: Schema.optionalKey(Schema.Boolean),
      HealthCheckIntervalSeconds: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
      HealthCheckTimeoutSeconds: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema.isLessThanOrEqualTo(120).annotate({
            expected: "a value less than or equal to 120",
          }),
        ),
      ),
      HealthyThresholdCount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema.isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      UnhealthyThresholdCount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema.isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      HealthCheckPath: Schema.optionalKey(Path),
      Matcher: Schema.optionalKey(Matcher),
      LoadBalancerArns: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      TargetType: Schema.optionalKey(TargetTypeEnum),
      ProtocolVersion: Schema.optionalKey(Schema.String),
      IpAddressType: Schema.optionalKey(TargetGroupIpAddressTypeEnum),
      TargetControlPort: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(65535).annotate({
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
    Schema.Struct({
      TrustStoreArns: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      Names: Schema.optionalKey(
        awsXmlList(Schema.Array(TrustStoreName), "member", true),
      ),
      Marker: Schema.optionalKey(Schema.String),
      PageSize: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(400).annotate({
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
      Schema.Struct({
        Limits: Schema.optionalKey(
          awsXmlList(Schema.Array(Limit), "member", true),
        ),
        NextMarker: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type DescribeAccountLimitsOutput =
  typeof DescribeAccountLimitsOutput.Type;

export const ModifyCapacityReservationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LoadBalancerArn: Schema.String,
      MinimumLoadBalancerCapacity: Schema.optionalKey(
        MinimumLoadBalancerCapacity,
      ),
      ResetCapacityReservation: Schema.optionalKey(Schema.Boolean),
    }),
);

export type ModifyCapacityReservationInput =
  typeof ModifyCapacityReservationInput.Type;

export const DescribeTrustStoreAssociationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        TrustStoreAssociations: Schema.optionalKey(
          awsXmlList(Schema.Array(TrustStoreAssociation), "member", true),
        ),
        NextMarker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeTrustStoreAssociationsOutput =
  typeof DescribeTrustStoreAssociationsOutput.Type;

export const GetResourcePolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Policy: Schema.optionalKey(Policy),
    }),
  ),
);

export type GetResourcePolicyOutput = typeof GetResourcePolicyOutput.Type;

export const RemoveTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArns: awsXmlList(Schema.Array(Schema.String), "member", true),
    TagKeys: awsXmlList(Schema.Array(TagKey), "member", true),
  }),
);

export type RemoveTagsInput = typeof RemoveTagsInput.Type;

export const SetRulePrioritiesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RulePriorities: awsXmlList(Schema.Array(RulePriorityPair), "member", true),
  }),
);

export type SetRulePrioritiesInput = typeof SetRulePrioritiesInput.Type;

export const SetSecurityGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LoadBalancerArn: Schema.String,
    SecurityGroups: awsXmlList(Schema.Array(Schema.String), "member", true),
    EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic: Schema.optionalKey(
      EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum,
    ),
  }),
);

export type SetSecurityGroupsInput = typeof SetSecurityGroupsInput.Type;

export const SetSecurityGroupsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SecurityGroupIds: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic: Schema.optionalKey(
        EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum,
      ),
    }),
  ),
);

export type SetSecurityGroupsOutput = typeof SetSecurityGroupsOutput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagKey,
    Value: Schema.optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const RevocationContent = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      S3Bucket: Schema.optionalKey(Schema.String),
      S3Key: Schema.optionalKey(Schema.String),
      S3ObjectVersion: Schema.optionalKey(Schema.String),
      RevocationType: Schema.optionalKey(RevocationType),
    }).annotate({ identifier: "RevocationContent" }),
  ),
);

export type RevocationContent = typeof RevocationContent.Type;

export const TrustStoreRevocation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TrustStoreArn: Schema.optionalKey(Schema.String),
      RevocationId: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      RevocationType: Schema.optionalKey(RevocationType),
      NumberOfRevokedEntries: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "TrustStoreRevocation" }),
  ),
);

export type TrustStoreRevocation = typeof TrustStoreRevocation.Type;

export const DescribeTrustStoreRevocation = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        TrustStoreArn: Schema.optionalKey(Schema.String),
        RevocationId: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        RevocationType: Schema.optionalKey(RevocationType),
        NumberOfRevokedEntries: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }).annotate({ identifier: "DescribeTrustStoreRevocation" }),
    ),
);

export type DescribeTrustStoreRevocation =
  typeof DescribeTrustStoreRevocation.Type;

export const MutualAuthenticationAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Mode: Schema.optionalKey(Schema.String),
        TrustStoreArn: Schema.optionalKey(Schema.String),
        IgnoreClientCertificateExpiry: Schema.optionalKey(Schema.Boolean),
        TrustStoreAssociationStatus: Schema.optionalKey(
          TrustStoreAssociationStatusEnum,
        ),
        AdvertiseTrustStoreCaNames: Schema.optionalKey(
          AdvertiseTrustStoreCaNamesEnum,
        ),
      }).annotate({ identifier: "MutualAuthenticationAttributes" }),
    ),
);

export type MutualAuthenticationAttributes =
  typeof MutualAuthenticationAttributes.Type;

export const IpamPools = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Ipv4IpamPoolId: Schema.optionalKey(IpamPoolId),
    }).annotate({ identifier: "IpamPools" }),
  ),
);

export type IpamPools = typeof IpamPools.Type;

export const TrustStore = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(TrustStoreName),
      TrustStoreArn: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(TrustStoreStatus),
      NumberOfCaCertificates: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      TotalRevokedEntries: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "TrustStore" }),
  ),
);

export type TrustStore = typeof TrustStore.Type;

export const TargetDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    Port: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    AvailabilityZone: Schema.optionalKey(Schema.String),
    QuicServerId: Schema.optionalKey(QuicServerId),
  }).annotate({ identifier: "TargetDescription" }),
);

export type TargetDescription = typeof TargetDescription.Type;

export const ListenerAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Key: Schema.optionalKey(ListenerAttributeKey),
      Value: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ListenerAttribute" }),
  ),
);

export type ListenerAttribute = typeof ListenerAttribute.Type;

export const LoadBalancerAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Key: Schema.optionalKey(LoadBalancerAttributeKey),
      Value: Schema.optionalKey(LoadBalancerAttributeValue),
    }).annotate({ identifier: "LoadBalancerAttribute" }),
  ),
);

export type LoadBalancerAttribute = typeof LoadBalancerAttribute.Type;

export const SslPolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SslProtocols: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      Ciphers: Schema.optionalKey(
        awsXmlList(Schema.Array(Cipher), "member", true),
      ),
      Name: Schema.optionalKey(Schema.String),
      SupportedLoadBalancerTypes: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
    }).annotate({ identifier: "SslPolicy" }),
  ),
);

export type SslPolicy = typeof SslPolicy.Type;

export const TargetGroupAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Key: Schema.optionalKey(TargetGroupAttributeKey),
      Value: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "TargetGroupAttribute" }),
  ),
);

export type TargetGroupAttribute = typeof TargetGroupAttribute.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ZoneName: Schema.optionalKey(Schema.String),
      SubnetId: Schema.optionalKey(Schema.String),
      OutpostId: Schema.optionalKey(Schema.String),
      LoadBalancerAddresses: Schema.optionalKey(
        awsXmlList(Schema.Array(LoadBalancerAddress), "member", true),
      ),
      SourceNatIpv6Prefixes: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
    }).annotate({ identifier: "AvailabilityZone" }),
  ),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const AuthenticateOidcActionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Issuer: Schema.String,
      AuthorizationEndpoint: Schema.String,
      TokenEndpoint: Schema.String,
      UserInfoEndpoint: Schema.String,
      ClientId: Schema.String,
      ClientSecret: Schema.optionalKey(Schema.String),
      SessionCookieName: Schema.optionalKey(Schema.String),
      Scope: Schema.optionalKey(Schema.String),
      SessionTimeout: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      AuthenticationRequestExtraParams: Schema.optionalKey(
        awsXmlMap(
          AuthenticateOidcActionAuthenticationRequestExtraParams,
          "key",
          "value",
          false,
          true,
        ),
      ),
      OnUnauthenticatedRequest: Schema.optionalKey(
        AuthenticateOidcActionConditionalBehaviorEnum,
      ),
      UseExistingClientSecret: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "AuthenticateOidcActionConfig" }),
);

export type AuthenticateOidcActionConfig =
  typeof AuthenticateOidcActionConfig.Type;

export const AuthenticateCognitoActionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserPoolArn: Schema.String,
      UserPoolClientId: Schema.String,
      UserPoolDomain: Schema.String,
      SessionCookieName: Schema.optionalKey(Schema.String),
      Scope: Schema.optionalKey(Schema.String),
      SessionTimeout: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      AuthenticationRequestExtraParams: Schema.optionalKey(
        awsXmlMap(
          AuthenticateCognitoActionAuthenticationRequestExtraParams,
          "key",
          "value",
          false,
          true,
        ),
      ),
      OnUnauthenticatedRequest: Schema.optionalKey(
        AuthenticateCognitoActionConditionalBehaviorEnum,
      ),
    }).annotate({ identifier: "AuthenticateCognitoActionConfig" }),
);

export type AuthenticateCognitoActionConfig =
  typeof AuthenticateCognitoActionConfig.Type;

export const RedirectActionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Protocol: Schema.optionalKey(RedirectActionProtocol),
    Port: Schema.optionalKey(Schema.String),
    Host: Schema.optionalKey(RedirectActionHost),
    Path: Schema.optionalKey(RedirectActionPath),
    Query: Schema.optionalKey(RedirectActionQuery),
    StatusCode: RedirectActionStatusCodeEnum,
  }).annotate({ identifier: "RedirectActionConfig" }),
);

export type RedirectActionConfig = typeof RedirectActionConfig.Type;

export const FixedResponseActionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MessageBody: Schema.optionalKey(FixedResponseActionMessage),
    StatusCode: FixedResponseActionStatusCode,
    ContentType: Schema.optionalKey(FixedResponseActionContentType),
  }).annotate({ identifier: "FixedResponseActionConfig" }),
);

export type FixedResponseActionConfig = typeof FixedResponseActionConfig.Type;

export const ForwardActionConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TargetGroups: Schema.optionalKey(
        awsXmlList(Schema.Array(TargetGroupTuple), "member", true),
      ),
      TargetGroupStickinessConfig: Schema.optionalKey(
        TargetGroupStickinessConfig,
      ),
    }).annotate({ identifier: "ForwardActionConfig" }),
  ),
);

export type ForwardActionConfig = typeof ForwardActionConfig.Type;

export const LoadBalancerState = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Code: Schema.optionalKey(LoadBalancerStateEnum),
      Reason: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "LoadBalancerState" }),
  ),
);

export type LoadBalancerState = typeof LoadBalancerState.Type;

export const QueryStringConditionConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Values: Schema.optionalKey(
        awsXmlList(Schema.Array(QueryStringKeyValuePair), "member", true),
      ),
    }).annotate({ identifier: "QueryStringConditionConfig" }),
  ),
);

export type QueryStringConditionConfig = typeof QueryStringConditionConfig.Type;

export const SourceIpConditionConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Values: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      IpAddressType: Schema.optionalKey(SourceIpAddressTypeEnum),
    }).annotate({ identifier: "SourceIpConditionConfig" }),
  ),
);

export type SourceIpConditionConfig = typeof SourceIpConditionConfig.Type;

export const HostHeaderRewriteConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Rewrites: Schema.optionalKey(
        awsXmlList(Schema.Array(RewriteConfig), "member", true),
      ),
    }).annotate({ identifier: "HostHeaderRewriteConfig" }),
  ),
);

export type HostHeaderRewriteConfig = typeof HostHeaderRewriteConfig.Type;

export const UrlRewriteConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Rewrites: Schema.optionalKey(
        awsXmlList(Schema.Array(RewriteConfig), "member", true),
      ),
    }).annotate({ identifier: "UrlRewriteConfig" }),
  ),
);

export type UrlRewriteConfig = typeof UrlRewriteConfig.Type;

export const CapacityReservationStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Code: Schema.optionalKey(CapacityReservationStateEnum),
      Reason: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "CapacityReservationStatus" }),
  ),
);

export type CapacityReservationStatus = typeof CapacityReservationStatus.Type;

export const TargetHealth = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      State: Schema.optionalKey(TargetHealthStateEnum),
      Reason: Schema.optionalKey(TargetHealthReasonEnum),
      Description: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "TargetHealth" }),
  ),
);

export type TargetHealth = typeof TargetHealth.Type;

export const AnomalyDetection = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Result: Schema.optionalKey(AnomalyResultEnum),
      MitigationInEffect: Schema.optionalKey(MitigationInEffectEnum),
    }).annotate({ identifier: "AnomalyDetection" }),
  ),
);

export type AnomalyDetection = typeof AnomalyDetection.Type;

export const AdministrativeOverride = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      State: Schema.optionalKey(TargetAdministrativeOverrideStateEnum),
      Reason: Schema.optionalKey(TargetAdministrativeOverrideReasonEnum),
      Description: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "AdministrativeOverride" }),
  ),
);

export type AdministrativeOverride = typeof AdministrativeOverride.Type;

export const JwtValidationActionAdditionalClaim =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Format: JwtValidationActionAdditionalClaimFormatEnum,
      Name: Schema.String,
      Values: awsXmlList(Schema.Array(Schema.String), "member", true),
    }).annotate({ identifier: "JwtValidationActionAdditionalClaim" }),
  );

export type JwtValidationActionAdditionalClaim =
  typeof JwtValidationActionAdditionalClaim.Type;

export const CreateTargetGroupOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TargetGroups: Schema.optionalKey(
        awsXmlList(Schema.Array(TargetGroup), "member", true),
      ),
    }),
  ),
);

export type CreateTargetGroupOutput = typeof CreateTargetGroupOutput.Type;

export const DescribeTargetGroupsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TargetGroups: Schema.optionalKey(
        awsXmlList(Schema.Array(TargetGroup), "member", true),
      ),
      NextMarker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type DescribeTargetGroupsOutput = typeof DescribeTargetGroupsOutput.Type;

export const ModifyTargetGroupOutput = CreateTargetGroupOutput;

export type ModifyTargetGroupOutput = typeof ModifyTargetGroupOutput.Type;

export const AddTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArns: awsXmlList(Schema.Array(Schema.String), "member", true),
    Tags: awsXmlList(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
      "member",
      true,
    ),
  }),
);

export type AddTagsInput = typeof AddTagsInput.Type;

export const CreateTargetGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String,
    Protocol: Schema.optionalKey(ProtocolEnum),
    ProtocolVersion: Schema.optionalKey(Schema.String),
    Port: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    VpcId: Schema.optionalKey(Schema.String),
    HealthCheckProtocol: Schema.optionalKey(ProtocolEnum),
    HealthCheckPort: Schema.optionalKey(Schema.String),
    HealthCheckEnabled: Schema.optionalKey(Schema.Boolean),
    HealthCheckPath: Schema.optionalKey(Path),
    HealthCheckIntervalSeconds: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema.isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
    HealthCheckTimeoutSeconds: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema.isLessThanOrEqualTo(120).annotate({
          expected: "a value less than or equal to 120",
        }),
      ),
    ),
    HealthyThresholdCount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    UnhealthyThresholdCount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    Matcher: Schema.optionalKey(Matcher),
    TargetType: Schema.optionalKey(TargetTypeEnum),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
        "member",
        true,
      ),
    ),
    IpAddressType: Schema.optionalKey(TargetGroupIpAddressTypeEnum),
    TargetControlPort: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
  }),
);

export type CreateTargetGroupInput = typeof CreateTargetGroupInput.Type;

export const CreateTrustStoreInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: TrustStoreName,
    CaCertificatesBundleS3Bucket: Schema.String,
    CaCertificatesBundleS3Key: Schema.String,
    CaCertificatesBundleS3ObjectVersion: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
        "member",
        true,
      ),
    ),
  }),
);

export type CreateTrustStoreInput = typeof CreateTrustStoreInput.Type;

export const TagDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ResourceArn: Schema.optionalKey(Schema.String),
      Tags: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Tag).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          ),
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
    Schema.Struct({
      TrustStoreArn: Schema.String,
      RevocationContents: Schema.optionalKey(
        awsXmlList(Schema.Array(RevocationContent), "member", true),
      ),
    }),
);

export type AddTrustStoreRevocationsInput =
  typeof AddTrustStoreRevocationsInput.Type;

export const AddTrustStoreRevocationsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        TrustStoreRevocations: Schema.optionalKey(
          awsXmlList(Schema.Array(TrustStoreRevocation), "member", true),
        ),
      }),
    ),
);

export type AddTrustStoreRevocationsOutput =
  typeof AddTrustStoreRevocationsOutput.Type;

export const DescribeTrustStoreRevocationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        TrustStoreRevocations: Schema.optionalKey(
          awsXmlList(
            Schema.Array(DescribeTrustStoreRevocation),
            "member",
            true,
          ),
        ),
        NextMarker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type DescribeTrustStoreRevocationsOutput =
  typeof DescribeTrustStoreRevocationsOutput.Type;

export const CreateLoadBalancerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String,
    Subnets: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    SubnetMappings: Schema.optionalKey(
      awsXmlList(Schema.Array(SubnetMapping), "member", true),
    ),
    SecurityGroups: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    Scheme: Schema.optionalKey(LoadBalancerSchemeEnum),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
        "member",
        true,
      ),
    ),
    Type: Schema.optionalKey(LoadBalancerTypeEnum),
    IpAddressType: Schema.optionalKey(IpAddressType),
    CustomerOwnedIpv4Pool: Schema.optionalKey(CustomerOwnedIpv4Pool),
    EnablePrefixForIpv6SourceNat: Schema.optionalKey(
      EnablePrefixForIpv6SourceNatEnum,
    ),
    IpamPools: Schema.optionalKey(IpamPools),
  }),
);

export type CreateLoadBalancerInput = typeof CreateLoadBalancerInput.Type;

export const ModifyIpPoolsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LoadBalancerArn: Schema.String,
    IpamPools: Schema.optionalKey(IpamPools),
    RemoveIpamPools: Schema.optionalKey(
      awsXmlList(Schema.Array(RemoveIpamPoolEnum), "member", true),
    ),
  }),
);

export type ModifyIpPoolsInput = typeof ModifyIpPoolsInput.Type;

export const ModifyIpPoolsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      IpamPools: Schema.optionalKey(IpamPools),
    }),
  ),
);

export type ModifyIpPoolsOutput = typeof ModifyIpPoolsOutput.Type;

export const CreateTrustStoreOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TrustStores: Schema.optionalKey(
        awsXmlList(Schema.Array(TrustStore), "member", true),
      ),
    }),
  ),
);

export type CreateTrustStoreOutput = typeof CreateTrustStoreOutput.Type;

export const DescribeTrustStoresOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TrustStores: Schema.optionalKey(
        awsXmlList(Schema.Array(TrustStore), "member", true),
      ),
      NextMarker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type DescribeTrustStoresOutput = typeof DescribeTrustStoresOutput.Type;

export const ModifyTrustStoreOutput = CreateTrustStoreOutput;

export type ModifyTrustStoreOutput = typeof ModifyTrustStoreOutput.Type;

export const DeregisterTargetsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TargetGroupArn: Schema.String,
    Targets: awsXmlList(Schema.Array(TargetDescription), "member", true),
  }),
);

export type DeregisterTargetsInput = typeof DeregisterTargetsInput.Type;

export const DescribeTargetHealthInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TargetGroupArn: Schema.String,
    Targets: Schema.optionalKey(
      awsXmlList(Schema.Array(TargetDescription), "member", true),
    ),
    Include: Schema.optionalKey(
      awsXmlList(
        Schema.Array(DescribeTargetHealthInputIncludeEnum),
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
      Schema.Struct({
        Attributes: Schema.optionalKey(
          awsXmlList(Schema.Array(ListenerAttribute), "member", true),
        ),
      }),
    ),
  );

export type DescribeListenerAttributesOutput =
  typeof DescribeListenerAttributesOutput.Type;

export const ModifyListenerAttributesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ListenerArn: Schema.String,
      Attributes: awsXmlList(Schema.Array(ListenerAttribute), "member", true),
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
      Schema.Struct({
        Attributes: Schema.optionalKey(
          awsXmlList(
            Schema.Array(LoadBalancerAttribute).check(
              Schema.isMinLength(0).annotate({
                expected: "a value with a length of at least 0",
              }),
              Schema.isMaxLength(20).annotate({
                expected: "a value with a length of at most 20",
              }),
            ),
            "member",
            true,
          ),
        ),
      }),
    ),
  );

export type DescribeLoadBalancerAttributesOutput =
  typeof DescribeLoadBalancerAttributesOutput.Type;

export const ModifyLoadBalancerAttributesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LoadBalancerArn: Schema.String,
      Attributes: awsXmlList(
        Schema.Array(LoadBalancerAttribute).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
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
    Schema.Struct({
      SslPolicies: Schema.optionalKey(
        awsXmlList(Schema.Array(SslPolicy), "member", true),
      ),
      NextMarker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type DescribeSSLPoliciesOutput = typeof DescribeSSLPoliciesOutput.Type;

export const DescribeTargetGroupAttributesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Attributes: Schema.optionalKey(
          awsXmlList(Schema.Array(TargetGroupAttribute), "member", true),
        ),
      }),
    ),
  );

export type DescribeTargetGroupAttributesOutput =
  typeof DescribeTargetGroupAttributesOutput.Type;

export const ModifyTargetGroupAttributesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TargetGroupArn: Schema.String,
      Attributes: awsXmlList(
        Schema.Array(TargetGroupAttribute),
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
    Schema.Struct({
      AvailabilityZones: Schema.optionalKey(
        awsXmlList(Schema.Array(AvailabilityZone), "member", true),
      ),
      IpAddressType: Schema.optionalKey(IpAddressType),
      EnablePrefixForIpv6SourceNat: Schema.optionalKey(
        EnablePrefixForIpv6SourceNatEnum,
      ),
    }),
  ),
);

export type SetSubnetsOutput = typeof SetSubnetsOutput.Type;

export const LoadBalancer = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      LoadBalancerArn: Schema.optionalKey(Schema.String),
      DNSName: Schema.optionalKey(Schema.String),
      CanonicalHostedZoneId: Schema.optionalKey(Schema.String),
      CreatedTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      LoadBalancerName: Schema.optionalKey(Schema.String),
      Scheme: Schema.optionalKey(LoadBalancerSchemeEnum),
      VpcId: Schema.optionalKey(Schema.String),
      State: Schema.optionalKey(LoadBalancerState),
      Type: Schema.optionalKey(LoadBalancerTypeEnum),
      AvailabilityZones: Schema.optionalKey(
        awsXmlList(Schema.Array(AvailabilityZone), "member", true),
      ),
      SecurityGroups: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      IpAddressType: Schema.optionalKey(IpAddressType),
      CustomerOwnedIpv4Pool: Schema.optionalKey(CustomerOwnedIpv4Pool),
      EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic: Schema.optionalKey(
        Schema.String,
      ),
      EnablePrefixForIpv6SourceNat: Schema.optionalKey(
        EnablePrefixForIpv6SourceNatEnum,
      ),
      IpamPools: Schema.optionalKey(IpamPools),
    }).annotate({ identifier: "LoadBalancer" }),
  ),
);

export type LoadBalancer = typeof LoadBalancer.Type;

export const RuleCondition = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Field: Schema.optionalKey(ConditionFieldName),
      Values: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      HostHeaderConfig: Schema.optionalKey(HostHeaderConditionConfig),
      PathPatternConfig: Schema.optionalKey(PathPatternConditionConfig),
      HttpHeaderConfig: Schema.optionalKey(HttpHeaderConditionConfig),
      QueryStringConfig: Schema.optionalKey(QueryStringConditionConfig),
      HttpRequestMethodConfig: Schema.optionalKey(
        HttpRequestMethodConditionConfig,
      ),
      SourceIpConfig: Schema.optionalKey(SourceIpConditionConfig),
      RegexValues: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
    }).annotate({ identifier: "RuleCondition" }),
  ),
);

export type RuleCondition = typeof RuleCondition.Type;

export const RuleTransform = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: TransformTypeEnum,
    HostHeaderRewriteConfig: Schema.optionalKey(HostHeaderRewriteConfig),
    UrlRewriteConfig: Schema.optionalKey(UrlRewriteConfig),
  }).annotate({ identifier: "RuleTransform" }),
);

export type RuleTransform = typeof RuleTransform.Type;

export const ZonalCapacityReservationState = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        State: Schema.optionalKey(CapacityReservationStatus),
        AvailabilityZone: Schema.optionalKey(Schema.String),
        EffectiveCapacityUnits: Schema.optionalKey(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }).annotate({ identifier: "ZonalCapacityReservationState" }),
    ),
);

export type ZonalCapacityReservationState =
  typeof ZonalCapacityReservationState.Type;

export const TargetHealthDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Target: Schema.optionalKey(TargetDescription),
      HealthCheckPort: Schema.optionalKey(Schema.String),
      TargetHealth: Schema.optionalKey(TargetHealth),
      AnomalyDetection: Schema.optionalKey(AnomalyDetection),
      AdministrativeOverride: Schema.optionalKey(AdministrativeOverride),
    }).annotate({ identifier: "TargetHealthDescription" }),
  ),
);

export type TargetHealthDescription = typeof TargetHealthDescription.Type;

export const JwtValidationActionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    JwksEndpoint: Schema.String,
    Issuer: Schema.String,
    AdditionalClaims: Schema.optionalKey(
      awsXmlList(
        Schema.Array(JwtValidationActionAdditionalClaim),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "JwtValidationActionConfig" }),
);

export type JwtValidationActionConfig = typeof JwtValidationActionConfig.Type;

export const DescribeTagsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TagDescriptions: Schema.optionalKey(
        awsXmlList(Schema.Array(TagDescription), "member", true),
      ),
    }),
  ),
);

export type DescribeTagsOutput = typeof DescribeTagsOutput.Type;

export const CreateLoadBalancerOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      LoadBalancers: Schema.optionalKey(
        awsXmlList(Schema.Array(LoadBalancer), "member", true),
      ),
    }),
  ),
);

export type CreateLoadBalancerOutput = typeof CreateLoadBalancerOutput.Type;

export const DescribeLoadBalancersOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        LoadBalancers: Schema.optionalKey(
          awsXmlList(Schema.Array(LoadBalancer), "member", true),
        ),
        NextMarker: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type DescribeLoadBalancersOutput =
  typeof DescribeLoadBalancersOutput.Type;

export const DescribeCapacityReservationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        LastModifiedTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        DecreaseRequestsRemaining: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        MinimumLoadBalancerCapacity: Schema.optionalKey(
          MinimumLoadBalancerCapacity,
        ),
        CapacityReservationState: Schema.optionalKey(
          awsXmlList(
            Schema.Array(ZonalCapacityReservationState),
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
    Schema.Struct({
      TargetHealthDescriptions: Schema.optionalKey(
        awsXmlList(Schema.Array(TargetHealthDescription), "member", true),
      ),
    }),
  ),
);

export type DescribeTargetHealthOutput = typeof DescribeTargetHealthOutput.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: ActionTypeEnum,
    TargetGroupArn: Schema.optionalKey(Schema.String),
    AuthenticateOidcConfig: Schema.optionalKey(AuthenticateOidcActionConfig),
    AuthenticateCognitoConfig: Schema.optionalKey(
      AuthenticateCognitoActionConfig,
    ),
    Order: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50000).annotate({
          expected: "a value less than or equal to 50000",
        }),
      ),
    ),
    RedirectConfig: Schema.optionalKey(RedirectActionConfig),
    FixedResponseConfig: Schema.optionalKey(FixedResponseActionConfig),
    ForwardConfig: Schema.optionalKey(ForwardActionConfig),
    JwtValidationConfig: Schema.optionalKey(JwtValidationActionConfig),
  }).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const CreateListenerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LoadBalancerArn: Schema.String,
    Protocol: Schema.optionalKey(ProtocolEnum),
    Port: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    SslPolicy: Schema.optionalKey(Schema.String),
    Certificates: Schema.optionalKey(
      awsXmlList(Schema.Array(Certificate), "member", true),
    ),
    DefaultActions: awsXmlList(Schema.Array(Action), "member", true),
    AlpnPolicy: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
        "member",
        true,
      ),
    ),
    MutualAuthentication: Schema.optionalKey(MutualAuthenticationAttributes),
  }),
);

export type CreateListenerInput = typeof CreateListenerInput.Type;

export const CreateRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ListenerArn: Schema.String,
    Conditions: awsXmlList(Schema.Array(RuleCondition), "member", true),
    Priority: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(50000).annotate({
        expected: "a value less than or equal to 50000",
      }),
    ),
    Actions: awsXmlList(Schema.Array(Action), "member", true),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
        "member",
        true,
      ),
    ),
    Transforms: Schema.optionalKey(
      awsXmlList(Schema.Array(RuleTransform), "member", true),
    ),
  }),
);

export type CreateRuleInput = typeof CreateRuleInput.Type;

export const ModifyListenerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ListenerArn: Schema.String,
    Port: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    Protocol: Schema.optionalKey(ProtocolEnum),
    SslPolicy: Schema.optionalKey(Schema.String),
    Certificates: Schema.optionalKey(
      awsXmlList(Schema.Array(Certificate), "member", true),
    ),
    DefaultActions: Schema.optionalKey(
      awsXmlList(Schema.Array(Action), "member", true),
    ),
    AlpnPolicy: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    MutualAuthentication: Schema.optionalKey(MutualAuthenticationAttributes),
  }),
);

export type ModifyListenerInput = typeof ModifyListenerInput.Type;

export const ModifyRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RuleArn: Schema.String,
    Conditions: Schema.optionalKey(
      awsXmlList(Schema.Array(RuleCondition), "member", true),
    ),
    Actions: Schema.optionalKey(
      awsXmlList(Schema.Array(Action), "member", true),
    ),
    Transforms: Schema.optionalKey(
      awsXmlList(Schema.Array(RuleTransform), "member", true),
    ),
    ResetTransforms: Schema.optionalKey(Schema.Boolean),
  }),
);

export type ModifyRuleInput = typeof ModifyRuleInput.Type;

export const Listener = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ListenerArn: Schema.optionalKey(Schema.String),
      LoadBalancerArn: Schema.optionalKey(Schema.String),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      Protocol: Schema.optionalKey(ProtocolEnum),
      Certificates: Schema.optionalKey(
        awsXmlList(Schema.Array(Certificate), "member", true),
      ),
      SslPolicy: Schema.optionalKey(Schema.String),
      DefaultActions: Schema.optionalKey(
        awsXmlList(Schema.Array(Action), "member", true),
      ),
      AlpnPolicy: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      MutualAuthentication: Schema.optionalKey(MutualAuthenticationAttributes),
    }).annotate({ identifier: "Listener" }),
  ),
);

export type Listener = typeof Listener.Type;

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      RuleArn: Schema.optionalKey(Schema.String),
      Priority: Schema.optionalKey(Schema.String),
      Conditions: Schema.optionalKey(
        awsXmlList(Schema.Array(RuleCondition), "member", true),
      ),
      Actions: Schema.optionalKey(
        awsXmlList(Schema.Array(Action), "member", true),
      ),
      IsDefault: Schema.optionalKey(Schema.Boolean),
      Transforms: Schema.optionalKey(
        awsXmlList(Schema.Array(RuleTransform), "member", true),
      ),
    }).annotate({ identifier: "Rule" }),
  ),
);

export type Rule = typeof Rule.Type;

export const CreateListenerOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Listeners: Schema.optionalKey(
        awsXmlList(Schema.Array(Listener), "member", true),
      ),
    }),
  ),
);

export type CreateListenerOutput = typeof CreateListenerOutput.Type;

export const DescribeListenersOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Listeners: Schema.optionalKey(
        awsXmlList(Schema.Array(Listener), "member", true),
      ),
      NextMarker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type DescribeListenersOutput = typeof DescribeListenersOutput.Type;

export const ModifyListenerOutput = CreateListenerOutput;

export type ModifyListenerOutput = typeof ModifyListenerOutput.Type;

export const CreateRuleOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Rules: Schema.optionalKey(awsXmlList(Schema.Array(Rule), "member", true)),
    }),
  ),
);

export type CreateRuleOutput = typeof CreateRuleOutput.Type;

export const DescribeRulesOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Rules: Schema.optionalKey(awsXmlList(Schema.Array(Rule), "member", true)),
      NextMarker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type DescribeRulesOutput = typeof DescribeRulesOutput.Type;

export const ModifyRuleOutput = CreateRuleOutput;

export type ModifyRuleOutput = typeof ModifyRuleOutput.Type;

export const SetRulePrioritiesOutput = CreateRuleOutput;

export type SetRulePrioritiesOutput = typeof SetRulePrioritiesOutput.Type;

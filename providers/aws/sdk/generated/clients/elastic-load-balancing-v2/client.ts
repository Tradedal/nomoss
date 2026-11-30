import { AwsClient } from "@nomoss/aws";
import { awsQueryForm, awsQueryOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";
import {
  AddListenerCertificatesInput,
  AddListenerCertificatesOutput,
  AddTagsInput,
  AddTagsOutput,
  AddTrustStoreRevocationsInput,
  AddTrustStoreRevocationsOutput,
  ALPNPolicyNotSupportedException,
  AllocationIdNotFoundException,
  AvailabilityZoneNotSupportedException,
  CaCertificatesBundleNotFoundException,
  CapacityDecreaseRequestsLimitExceededException,
  CapacityReservationPendingException,
  CapacityUnitsLimitExceededException,
  CertificateNotFoundException,
  CreateListenerInput,
  CreateListenerOutput,
  CreateLoadBalancerInput,
  CreateLoadBalancerOutput,
  CreateRuleInput,
  CreateRuleOutput,
  CreateTargetGroupInput,
  CreateTargetGroupOutput,
  CreateTrustStoreInput,
  CreateTrustStoreOutput,
  DeleteAssociationSameAccountException,
  DeleteListenerInput,
  DeleteListenerOutput,
  DeleteLoadBalancerInput,
  DeleteLoadBalancerOutput,
  DeleteRuleInput,
  DeleteRuleOutput,
  DeleteSharedTrustStoreAssociationInput,
  DeleteSharedTrustStoreAssociationOutput,
  DeleteTargetGroupInput,
  DeleteTargetGroupOutput,
  DeleteTrustStoreInput,
  DeleteTrustStoreOutput,
  DeregisterTargetsInput,
  DeregisterTargetsOutput,
  DescribeAccountLimitsInput,
  DescribeAccountLimitsOutput,
  DescribeCapacityReservationInput,
  DescribeCapacityReservationOutput,
  DescribeListenerAttributesInput,
  DescribeListenerAttributesOutput,
  DescribeListenerCertificatesInput,
  DescribeListenerCertificatesOutput,
  DescribeListenersInput,
  DescribeListenersOutput,
  DescribeLoadBalancerAttributesInput,
  DescribeLoadBalancerAttributesOutput,
  DescribeLoadBalancersInput,
  DescribeLoadBalancersOutput,
  DescribeRulesInput,
  DescribeRulesOutput,
  DescribeSSLPoliciesInput,
  DescribeSSLPoliciesOutput,
  DescribeTagsInput,
  DescribeTagsOutput,
  DescribeTargetGroupAttributesInput,
  DescribeTargetGroupAttributesOutput,
  DescribeTargetGroupsInput,
  DescribeTargetGroupsOutput,
  DescribeTargetHealthInput,
  DescribeTargetHealthOutput,
  DescribeTrustStoreAssociationsInput,
  DescribeTrustStoreAssociationsOutput,
  DescribeTrustStoreRevocationsInput,
  DescribeTrustStoreRevocationsOutput,
  DescribeTrustStoresInput,
  DescribeTrustStoresOutput,
  DuplicateListenerException,
  DuplicateLoadBalancerNameException,
  DuplicateTagKeysException,
  DuplicateTargetGroupNameException,
  DuplicateTrustStoreNameException,
  GetResourcePolicyInput,
  GetResourcePolicyOutput,
  GetTrustStoreCaCertificatesBundleInput,
  GetTrustStoreCaCertificatesBundleOutput,
  GetTrustStoreRevocationContentInput,
  GetTrustStoreRevocationContentOutput,
  HealthUnavailableException,
  IncompatibleProtocolsException,
  InsufficientCapacityException,
  InvalidCaCertificatesBundleException,
  InvalidConfigurationRequestException,
  InvalidLoadBalancerActionException,
  InvalidRevocationContentException,
  InvalidSchemeException,
  InvalidSecurityGroupException,
  InvalidSubnetException,
  InvalidTargetException,
  ListenerNotFoundException,
  LoadBalancerNotFoundException,
  ModifyCapacityReservationInput,
  ModifyCapacityReservationOutput,
  ModifyIpPoolsInput,
  ModifyIpPoolsOutput,
  ModifyListenerAttributesInput,
  ModifyListenerAttributesOutput,
  ModifyListenerInput,
  ModifyListenerOutput,
  ModifyLoadBalancerAttributesInput,
  ModifyLoadBalancerAttributesOutput,
  ModifyRuleInput,
  ModifyRuleOutput,
  ModifyTargetGroupAttributesInput,
  ModifyTargetGroupAttributesOutput,
  ModifyTargetGroupInput,
  ModifyTargetGroupOutput,
  ModifyTrustStoreInput,
  ModifyTrustStoreOutput,
  OperationNotPermittedException,
  PriorityInUseException,
  PriorRequestNotCompleteException,
  RegisterTargetsInput,
  RegisterTargetsOutput,
  RemoveListenerCertificatesInput,
  RemoveListenerCertificatesOutput,
  RemoveTagsInput,
  RemoveTagsOutput,
  RemoveTrustStoreRevocationsInput,
  RemoveTrustStoreRevocationsOutput,
  ResourceInUseException,
  ResourceNotFoundException,
  RevocationContentNotFoundException,
  RevocationIdNotFoundException,
  RuleNotFoundException,
  SetIpAddressTypeInput,
  SetIpAddressTypeOutput,
  SetRulePrioritiesInput,
  SetRulePrioritiesOutput,
  SetSecurityGroupsInput,
  SetSecurityGroupsOutput,
  SetSubnetsInput,
  SetSubnetsOutput,
  SSLPolicyNotFoundException,
  SubnetNotFoundException,
  TargetGroupAssociationLimitException,
  TargetGroupNotFoundException,
  TooManyActionsException,
  TooManyCertificatesException,
  TooManyListenersException,
  TooManyLoadBalancersException,
  TooManyRegistrationsForTargetIdException,
  TooManyRulesException,
  TooManyTagsException,
  TooManyTargetGroupsException,
  TooManyTargetsException,
  TooManyTrustStoreRevocationEntriesException,
  TooManyTrustStoresException,
  TooManyUniqueTargetGroupsPerLoadBalancerException,
  TrustStoreAssociationNotFoundException,
  TrustStoreInUseException,
  TrustStoreNotFoundException,
  TrustStoreNotReadyException,
  UnsupportedProtocolException,
} from "./schemas.js";

export const elasticLoadBalancingV2Service: AwsServiceDefinition = {
  service: "com.amazonaws.elasticloadbalancingv2#ElasticLoadBalancing_v10",
  version: "2015-12-01",
  protocol: "awsQuery",
  signingName: "elasticloadbalancing",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elasticloadbalancing.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://elasticloadbalancing.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticloadbalancing.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticloadbalancing.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticloadbalancing.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticloadbalancing.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://elasticloadbalancing-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://elasticloadbalancing.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://elasticloadbalancing-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticloadbalancing-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticloadbalancing-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticloadbalancing-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticloadbalancing-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elasticloadbalancing.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://elasticloadbalancing.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticloadbalancing.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticloadbalancing.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticloadbalancing.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticloadbalancing.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elasticloadbalancing-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://elasticloadbalancing-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticloadbalancing-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticloadbalancing-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticloadbalancing-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticloadbalancing-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
  xmlNamespace: "http://elasticloadbalancing.amazonaws.com/doc/2015-12-01/",
};

const elasticLoadBalancingV2Errors = {
  CertificateNotFoundException: {
    name: "CertificateNotFoundException",
    code: "CertificateNotFound",
    retryable: null,
    schema: CertificateNotFoundException,
  },
  ListenerNotFoundException: {
    name: "ListenerNotFoundException",
    code: "ListenerNotFound",
    retryable: null,
    schema: ListenerNotFoundException,
  },
  TooManyCertificatesException: {
    name: "TooManyCertificatesException",
    code: "TooManyCertificates",
    retryable: null,
    schema: TooManyCertificatesException,
  },
  DuplicateTagKeysException: {
    name: "DuplicateTagKeysException",
    code: "DuplicateTagKeys",
    retryable: null,
    schema: DuplicateTagKeysException,
  },
  LoadBalancerNotFoundException: {
    name: "LoadBalancerNotFoundException",
    code: "LoadBalancerNotFound",
    retryable: null,
    schema: LoadBalancerNotFoundException,
  },
  RuleNotFoundException: {
    name: "RuleNotFoundException",
    code: "RuleNotFound",
    retryable: null,
    schema: RuleNotFoundException,
  },
  TargetGroupNotFoundException: {
    name: "TargetGroupNotFoundException",
    code: "TargetGroupNotFound",
    retryable: null,
    schema: TargetGroupNotFoundException,
  },
  TooManyTagsException: {
    name: "TooManyTagsException",
    code: "TooManyTags",
    retryable: null,
    schema: TooManyTagsException,
  },
  TrustStoreNotFoundException: {
    name: "TrustStoreNotFoundException",
    code: "TrustStoreNotFound",
    retryable: null,
    schema: TrustStoreNotFoundException,
  },
  InvalidRevocationContentException: {
    name: "InvalidRevocationContentException",
    code: "InvalidRevocationContent",
    retryable: null,
    schema: InvalidRevocationContentException,
  },
  RevocationContentNotFoundException: {
    name: "RevocationContentNotFoundException",
    code: "RevocationContentNotFound",
    retryable: null,
    schema: RevocationContentNotFoundException,
  },
  TooManyTrustStoreRevocationEntriesException: {
    name: "TooManyTrustStoreRevocationEntriesException",
    code: "TooManyTrustStoreRevocationEntries",
    retryable: null,
    schema: TooManyTrustStoreRevocationEntriesException,
  },
  ALPNPolicyNotSupportedException: {
    name: "ALPNPolicyNotSupportedException",
    code: "ALPNPolicyNotFound",
    retryable: null,
    schema: ALPNPolicyNotSupportedException,
  },
  DuplicateListenerException: {
    name: "DuplicateListenerException",
    code: "DuplicateListener",
    retryable: null,
    schema: DuplicateListenerException,
  },
  IncompatibleProtocolsException: {
    name: "IncompatibleProtocolsException",
    code: "IncompatibleProtocols",
    retryable: null,
    schema: IncompatibleProtocolsException,
  },
  InvalidConfigurationRequestException: {
    name: "InvalidConfigurationRequestException",
    code: "InvalidConfigurationRequest",
    retryable: null,
    schema: InvalidConfigurationRequestException,
  },
  InvalidLoadBalancerActionException: {
    name: "InvalidLoadBalancerActionException",
    code: "InvalidLoadBalancerAction",
    retryable: null,
    schema: InvalidLoadBalancerActionException,
  },
  SSLPolicyNotFoundException: {
    name: "SSLPolicyNotFoundException",
    code: "SSLPolicyNotFound",
    retryable: null,
    schema: SSLPolicyNotFoundException,
  },
  TargetGroupAssociationLimitException: {
    name: "TargetGroupAssociationLimitException",
    code: "TargetGroupAssociationLimit",
    retryable: null,
    schema: TargetGroupAssociationLimitException,
  },
  TooManyActionsException: {
    name: "TooManyActionsException",
    code: "TooManyActions",
    retryable: null,
    schema: TooManyActionsException,
  },
  TooManyListenersException: {
    name: "TooManyListenersException",
    code: "TooManyListeners",
    retryable: null,
    schema: TooManyListenersException,
  },
  TooManyRegistrationsForTargetIdException: {
    name: "TooManyRegistrationsForTargetIdException",
    code: "TooManyRegistrationsForTargetId",
    retryable: null,
    schema: TooManyRegistrationsForTargetIdException,
  },
  TooManyTargetsException: {
    name: "TooManyTargetsException",
    code: "TooManyTargets",
    retryable: null,
    schema: TooManyTargetsException,
  },
  TooManyUniqueTargetGroupsPerLoadBalancerException: {
    name: "TooManyUniqueTargetGroupsPerLoadBalancerException",
    code: "TooManyUniqueTargetGroupsPerLoadBalancer",
    retryable: null,
    schema: TooManyUniqueTargetGroupsPerLoadBalancerException,
  },
  TrustStoreNotReadyException: {
    name: "TrustStoreNotReadyException",
    code: "TrustStoreNotReady",
    retryable: null,
    schema: TrustStoreNotReadyException,
  },
  UnsupportedProtocolException: {
    name: "UnsupportedProtocolException",
    code: "UnsupportedProtocol",
    retryable: null,
    schema: UnsupportedProtocolException,
  },
  AllocationIdNotFoundException: {
    name: "AllocationIdNotFoundException",
    code: "AllocationIdNotFound",
    retryable: null,
    schema: AllocationIdNotFoundException,
  },
  AvailabilityZoneNotSupportedException: {
    name: "AvailabilityZoneNotSupportedException",
    code: "AvailabilityZoneNotSupported",
    retryable: null,
    schema: AvailabilityZoneNotSupportedException,
  },
  DuplicateLoadBalancerNameException: {
    name: "DuplicateLoadBalancerNameException",
    code: "DuplicateLoadBalancerName",
    retryable: null,
    schema: DuplicateLoadBalancerNameException,
  },
  InvalidSchemeException: {
    name: "InvalidSchemeException",
    code: "InvalidScheme",
    retryable: null,
    schema: InvalidSchemeException,
  },
  InvalidSecurityGroupException: {
    name: "InvalidSecurityGroupException",
    code: "InvalidSecurityGroup",
    retryable: null,
    schema: InvalidSecurityGroupException,
  },
  InvalidSubnetException: {
    name: "InvalidSubnetException",
    code: "InvalidSubnet",
    retryable: null,
    schema: InvalidSubnetException,
  },
  OperationNotPermittedException: {
    name: "OperationNotPermittedException",
    code: "OperationNotPermitted",
    retryable: null,
    schema: OperationNotPermittedException,
  },
  ResourceInUseException: {
    name: "ResourceInUseException",
    code: "ResourceInUse",
    retryable: null,
    schema: ResourceInUseException,
  },
  SubnetNotFoundException: {
    name: "SubnetNotFoundException",
    code: "SubnetNotFound",
    retryable: null,
    schema: SubnetNotFoundException,
  },
  TooManyLoadBalancersException: {
    name: "TooManyLoadBalancersException",
    code: "TooManyLoadBalancers",
    retryable: null,
    schema: TooManyLoadBalancersException,
  },
  PriorityInUseException: {
    name: "PriorityInUseException",
    code: "PriorityInUse",
    retryable: null,
    schema: PriorityInUseException,
  },
  TooManyRulesException: {
    name: "TooManyRulesException",
    code: "TooManyRules",
    retryable: null,
    schema: TooManyRulesException,
  },
  TooManyTargetGroupsException: {
    name: "TooManyTargetGroupsException",
    code: "TooManyTargetGroups",
    retryable: null,
    schema: TooManyTargetGroupsException,
  },
  DuplicateTargetGroupNameException: {
    name: "DuplicateTargetGroupNameException",
    code: "DuplicateTargetGroupName",
    retryable: null,
    schema: DuplicateTargetGroupNameException,
  },
  CaCertificatesBundleNotFoundException: {
    name: "CaCertificatesBundleNotFoundException",
    code: "CaCertificatesBundleNotFound",
    retryable: null,
    schema: CaCertificatesBundleNotFoundException,
  },
  DuplicateTrustStoreNameException: {
    name: "DuplicateTrustStoreNameException",
    code: "DuplicateTrustStoreName",
    retryable: null,
    schema: DuplicateTrustStoreNameException,
  },
  InvalidCaCertificatesBundleException: {
    name: "InvalidCaCertificatesBundleException",
    code: "InvalidCaCertificatesBundle",
    retryable: null,
    schema: InvalidCaCertificatesBundleException,
  },
  TooManyTrustStoresException: {
    name: "TooManyTrustStoresException",
    code: "TooManyTrustStores",
    retryable: null,
    schema: TooManyTrustStoresException,
  },
  DeleteAssociationSameAccountException: {
    name: "DeleteAssociationSameAccountException",
    code: "DeleteAssociationSameAccount",
    retryable: null,
    schema: DeleteAssociationSameAccountException,
  },
  TrustStoreAssociationNotFoundException: {
    name: "TrustStoreAssociationNotFoundException",
    code: "AssociationNotFound",
    retryable: null,
    schema: TrustStoreAssociationNotFoundException,
  },
  TrustStoreInUseException: {
    name: "TrustStoreInUseException",
    code: "TrustStoreInUse",
    retryable: null,
    schema: TrustStoreInUseException,
  },
  InvalidTargetException: {
    name: "InvalidTargetException",
    code: "InvalidTarget",
    retryable: null,
    schema: InvalidTargetException,
  },
  HealthUnavailableException: {
    name: "HealthUnavailableException",
    code: "HealthUnavailable",
    retryable: null,
    schema: HealthUnavailableException,
  },
  RevocationIdNotFoundException: {
    name: "RevocationIdNotFoundException",
    code: "RevocationIdNotFound",
    retryable: null,
    schema: RevocationIdNotFoundException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    code: "ResourceNotFound",
    retryable: null,
    schema: ResourceNotFoundException,
  },
  CapacityDecreaseRequestsLimitExceededException: {
    name: "CapacityDecreaseRequestsLimitExceededException",
    code: "CapacityDecreaseRequestLimitExceeded",
    retryable: null,
    schema: CapacityDecreaseRequestsLimitExceededException,
  },
  CapacityReservationPendingException: {
    name: "CapacityReservationPendingException",
    code: "CapacityReservationPending",
    retryable: null,
    schema: CapacityReservationPendingException,
  },
  CapacityUnitsLimitExceededException: {
    name: "CapacityUnitsLimitExceededException",
    code: "CapacityUnitsLimitExceeded",
    retryable: null,
    schema: CapacityUnitsLimitExceededException,
  },
  InsufficientCapacityException: {
    name: "InsufficientCapacityException",
    code: "InsufficientCapacity",
    retryable: null,
    schema: InsufficientCapacityException,
  },
  PriorRequestNotCompleteException: {
    name: "PriorRequestNotCompleteException",
    code: "PriorRequestNotComplete",
    retryable: null,
    schema: PriorRequestNotCompleteException,
  },
};

const addListenerCertificatesOperation = {
  name: "AddListenerCertificates",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      AddListenerCertificatesInput,
      "AddListenerCertificates",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ListenerArn", String(_value.ListenerArn))],
          Fx.Array.match(_value.Certificates, {
            onEmpty: () => [Fx.Tuple.make("Certificates", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.CertificateArn),
                      (_field) => [
                        Fx.Tuple.make(
                          `Certificates.member.${index1 + 1}.CertificateArn`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.IsDefault),
                      (_field) => [
                        Fx.Tuple.make(
                          `Certificates.member.${index1 + 1}.IsDefault`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
              ),
          }),
        ]),
    ),
  },
  input: AddListenerCertificatesInput,
  output: awsQueryOutput(
    "AddListenerCertificates",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(AddListenerCertificatesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      AddListenerCertificatesOutput.mapFields(
        Fx.Struct.evolve({
          Certificates: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          IsDefault: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.CertificateNotFoundException,
    elasticLoadBalancingV2Errors.ListenerNotFoundException,
    elasticLoadBalancingV2Errors.TooManyCertificatesException,
  ],
} as const;

const addTagsOperation = {
  name: "AddTags",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(AddTagsInput, "AddTags", "2015-12-01", (_value) =>
      Fx.Array.flatten([
        Fx.Array.match(_value.ResourceArns, {
          onEmpty: () => [Fx.Tuple.make("ResourceArns", "")],
          onNonEmpty: (items) =>
            Fx.Array.flatMap(items, (_item1, index1) => [
              Fx.Tuple.make(
                `ResourceArns.member.${index1 + 1}`,
                String(_item1),
              ),
            ]),
        }),
        Fx.Array.match(_value.Tags, {
          onEmpty: () => [Fx.Tuple.make("Tags", "")],
          onNonEmpty: (items) =>
            Fx.Array.flatMap(items, (_item1, index1) =>
              Fx.Array.flatten([
                [
                  Fx.Tuple.make(
                    `Tags.member.${index1 + 1}.Key`,
                    String(_item1.Key),
                  ),
                ],
                Fx.Option.getOrElse(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(_item1.Value),
                    (_field) => [
                      Fx.Tuple.make(
                        `Tags.member.${index1 + 1}.Value`,
                        String(_field),
                      ),
                    ],
                  ),
                  Fx.Array.empty,
                ),
              ]),
            ),
        }),
      ]),
    ),
  },
  input: AddTagsInput,
  output: awsQueryOutput(
    "AddTags",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(AddTagsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      AddTagsOutput,
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.DuplicateTagKeysException,
    elasticLoadBalancingV2Errors.ListenerNotFoundException,
    elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
    elasticLoadBalancingV2Errors.RuleNotFoundException,
    elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
    elasticLoadBalancingV2Errors.TooManyTagsException,
    elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
  ],
} as const;

const addTrustStoreRevocationsOperation = {
  name: "AddTrustStoreRevocations",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      AddTrustStoreRevocationsInput,
      "AddTrustStoreRevocations",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TrustStoreArn", String(_value.TrustStoreArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RevocationContents),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("RevocationContents", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.S3Bucket),
                            (_field) => [
                              Fx.Tuple.make(
                                `RevocationContents.member.${index1 + 1}.S3Bucket`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.S3Key),
                            (_field) => [
                              Fx.Tuple.make(
                                `RevocationContents.member.${index1 + 1}.S3Key`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.S3ObjectVersion),
                            (_field) => [
                              Fx.Tuple.make(
                                `RevocationContents.member.${index1 + 1}.S3ObjectVersion`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.RevocationType),
                            (_field) => [
                              Fx.Tuple.make(
                                `RevocationContents.member.${index1 + 1}.RevocationType`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: AddTrustStoreRevocationsInput,
  output: awsQueryOutput(
    "AddTrustStoreRevocations",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(AddTrustStoreRevocationsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      AddTrustStoreRevocationsOutput.mapFields(
        Fx.Struct.evolve({
          TrustStoreRevocations: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          RevocationId: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          NumberOfRevokedEntries: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.InvalidRevocationContentException,
    elasticLoadBalancingV2Errors.RevocationContentNotFoundException,
    elasticLoadBalancingV2Errors.TooManyTrustStoreRevocationEntriesException,
    elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
  ],
} as const;

const createListenerOperation = {
  name: "CreateListener",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      CreateListenerInput,
      "CreateListener",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("LoadBalancerArn", String(_value.LoadBalancerArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Protocol),
              (_field) => [Fx.Tuple.make("Protocol", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Port), (_field) => [
              Fx.Tuple.make("Port", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.SslPolicy),
              (_field) => [Fx.Tuple.make("SslPolicy", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Certificates),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Certificates", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.CertificateArn),
                            (_field) => [
                              Fx.Tuple.make(
                                `Certificates.member.${index1 + 1}.CertificateArn`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.IsDefault),
                            (_field) => [
                              Fx.Tuple.make(
                                `Certificates.member.${index1 + 1}.IsDefault`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Array.match(_value.DefaultActions, {
            onEmpty: () => [Fx.Tuple.make("DefaultActions", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      `DefaultActions.member.${index1 + 1}.Type`,
                      String(_item1.Type),
                    ),
                  ],
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.TargetGroupArn),
                      (_field) => [
                        Fx.Tuple.make(
                          `DefaultActions.member.${index1 + 1}.TargetGroupArn`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.AuthenticateOidcConfig),
                      (_field) =>
                        Fx.Array.flatten([
                          [
                            Fx.Tuple.make(
                              `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.Issuer`,
                              String(_field.Issuer),
                            ),
                          ],
                          [
                            Fx.Tuple.make(
                              `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.AuthorizationEndpoint`,
                              String(_field.AuthorizationEndpoint),
                            ),
                          ],
                          [
                            Fx.Tuple.make(
                              `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.TokenEndpoint`,
                              String(_field.TokenEndpoint),
                            ),
                          ],
                          [
                            Fx.Tuple.make(
                              `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.UserInfoEndpoint`,
                              String(_field.UserInfoEndpoint),
                            ),
                          ],
                          [
                            Fx.Tuple.make(
                              `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.ClientId`,
                              String(_field.ClientId),
                            ),
                          ],
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.ClientSecret),
                              (_field) => [
                                Fx.Tuple.make(
                                  `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.ClientSecret`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.SessionCookieName,
                              ),
                              (_field) => [
                                Fx.Tuple.make(
                                  `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.SessionCookieName`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Scope),
                              (_field) => [
                                Fx.Tuple.make(
                                  `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.Scope`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.SessionTimeout),
                              (_field) => [
                                Fx.Tuple.make(
                                  `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.SessionTimeout`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.AuthenticationRequestExtraParams,
                              ),
                              (_field) =>
                                Fx.Array.flatMap(
                                  Fx.Record.toEntries(_field),
                                  (entry4, index4) =>
                                    Fx.Array.prepend(
                                      [
                                        Fx.Tuple.make(
                                          `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.AuthenticationRequestExtraParams.entry.${index4 + 1}.value`,
                                          String(entry4[1]),
                                        ),
                                      ],
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.AuthenticationRequestExtraParams.entry.${index4 + 1}.key`,
                                        entry4[0],
                                      ),
                                    ),
                                ),
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.OnUnauthenticatedRequest,
                              ),
                              (_field) => [
                                Fx.Tuple.make(
                                  `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.OnUnauthenticatedRequest`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.UseExistingClientSecret,
                              ),
                              (_field) => [
                                Fx.Tuple.make(
                                  `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.UseExistingClientSecret`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                        ]),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        _item1.AuthenticateCognitoConfig,
                      ),
                      (_field) =>
                        Fx.Array.flatten([
                          [
                            Fx.Tuple.make(
                              `DefaultActions.member.${index1 + 1}.AuthenticateCognitoConfig.UserPoolArn`,
                              String(_field.UserPoolArn),
                            ),
                          ],
                          [
                            Fx.Tuple.make(
                              `DefaultActions.member.${index1 + 1}.AuthenticateCognitoConfig.UserPoolClientId`,
                              String(_field.UserPoolClientId),
                            ),
                          ],
                          [
                            Fx.Tuple.make(
                              `DefaultActions.member.${index1 + 1}.AuthenticateCognitoConfig.UserPoolDomain`,
                              String(_field.UserPoolDomain),
                            ),
                          ],
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.SessionCookieName,
                              ),
                              (_field) => [
                                Fx.Tuple.make(
                                  `DefaultActions.member.${index1 + 1}.AuthenticateCognitoConfig.SessionCookieName`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Scope),
                              (_field) => [
                                Fx.Tuple.make(
                                  `DefaultActions.member.${index1 + 1}.AuthenticateCognitoConfig.Scope`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.SessionTimeout),
                              (_field) => [
                                Fx.Tuple.make(
                                  `DefaultActions.member.${index1 + 1}.AuthenticateCognitoConfig.SessionTimeout`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.AuthenticationRequestExtraParams,
                              ),
                              (_field) =>
                                Fx.Array.flatMap(
                                  Fx.Record.toEntries(_field),
                                  (entry4, index4) =>
                                    Fx.Array.prepend(
                                      [
                                        Fx.Tuple.make(
                                          `DefaultActions.member.${index1 + 1}.AuthenticateCognitoConfig.AuthenticationRequestExtraParams.entry.${index4 + 1}.value`,
                                          String(entry4[1]),
                                        ),
                                      ],
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.AuthenticateCognitoConfig.AuthenticationRequestExtraParams.entry.${index4 + 1}.key`,
                                        entry4[0],
                                      ),
                                    ),
                                ),
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.OnUnauthenticatedRequest,
                              ),
                              (_field) => [
                                Fx.Tuple.make(
                                  `DefaultActions.member.${index1 + 1}.AuthenticateCognitoConfig.OnUnauthenticatedRequest`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                        ]),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.Order),
                      (_field) => [
                        Fx.Tuple.make(
                          `DefaultActions.member.${index1 + 1}.Order`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.RedirectConfig),
                      (_field) =>
                        Fx.Array.flatten([
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Protocol),
                              (_field) => [
                                Fx.Tuple.make(
                                  `DefaultActions.member.${index1 + 1}.RedirectConfig.Protocol`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Port),
                              (_field) => [
                                Fx.Tuple.make(
                                  `DefaultActions.member.${index1 + 1}.RedirectConfig.Port`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Host),
                              (_field) => [
                                Fx.Tuple.make(
                                  `DefaultActions.member.${index1 + 1}.RedirectConfig.Host`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Path),
                              (_field) => [
                                Fx.Tuple.make(
                                  `DefaultActions.member.${index1 + 1}.RedirectConfig.Path`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Query),
                              (_field) => [
                                Fx.Tuple.make(
                                  `DefaultActions.member.${index1 + 1}.RedirectConfig.Query`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          [
                            Fx.Tuple.make(
                              `DefaultActions.member.${index1 + 1}.RedirectConfig.StatusCode`,
                              String(_field.StatusCode),
                            ),
                          ],
                        ]),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.FixedResponseConfig),
                      (_field) =>
                        Fx.Array.flatten([
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MessageBody),
                              (_field) => [
                                Fx.Tuple.make(
                                  `DefaultActions.member.${index1 + 1}.FixedResponseConfig.MessageBody`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          [
                            Fx.Tuple.make(
                              `DefaultActions.member.${index1 + 1}.FixedResponseConfig.StatusCode`,
                              String(_field.StatusCode),
                            ),
                          ],
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.ContentType),
                              (_field) => [
                                Fx.Tuple.make(
                                  `DefaultActions.member.${index1 + 1}.FixedResponseConfig.ContentType`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                        ]),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.ForwardConfig),
                      (_field) =>
                        Fx.Array.flatten([
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.TargetGroups),
                              (_field) =>
                                Fx.Array.match(_field, {
                                  onEmpty: () => [
                                    Fx.Tuple.make(
                                      `DefaultActions.member.${index1 + 1}.ForwardConfig.TargetGroups`,
                                      "",
                                    ),
                                  ],
                                  onNonEmpty: (items) =>
                                    Fx.Array.flatMap(items, (_item4, index4) =>
                                      Fx.Array.flatten([
                                        Fx.Option.getOrElse(
                                          Fx.Option.map(
                                            Fx.Option.fromUndefinedOr(
                                              _item4.TargetGroupArn,
                                            ),
                                            (_field) => [
                                              Fx.Tuple.make(
                                                `DefaultActions.member.${index1 + 1}.ForwardConfig.TargetGroups.member.${index4 + 1}.TargetGroupArn`,
                                                String(_field),
                                              ),
                                            ],
                                          ),
                                          Fx.Array.empty,
                                        ),
                                        Fx.Option.getOrElse(
                                          Fx.Option.map(
                                            Fx.Option.fromUndefinedOr(
                                              _item4.Weight,
                                            ),
                                            (_field) => [
                                              Fx.Tuple.make(
                                                `DefaultActions.member.${index1 + 1}.ForwardConfig.TargetGroups.member.${index4 + 1}.Weight`,
                                                String(_field),
                                              ),
                                            ],
                                          ),
                                          Fx.Array.empty,
                                        ),
                                      ]),
                                    ),
                                }),
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.TargetGroupStickinessConfig,
                              ),
                              (_field) =>
                                Fx.Array.flatten([
                                  Fx.Option.getOrElse(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(_field.Enabled),
                                      (_field) => [
                                        Fx.Tuple.make(
                                          `DefaultActions.member.${index1 + 1}.ForwardConfig.TargetGroupStickinessConfig.Enabled`,
                                          String(_field),
                                        ),
                                      ],
                                    ),
                                    Fx.Array.empty,
                                  ),
                                  Fx.Option.getOrElse(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(
                                        _field.DurationSeconds,
                                      ),
                                      (_field) => [
                                        Fx.Tuple.make(
                                          `DefaultActions.member.${index1 + 1}.ForwardConfig.TargetGroupStickinessConfig.DurationSeconds`,
                                          String(_field),
                                        ),
                                      ],
                                    ),
                                    Fx.Array.empty,
                                  ),
                                ]),
                            ),
                            Fx.Array.empty,
                          ),
                        ]),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.JwtValidationConfig),
                      (_field) =>
                        Fx.Array.flatten([
                          [
                            Fx.Tuple.make(
                              `DefaultActions.member.${index1 + 1}.JwtValidationConfig.JwksEndpoint`,
                              String(_field.JwksEndpoint),
                            ),
                          ],
                          [
                            Fx.Tuple.make(
                              `DefaultActions.member.${index1 + 1}.JwtValidationConfig.Issuer`,
                              String(_field.Issuer),
                            ),
                          ],
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.AdditionalClaims,
                              ),
                              (_field) =>
                                Fx.Array.match(_field, {
                                  onEmpty: () => [
                                    Fx.Tuple.make(
                                      `DefaultActions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims`,
                                      "",
                                    ),
                                  ],
                                  onNonEmpty: (items) =>
                                    Fx.Array.flatMap(items, (_item4, index4) =>
                                      Fx.Array.flatten([
                                        [
                                          Fx.Tuple.make(
                                            `DefaultActions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims.member.${index4 + 1}.Format`,
                                            String(_item4.Format),
                                          ),
                                        ],
                                        [
                                          Fx.Tuple.make(
                                            `DefaultActions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims.member.${index4 + 1}.Name`,
                                            String(_item4.Name),
                                          ),
                                        ],
                                        Fx.Array.match(_item4.Values, {
                                          onEmpty: () => [
                                            Fx.Tuple.make(
                                              `DefaultActions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims.member.${index4 + 1}.Values`,
                                              "",
                                            ),
                                          ],
                                          onNonEmpty: (items) =>
                                            Fx.Array.flatMap(
                                              items,
                                              (_item6, index6) => [
                                                Fx.Tuple.make(
                                                  `DefaultActions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims.member.${index4 + 1}.Values.member.${index6 + 1}`,
                                                  String(_item6),
                                                ),
                                              ],
                                            ),
                                        }),
                                      ]),
                                    ),
                                }),
                            ),
                            Fx.Array.empty,
                          ),
                        ]),
                    ),
                    Fx.Array.empty,
                  ),
                ]),
              ),
          }),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AlpnPolicy),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("AlpnPolicy", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        `AlpnPolicy.member.${index1 + 1}`,
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          `Tags.member.${index1 + 1}.Key`,
                          String(_item1.Key),
                        ),
                      ],
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_item1.Value),
                          (_field) => [
                            Fx.Tuple.make(
                              `Tags.member.${index1 + 1}.Value`,
                              String(_field),
                            ),
                          ],
                        ),
                        Fx.Array.empty,
                      ),
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MutualAuthentication),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.Mode),
                      (_field) => [
                        Fx.Tuple.make(
                          "MutualAuthentication.Mode",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.TrustStoreArn),
                      (_field) => [
                        Fx.Tuple.make(
                          "MutualAuthentication.TrustStoreArn",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        _field.IgnoreClientCertificateExpiry,
                      ),
                      (_field) => [
                        Fx.Tuple.make(
                          "MutualAuthentication.IgnoreClientCertificateExpiry",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        _field.TrustStoreAssociationStatus,
                      ),
                      (_field) => [
                        Fx.Tuple.make(
                          "MutualAuthentication.TrustStoreAssociationStatus",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        _field.AdvertiseTrustStoreCaNames,
                      ),
                      (_field) => [
                        Fx.Tuple.make(
                          "MutualAuthentication.AdvertiseTrustStoreCaNames",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateListenerInput,
  output: awsQueryOutput(
    "CreateListener",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateListenerOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateListenerOutput.mapFields(
        Fx.Struct.evolve({
          Listeners: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Port: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          Certificates: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value.mapFields(
                                        Fx.Struct.evolve({
                                          IsDefault: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          DefaultActions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value.mapFields(
                                      Fx.Struct.evolve({
                                        AuthenticateOidcConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                SessionTimeout: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                                AuthenticationRequestExtraParams:
                                                  (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Struct({
                                                        entry:
                                                          Schema.ArrayEnsure(
                                                            Schema.Struct({
                                                              key: field.schema
                                                                .key,
                                                              value:
                                                                field.schema
                                                                  .value,
                                                            }),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: (
                                                                    rows,
                                                                  ) =>
                                                                    Fx.Record.fromEntries(
                                                                      Fx.Array.map(
                                                                        rows,
                                                                        (row) =>
                                                                          Fx.Tuple.make(
                                                                            row.key,
                                                                            row.value,
                                                                          ),
                                                                      ),
                                                                    ),
                                                                  encode: (
                                                                    value,
                                                                  ) =>
                                                                    Fx.Array.map(
                                                                      Fx.Record.toEntries(
                                                                        value,
                                                                      ),
                                                                      (
                                                                        pair,
                                                                      ) => ({
                                                                        key: pair[0],
                                                                        value:
                                                                          pair[1],
                                                                      }),
                                                                    ),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                entry: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                entry: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ),
                                                UseExistingClientSecret: (
                                                  field,
                                                ) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                              }),
                                            ),
                                          ),
                                        AuthenticateCognitoConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                SessionTimeout: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                                AuthenticationRequestExtraParams:
                                                  (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Struct({
                                                        entry:
                                                          Schema.ArrayEnsure(
                                                            Schema.Struct({
                                                              key: field.schema
                                                                .key,
                                                              value:
                                                                field.schema
                                                                  .value,
                                                            }),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: (
                                                                    rows,
                                                                  ) =>
                                                                    Fx.Record.fromEntries(
                                                                      Fx.Array.map(
                                                                        rows,
                                                                        (row) =>
                                                                          Fx.Tuple.make(
                                                                            row.key,
                                                                            row.value,
                                                                          ),
                                                                      ),
                                                                    ),
                                                                  encode: (
                                                                    value,
                                                                  ) =>
                                                                    Fx.Array.map(
                                                                      Fx.Record.toEntries(
                                                                        value,
                                                                      ),
                                                                      (
                                                                        pair,
                                                                      ) => ({
                                                                        key: pair[0],
                                                                        value:
                                                                          pair[1],
                                                                      }),
                                                                    ),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                entry: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                entry: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ),
                                              }),
                                            ),
                                          ),
                                        Order: (field) =>
                                          Schema.optionalKey(
                                            Schema.toCodecStringTree(
                                              field.schema,
                                            ),
                                          ),
                                        ForwardConfig: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  TargetGroups: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Struct({
                                                          member:
                                                            Schema.ArrayEnsure(
                                                              Schema.Union([
                                                                Schema.Literal(
                                                                  "",
                                                                ).pipe(
                                                                  Schema.decodeTo(
                                                                    Schema.toType(
                                                                      field
                                                                        .schema
                                                                        .value,
                                                                    ),
                                                                    Fx.SchemaTransformation.transform(
                                                                      {
                                                                        decode:
                                                                          () => ({}),
                                                                        encode:
                                                                          () =>
                                                                            "",
                                                                      },
                                                                    ),
                                                                  ),
                                                                ),
                                                                field.schema.value.mapFields(
                                                                  Fx.Struct.evolve(
                                                                    {
                                                                      Weight: (
                                                                        field,
                                                                      ) =>
                                                                        Schema.optionalKey(
                                                                          Schema.toCodecStringTree(
                                                                            field.schema,
                                                                          ),
                                                                        ),
                                                                    },
                                                                  ),
                                                                ),
                                                              ]),
                                                            ),
                                                        }).pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: ({
                                                                  member:
                                                                    content,
                                                                }) => content,
                                                                encode: (
                                                                  content,
                                                                ) => ({
                                                                  member:
                                                                    content,
                                                                }),
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        Schema.Trim.check(
                                                          Schema.isMaxLength(0),
                                                        ).pipe(
                                                          Schema.decodeTo(
                                                            Schema.Tuple([]),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: () =>
                                                                  [] as const,
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                  TargetGroupStickinessConfig: (
                                                    field,
                                                  ) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Literal("").pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode:
                                                                  () => ({}),
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        field.schema.mapFields(
                                                          Fx.Struct.evolve({
                                                            Enabled: (field) =>
                                                              Schema.optionalKey(
                                                                Schema.toCodecStringTree(
                                                                  field.schema,
                                                                ),
                                                              ),
                                                            DurationSeconds: (
                                                              field,
                                                            ) =>
                                                              Schema.optionalKey(
                                                                Schema.toCodecStringTree(
                                                                  field.schema,
                                                                ),
                                                              ),
                                                          }),
                                                        ),
                                                      ]),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                        JwtValidationConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                AdditionalClaims: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.Union([
                                                      Schema.Struct({
                                                        member:
                                                          Schema.ArrayEnsure(
                                                            field.schema.value.mapFields(
                                                              Fx.Struct.evolve({
                                                                Values: (
                                                                  field,
                                                                ) =>
                                                                  Schema.Union([
                                                                    Schema.Struct(
                                                                      {
                                                                        member:
                                                                          Schema.ArrayEnsure(
                                                                            field.value,
                                                                          ),
                                                                      },
                                                                    ).pipe(
                                                                      Schema.decodeTo(
                                                                        Schema.toType(
                                                                          field,
                                                                        ),
                                                                        Fx.SchemaTransformation.transform(
                                                                          {
                                                                            decode:
                                                                              ({
                                                                                member:
                                                                                  content,
                                                                              }) =>
                                                                                content,
                                                                            encode:
                                                                              (
                                                                                content,
                                                                              ) => ({
                                                                                member:
                                                                                  content,
                                                                              }),
                                                                          },
                                                                        ),
                                                                      ),
                                                                    ),
                                                                    Schema.Trim.check(
                                                                      Schema.isMaxLength(
                                                                        0,
                                                                      ),
                                                                    ).pipe(
                                                                      Schema.decodeTo(
                                                                        Schema.Tuple(
                                                                          [],
                                                                        ),
                                                                        Fx.SchemaTransformation.transform(
                                                                          {
                                                                            decode:
                                                                              () =>
                                                                                [] as const,
                                                                            encode:
                                                                              () =>
                                                                                "",
                                                                          },
                                                                        ),
                                                                      ),
                                                                    ),
                                                                  ]),
                                                              }),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                member: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                member: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                      Schema.Trim.check(
                                                        Schema.isMaxLength(0),
                                                      ).pipe(
                                                        Schema.decodeTo(
                                                          Schema.Tuple([]),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: () =>
                                                                [] as const,
                                                              encode: () => "",
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                              }),
                                            ),
                                          ),
                                      }),
                                    ),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          AlpnPolicy: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          MutualAuthentication: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.mapFields(
                                  Fx.Struct.evolve({
                                    IgnoreClientCertificateExpiry: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.ALPNPolicyNotSupportedException,
    elasticLoadBalancingV2Errors.CertificateNotFoundException,
    elasticLoadBalancingV2Errors.DuplicateListenerException,
    elasticLoadBalancingV2Errors.IncompatibleProtocolsException,
    elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
    elasticLoadBalancingV2Errors.InvalidLoadBalancerActionException,
    elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
    elasticLoadBalancingV2Errors.SSLPolicyNotFoundException,
    elasticLoadBalancingV2Errors.TargetGroupAssociationLimitException,
    elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
    elasticLoadBalancingV2Errors.TooManyActionsException,
    elasticLoadBalancingV2Errors.TooManyCertificatesException,
    elasticLoadBalancingV2Errors.TooManyListenersException,
    elasticLoadBalancingV2Errors.TooManyRegistrationsForTargetIdException,
    elasticLoadBalancingV2Errors.TooManyTagsException,
    elasticLoadBalancingV2Errors.TooManyTargetsException,
    elasticLoadBalancingV2Errors.TooManyUniqueTargetGroupsPerLoadBalancerException,
    elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
    elasticLoadBalancingV2Errors.TrustStoreNotReadyException,
    elasticLoadBalancingV2Errors.UnsupportedProtocolException,
  ],
} as const;

const createLoadBalancerOperation = {
  name: "CreateLoadBalancer",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      CreateLoadBalancerInput,
      "CreateLoadBalancer",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("Name", String(_value.Name))],
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Subnets), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Subnets", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) => [
                    Fx.Tuple.make(
                      `Subnets.member.${index1 + 1}`,
                      String(_item1),
                    ),
                  ]),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.SubnetMappings),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("SubnetMappings", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.SubnetId),
                            (_field) => [
                              Fx.Tuple.make(
                                `SubnetMappings.member.${index1 + 1}.SubnetId`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.AllocationId),
                            (_field) => [
                              Fx.Tuple.make(
                                `SubnetMappings.member.${index1 + 1}.AllocationId`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _item1.PrivateIPv4Address,
                            ),
                            (_field) => [
                              Fx.Tuple.make(
                                `SubnetMappings.member.${index1 + 1}.PrivateIPv4Address`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.IPv6Address),
                            (_field) => [
                              Fx.Tuple.make(
                                `SubnetMappings.member.${index1 + 1}.IPv6Address`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _item1.SourceNatIpv6Prefix,
                            ),
                            (_field) => [
                              Fx.Tuple.make(
                                `SubnetMappings.member.${index1 + 1}.SourceNatIpv6Prefix`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.SecurityGroups),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("SecurityGroups", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        `SecurityGroups.member.${index1 + 1}`,
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Scheme),
              (_field) => [Fx.Tuple.make("Scheme", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          `Tags.member.${index1 + 1}.Key`,
                          String(_item1.Key),
                        ),
                      ],
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_item1.Value),
                          (_field) => [
                            Fx.Tuple.make(
                              `Tags.member.${index1 + 1}.Value`,
                              String(_field),
                            ),
                          ],
                        ),
                        Fx.Array.empty,
                      ),
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Type), (_field) => [
              Fx.Tuple.make("Type", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.IpAddressType),
              (_field) => [Fx.Tuple.make("IpAddressType", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CustomerOwnedIpv4Pool),
              (_field) => [
                Fx.Tuple.make("CustomerOwnedIpv4Pool", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.EnablePrefixForIpv6SourceNat),
              (_field) => [
                Fx.Tuple.make("EnablePrefixForIpv6SourceNat", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.IpamPools),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.Ipv4IpamPoolId),
                      (_field) => [
                        Fx.Tuple.make(
                          "IpamPools.Ipv4IpamPoolId",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateLoadBalancerInput,
  output: awsQueryOutput(
    "CreateLoadBalancer",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateLoadBalancerOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateLoadBalancerOutput.mapFields(
        Fx.Struct.evolve({
          LoadBalancers: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          State: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          AvailabilityZones: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value.mapFields(
                                        Fx.Struct.evolve({
                                          LoadBalancerAddresses: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  member: Schema.ArrayEnsure(
                                                    Schema.Union([
                                                      Schema.Literal("").pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema.value,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode:
                                                                () => ({}),
                                                              encode: () => "",
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                      field.schema.value,
                                                    ]),
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          member: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          member: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                          SourceNatIpv6Prefixes: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  member: Schema.ArrayEnsure(
                                                    field.schema.value,
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          member: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          member: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          SecurityGroups: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          IpamPools: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.AllocationIdNotFoundException,
    elasticLoadBalancingV2Errors.AvailabilityZoneNotSupportedException,
    elasticLoadBalancingV2Errors.DuplicateLoadBalancerNameException,
    elasticLoadBalancingV2Errors.DuplicateTagKeysException,
    elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
    elasticLoadBalancingV2Errors.InvalidSchemeException,
    elasticLoadBalancingV2Errors.InvalidSecurityGroupException,
    elasticLoadBalancingV2Errors.InvalidSubnetException,
    elasticLoadBalancingV2Errors.OperationNotPermittedException,
    elasticLoadBalancingV2Errors.ResourceInUseException,
    elasticLoadBalancingV2Errors.SubnetNotFoundException,
    elasticLoadBalancingV2Errors.TooManyLoadBalancersException,
    elasticLoadBalancingV2Errors.TooManyTagsException,
  ],
} as const;

const createRuleOperation = {
  name: "CreateRule",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      CreateRuleInput,
      "CreateRule",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ListenerArn", String(_value.ListenerArn))],
          Fx.Array.match(_value.Conditions, {
            onEmpty: () => [Fx.Tuple.make("Conditions", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.Field),
                      (_field) => [
                        Fx.Tuple.make(
                          `Conditions.member.${index1 + 1}.Field`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.Values),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              `Conditions.member.${index1 + 1}.Values`,
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item3, index3) => [
                              Fx.Tuple.make(
                                `Conditions.member.${index1 + 1}.Values.member.${index3 + 1}`,
                                String(_item3),
                              ),
                            ]),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.HostHeaderConfig),
                      (_field) =>
                        Fx.Array.flatten([
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Values),
                              (_field) =>
                                Fx.Array.match(_field, {
                                  onEmpty: () => [
                                    Fx.Tuple.make(
                                      `Conditions.member.${index1 + 1}.HostHeaderConfig.Values`,
                                      "",
                                    ),
                                  ],
                                  onNonEmpty: (items) =>
                                    Fx.Array.flatMap(
                                      items,
                                      (_item4, index4) => [
                                        Fx.Tuple.make(
                                          `Conditions.member.${index1 + 1}.HostHeaderConfig.Values.member.${index4 + 1}`,
                                          String(_item4),
                                        ),
                                      ],
                                    ),
                                }),
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.RegexValues),
                              (_field) =>
                                Fx.Array.match(_field, {
                                  onEmpty: () => [
                                    Fx.Tuple.make(
                                      `Conditions.member.${index1 + 1}.HostHeaderConfig.RegexValues`,
                                      "",
                                    ),
                                  ],
                                  onNonEmpty: (items) =>
                                    Fx.Array.flatMap(
                                      items,
                                      (_item4, index4) => [
                                        Fx.Tuple.make(
                                          `Conditions.member.${index1 + 1}.HostHeaderConfig.RegexValues.member.${index4 + 1}`,
                                          String(_item4),
                                        ),
                                      ],
                                    ),
                                }),
                            ),
                            Fx.Array.empty,
                          ),
                        ]),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.PathPatternConfig),
                      (_field) =>
                        Fx.Array.flatten([
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Values),
                              (_field) =>
                                Fx.Array.match(_field, {
                                  onEmpty: () => [
                                    Fx.Tuple.make(
                                      `Conditions.member.${index1 + 1}.PathPatternConfig.Values`,
                                      "",
                                    ),
                                  ],
                                  onNonEmpty: (items) =>
                                    Fx.Array.flatMap(
                                      items,
                                      (_item4, index4) => [
                                        Fx.Tuple.make(
                                          `Conditions.member.${index1 + 1}.PathPatternConfig.Values.member.${index4 + 1}`,
                                          String(_item4),
                                        ),
                                      ],
                                    ),
                                }),
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.RegexValues),
                              (_field) =>
                                Fx.Array.match(_field, {
                                  onEmpty: () => [
                                    Fx.Tuple.make(
                                      `Conditions.member.${index1 + 1}.PathPatternConfig.RegexValues`,
                                      "",
                                    ),
                                  ],
                                  onNonEmpty: (items) =>
                                    Fx.Array.flatMap(
                                      items,
                                      (_item4, index4) => [
                                        Fx.Tuple.make(
                                          `Conditions.member.${index1 + 1}.PathPatternConfig.RegexValues.member.${index4 + 1}`,
                                          String(_item4),
                                        ),
                                      ],
                                    ),
                                }),
                            ),
                            Fx.Array.empty,
                          ),
                        ]),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.HttpHeaderConfig),
                      (_field) =>
                        Fx.Array.flatten([
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.HttpHeaderName),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Conditions.member.${index1 + 1}.HttpHeaderConfig.HttpHeaderName`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Values),
                              (_field) =>
                                Fx.Array.match(_field, {
                                  onEmpty: () => [
                                    Fx.Tuple.make(
                                      `Conditions.member.${index1 + 1}.HttpHeaderConfig.Values`,
                                      "",
                                    ),
                                  ],
                                  onNonEmpty: (items) =>
                                    Fx.Array.flatMap(
                                      items,
                                      (_item4, index4) => [
                                        Fx.Tuple.make(
                                          `Conditions.member.${index1 + 1}.HttpHeaderConfig.Values.member.${index4 + 1}`,
                                          String(_item4),
                                        ),
                                      ],
                                    ),
                                }),
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.RegexValues),
                              (_field) =>
                                Fx.Array.match(_field, {
                                  onEmpty: () => [
                                    Fx.Tuple.make(
                                      `Conditions.member.${index1 + 1}.HttpHeaderConfig.RegexValues`,
                                      "",
                                    ),
                                  ],
                                  onNonEmpty: (items) =>
                                    Fx.Array.flatMap(
                                      items,
                                      (_item4, index4) => [
                                        Fx.Tuple.make(
                                          `Conditions.member.${index1 + 1}.HttpHeaderConfig.RegexValues.member.${index4 + 1}`,
                                          String(_item4),
                                        ),
                                      ],
                                    ),
                                }),
                            ),
                            Fx.Array.empty,
                          ),
                        ]),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.QueryStringConfig),
                      (_field) =>
                        Fx.Array.flatten([
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Values),
                              (_field) =>
                                Fx.Array.match(_field, {
                                  onEmpty: () => [
                                    Fx.Tuple.make(
                                      `Conditions.member.${index1 + 1}.QueryStringConfig.Values`,
                                      "",
                                    ),
                                  ],
                                  onNonEmpty: (items) =>
                                    Fx.Array.flatMap(items, (_item4, index4) =>
                                      Fx.Array.flatten([
                                        Fx.Option.getOrElse(
                                          Fx.Option.map(
                                            Fx.Option.fromUndefinedOr(
                                              _item4.Key,
                                            ),
                                            (_field) => [
                                              Fx.Tuple.make(
                                                `Conditions.member.${index1 + 1}.QueryStringConfig.Values.member.${index4 + 1}.Key`,
                                                String(_field),
                                              ),
                                            ],
                                          ),
                                          Fx.Array.empty,
                                        ),
                                        Fx.Option.getOrElse(
                                          Fx.Option.map(
                                            Fx.Option.fromUndefinedOr(
                                              _item4.Value,
                                            ),
                                            (_field) => [
                                              Fx.Tuple.make(
                                                `Conditions.member.${index1 + 1}.QueryStringConfig.Values.member.${index4 + 1}.Value`,
                                                String(_field),
                                              ),
                                            ],
                                          ),
                                          Fx.Array.empty,
                                        ),
                                      ]),
                                    ),
                                }),
                            ),
                            Fx.Array.empty,
                          ),
                        ]),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.HttpRequestMethodConfig),
                      (_field) =>
                        Fx.Array.flatten([
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Values),
                              (_field) =>
                                Fx.Array.match(_field, {
                                  onEmpty: () => [
                                    Fx.Tuple.make(
                                      `Conditions.member.${index1 + 1}.HttpRequestMethodConfig.Values`,
                                      "",
                                    ),
                                  ],
                                  onNonEmpty: (items) =>
                                    Fx.Array.flatMap(
                                      items,
                                      (_item4, index4) => [
                                        Fx.Tuple.make(
                                          `Conditions.member.${index1 + 1}.HttpRequestMethodConfig.Values.member.${index4 + 1}`,
                                          String(_item4),
                                        ),
                                      ],
                                    ),
                                }),
                            ),
                            Fx.Array.empty,
                          ),
                        ]),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.SourceIpConfig),
                      (_field) =>
                        Fx.Array.flatten([
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Values),
                              (_field) =>
                                Fx.Array.match(_field, {
                                  onEmpty: () => [
                                    Fx.Tuple.make(
                                      `Conditions.member.${index1 + 1}.SourceIpConfig.Values`,
                                      "",
                                    ),
                                  ],
                                  onNonEmpty: (items) =>
                                    Fx.Array.flatMap(
                                      items,
                                      (_item4, index4) => [
                                        Fx.Tuple.make(
                                          `Conditions.member.${index1 + 1}.SourceIpConfig.Values.member.${index4 + 1}`,
                                          String(_item4),
                                        ),
                                      ],
                                    ),
                                }),
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.IpAddressType),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Conditions.member.${index1 + 1}.SourceIpConfig.IpAddressType`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                        ]),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.RegexValues),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              `Conditions.member.${index1 + 1}.RegexValues`,
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item3, index3) => [
                              Fx.Tuple.make(
                                `Conditions.member.${index1 + 1}.RegexValues.member.${index3 + 1}`,
                                String(_item3),
                              ),
                            ]),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                ]),
              ),
          }),
          [Fx.Tuple.make("Priority", String(_value.Priority))],
          Fx.Array.match(_value.Actions, {
            onEmpty: () => [Fx.Tuple.make("Actions", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      `Actions.member.${index1 + 1}.Type`,
                      String(_item1.Type),
                    ),
                  ],
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.TargetGroupArn),
                      (_field) => [
                        Fx.Tuple.make(
                          `Actions.member.${index1 + 1}.TargetGroupArn`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.AuthenticateOidcConfig),
                      (_field) =>
                        Fx.Array.flatten([
                          [
                            Fx.Tuple.make(
                              `Actions.member.${index1 + 1}.AuthenticateOidcConfig.Issuer`,
                              String(_field.Issuer),
                            ),
                          ],
                          [
                            Fx.Tuple.make(
                              `Actions.member.${index1 + 1}.AuthenticateOidcConfig.AuthorizationEndpoint`,
                              String(_field.AuthorizationEndpoint),
                            ),
                          ],
                          [
                            Fx.Tuple.make(
                              `Actions.member.${index1 + 1}.AuthenticateOidcConfig.TokenEndpoint`,
                              String(_field.TokenEndpoint),
                            ),
                          ],
                          [
                            Fx.Tuple.make(
                              `Actions.member.${index1 + 1}.AuthenticateOidcConfig.UserInfoEndpoint`,
                              String(_field.UserInfoEndpoint),
                            ),
                          ],
                          [
                            Fx.Tuple.make(
                              `Actions.member.${index1 + 1}.AuthenticateOidcConfig.ClientId`,
                              String(_field.ClientId),
                            ),
                          ],
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.ClientSecret),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.AuthenticateOidcConfig.ClientSecret`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.SessionCookieName,
                              ),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.AuthenticateOidcConfig.SessionCookieName`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Scope),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.AuthenticateOidcConfig.Scope`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.SessionTimeout),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.AuthenticateOidcConfig.SessionTimeout`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.AuthenticationRequestExtraParams,
                              ),
                              (_field) =>
                                Fx.Array.flatMap(
                                  Fx.Record.toEntries(_field),
                                  (entry4, index4) =>
                                    Fx.Array.prepend(
                                      [
                                        Fx.Tuple.make(
                                          `Actions.member.${index1 + 1}.AuthenticateOidcConfig.AuthenticationRequestExtraParams.entry.${index4 + 1}.value`,
                                          String(entry4[1]),
                                        ),
                                      ],
                                      Fx.Tuple.make(
                                        `Actions.member.${index1 + 1}.AuthenticateOidcConfig.AuthenticationRequestExtraParams.entry.${index4 + 1}.key`,
                                        entry4[0],
                                      ),
                                    ),
                                ),
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.OnUnauthenticatedRequest,
                              ),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.AuthenticateOidcConfig.OnUnauthenticatedRequest`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.UseExistingClientSecret,
                              ),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.AuthenticateOidcConfig.UseExistingClientSecret`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                        ]),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        _item1.AuthenticateCognitoConfig,
                      ),
                      (_field) =>
                        Fx.Array.flatten([
                          [
                            Fx.Tuple.make(
                              `Actions.member.${index1 + 1}.AuthenticateCognitoConfig.UserPoolArn`,
                              String(_field.UserPoolArn),
                            ),
                          ],
                          [
                            Fx.Tuple.make(
                              `Actions.member.${index1 + 1}.AuthenticateCognitoConfig.UserPoolClientId`,
                              String(_field.UserPoolClientId),
                            ),
                          ],
                          [
                            Fx.Tuple.make(
                              `Actions.member.${index1 + 1}.AuthenticateCognitoConfig.UserPoolDomain`,
                              String(_field.UserPoolDomain),
                            ),
                          ],
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.SessionCookieName,
                              ),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.AuthenticateCognitoConfig.SessionCookieName`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Scope),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.AuthenticateCognitoConfig.Scope`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.SessionTimeout),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.AuthenticateCognitoConfig.SessionTimeout`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.AuthenticationRequestExtraParams,
                              ),
                              (_field) =>
                                Fx.Array.flatMap(
                                  Fx.Record.toEntries(_field),
                                  (entry4, index4) =>
                                    Fx.Array.prepend(
                                      [
                                        Fx.Tuple.make(
                                          `Actions.member.${index1 + 1}.AuthenticateCognitoConfig.AuthenticationRequestExtraParams.entry.${index4 + 1}.value`,
                                          String(entry4[1]),
                                        ),
                                      ],
                                      Fx.Tuple.make(
                                        `Actions.member.${index1 + 1}.AuthenticateCognitoConfig.AuthenticationRequestExtraParams.entry.${index4 + 1}.key`,
                                        entry4[0],
                                      ),
                                    ),
                                ),
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.OnUnauthenticatedRequest,
                              ),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.AuthenticateCognitoConfig.OnUnauthenticatedRequest`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                        ]),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.Order),
                      (_field) => [
                        Fx.Tuple.make(
                          `Actions.member.${index1 + 1}.Order`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.RedirectConfig),
                      (_field) =>
                        Fx.Array.flatten([
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Protocol),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.RedirectConfig.Protocol`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Port),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.RedirectConfig.Port`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Host),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.RedirectConfig.Host`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Path),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.RedirectConfig.Path`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Query),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.RedirectConfig.Query`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          [
                            Fx.Tuple.make(
                              `Actions.member.${index1 + 1}.RedirectConfig.StatusCode`,
                              String(_field.StatusCode),
                            ),
                          ],
                        ]),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.FixedResponseConfig),
                      (_field) =>
                        Fx.Array.flatten([
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MessageBody),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.FixedResponseConfig.MessageBody`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          [
                            Fx.Tuple.make(
                              `Actions.member.${index1 + 1}.FixedResponseConfig.StatusCode`,
                              String(_field.StatusCode),
                            ),
                          ],
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.ContentType),
                              (_field) => [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.FixedResponseConfig.ContentType`,
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                        ]),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.ForwardConfig),
                      (_field) =>
                        Fx.Array.flatten([
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.TargetGroups),
                              (_field) =>
                                Fx.Array.match(_field, {
                                  onEmpty: () => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.ForwardConfig.TargetGroups`,
                                      "",
                                    ),
                                  ],
                                  onNonEmpty: (items) =>
                                    Fx.Array.flatMap(items, (_item4, index4) =>
                                      Fx.Array.flatten([
                                        Fx.Option.getOrElse(
                                          Fx.Option.map(
                                            Fx.Option.fromUndefinedOr(
                                              _item4.TargetGroupArn,
                                            ),
                                            (_field) => [
                                              Fx.Tuple.make(
                                                `Actions.member.${index1 + 1}.ForwardConfig.TargetGroups.member.${index4 + 1}.TargetGroupArn`,
                                                String(_field),
                                              ),
                                            ],
                                          ),
                                          Fx.Array.empty,
                                        ),
                                        Fx.Option.getOrElse(
                                          Fx.Option.map(
                                            Fx.Option.fromUndefinedOr(
                                              _item4.Weight,
                                            ),
                                            (_field) => [
                                              Fx.Tuple.make(
                                                `Actions.member.${index1 + 1}.ForwardConfig.TargetGroups.member.${index4 + 1}.Weight`,
                                                String(_field),
                                              ),
                                            ],
                                          ),
                                          Fx.Array.empty,
                                        ),
                                      ]),
                                    ),
                                }),
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.TargetGroupStickinessConfig,
                              ),
                              (_field) =>
                                Fx.Array.flatten([
                                  Fx.Option.getOrElse(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(_field.Enabled),
                                      (_field) => [
                                        Fx.Tuple.make(
                                          `Actions.member.${index1 + 1}.ForwardConfig.TargetGroupStickinessConfig.Enabled`,
                                          String(_field),
                                        ),
                                      ],
                                    ),
                                    Fx.Array.empty,
                                  ),
                                  Fx.Option.getOrElse(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(
                                        _field.DurationSeconds,
                                      ),
                                      (_field) => [
                                        Fx.Tuple.make(
                                          `Actions.member.${index1 + 1}.ForwardConfig.TargetGroupStickinessConfig.DurationSeconds`,
                                          String(_field),
                                        ),
                                      ],
                                    ),
                                    Fx.Array.empty,
                                  ),
                                ]),
                            ),
                            Fx.Array.empty,
                          ),
                        ]),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.JwtValidationConfig),
                      (_field) =>
                        Fx.Array.flatten([
                          [
                            Fx.Tuple.make(
                              `Actions.member.${index1 + 1}.JwtValidationConfig.JwksEndpoint`,
                              String(_field.JwksEndpoint),
                            ),
                          ],
                          [
                            Fx.Tuple.make(
                              `Actions.member.${index1 + 1}.JwtValidationConfig.Issuer`,
                              String(_field.Issuer),
                            ),
                          ],
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.AdditionalClaims,
                              ),
                              (_field) =>
                                Fx.Array.match(_field, {
                                  onEmpty: () => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims`,
                                      "",
                                    ),
                                  ],
                                  onNonEmpty: (items) =>
                                    Fx.Array.flatMap(items, (_item4, index4) =>
                                      Fx.Array.flatten([
                                        [
                                          Fx.Tuple.make(
                                            `Actions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims.member.${index4 + 1}.Format`,
                                            String(_item4.Format),
                                          ),
                                        ],
                                        [
                                          Fx.Tuple.make(
                                            `Actions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims.member.${index4 + 1}.Name`,
                                            String(_item4.Name),
                                          ),
                                        ],
                                        Fx.Array.match(_item4.Values, {
                                          onEmpty: () => [
                                            Fx.Tuple.make(
                                              `Actions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims.member.${index4 + 1}.Values`,
                                              "",
                                            ),
                                          ],
                                          onNonEmpty: (items) =>
                                            Fx.Array.flatMap(
                                              items,
                                              (_item6, index6) => [
                                                Fx.Tuple.make(
                                                  `Actions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims.member.${index4 + 1}.Values.member.${index6 + 1}`,
                                                  String(_item6),
                                                ),
                                              ],
                                            ),
                                        }),
                                      ]),
                                    ),
                                }),
                            ),
                            Fx.Array.empty,
                          ),
                        ]),
                    ),
                    Fx.Array.empty,
                  ),
                ]),
              ),
          }),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          `Tags.member.${index1 + 1}.Key`,
                          String(_item1.Key),
                        ),
                      ],
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_item1.Value),
                          (_field) => [
                            Fx.Tuple.make(
                              `Tags.member.${index1 + 1}.Value`,
                              String(_field),
                            ),
                          ],
                        ),
                        Fx.Array.empty,
                      ),
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Transforms),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Transforms", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        [
                          Fx.Tuple.make(
                            `Transforms.member.${index1 + 1}.Type`,
                            String(_item1.Type),
                          ),
                        ],
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _item1.HostHeaderRewriteConfig,
                            ),
                            (_field) =>
                              Fx.Array.flatten([
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Rewrites),
                                    (_field) =>
                                      Fx.Array.match(_field, {
                                        onEmpty: () => [
                                          Fx.Tuple.make(
                                            `Transforms.member.${index1 + 1}.HostHeaderRewriteConfig.Rewrites`,
                                            "",
                                          ),
                                        ],
                                        onNonEmpty: (items) =>
                                          Fx.Array.flatMap(
                                            items,
                                            (_item4, index4) =>
                                              Fx.Array.flatten([
                                                [
                                                  Fx.Tuple.make(
                                                    `Transforms.member.${index1 + 1}.HostHeaderRewriteConfig.Rewrites.member.${index4 + 1}.Regex`,
                                                    String(_item4.Regex),
                                                  ),
                                                ],
                                                [
                                                  Fx.Tuple.make(
                                                    `Transforms.member.${index1 + 1}.HostHeaderRewriteConfig.Rewrites.member.${index4 + 1}.Replace`,
                                                    String(_item4.Replace),
                                                  ),
                                                ],
                                              ]),
                                          ),
                                      }),
                                  ),
                                  Fx.Array.empty,
                                ),
                              ]),
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.UrlRewriteConfig),
                            (_field) =>
                              Fx.Array.flatten([
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Rewrites),
                                    (_field) =>
                                      Fx.Array.match(_field, {
                                        onEmpty: () => [
                                          Fx.Tuple.make(
                                            `Transforms.member.${index1 + 1}.UrlRewriteConfig.Rewrites`,
                                            "",
                                          ),
                                        ],
                                        onNonEmpty: (items) =>
                                          Fx.Array.flatMap(
                                            items,
                                            (_item4, index4) =>
                                              Fx.Array.flatten([
                                                [
                                                  Fx.Tuple.make(
                                                    `Transforms.member.${index1 + 1}.UrlRewriteConfig.Rewrites.member.${index4 + 1}.Regex`,
                                                    String(_item4.Regex),
                                                  ),
                                                ],
                                                [
                                                  Fx.Tuple.make(
                                                    `Transforms.member.${index1 + 1}.UrlRewriteConfig.Rewrites.member.${index4 + 1}.Replace`,
                                                    String(_item4.Replace),
                                                  ),
                                                ],
                                              ]),
                                          ),
                                      }),
                                  ),
                                  Fx.Array.empty,
                                ),
                              ]),
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateRuleInput,
  output: awsQueryOutput(
    "CreateRule",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateRuleOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateRuleOutput.mapFields(
        Fx.Struct.evolve({
          Rules: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Conditions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value.mapFields(
                                        Fx.Struct.evolve({
                                          Values: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  member: Schema.ArrayEnsure(
                                                    field.schema.value,
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          member: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          member: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                          HostHeaderConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                    RegexValues: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          PathPatternConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                    RegexValues: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          HttpHeaderConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                    RegexValues: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          QueryStringConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                Schema.Union([
                                                                  Schema.Literal(
                                                                    "",
                                                                  ).pipe(
                                                                    Schema.decodeTo(
                                                                      Schema.toType(
                                                                        field
                                                                          .schema
                                                                          .value,
                                                                      ),
                                                                      Fx.SchemaTransformation.transform(
                                                                        {
                                                                          decode:
                                                                            () => ({}),
                                                                          encode:
                                                                            () =>
                                                                              "",
                                                                        },
                                                                      ),
                                                                    ),
                                                                  ),
                                                                  field.schema
                                                                    .value,
                                                                ]),
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          HttpRequestMethodConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          SourceIpConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          RegexValues: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  member: Schema.ArrayEnsure(
                                                    field.schema.value,
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          member: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          member: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          Actions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value.mapFields(
                                      Fx.Struct.evolve({
                                        AuthenticateOidcConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                SessionTimeout: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                                AuthenticationRequestExtraParams:
                                                  (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Struct({
                                                        entry:
                                                          Schema.ArrayEnsure(
                                                            Schema.Struct({
                                                              key: field.schema
                                                                .key,
                                                              value:
                                                                field.schema
                                                                  .value,
                                                            }),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: (
                                                                    rows,
                                                                  ) =>
                                                                    Fx.Record.fromEntries(
                                                                      Fx.Array.map(
                                                                        rows,
                                                                        (row) =>
                                                                          Fx.Tuple.make(
                                                                            row.key,
                                                                            row.value,
                                                                          ),
                                                                      ),
                                                                    ),
                                                                  encode: (
                                                                    value,
                                                                  ) =>
                                                                    Fx.Array.map(
                                                                      Fx.Record.toEntries(
                                                                        value,
                                                                      ),
                                                                      (
                                                                        pair,
                                                                      ) => ({
                                                                        key: pair[0],
                                                                        value:
                                                                          pair[1],
                                                                      }),
                                                                    ),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                entry: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                entry: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ),
                                                UseExistingClientSecret: (
                                                  field,
                                                ) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                              }),
                                            ),
                                          ),
                                        AuthenticateCognitoConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                SessionTimeout: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                                AuthenticationRequestExtraParams:
                                                  (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Struct({
                                                        entry:
                                                          Schema.ArrayEnsure(
                                                            Schema.Struct({
                                                              key: field.schema
                                                                .key,
                                                              value:
                                                                field.schema
                                                                  .value,
                                                            }),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: (
                                                                    rows,
                                                                  ) =>
                                                                    Fx.Record.fromEntries(
                                                                      Fx.Array.map(
                                                                        rows,
                                                                        (row) =>
                                                                          Fx.Tuple.make(
                                                                            row.key,
                                                                            row.value,
                                                                          ),
                                                                      ),
                                                                    ),
                                                                  encode: (
                                                                    value,
                                                                  ) =>
                                                                    Fx.Array.map(
                                                                      Fx.Record.toEntries(
                                                                        value,
                                                                      ),
                                                                      (
                                                                        pair,
                                                                      ) => ({
                                                                        key: pair[0],
                                                                        value:
                                                                          pair[1],
                                                                      }),
                                                                    ),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                entry: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                entry: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ),
                                              }),
                                            ),
                                          ),
                                        Order: (field) =>
                                          Schema.optionalKey(
                                            Schema.toCodecStringTree(
                                              field.schema,
                                            ),
                                          ),
                                        ForwardConfig: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  TargetGroups: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Struct({
                                                          member:
                                                            Schema.ArrayEnsure(
                                                              Schema.Union([
                                                                Schema.Literal(
                                                                  "",
                                                                ).pipe(
                                                                  Schema.decodeTo(
                                                                    Schema.toType(
                                                                      field
                                                                        .schema
                                                                        .value,
                                                                    ),
                                                                    Fx.SchemaTransformation.transform(
                                                                      {
                                                                        decode:
                                                                          () => ({}),
                                                                        encode:
                                                                          () =>
                                                                            "",
                                                                      },
                                                                    ),
                                                                  ),
                                                                ),
                                                                field.schema.value.mapFields(
                                                                  Fx.Struct.evolve(
                                                                    {
                                                                      Weight: (
                                                                        field,
                                                                      ) =>
                                                                        Schema.optionalKey(
                                                                          Schema.toCodecStringTree(
                                                                            field.schema,
                                                                          ),
                                                                        ),
                                                                    },
                                                                  ),
                                                                ),
                                                              ]),
                                                            ),
                                                        }).pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: ({
                                                                  member:
                                                                    content,
                                                                }) => content,
                                                                encode: (
                                                                  content,
                                                                ) => ({
                                                                  member:
                                                                    content,
                                                                }),
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        Schema.Trim.check(
                                                          Schema.isMaxLength(0),
                                                        ).pipe(
                                                          Schema.decodeTo(
                                                            Schema.Tuple([]),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: () =>
                                                                  [] as const,
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                  TargetGroupStickinessConfig: (
                                                    field,
                                                  ) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Literal("").pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode:
                                                                  () => ({}),
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        field.schema.mapFields(
                                                          Fx.Struct.evolve({
                                                            Enabled: (field) =>
                                                              Schema.optionalKey(
                                                                Schema.toCodecStringTree(
                                                                  field.schema,
                                                                ),
                                                              ),
                                                            DurationSeconds: (
                                                              field,
                                                            ) =>
                                                              Schema.optionalKey(
                                                                Schema.toCodecStringTree(
                                                                  field.schema,
                                                                ),
                                                              ),
                                                          }),
                                                        ),
                                                      ]),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                        JwtValidationConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                AdditionalClaims: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.Union([
                                                      Schema.Struct({
                                                        member:
                                                          Schema.ArrayEnsure(
                                                            field.schema.value.mapFields(
                                                              Fx.Struct.evolve({
                                                                Values: (
                                                                  field,
                                                                ) =>
                                                                  Schema.Union([
                                                                    Schema.Struct(
                                                                      {
                                                                        member:
                                                                          Schema.ArrayEnsure(
                                                                            field.value,
                                                                          ),
                                                                      },
                                                                    ).pipe(
                                                                      Schema.decodeTo(
                                                                        Schema.toType(
                                                                          field,
                                                                        ),
                                                                        Fx.SchemaTransformation.transform(
                                                                          {
                                                                            decode:
                                                                              ({
                                                                                member:
                                                                                  content,
                                                                              }) =>
                                                                                content,
                                                                            encode:
                                                                              (
                                                                                content,
                                                                              ) => ({
                                                                                member:
                                                                                  content,
                                                                              }),
                                                                          },
                                                                        ),
                                                                      ),
                                                                    ),
                                                                    Schema.Trim.check(
                                                                      Schema.isMaxLength(
                                                                        0,
                                                                      ),
                                                                    ).pipe(
                                                                      Schema.decodeTo(
                                                                        Schema.Tuple(
                                                                          [],
                                                                        ),
                                                                        Fx.SchemaTransformation.transform(
                                                                          {
                                                                            decode:
                                                                              () =>
                                                                                [] as const,
                                                                            encode:
                                                                              () =>
                                                                                "",
                                                                          },
                                                                        ),
                                                                      ),
                                                                    ),
                                                                  ]),
                                                              }),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                member: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                member: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                      Schema.Trim.check(
                                                        Schema.isMaxLength(0),
                                                      ).pipe(
                                                        Schema.decodeTo(
                                                          Schema.Tuple([]),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: () =>
                                                                [] as const,
                                                              encode: () => "",
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                              }),
                                            ),
                                          ),
                                      }),
                                    ),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          IsDefault: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          Transforms: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value.mapFields(
                                      Fx.Struct.evolve({
                                        HostHeaderRewriteConfig: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  Rewrites: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Struct({
                                                          member:
                                                            Schema.ArrayEnsure(
                                                              field.schema
                                                                .value,
                                                            ),
                                                        }).pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: ({
                                                                  member:
                                                                    content,
                                                                }) => content,
                                                                encode: (
                                                                  content,
                                                                ) => ({
                                                                  member:
                                                                    content,
                                                                }),
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        Schema.Trim.check(
                                                          Schema.isMaxLength(0),
                                                        ).pipe(
                                                          Schema.decodeTo(
                                                            Schema.Tuple([]),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: () =>
                                                                  [] as const,
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                        UrlRewriteConfig: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  Rewrites: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Struct({
                                                          member:
                                                            Schema.ArrayEnsure(
                                                              field.schema
                                                                .value,
                                                            ),
                                                        }).pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: ({
                                                                  member:
                                                                    content,
                                                                }) => content,
                                                                encode: (
                                                                  content,
                                                                ) => ({
                                                                  member:
                                                                    content,
                                                                }),
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        Schema.Trim.check(
                                                          Schema.isMaxLength(0),
                                                        ).pipe(
                                                          Schema.decodeTo(
                                                            Schema.Tuple([]),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: () =>
                                                                  [] as const,
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                      }),
                                    ),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.IncompatibleProtocolsException,
    elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
    elasticLoadBalancingV2Errors.InvalidLoadBalancerActionException,
    elasticLoadBalancingV2Errors.ListenerNotFoundException,
    elasticLoadBalancingV2Errors.PriorityInUseException,
    elasticLoadBalancingV2Errors.TargetGroupAssociationLimitException,
    elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
    elasticLoadBalancingV2Errors.TooManyActionsException,
    elasticLoadBalancingV2Errors.TooManyRegistrationsForTargetIdException,
    elasticLoadBalancingV2Errors.TooManyRulesException,
    elasticLoadBalancingV2Errors.TooManyTagsException,
    elasticLoadBalancingV2Errors.TooManyTargetGroupsException,
    elasticLoadBalancingV2Errors.TooManyTargetsException,
    elasticLoadBalancingV2Errors.TooManyUniqueTargetGroupsPerLoadBalancerException,
    elasticLoadBalancingV2Errors.UnsupportedProtocolException,
  ],
} as const;

const createTargetGroupOperation = {
  name: "CreateTargetGroup",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      CreateTargetGroupInput,
      "CreateTargetGroup",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("Name", String(_value.Name))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Protocol),
              (_field) => [Fx.Tuple.make("Protocol", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ProtocolVersion),
              (_field) => [Fx.Tuple.make("ProtocolVersion", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Port), (_field) => [
              Fx.Tuple.make("Port", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.VpcId), (_field) => [
              Fx.Tuple.make("VpcId", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.HealthCheckProtocol),
              (_field) => [
                Fx.Tuple.make("HealthCheckProtocol", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.HealthCheckPort),
              (_field) => [Fx.Tuple.make("HealthCheckPort", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.HealthCheckEnabled),
              (_field) => [Fx.Tuple.make("HealthCheckEnabled", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.HealthCheckPath),
              (_field) => [Fx.Tuple.make("HealthCheckPath", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.HealthCheckIntervalSeconds),
              (_field) => [
                Fx.Tuple.make("HealthCheckIntervalSeconds", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.HealthCheckTimeoutSeconds),
              (_field) => [
                Fx.Tuple.make("HealthCheckTimeoutSeconds", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.HealthyThresholdCount),
              (_field) => [
                Fx.Tuple.make("HealthyThresholdCount", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UnhealthyThresholdCount),
              (_field) => [
                Fx.Tuple.make("UnhealthyThresholdCount", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Matcher), (_field) =>
              Fx.Array.flatten([
                Fx.Option.getOrElse(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(_field.HttpCode),
                    (_field) => [
                      Fx.Tuple.make("Matcher.HttpCode", String(_field)),
                    ],
                  ),
                  Fx.Array.empty,
                ),
                Fx.Option.getOrElse(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(_field.GrpcCode),
                    (_field) => [
                      Fx.Tuple.make("Matcher.GrpcCode", String(_field)),
                    ],
                  ),
                  Fx.Array.empty,
                ),
              ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TargetType),
              (_field) => [Fx.Tuple.make("TargetType", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          `Tags.member.${index1 + 1}.Key`,
                          String(_item1.Key),
                        ),
                      ],
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_item1.Value),
                          (_field) => [
                            Fx.Tuple.make(
                              `Tags.member.${index1 + 1}.Value`,
                              String(_field),
                            ),
                          ],
                        ),
                        Fx.Array.empty,
                      ),
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.IpAddressType),
              (_field) => [Fx.Tuple.make("IpAddressType", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TargetControlPort),
              (_field) => [Fx.Tuple.make("TargetControlPort", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateTargetGroupInput,
  output: awsQueryOutput(
    "CreateTargetGroup",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateTargetGroupOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateTargetGroupOutput.mapFields(
        Fx.Struct.evolve({
          TargetGroups: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Port: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          HealthCheckEnabled: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          HealthCheckIntervalSeconds: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          HealthCheckTimeoutSeconds: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          HealthyThresholdCount: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          UnhealthyThresholdCount: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          Matcher: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          LoadBalancerArns: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          TargetControlPort: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.DuplicateTargetGroupNameException,
    elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
    elasticLoadBalancingV2Errors.TooManyTagsException,
    elasticLoadBalancingV2Errors.TooManyTargetGroupsException,
  ],
} as const;

const createTrustStoreOperation = {
  name: "CreateTrustStore",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      CreateTrustStoreInput,
      "CreateTrustStore",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("Name", String(_value.Name))],
          [
            Fx.Tuple.make(
              "CaCertificatesBundleS3Bucket",
              String(_value.CaCertificatesBundleS3Bucket),
            ),
          ],
          [
            Fx.Tuple.make(
              "CaCertificatesBundleS3Key",
              String(_value.CaCertificatesBundleS3Key),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(
                _value.CaCertificatesBundleS3ObjectVersion,
              ),
              (_field) => [
                Fx.Tuple.make(
                  "CaCertificatesBundleS3ObjectVersion",
                  String(_field),
                ),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          `Tags.member.${index1 + 1}.Key`,
                          String(_item1.Key),
                        ),
                      ],
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_item1.Value),
                          (_field) => [
                            Fx.Tuple.make(
                              `Tags.member.${index1 + 1}.Value`,
                              String(_field),
                            ),
                          ],
                        ),
                        Fx.Array.empty,
                      ),
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateTrustStoreInput,
  output: awsQueryOutput(
    "CreateTrustStore",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateTrustStoreOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateTrustStoreOutput.mapFields(
        Fx.Struct.evolve({
          TrustStores: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          NumberOfCaCertificates: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          TotalRevokedEntries: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.CaCertificatesBundleNotFoundException,
    elasticLoadBalancingV2Errors.DuplicateTagKeysException,
    elasticLoadBalancingV2Errors.DuplicateTrustStoreNameException,
    elasticLoadBalancingV2Errors.InvalidCaCertificatesBundleException,
    elasticLoadBalancingV2Errors.TooManyTagsException,
    elasticLoadBalancingV2Errors.TooManyTrustStoresException,
  ],
} as const;

const deleteListenerOperation = {
  name: "DeleteListener",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      DeleteListenerInput,
      "DeleteListener",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ListenerArn", String(_value.ListenerArn))],
        ]),
    ),
  },
  input: DeleteListenerInput,
  output: awsQueryOutput(
    "DeleteListener",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DeleteListenerOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DeleteListenerOutput,
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.ListenerNotFoundException,
    elasticLoadBalancingV2Errors.ResourceInUseException,
  ],
} as const;

const deleteLoadBalancerOperation = {
  name: "DeleteLoadBalancer",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      DeleteLoadBalancerInput,
      "DeleteLoadBalancer",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("LoadBalancerArn", String(_value.LoadBalancerArn))],
        ]),
    ),
  },
  input: DeleteLoadBalancerInput,
  output: awsQueryOutput(
    "DeleteLoadBalancer",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DeleteLoadBalancerOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DeleteLoadBalancerOutput,
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
    elasticLoadBalancingV2Errors.OperationNotPermittedException,
    elasticLoadBalancingV2Errors.ResourceInUseException,
  ],
} as const;

const deleteRuleOperation = {
  name: "DeleteRule",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      DeleteRuleInput,
      "DeleteRule",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([[Fx.Tuple.make("RuleArn", String(_value.RuleArn))]]),
    ),
  },
  input: DeleteRuleInput,
  output: awsQueryOutput(
    "DeleteRule",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DeleteRuleOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DeleteRuleOutput,
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.OperationNotPermittedException,
    elasticLoadBalancingV2Errors.RuleNotFoundException,
  ],
} as const;

const deleteSharedTrustStoreAssociationOperation = {
  name: "DeleteSharedTrustStoreAssociation",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      DeleteSharedTrustStoreAssociationInput,
      "DeleteSharedTrustStoreAssociation",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TrustStoreArn", String(_value.TrustStoreArn))],
          [Fx.Tuple.make("ResourceArn", String(_value.ResourceArn))],
        ]),
    ),
  },
  input: DeleteSharedTrustStoreAssociationInput,
  output: awsQueryOutput(
    "DeleteSharedTrustStoreAssociation",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DeleteSharedTrustStoreAssociationOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DeleteSharedTrustStoreAssociationOutput,
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.DeleteAssociationSameAccountException,
    elasticLoadBalancingV2Errors.TrustStoreAssociationNotFoundException,
    elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
  ],
} as const;

const deleteTargetGroupOperation = {
  name: "DeleteTargetGroup",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      DeleteTargetGroupInput,
      "DeleteTargetGroup",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TargetGroupArn", String(_value.TargetGroupArn))],
        ]),
    ),
  },
  input: DeleteTargetGroupInput,
  output: awsQueryOutput(
    "DeleteTargetGroup",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DeleteTargetGroupOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DeleteTargetGroupOutput,
    ]),
  ),
  errors: [elasticLoadBalancingV2Errors.ResourceInUseException],
} as const;

const deleteTrustStoreOperation = {
  name: "DeleteTrustStore",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      DeleteTrustStoreInput,
      "DeleteTrustStore",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TrustStoreArn", String(_value.TrustStoreArn))],
        ]),
    ),
  },
  input: DeleteTrustStoreInput,
  output: awsQueryOutput(
    "DeleteTrustStore",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DeleteTrustStoreOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DeleteTrustStoreOutput,
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.TrustStoreInUseException,
    elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
  ],
} as const;

const deregisterTargetsOperation = {
  name: "DeregisterTargets",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      DeregisterTargetsInput,
      "DeregisterTargets",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TargetGroupArn", String(_value.TargetGroupArn))],
          Fx.Array.match(_value.Targets, {
            onEmpty: () => [Fx.Tuple.make("Targets", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      `Targets.member.${index1 + 1}.Id`,
                      String(_item1.Id),
                    ),
                  ],
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.Port),
                      (_field) => [
                        Fx.Tuple.make(
                          `Targets.member.${index1 + 1}.Port`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.AvailabilityZone),
                      (_field) => [
                        Fx.Tuple.make(
                          `Targets.member.${index1 + 1}.AvailabilityZone`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.QuicServerId),
                      (_field) => [
                        Fx.Tuple.make(
                          `Targets.member.${index1 + 1}.QuicServerId`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
              ),
          }),
        ]),
    ),
  },
  input: DeregisterTargetsInput,
  output: awsQueryOutput(
    "DeregisterTargets",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DeregisterTargetsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DeregisterTargetsOutput,
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.InvalidTargetException,
    elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
  ],
} as const;

const describeAccountLimitsOperation = {
  name: "DescribeAccountLimits",
  method: "POST",
  path: "/",
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
  },
  requestFields: {
    payload: awsQueryForm(
      DescribeAccountLimitsInput,
      "DescribeAccountLimits",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PageSize),
              (_field) => [Fx.Tuple.make("PageSize", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeAccountLimitsInput,
  output: awsQueryOutput(
    "DescribeAccountLimits",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeAccountLimitsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeAccountLimitsOutput.mapFields(
        Fx.Struct.evolve({
          Limits: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [],
} as const;

const describeCapacityReservationOperation = {
  name: "DescribeCapacityReservation",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      DescribeCapacityReservationInput,
      "DescribeCapacityReservation",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("LoadBalancerArn", String(_value.LoadBalancerArn))],
        ]),
    ),
  },
  input: DescribeCapacityReservationInput,
  output: awsQueryOutput(
    "DescribeCapacityReservation",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeCapacityReservationOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeCapacityReservationOutput.mapFields(
        Fx.Struct.evolve({
          DecreaseRequestsRemaining: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
          MinimumLoadBalancerCapacity: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    CapacityUnits: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                  }),
                ),
              ]),
            ),
          CapacityReservationState: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          State: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          EffectiveCapacityUnits: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [elasticLoadBalancingV2Errors.LoadBalancerNotFoundException],
} as const;

const describeListenerAttributesOperation = {
  name: "DescribeListenerAttributes",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      DescribeListenerAttributesInput,
      "DescribeListenerAttributes",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ListenerArn", String(_value.ListenerArn))],
        ]),
    ),
  },
  input: DescribeListenerAttributesInput,
  output: awsQueryOutput(
    "DescribeListenerAttributes",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeListenerAttributesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeListenerAttributesOutput.mapFields(
        Fx.Struct.evolve({
          Attributes: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [elasticLoadBalancingV2Errors.ListenerNotFoundException],
} as const;

const describeListenerCertificatesOperation = {
  name: "DescribeListenerCertificates",
  method: "POST",
  path: "/",
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
  },
  requestFields: {
    payload: awsQueryForm(
      DescribeListenerCertificatesInput,
      "DescribeListenerCertificates",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ListenerArn", String(_value.ListenerArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PageSize),
              (_field) => [Fx.Tuple.make("PageSize", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeListenerCertificatesInput,
  output: awsQueryOutput(
    "DescribeListenerCertificates",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeListenerCertificatesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeListenerCertificatesOutput.mapFields(
        Fx.Struct.evolve({
          Certificates: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          IsDefault: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [elasticLoadBalancingV2Errors.ListenerNotFoundException],
} as const;

const describeListenersOperation = {
  name: "DescribeListeners",
  method: "POST",
  path: "/",
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
  },
  requestFields: {
    payload: awsQueryForm(
      DescribeListenersInput,
      "DescribeListeners",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.LoadBalancerArn),
              (_field) => [Fx.Tuple.make("LoadBalancerArn", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ListenerArns),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ListenerArns", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        `ListenerArns.member.${index1 + 1}`,
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PageSize),
              (_field) => [Fx.Tuple.make("PageSize", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeListenersInput,
  output: awsQueryOutput(
    "DescribeListeners",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeListenersOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeListenersOutput.mapFields(
        Fx.Struct.evolve({
          Listeners: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Port: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          Certificates: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value.mapFields(
                                        Fx.Struct.evolve({
                                          IsDefault: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          DefaultActions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value.mapFields(
                                      Fx.Struct.evolve({
                                        AuthenticateOidcConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                SessionTimeout: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                                AuthenticationRequestExtraParams:
                                                  (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Struct({
                                                        entry:
                                                          Schema.ArrayEnsure(
                                                            Schema.Struct({
                                                              key: field.schema
                                                                .key,
                                                              value:
                                                                field.schema
                                                                  .value,
                                                            }),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: (
                                                                    rows,
                                                                  ) =>
                                                                    Fx.Record.fromEntries(
                                                                      Fx.Array.map(
                                                                        rows,
                                                                        (row) =>
                                                                          Fx.Tuple.make(
                                                                            row.key,
                                                                            row.value,
                                                                          ),
                                                                      ),
                                                                    ),
                                                                  encode: (
                                                                    value,
                                                                  ) =>
                                                                    Fx.Array.map(
                                                                      Fx.Record.toEntries(
                                                                        value,
                                                                      ),
                                                                      (
                                                                        pair,
                                                                      ) => ({
                                                                        key: pair[0],
                                                                        value:
                                                                          pair[1],
                                                                      }),
                                                                    ),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                entry: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                entry: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ),
                                                UseExistingClientSecret: (
                                                  field,
                                                ) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                              }),
                                            ),
                                          ),
                                        AuthenticateCognitoConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                SessionTimeout: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                                AuthenticationRequestExtraParams:
                                                  (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Struct({
                                                        entry:
                                                          Schema.ArrayEnsure(
                                                            Schema.Struct({
                                                              key: field.schema
                                                                .key,
                                                              value:
                                                                field.schema
                                                                  .value,
                                                            }),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: (
                                                                    rows,
                                                                  ) =>
                                                                    Fx.Record.fromEntries(
                                                                      Fx.Array.map(
                                                                        rows,
                                                                        (row) =>
                                                                          Fx.Tuple.make(
                                                                            row.key,
                                                                            row.value,
                                                                          ),
                                                                      ),
                                                                    ),
                                                                  encode: (
                                                                    value,
                                                                  ) =>
                                                                    Fx.Array.map(
                                                                      Fx.Record.toEntries(
                                                                        value,
                                                                      ),
                                                                      (
                                                                        pair,
                                                                      ) => ({
                                                                        key: pair[0],
                                                                        value:
                                                                          pair[1],
                                                                      }),
                                                                    ),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                entry: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                entry: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ),
                                              }),
                                            ),
                                          ),
                                        Order: (field) =>
                                          Schema.optionalKey(
                                            Schema.toCodecStringTree(
                                              field.schema,
                                            ),
                                          ),
                                        ForwardConfig: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  TargetGroups: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Struct({
                                                          member:
                                                            Schema.ArrayEnsure(
                                                              Schema.Union([
                                                                Schema.Literal(
                                                                  "",
                                                                ).pipe(
                                                                  Schema.decodeTo(
                                                                    Schema.toType(
                                                                      field
                                                                        .schema
                                                                        .value,
                                                                    ),
                                                                    Fx.SchemaTransformation.transform(
                                                                      {
                                                                        decode:
                                                                          () => ({}),
                                                                        encode:
                                                                          () =>
                                                                            "",
                                                                      },
                                                                    ),
                                                                  ),
                                                                ),
                                                                field.schema.value.mapFields(
                                                                  Fx.Struct.evolve(
                                                                    {
                                                                      Weight: (
                                                                        field,
                                                                      ) =>
                                                                        Schema.optionalKey(
                                                                          Schema.toCodecStringTree(
                                                                            field.schema,
                                                                          ),
                                                                        ),
                                                                    },
                                                                  ),
                                                                ),
                                                              ]),
                                                            ),
                                                        }).pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: ({
                                                                  member:
                                                                    content,
                                                                }) => content,
                                                                encode: (
                                                                  content,
                                                                ) => ({
                                                                  member:
                                                                    content,
                                                                }),
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        Schema.Trim.check(
                                                          Schema.isMaxLength(0),
                                                        ).pipe(
                                                          Schema.decodeTo(
                                                            Schema.Tuple([]),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: () =>
                                                                  [] as const,
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                  TargetGroupStickinessConfig: (
                                                    field,
                                                  ) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Literal("").pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode:
                                                                  () => ({}),
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        field.schema.mapFields(
                                                          Fx.Struct.evolve({
                                                            Enabled: (field) =>
                                                              Schema.optionalKey(
                                                                Schema.toCodecStringTree(
                                                                  field.schema,
                                                                ),
                                                              ),
                                                            DurationSeconds: (
                                                              field,
                                                            ) =>
                                                              Schema.optionalKey(
                                                                Schema.toCodecStringTree(
                                                                  field.schema,
                                                                ),
                                                              ),
                                                          }),
                                                        ),
                                                      ]),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                        JwtValidationConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                AdditionalClaims: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.Union([
                                                      Schema.Struct({
                                                        member:
                                                          Schema.ArrayEnsure(
                                                            field.schema.value.mapFields(
                                                              Fx.Struct.evolve({
                                                                Values: (
                                                                  field,
                                                                ) =>
                                                                  Schema.Union([
                                                                    Schema.Struct(
                                                                      {
                                                                        member:
                                                                          Schema.ArrayEnsure(
                                                                            field.value,
                                                                          ),
                                                                      },
                                                                    ).pipe(
                                                                      Schema.decodeTo(
                                                                        Schema.toType(
                                                                          field,
                                                                        ),
                                                                        Fx.SchemaTransformation.transform(
                                                                          {
                                                                            decode:
                                                                              ({
                                                                                member:
                                                                                  content,
                                                                              }) =>
                                                                                content,
                                                                            encode:
                                                                              (
                                                                                content,
                                                                              ) => ({
                                                                                member:
                                                                                  content,
                                                                              }),
                                                                          },
                                                                        ),
                                                                      ),
                                                                    ),
                                                                    Schema.Trim.check(
                                                                      Schema.isMaxLength(
                                                                        0,
                                                                      ),
                                                                    ).pipe(
                                                                      Schema.decodeTo(
                                                                        Schema.Tuple(
                                                                          [],
                                                                        ),
                                                                        Fx.SchemaTransformation.transform(
                                                                          {
                                                                            decode:
                                                                              () =>
                                                                                [] as const,
                                                                            encode:
                                                                              () =>
                                                                                "",
                                                                          },
                                                                        ),
                                                                      ),
                                                                    ),
                                                                  ]),
                                                              }),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                member: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                member: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                      Schema.Trim.check(
                                                        Schema.isMaxLength(0),
                                                      ).pipe(
                                                        Schema.decodeTo(
                                                          Schema.Tuple([]),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: () =>
                                                                [] as const,
                                                              encode: () => "",
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                              }),
                                            ),
                                          ),
                                      }),
                                    ),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          AlpnPolicy: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          MutualAuthentication: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.mapFields(
                                  Fx.Struct.evolve({
                                    IgnoreClientCertificateExpiry: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.ListenerNotFoundException,
    elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
    elasticLoadBalancingV2Errors.UnsupportedProtocolException,
  ],
} as const;

const describeLoadBalancerAttributesOperation = {
  name: "DescribeLoadBalancerAttributes",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      DescribeLoadBalancerAttributesInput,
      "DescribeLoadBalancerAttributes",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("LoadBalancerArn", String(_value.LoadBalancerArn))],
        ]),
    ),
  },
  input: DescribeLoadBalancerAttributesInput,
  output: awsQueryOutput(
    "DescribeLoadBalancerAttributes",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeLoadBalancerAttributesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeLoadBalancerAttributesOutput.mapFields(
        Fx.Struct.evolve({
          Attributes: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [elasticLoadBalancingV2Errors.LoadBalancerNotFoundException],
} as const;

const describeLoadBalancersOperation = {
  name: "DescribeLoadBalancers",
  method: "POST",
  path: "/",
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
  },
  requestFields: {
    payload: awsQueryForm(
      DescribeLoadBalancersInput,
      "DescribeLoadBalancers",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.LoadBalancerArns),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("LoadBalancerArns", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        `LoadBalancerArns.member.${index1 + 1}`,
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Names), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Names", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) => [
                    Fx.Tuple.make(`Names.member.${index1 + 1}`, String(_item1)),
                  ]),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PageSize),
              (_field) => [Fx.Tuple.make("PageSize", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeLoadBalancersInput,
  output: awsQueryOutput(
    "DescribeLoadBalancers",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeLoadBalancersOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeLoadBalancersOutput.mapFields(
        Fx.Struct.evolve({
          LoadBalancers: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          State: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          AvailabilityZones: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value.mapFields(
                                        Fx.Struct.evolve({
                                          LoadBalancerAddresses: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  member: Schema.ArrayEnsure(
                                                    Schema.Union([
                                                      Schema.Literal("").pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema.value,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode:
                                                                () => ({}),
                                                              encode: () => "",
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                      field.schema.value,
                                                    ]),
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          member: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          member: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                          SourceNatIpv6Prefixes: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  member: Schema.ArrayEnsure(
                                                    field.schema.value,
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          member: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          member: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          SecurityGroups: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          IpamPools: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [elasticLoadBalancingV2Errors.LoadBalancerNotFoundException],
} as const;

const describeRulesOperation = {
  name: "DescribeRules",
  method: "POST",
  path: "/",
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
  },
  requestFields: {
    payload: awsQueryForm(
      DescribeRulesInput,
      "DescribeRules",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ListenerArn),
              (_field) => [Fx.Tuple.make("ListenerArn", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RuleArns),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("RuleArns", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        `RuleArns.member.${index1 + 1}`,
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PageSize),
              (_field) => [Fx.Tuple.make("PageSize", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeRulesInput,
  output: awsQueryOutput(
    "DescribeRules",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeRulesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeRulesOutput.mapFields(
        Fx.Struct.evolve({
          Rules: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Conditions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value.mapFields(
                                        Fx.Struct.evolve({
                                          Values: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  member: Schema.ArrayEnsure(
                                                    field.schema.value,
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          member: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          member: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                          HostHeaderConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                    RegexValues: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          PathPatternConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                    RegexValues: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          HttpHeaderConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                    RegexValues: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          QueryStringConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                Schema.Union([
                                                                  Schema.Literal(
                                                                    "",
                                                                  ).pipe(
                                                                    Schema.decodeTo(
                                                                      Schema.toType(
                                                                        field
                                                                          .schema
                                                                          .value,
                                                                      ),
                                                                      Fx.SchemaTransformation.transform(
                                                                        {
                                                                          decode:
                                                                            () => ({}),
                                                                          encode:
                                                                            () =>
                                                                              "",
                                                                        },
                                                                      ),
                                                                    ),
                                                                  ),
                                                                  field.schema
                                                                    .value,
                                                                ]),
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          HttpRequestMethodConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          SourceIpConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          RegexValues: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  member: Schema.ArrayEnsure(
                                                    field.schema.value,
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          member: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          member: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          Actions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value.mapFields(
                                      Fx.Struct.evolve({
                                        AuthenticateOidcConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                SessionTimeout: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                                AuthenticationRequestExtraParams:
                                                  (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Struct({
                                                        entry:
                                                          Schema.ArrayEnsure(
                                                            Schema.Struct({
                                                              key: field.schema
                                                                .key,
                                                              value:
                                                                field.schema
                                                                  .value,
                                                            }),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: (
                                                                    rows,
                                                                  ) =>
                                                                    Fx.Record.fromEntries(
                                                                      Fx.Array.map(
                                                                        rows,
                                                                        (row) =>
                                                                          Fx.Tuple.make(
                                                                            row.key,
                                                                            row.value,
                                                                          ),
                                                                      ),
                                                                    ),
                                                                  encode: (
                                                                    value,
                                                                  ) =>
                                                                    Fx.Array.map(
                                                                      Fx.Record.toEntries(
                                                                        value,
                                                                      ),
                                                                      (
                                                                        pair,
                                                                      ) => ({
                                                                        key: pair[0],
                                                                        value:
                                                                          pair[1],
                                                                      }),
                                                                    ),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                entry: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                entry: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ),
                                                UseExistingClientSecret: (
                                                  field,
                                                ) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                              }),
                                            ),
                                          ),
                                        AuthenticateCognitoConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                SessionTimeout: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                                AuthenticationRequestExtraParams:
                                                  (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Struct({
                                                        entry:
                                                          Schema.ArrayEnsure(
                                                            Schema.Struct({
                                                              key: field.schema
                                                                .key,
                                                              value:
                                                                field.schema
                                                                  .value,
                                                            }),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: (
                                                                    rows,
                                                                  ) =>
                                                                    Fx.Record.fromEntries(
                                                                      Fx.Array.map(
                                                                        rows,
                                                                        (row) =>
                                                                          Fx.Tuple.make(
                                                                            row.key,
                                                                            row.value,
                                                                          ),
                                                                      ),
                                                                    ),
                                                                  encode: (
                                                                    value,
                                                                  ) =>
                                                                    Fx.Array.map(
                                                                      Fx.Record.toEntries(
                                                                        value,
                                                                      ),
                                                                      (
                                                                        pair,
                                                                      ) => ({
                                                                        key: pair[0],
                                                                        value:
                                                                          pair[1],
                                                                      }),
                                                                    ),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                entry: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                entry: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ),
                                              }),
                                            ),
                                          ),
                                        Order: (field) =>
                                          Schema.optionalKey(
                                            Schema.toCodecStringTree(
                                              field.schema,
                                            ),
                                          ),
                                        ForwardConfig: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  TargetGroups: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Struct({
                                                          member:
                                                            Schema.ArrayEnsure(
                                                              Schema.Union([
                                                                Schema.Literal(
                                                                  "",
                                                                ).pipe(
                                                                  Schema.decodeTo(
                                                                    Schema.toType(
                                                                      field
                                                                        .schema
                                                                        .value,
                                                                    ),
                                                                    Fx.SchemaTransformation.transform(
                                                                      {
                                                                        decode:
                                                                          () => ({}),
                                                                        encode:
                                                                          () =>
                                                                            "",
                                                                      },
                                                                    ),
                                                                  ),
                                                                ),
                                                                field.schema.value.mapFields(
                                                                  Fx.Struct.evolve(
                                                                    {
                                                                      Weight: (
                                                                        field,
                                                                      ) =>
                                                                        Schema.optionalKey(
                                                                          Schema.toCodecStringTree(
                                                                            field.schema,
                                                                          ),
                                                                        ),
                                                                    },
                                                                  ),
                                                                ),
                                                              ]),
                                                            ),
                                                        }).pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: ({
                                                                  member:
                                                                    content,
                                                                }) => content,
                                                                encode: (
                                                                  content,
                                                                ) => ({
                                                                  member:
                                                                    content,
                                                                }),
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        Schema.Trim.check(
                                                          Schema.isMaxLength(0),
                                                        ).pipe(
                                                          Schema.decodeTo(
                                                            Schema.Tuple([]),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: () =>
                                                                  [] as const,
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                  TargetGroupStickinessConfig: (
                                                    field,
                                                  ) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Literal("").pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode:
                                                                  () => ({}),
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        field.schema.mapFields(
                                                          Fx.Struct.evolve({
                                                            Enabled: (field) =>
                                                              Schema.optionalKey(
                                                                Schema.toCodecStringTree(
                                                                  field.schema,
                                                                ),
                                                              ),
                                                            DurationSeconds: (
                                                              field,
                                                            ) =>
                                                              Schema.optionalKey(
                                                                Schema.toCodecStringTree(
                                                                  field.schema,
                                                                ),
                                                              ),
                                                          }),
                                                        ),
                                                      ]),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                        JwtValidationConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                AdditionalClaims: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.Union([
                                                      Schema.Struct({
                                                        member:
                                                          Schema.ArrayEnsure(
                                                            field.schema.value.mapFields(
                                                              Fx.Struct.evolve({
                                                                Values: (
                                                                  field,
                                                                ) =>
                                                                  Schema.Union([
                                                                    Schema.Struct(
                                                                      {
                                                                        member:
                                                                          Schema.ArrayEnsure(
                                                                            field.value,
                                                                          ),
                                                                      },
                                                                    ).pipe(
                                                                      Schema.decodeTo(
                                                                        Schema.toType(
                                                                          field,
                                                                        ),
                                                                        Fx.SchemaTransformation.transform(
                                                                          {
                                                                            decode:
                                                                              ({
                                                                                member:
                                                                                  content,
                                                                              }) =>
                                                                                content,
                                                                            encode:
                                                                              (
                                                                                content,
                                                                              ) => ({
                                                                                member:
                                                                                  content,
                                                                              }),
                                                                          },
                                                                        ),
                                                                      ),
                                                                    ),
                                                                    Schema.Trim.check(
                                                                      Schema.isMaxLength(
                                                                        0,
                                                                      ),
                                                                    ).pipe(
                                                                      Schema.decodeTo(
                                                                        Schema.Tuple(
                                                                          [],
                                                                        ),
                                                                        Fx.SchemaTransformation.transform(
                                                                          {
                                                                            decode:
                                                                              () =>
                                                                                [] as const,
                                                                            encode:
                                                                              () =>
                                                                                "",
                                                                          },
                                                                        ),
                                                                      ),
                                                                    ),
                                                                  ]),
                                                              }),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                member: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                member: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                      Schema.Trim.check(
                                                        Schema.isMaxLength(0),
                                                      ).pipe(
                                                        Schema.decodeTo(
                                                          Schema.Tuple([]),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: () =>
                                                                [] as const,
                                                              encode: () => "",
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                              }),
                                            ),
                                          ),
                                      }),
                                    ),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          IsDefault: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          Transforms: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value.mapFields(
                                      Fx.Struct.evolve({
                                        HostHeaderRewriteConfig: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  Rewrites: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Struct({
                                                          member:
                                                            Schema.ArrayEnsure(
                                                              field.schema
                                                                .value,
                                                            ),
                                                        }).pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: ({
                                                                  member:
                                                                    content,
                                                                }) => content,
                                                                encode: (
                                                                  content,
                                                                ) => ({
                                                                  member:
                                                                    content,
                                                                }),
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        Schema.Trim.check(
                                                          Schema.isMaxLength(0),
                                                        ).pipe(
                                                          Schema.decodeTo(
                                                            Schema.Tuple([]),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: () =>
                                                                  [] as const,
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                        UrlRewriteConfig: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  Rewrites: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Struct({
                                                          member:
                                                            Schema.ArrayEnsure(
                                                              field.schema
                                                                .value,
                                                            ),
                                                        }).pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: ({
                                                                  member:
                                                                    content,
                                                                }) => content,
                                                                encode: (
                                                                  content,
                                                                ) => ({
                                                                  member:
                                                                    content,
                                                                }),
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        Schema.Trim.check(
                                                          Schema.isMaxLength(0),
                                                        ).pipe(
                                                          Schema.decodeTo(
                                                            Schema.Tuple([]),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: () =>
                                                                  [] as const,
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                      }),
                                    ),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.ListenerNotFoundException,
    elasticLoadBalancingV2Errors.RuleNotFoundException,
    elasticLoadBalancingV2Errors.UnsupportedProtocolException,
  ],
} as const;

const describeSSLPoliciesOperation = {
  name: "DescribeSSLPolicies",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      DescribeSSLPoliciesInput,
      "DescribeSSLPolicies",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Names), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Names", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) => [
                    Fx.Tuple.make(`Names.member.${index1 + 1}`, String(_item1)),
                  ]),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PageSize),
              (_field) => [Fx.Tuple.make("PageSize", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.LoadBalancerType),
              (_field) => [Fx.Tuple.make("LoadBalancerType", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeSSLPoliciesInput,
  output: awsQueryOutput(
    "DescribeSSLPolicies",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeSSLPoliciesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeSSLPoliciesOutput.mapFields(
        Fx.Struct.evolve({
          SslPolicies: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          SslProtocols: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          Ciphers: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value.mapFields(
                                        Fx.Struct.evolve({
                                          Priority: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          SupportedLoadBalancerTypes: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [elasticLoadBalancingV2Errors.SSLPolicyNotFoundException],
} as const;

const describeTagsOperation = {
  name: "DescribeTags",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      DescribeTagsInput,
      "DescribeTags",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          Fx.Array.match(_value.ResourceArns, {
            onEmpty: () => [Fx.Tuple.make("ResourceArns", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  `ResourceArns.member.${index1 + 1}`,
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: DescribeTagsInput,
  output: awsQueryOutput(
    "DescribeTags",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeTagsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeTagsOutput.mapFields(
        Fx.Struct.evolve({
          TagDescriptions: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Tags: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.ListenerNotFoundException,
    elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
    elasticLoadBalancingV2Errors.RuleNotFoundException,
    elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
    elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
  ],
} as const;

const describeTargetGroupAttributesOperation = {
  name: "DescribeTargetGroupAttributes",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      DescribeTargetGroupAttributesInput,
      "DescribeTargetGroupAttributes",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TargetGroupArn", String(_value.TargetGroupArn))],
        ]),
    ),
  },
  input: DescribeTargetGroupAttributesInput,
  output: awsQueryOutput(
    "DescribeTargetGroupAttributes",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeTargetGroupAttributesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeTargetGroupAttributesOutput.mapFields(
        Fx.Struct.evolve({
          Attributes: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [elasticLoadBalancingV2Errors.TargetGroupNotFoundException],
} as const;

const describeTargetGroupsOperation = {
  name: "DescribeTargetGroups",
  method: "POST",
  path: "/",
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
  },
  requestFields: {
    payload: awsQueryForm(
      DescribeTargetGroupsInput,
      "DescribeTargetGroups",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.LoadBalancerArn),
              (_field) => [Fx.Tuple.make("LoadBalancerArn", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TargetGroupArns),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("TargetGroupArns", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        `TargetGroupArns.member.${index1 + 1}`,
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Names), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Names", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) => [
                    Fx.Tuple.make(`Names.member.${index1 + 1}`, String(_item1)),
                  ]),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PageSize),
              (_field) => [Fx.Tuple.make("PageSize", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeTargetGroupsInput,
  output: awsQueryOutput(
    "DescribeTargetGroups",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeTargetGroupsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeTargetGroupsOutput.mapFields(
        Fx.Struct.evolve({
          TargetGroups: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Port: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          HealthCheckEnabled: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          HealthCheckIntervalSeconds: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          HealthCheckTimeoutSeconds: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          HealthyThresholdCount: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          UnhealthyThresholdCount: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          Matcher: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          LoadBalancerArns: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          TargetControlPort: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
    elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
  ],
} as const;

const describeTargetHealthOperation = {
  name: "DescribeTargetHealth",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      DescribeTargetHealthInput,
      "DescribeTargetHealth",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TargetGroupArn", String(_value.TargetGroupArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Targets), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Targets", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          `Targets.member.${index1 + 1}.Id`,
                          String(_item1.Id),
                        ),
                      ],
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_item1.Port),
                          (_field) => [
                            Fx.Tuple.make(
                              `Targets.member.${index1 + 1}.Port`,
                              String(_field),
                            ),
                          ],
                        ),
                        Fx.Array.empty,
                      ),
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_item1.AvailabilityZone),
                          (_field) => [
                            Fx.Tuple.make(
                              `Targets.member.${index1 + 1}.AvailabilityZone`,
                              String(_field),
                            ),
                          ],
                        ),
                        Fx.Array.empty,
                      ),
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_item1.QuicServerId),
                          (_field) => [
                            Fx.Tuple.make(
                              `Targets.member.${index1 + 1}.QuicServerId`,
                              String(_field),
                            ),
                          ],
                        ),
                        Fx.Array.empty,
                      ),
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Include), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Include", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) => [
                    Fx.Tuple.make(
                      `Include.member.${index1 + 1}`,
                      String(_item1),
                    ),
                  ]),
              }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeTargetHealthInput,
  output: awsQueryOutput(
    "DescribeTargetHealth",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeTargetHealthOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeTargetHealthOutput.mapFields(
        Fx.Struct.evolve({
          TargetHealthDescriptions: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Target: (field) =>
                            Schema.optionalKey(
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  Port: (field) =>
                                    Schema.optionalKey(
                                      Schema.toCodecStringTree(field.schema),
                                    ),
                                }),
                              ),
                            ),
                          TargetHealth: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          AnomalyDetection: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          AdministrativeOverride: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.HealthUnavailableException,
    elasticLoadBalancingV2Errors.InvalidTargetException,
    elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
  ],
} as const;

const describeTrustStoreAssociationsOperation = {
  name: "DescribeTrustStoreAssociations",
  method: "POST",
  path: "/",
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
  },
  requestFields: {
    payload: awsQueryForm(
      DescribeTrustStoreAssociationsInput,
      "DescribeTrustStoreAssociations",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TrustStoreArn", String(_value.TrustStoreArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PageSize),
              (_field) => [Fx.Tuple.make("PageSize", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeTrustStoreAssociationsInput,
  output: awsQueryOutput(
    "DescribeTrustStoreAssociations",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeTrustStoreAssociationsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeTrustStoreAssociationsOutput.mapFields(
        Fx.Struct.evolve({
          TrustStoreAssociations: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [elasticLoadBalancingV2Errors.TrustStoreNotFoundException],
} as const;

const describeTrustStoreRevocationsOperation = {
  name: "DescribeTrustStoreRevocations",
  method: "POST",
  path: "/",
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
  },
  requestFields: {
    payload: awsQueryForm(
      DescribeTrustStoreRevocationsInput,
      "DescribeTrustStoreRevocations",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TrustStoreArn", String(_value.TrustStoreArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RevocationIds),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("RevocationIds", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        `RevocationIds.member.${index1 + 1}`,
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PageSize),
              (_field) => [Fx.Tuple.make("PageSize", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeTrustStoreRevocationsInput,
  output: awsQueryOutput(
    "DescribeTrustStoreRevocations",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeTrustStoreRevocationsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeTrustStoreRevocationsOutput.mapFields(
        Fx.Struct.evolve({
          TrustStoreRevocations: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          RevocationId: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          NumberOfRevokedEntries: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.RevocationIdNotFoundException,
    elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
  ],
} as const;

const describeTrustStoresOperation = {
  name: "DescribeTrustStores",
  method: "POST",
  path: "/",
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
  },
  requestFields: {
    payload: awsQueryForm(
      DescribeTrustStoresInput,
      "DescribeTrustStores",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TrustStoreArns),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("TrustStoreArns", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        `TrustStoreArns.member.${index1 + 1}`,
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Names), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Names", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) => [
                    Fx.Tuple.make(`Names.member.${index1 + 1}`, String(_item1)),
                  ]),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PageSize),
              (_field) => [Fx.Tuple.make("PageSize", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeTrustStoresInput,
  output: awsQueryOutput(
    "DescribeTrustStores",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeTrustStoresOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeTrustStoresOutput.mapFields(
        Fx.Struct.evolve({
          TrustStores: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          NumberOfCaCertificates: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          TotalRevokedEntries: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [elasticLoadBalancingV2Errors.TrustStoreNotFoundException],
} as const;

const getResourcePolicyOperation = {
  name: "GetResourcePolicy",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      GetResourcePolicyInput,
      "GetResourcePolicy",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ResourceArn", String(_value.ResourceArn))],
        ]),
    ),
  },
  input: GetResourcePolicyInput,
  output: awsQueryOutput(
    "GetResourcePolicy",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetResourcePolicyOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetResourcePolicyOutput,
    ]),
  ),
  errors: [elasticLoadBalancingV2Errors.ResourceNotFoundException],
} as const;

const getTrustStoreCaCertificatesBundleOperation = {
  name: "GetTrustStoreCaCertificatesBundle",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      GetTrustStoreCaCertificatesBundleInput,
      "GetTrustStoreCaCertificatesBundle",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TrustStoreArn", String(_value.TrustStoreArn))],
        ]),
    ),
  },
  input: GetTrustStoreCaCertificatesBundleInput,
  output: awsQueryOutput(
    "GetTrustStoreCaCertificatesBundle",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetTrustStoreCaCertificatesBundleOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetTrustStoreCaCertificatesBundleOutput,
    ]),
  ),
  errors: [elasticLoadBalancingV2Errors.TrustStoreNotFoundException],
} as const;

const getTrustStoreRevocationContentOperation = {
  name: "GetTrustStoreRevocationContent",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      GetTrustStoreRevocationContentInput,
      "GetTrustStoreRevocationContent",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TrustStoreArn", String(_value.TrustStoreArn))],
          [Fx.Tuple.make("RevocationId", String(_value.RevocationId))],
        ]),
    ),
  },
  input: GetTrustStoreRevocationContentInput,
  output: awsQueryOutput(
    "GetTrustStoreRevocationContent",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetTrustStoreRevocationContentOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetTrustStoreRevocationContentOutput,
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.RevocationIdNotFoundException,
    elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
  ],
} as const;

const modifyCapacityReservationOperation = {
  name: "ModifyCapacityReservation",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      ModifyCapacityReservationInput,
      "ModifyCapacityReservation",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("LoadBalancerArn", String(_value.LoadBalancerArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MinimumLoadBalancerCapacity),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.CapacityUnits),
                      (_field) => [
                        Fx.Tuple.make(
                          "MinimumLoadBalancerCapacity.CapacityUnits",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResetCapacityReservation),
              (_field) => [
                Fx.Tuple.make("ResetCapacityReservation", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ModifyCapacityReservationInput,
  output: awsQueryOutput(
    "ModifyCapacityReservation",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ModifyCapacityReservationOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ModifyCapacityReservationOutput.mapFields(
        Fx.Struct.evolve({
          DecreaseRequestsRemaining: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
          MinimumLoadBalancerCapacity: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    CapacityUnits: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                  }),
                ),
              ]),
            ),
          CapacityReservationState: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          State: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          EffectiveCapacityUnits: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.CapacityDecreaseRequestsLimitExceededException,
    elasticLoadBalancingV2Errors.CapacityReservationPendingException,
    elasticLoadBalancingV2Errors.CapacityUnitsLimitExceededException,
    elasticLoadBalancingV2Errors.InsufficientCapacityException,
    elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
    elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
    elasticLoadBalancingV2Errors.OperationNotPermittedException,
    elasticLoadBalancingV2Errors.PriorRequestNotCompleteException,
  ],
} as const;

const modifyIpPoolsOperation = {
  name: "ModifyIpPools",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      ModifyIpPoolsInput,
      "ModifyIpPools",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("LoadBalancerArn", String(_value.LoadBalancerArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.IpamPools),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.Ipv4IpamPoolId),
                      (_field) => [
                        Fx.Tuple.make(
                          "IpamPools.Ipv4IpamPoolId",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RemoveIpamPools),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("RemoveIpamPools", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        `RemoveIpamPools.member.${index1 + 1}`,
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ModifyIpPoolsInput,
  output: awsQueryOutput(
    "ModifyIpPools",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ModifyIpPoolsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ModifyIpPoolsOutput.mapFields(
        Fx.Struct.evolve({
          IpamPools: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema,
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [elasticLoadBalancingV2Errors.LoadBalancerNotFoundException],
} as const;

const modifyListenerOperation = {
  name: "ModifyListener",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      ModifyListenerInput,
      "ModifyListener",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ListenerArn", String(_value.ListenerArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Port), (_field) => [
              Fx.Tuple.make("Port", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Protocol),
              (_field) => [Fx.Tuple.make("Protocol", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.SslPolicy),
              (_field) => [Fx.Tuple.make("SslPolicy", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Certificates),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Certificates", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.CertificateArn),
                            (_field) => [
                              Fx.Tuple.make(
                                `Certificates.member.${index1 + 1}.CertificateArn`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.IsDefault),
                            (_field) => [
                              Fx.Tuple.make(
                                `Certificates.member.${index1 + 1}.IsDefault`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DefaultActions),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("DefaultActions", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        [
                          Fx.Tuple.make(
                            `DefaultActions.member.${index1 + 1}.Type`,
                            String(_item1.Type),
                          ),
                        ],
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.TargetGroupArn),
                            (_field) => [
                              Fx.Tuple.make(
                                `DefaultActions.member.${index1 + 1}.TargetGroupArn`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _item1.AuthenticateOidcConfig,
                            ),
                            (_field) =>
                              Fx.Array.flatten([
                                [
                                  Fx.Tuple.make(
                                    `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.Issuer`,
                                    String(_field.Issuer),
                                  ),
                                ],
                                [
                                  Fx.Tuple.make(
                                    `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.AuthorizationEndpoint`,
                                    String(_field.AuthorizationEndpoint),
                                  ),
                                ],
                                [
                                  Fx.Tuple.make(
                                    `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.TokenEndpoint`,
                                    String(_field.TokenEndpoint),
                                  ),
                                ],
                                [
                                  Fx.Tuple.make(
                                    `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.UserInfoEndpoint`,
                                    String(_field.UserInfoEndpoint),
                                  ),
                                ],
                                [
                                  Fx.Tuple.make(
                                    `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.ClientId`,
                                    String(_field.ClientId),
                                  ),
                                ],
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.ClientSecret,
                                    ),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.ClientSecret`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.SessionCookieName,
                                    ),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.SessionCookieName`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Scope),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.Scope`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.SessionTimeout,
                                    ),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.SessionTimeout`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.AuthenticationRequestExtraParams,
                                    ),
                                    (_field) =>
                                      Fx.Array.flatMap(
                                        Fx.Record.toEntries(_field),
                                        (entry4, index4) =>
                                          Fx.Array.prepend(
                                            [
                                              Fx.Tuple.make(
                                                `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.AuthenticationRequestExtraParams.entry.${index4 + 1}.value`,
                                                String(entry4[1]),
                                              ),
                                            ],
                                            Fx.Tuple.make(
                                              `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.AuthenticationRequestExtraParams.entry.${index4 + 1}.key`,
                                              entry4[0],
                                            ),
                                          ),
                                      ),
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.OnUnauthenticatedRequest,
                                    ),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.OnUnauthenticatedRequest`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.UseExistingClientSecret,
                                    ),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.AuthenticateOidcConfig.UseExistingClientSecret`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                              ]),
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _item1.AuthenticateCognitoConfig,
                            ),
                            (_field) =>
                              Fx.Array.flatten([
                                [
                                  Fx.Tuple.make(
                                    `DefaultActions.member.${index1 + 1}.AuthenticateCognitoConfig.UserPoolArn`,
                                    String(_field.UserPoolArn),
                                  ),
                                ],
                                [
                                  Fx.Tuple.make(
                                    `DefaultActions.member.${index1 + 1}.AuthenticateCognitoConfig.UserPoolClientId`,
                                    String(_field.UserPoolClientId),
                                  ),
                                ],
                                [
                                  Fx.Tuple.make(
                                    `DefaultActions.member.${index1 + 1}.AuthenticateCognitoConfig.UserPoolDomain`,
                                    String(_field.UserPoolDomain),
                                  ),
                                ],
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.SessionCookieName,
                                    ),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.AuthenticateCognitoConfig.SessionCookieName`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Scope),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.AuthenticateCognitoConfig.Scope`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.SessionTimeout,
                                    ),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.AuthenticateCognitoConfig.SessionTimeout`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.AuthenticationRequestExtraParams,
                                    ),
                                    (_field) =>
                                      Fx.Array.flatMap(
                                        Fx.Record.toEntries(_field),
                                        (entry4, index4) =>
                                          Fx.Array.prepend(
                                            [
                                              Fx.Tuple.make(
                                                `DefaultActions.member.${index1 + 1}.AuthenticateCognitoConfig.AuthenticationRequestExtraParams.entry.${index4 + 1}.value`,
                                                String(entry4[1]),
                                              ),
                                            ],
                                            Fx.Tuple.make(
                                              `DefaultActions.member.${index1 + 1}.AuthenticateCognitoConfig.AuthenticationRequestExtraParams.entry.${index4 + 1}.key`,
                                              entry4[0],
                                            ),
                                          ),
                                      ),
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.OnUnauthenticatedRequest,
                                    ),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.AuthenticateCognitoConfig.OnUnauthenticatedRequest`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                              ]),
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.Order),
                            (_field) => [
                              Fx.Tuple.make(
                                `DefaultActions.member.${index1 + 1}.Order`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.RedirectConfig),
                            (_field) =>
                              Fx.Array.flatten([
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Protocol),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.RedirectConfig.Protocol`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Port),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.RedirectConfig.Port`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Host),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.RedirectConfig.Host`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Path),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.RedirectConfig.Path`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Query),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.RedirectConfig.Query`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                                [
                                  Fx.Tuple.make(
                                    `DefaultActions.member.${index1 + 1}.RedirectConfig.StatusCode`,
                                    String(_field.StatusCode),
                                  ),
                                ],
                              ]),
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _item1.FixedResponseConfig,
                            ),
                            (_field) =>
                              Fx.Array.flatten([
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.MessageBody,
                                    ),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.FixedResponseConfig.MessageBody`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                                [
                                  Fx.Tuple.make(
                                    `DefaultActions.member.${index1 + 1}.FixedResponseConfig.StatusCode`,
                                    String(_field.StatusCode),
                                  ),
                                ],
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.ContentType,
                                    ),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `DefaultActions.member.${index1 + 1}.FixedResponseConfig.ContentType`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                              ]),
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ForwardConfig),
                            (_field) =>
                              Fx.Array.flatten([
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.TargetGroups,
                                    ),
                                    (_field) =>
                                      Fx.Array.match(_field, {
                                        onEmpty: () => [
                                          Fx.Tuple.make(
                                            `DefaultActions.member.${index1 + 1}.ForwardConfig.TargetGroups`,
                                            "",
                                          ),
                                        ],
                                        onNonEmpty: (items) =>
                                          Fx.Array.flatMap(
                                            items,
                                            (_item4, index4) =>
                                              Fx.Array.flatten([
                                                Fx.Option.getOrElse(
                                                  Fx.Option.map(
                                                    Fx.Option.fromUndefinedOr(
                                                      _item4.TargetGroupArn,
                                                    ),
                                                    (_field) => [
                                                      Fx.Tuple.make(
                                                        `DefaultActions.member.${index1 + 1}.ForwardConfig.TargetGroups.member.${index4 + 1}.TargetGroupArn`,
                                                        String(_field),
                                                      ),
                                                    ],
                                                  ),
                                                  Fx.Array.empty,
                                                ),
                                                Fx.Option.getOrElse(
                                                  Fx.Option.map(
                                                    Fx.Option.fromUndefinedOr(
                                                      _item4.Weight,
                                                    ),
                                                    (_field) => [
                                                      Fx.Tuple.make(
                                                        `DefaultActions.member.${index1 + 1}.ForwardConfig.TargetGroups.member.${index4 + 1}.Weight`,
                                                        String(_field),
                                                      ),
                                                    ],
                                                  ),
                                                  Fx.Array.empty,
                                                ),
                                              ]),
                                          ),
                                      }),
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.TargetGroupStickinessConfig,
                                    ),
                                    (_field) =>
                                      Fx.Array.flatten([
                                        Fx.Option.getOrElse(
                                          Fx.Option.map(
                                            Fx.Option.fromUndefinedOr(
                                              _field.Enabled,
                                            ),
                                            (_field) => [
                                              Fx.Tuple.make(
                                                `DefaultActions.member.${index1 + 1}.ForwardConfig.TargetGroupStickinessConfig.Enabled`,
                                                String(_field),
                                              ),
                                            ],
                                          ),
                                          Fx.Array.empty,
                                        ),
                                        Fx.Option.getOrElse(
                                          Fx.Option.map(
                                            Fx.Option.fromUndefinedOr(
                                              _field.DurationSeconds,
                                            ),
                                            (_field) => [
                                              Fx.Tuple.make(
                                                `DefaultActions.member.${index1 + 1}.ForwardConfig.TargetGroupStickinessConfig.DurationSeconds`,
                                                String(_field),
                                              ),
                                            ],
                                          ),
                                          Fx.Array.empty,
                                        ),
                                      ]),
                                  ),
                                  Fx.Array.empty,
                                ),
                              ]),
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _item1.JwtValidationConfig,
                            ),
                            (_field) =>
                              Fx.Array.flatten([
                                [
                                  Fx.Tuple.make(
                                    `DefaultActions.member.${index1 + 1}.JwtValidationConfig.JwksEndpoint`,
                                    String(_field.JwksEndpoint),
                                  ),
                                ],
                                [
                                  Fx.Tuple.make(
                                    `DefaultActions.member.${index1 + 1}.JwtValidationConfig.Issuer`,
                                    String(_field.Issuer),
                                  ),
                                ],
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.AdditionalClaims,
                                    ),
                                    (_field) =>
                                      Fx.Array.match(_field, {
                                        onEmpty: () => [
                                          Fx.Tuple.make(
                                            `DefaultActions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims`,
                                            "",
                                          ),
                                        ],
                                        onNonEmpty: (items) =>
                                          Fx.Array.flatMap(
                                            items,
                                            (_item4, index4) =>
                                              Fx.Array.flatten([
                                                [
                                                  Fx.Tuple.make(
                                                    `DefaultActions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims.member.${index4 + 1}.Format`,
                                                    String(_item4.Format),
                                                  ),
                                                ],
                                                [
                                                  Fx.Tuple.make(
                                                    `DefaultActions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims.member.${index4 + 1}.Name`,
                                                    String(_item4.Name),
                                                  ),
                                                ],
                                                Fx.Array.match(_item4.Values, {
                                                  onEmpty: () => [
                                                    Fx.Tuple.make(
                                                      `DefaultActions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims.member.${index4 + 1}.Values`,
                                                      "",
                                                    ),
                                                  ],
                                                  onNonEmpty: (items) =>
                                                    Fx.Array.flatMap(
                                                      items,
                                                      (_item6, index6) => [
                                                        Fx.Tuple.make(
                                                          `DefaultActions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims.member.${index4 + 1}.Values.member.${index6 + 1}`,
                                                          String(_item6),
                                                        ),
                                                      ],
                                                    ),
                                                }),
                                              ]),
                                          ),
                                      }),
                                  ),
                                  Fx.Array.empty,
                                ),
                              ]),
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AlpnPolicy),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("AlpnPolicy", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        `AlpnPolicy.member.${index1 + 1}`,
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MutualAuthentication),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.Mode),
                      (_field) => [
                        Fx.Tuple.make(
                          "MutualAuthentication.Mode",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.TrustStoreArn),
                      (_field) => [
                        Fx.Tuple.make(
                          "MutualAuthentication.TrustStoreArn",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        _field.IgnoreClientCertificateExpiry,
                      ),
                      (_field) => [
                        Fx.Tuple.make(
                          "MutualAuthentication.IgnoreClientCertificateExpiry",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        _field.TrustStoreAssociationStatus,
                      ),
                      (_field) => [
                        Fx.Tuple.make(
                          "MutualAuthentication.TrustStoreAssociationStatus",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        _field.AdvertiseTrustStoreCaNames,
                      ),
                      (_field) => [
                        Fx.Tuple.make(
                          "MutualAuthentication.AdvertiseTrustStoreCaNames",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ModifyListenerInput,
  output: awsQueryOutput(
    "ModifyListener",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ModifyListenerOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ModifyListenerOutput.mapFields(
        Fx.Struct.evolve({
          Listeners: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Port: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          Certificates: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value.mapFields(
                                        Fx.Struct.evolve({
                                          IsDefault: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          DefaultActions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value.mapFields(
                                      Fx.Struct.evolve({
                                        AuthenticateOidcConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                SessionTimeout: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                                AuthenticationRequestExtraParams:
                                                  (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Struct({
                                                        entry:
                                                          Schema.ArrayEnsure(
                                                            Schema.Struct({
                                                              key: field.schema
                                                                .key,
                                                              value:
                                                                field.schema
                                                                  .value,
                                                            }),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: (
                                                                    rows,
                                                                  ) =>
                                                                    Fx.Record.fromEntries(
                                                                      Fx.Array.map(
                                                                        rows,
                                                                        (row) =>
                                                                          Fx.Tuple.make(
                                                                            row.key,
                                                                            row.value,
                                                                          ),
                                                                      ),
                                                                    ),
                                                                  encode: (
                                                                    value,
                                                                  ) =>
                                                                    Fx.Array.map(
                                                                      Fx.Record.toEntries(
                                                                        value,
                                                                      ),
                                                                      (
                                                                        pair,
                                                                      ) => ({
                                                                        key: pair[0],
                                                                        value:
                                                                          pair[1],
                                                                      }),
                                                                    ),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                entry: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                entry: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ),
                                                UseExistingClientSecret: (
                                                  field,
                                                ) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                              }),
                                            ),
                                          ),
                                        AuthenticateCognitoConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                SessionTimeout: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                                AuthenticationRequestExtraParams:
                                                  (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Struct({
                                                        entry:
                                                          Schema.ArrayEnsure(
                                                            Schema.Struct({
                                                              key: field.schema
                                                                .key,
                                                              value:
                                                                field.schema
                                                                  .value,
                                                            }),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: (
                                                                    rows,
                                                                  ) =>
                                                                    Fx.Record.fromEntries(
                                                                      Fx.Array.map(
                                                                        rows,
                                                                        (row) =>
                                                                          Fx.Tuple.make(
                                                                            row.key,
                                                                            row.value,
                                                                          ),
                                                                      ),
                                                                    ),
                                                                  encode: (
                                                                    value,
                                                                  ) =>
                                                                    Fx.Array.map(
                                                                      Fx.Record.toEntries(
                                                                        value,
                                                                      ),
                                                                      (
                                                                        pair,
                                                                      ) => ({
                                                                        key: pair[0],
                                                                        value:
                                                                          pair[1],
                                                                      }),
                                                                    ),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                entry: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                entry: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ),
                                              }),
                                            ),
                                          ),
                                        Order: (field) =>
                                          Schema.optionalKey(
                                            Schema.toCodecStringTree(
                                              field.schema,
                                            ),
                                          ),
                                        ForwardConfig: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  TargetGroups: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Struct({
                                                          member:
                                                            Schema.ArrayEnsure(
                                                              Schema.Union([
                                                                Schema.Literal(
                                                                  "",
                                                                ).pipe(
                                                                  Schema.decodeTo(
                                                                    Schema.toType(
                                                                      field
                                                                        .schema
                                                                        .value,
                                                                    ),
                                                                    Fx.SchemaTransformation.transform(
                                                                      {
                                                                        decode:
                                                                          () => ({}),
                                                                        encode:
                                                                          () =>
                                                                            "",
                                                                      },
                                                                    ),
                                                                  ),
                                                                ),
                                                                field.schema.value.mapFields(
                                                                  Fx.Struct.evolve(
                                                                    {
                                                                      Weight: (
                                                                        field,
                                                                      ) =>
                                                                        Schema.optionalKey(
                                                                          Schema.toCodecStringTree(
                                                                            field.schema,
                                                                          ),
                                                                        ),
                                                                    },
                                                                  ),
                                                                ),
                                                              ]),
                                                            ),
                                                        }).pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: ({
                                                                  member:
                                                                    content,
                                                                }) => content,
                                                                encode: (
                                                                  content,
                                                                ) => ({
                                                                  member:
                                                                    content,
                                                                }),
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        Schema.Trim.check(
                                                          Schema.isMaxLength(0),
                                                        ).pipe(
                                                          Schema.decodeTo(
                                                            Schema.Tuple([]),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: () =>
                                                                  [] as const,
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                  TargetGroupStickinessConfig: (
                                                    field,
                                                  ) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Literal("").pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode:
                                                                  () => ({}),
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        field.schema.mapFields(
                                                          Fx.Struct.evolve({
                                                            Enabled: (field) =>
                                                              Schema.optionalKey(
                                                                Schema.toCodecStringTree(
                                                                  field.schema,
                                                                ),
                                                              ),
                                                            DurationSeconds: (
                                                              field,
                                                            ) =>
                                                              Schema.optionalKey(
                                                                Schema.toCodecStringTree(
                                                                  field.schema,
                                                                ),
                                                              ),
                                                          }),
                                                        ),
                                                      ]),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                        JwtValidationConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                AdditionalClaims: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.Union([
                                                      Schema.Struct({
                                                        member:
                                                          Schema.ArrayEnsure(
                                                            field.schema.value.mapFields(
                                                              Fx.Struct.evolve({
                                                                Values: (
                                                                  field,
                                                                ) =>
                                                                  Schema.Union([
                                                                    Schema.Struct(
                                                                      {
                                                                        member:
                                                                          Schema.ArrayEnsure(
                                                                            field.value,
                                                                          ),
                                                                      },
                                                                    ).pipe(
                                                                      Schema.decodeTo(
                                                                        Schema.toType(
                                                                          field,
                                                                        ),
                                                                        Fx.SchemaTransformation.transform(
                                                                          {
                                                                            decode:
                                                                              ({
                                                                                member:
                                                                                  content,
                                                                              }) =>
                                                                                content,
                                                                            encode:
                                                                              (
                                                                                content,
                                                                              ) => ({
                                                                                member:
                                                                                  content,
                                                                              }),
                                                                          },
                                                                        ),
                                                                      ),
                                                                    ),
                                                                    Schema.Trim.check(
                                                                      Schema.isMaxLength(
                                                                        0,
                                                                      ),
                                                                    ).pipe(
                                                                      Schema.decodeTo(
                                                                        Schema.Tuple(
                                                                          [],
                                                                        ),
                                                                        Fx.SchemaTransformation.transform(
                                                                          {
                                                                            decode:
                                                                              () =>
                                                                                [] as const,
                                                                            encode:
                                                                              () =>
                                                                                "",
                                                                          },
                                                                        ),
                                                                      ),
                                                                    ),
                                                                  ]),
                                                              }),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                member: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                member: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                      Schema.Trim.check(
                                                        Schema.isMaxLength(0),
                                                      ).pipe(
                                                        Schema.decodeTo(
                                                          Schema.Tuple([]),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: () =>
                                                                [] as const,
                                                              encode: () => "",
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                              }),
                                            ),
                                          ),
                                      }),
                                    ),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          AlpnPolicy: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          MutualAuthentication: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.mapFields(
                                  Fx.Struct.evolve({
                                    IgnoreClientCertificateExpiry: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.ALPNPolicyNotSupportedException,
    elasticLoadBalancingV2Errors.CertificateNotFoundException,
    elasticLoadBalancingV2Errors.DuplicateListenerException,
    elasticLoadBalancingV2Errors.IncompatibleProtocolsException,
    elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
    elasticLoadBalancingV2Errors.InvalidLoadBalancerActionException,
    elasticLoadBalancingV2Errors.ListenerNotFoundException,
    elasticLoadBalancingV2Errors.SSLPolicyNotFoundException,
    elasticLoadBalancingV2Errors.TargetGroupAssociationLimitException,
    elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
    elasticLoadBalancingV2Errors.TooManyActionsException,
    elasticLoadBalancingV2Errors.TooManyCertificatesException,
    elasticLoadBalancingV2Errors.TooManyListenersException,
    elasticLoadBalancingV2Errors.TooManyRegistrationsForTargetIdException,
    elasticLoadBalancingV2Errors.TooManyTargetsException,
    elasticLoadBalancingV2Errors.TooManyUniqueTargetGroupsPerLoadBalancerException,
    elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
    elasticLoadBalancingV2Errors.TrustStoreNotReadyException,
    elasticLoadBalancingV2Errors.UnsupportedProtocolException,
  ],
} as const;

const modifyListenerAttributesOperation = {
  name: "ModifyListenerAttributes",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      ModifyListenerAttributesInput,
      "ModifyListenerAttributes",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ListenerArn", String(_value.ListenerArn))],
          Fx.Array.match(_value.Attributes, {
            onEmpty: () => [Fx.Tuple.make("Attributes", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.Key),
                      (_field) => [
                        Fx.Tuple.make(
                          `Attributes.member.${index1 + 1}.Key`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.Value),
                      (_field) => [
                        Fx.Tuple.make(
                          `Attributes.member.${index1 + 1}.Value`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
              ),
          }),
        ]),
    ),
  },
  input: ModifyListenerAttributesInput,
  output: awsQueryOutput(
    "ModifyListenerAttributes",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ModifyListenerAttributesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ModifyListenerAttributesOutput.mapFields(
        Fx.Struct.evolve({
          Attributes: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
    elasticLoadBalancingV2Errors.ListenerNotFoundException,
  ],
} as const;

const modifyLoadBalancerAttributesOperation = {
  name: "ModifyLoadBalancerAttributes",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      ModifyLoadBalancerAttributesInput,
      "ModifyLoadBalancerAttributes",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("LoadBalancerArn", String(_value.LoadBalancerArn))],
          Fx.Array.match(_value.Attributes, {
            onEmpty: () => [Fx.Tuple.make("Attributes", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.Key),
                      (_field) => [
                        Fx.Tuple.make(
                          `Attributes.member.${index1 + 1}.Key`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.Value),
                      (_field) => [
                        Fx.Tuple.make(
                          `Attributes.member.${index1 + 1}.Value`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
              ),
          }),
        ]),
    ),
  },
  input: ModifyLoadBalancerAttributesInput,
  output: awsQueryOutput(
    "ModifyLoadBalancerAttributes",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ModifyLoadBalancerAttributesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ModifyLoadBalancerAttributesOutput.mapFields(
        Fx.Struct.evolve({
          Attributes: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
    elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
  ],
} as const;

const modifyRuleOperation = {
  name: "ModifyRule",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      ModifyRuleInput,
      "ModifyRule",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RuleArn", String(_value.RuleArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Conditions),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Conditions", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.Field),
                            (_field) => [
                              Fx.Tuple.make(
                                `Conditions.member.${index1 + 1}.Field`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.Values),
                            (_field) =>
                              Fx.Array.match(_field, {
                                onEmpty: () => [
                                  Fx.Tuple.make(
                                    `Conditions.member.${index1 + 1}.Values`,
                                    "",
                                  ),
                                ],
                                onNonEmpty: (items) =>
                                  Fx.Array.flatMap(items, (_item3, index3) => [
                                    Fx.Tuple.make(
                                      `Conditions.member.${index1 + 1}.Values.member.${index3 + 1}`,
                                      String(_item3),
                                    ),
                                  ]),
                              }),
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.HostHeaderConfig),
                            (_field) =>
                              Fx.Array.flatten([
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Values),
                                    (_field) =>
                                      Fx.Array.match(_field, {
                                        onEmpty: () => [
                                          Fx.Tuple.make(
                                            `Conditions.member.${index1 + 1}.HostHeaderConfig.Values`,
                                            "",
                                          ),
                                        ],
                                        onNonEmpty: (items) =>
                                          Fx.Array.flatMap(
                                            items,
                                            (_item4, index4) => [
                                              Fx.Tuple.make(
                                                `Conditions.member.${index1 + 1}.HostHeaderConfig.Values.member.${index4 + 1}`,
                                                String(_item4),
                                              ),
                                            ],
                                          ),
                                      }),
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.RegexValues,
                                    ),
                                    (_field) =>
                                      Fx.Array.match(_field, {
                                        onEmpty: () => [
                                          Fx.Tuple.make(
                                            `Conditions.member.${index1 + 1}.HostHeaderConfig.RegexValues`,
                                            "",
                                          ),
                                        ],
                                        onNonEmpty: (items) =>
                                          Fx.Array.flatMap(
                                            items,
                                            (_item4, index4) => [
                                              Fx.Tuple.make(
                                                `Conditions.member.${index1 + 1}.HostHeaderConfig.RegexValues.member.${index4 + 1}`,
                                                String(_item4),
                                              ),
                                            ],
                                          ),
                                      }),
                                  ),
                                  Fx.Array.empty,
                                ),
                              ]),
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.PathPatternConfig),
                            (_field) =>
                              Fx.Array.flatten([
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Values),
                                    (_field) =>
                                      Fx.Array.match(_field, {
                                        onEmpty: () => [
                                          Fx.Tuple.make(
                                            `Conditions.member.${index1 + 1}.PathPatternConfig.Values`,
                                            "",
                                          ),
                                        ],
                                        onNonEmpty: (items) =>
                                          Fx.Array.flatMap(
                                            items,
                                            (_item4, index4) => [
                                              Fx.Tuple.make(
                                                `Conditions.member.${index1 + 1}.PathPatternConfig.Values.member.${index4 + 1}`,
                                                String(_item4),
                                              ),
                                            ],
                                          ),
                                      }),
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.RegexValues,
                                    ),
                                    (_field) =>
                                      Fx.Array.match(_field, {
                                        onEmpty: () => [
                                          Fx.Tuple.make(
                                            `Conditions.member.${index1 + 1}.PathPatternConfig.RegexValues`,
                                            "",
                                          ),
                                        ],
                                        onNonEmpty: (items) =>
                                          Fx.Array.flatMap(
                                            items,
                                            (_item4, index4) => [
                                              Fx.Tuple.make(
                                                `Conditions.member.${index1 + 1}.PathPatternConfig.RegexValues.member.${index4 + 1}`,
                                                String(_item4),
                                              ),
                                            ],
                                          ),
                                      }),
                                  ),
                                  Fx.Array.empty,
                                ),
                              ]),
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.HttpHeaderConfig),
                            (_field) =>
                              Fx.Array.flatten([
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.HttpHeaderName,
                                    ),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `Conditions.member.${index1 + 1}.HttpHeaderConfig.HttpHeaderName`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Values),
                                    (_field) =>
                                      Fx.Array.match(_field, {
                                        onEmpty: () => [
                                          Fx.Tuple.make(
                                            `Conditions.member.${index1 + 1}.HttpHeaderConfig.Values`,
                                            "",
                                          ),
                                        ],
                                        onNonEmpty: (items) =>
                                          Fx.Array.flatMap(
                                            items,
                                            (_item4, index4) => [
                                              Fx.Tuple.make(
                                                `Conditions.member.${index1 + 1}.HttpHeaderConfig.Values.member.${index4 + 1}`,
                                                String(_item4),
                                              ),
                                            ],
                                          ),
                                      }),
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.RegexValues,
                                    ),
                                    (_field) =>
                                      Fx.Array.match(_field, {
                                        onEmpty: () => [
                                          Fx.Tuple.make(
                                            `Conditions.member.${index1 + 1}.HttpHeaderConfig.RegexValues`,
                                            "",
                                          ),
                                        ],
                                        onNonEmpty: (items) =>
                                          Fx.Array.flatMap(
                                            items,
                                            (_item4, index4) => [
                                              Fx.Tuple.make(
                                                `Conditions.member.${index1 + 1}.HttpHeaderConfig.RegexValues.member.${index4 + 1}`,
                                                String(_item4),
                                              ),
                                            ],
                                          ),
                                      }),
                                  ),
                                  Fx.Array.empty,
                                ),
                              ]),
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.QueryStringConfig),
                            (_field) =>
                              Fx.Array.flatten([
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Values),
                                    (_field) =>
                                      Fx.Array.match(_field, {
                                        onEmpty: () => [
                                          Fx.Tuple.make(
                                            `Conditions.member.${index1 + 1}.QueryStringConfig.Values`,
                                            "",
                                          ),
                                        ],
                                        onNonEmpty: (items) =>
                                          Fx.Array.flatMap(
                                            items,
                                            (_item4, index4) =>
                                              Fx.Array.flatten([
                                                Fx.Option.getOrElse(
                                                  Fx.Option.map(
                                                    Fx.Option.fromUndefinedOr(
                                                      _item4.Key,
                                                    ),
                                                    (_field) => [
                                                      Fx.Tuple.make(
                                                        `Conditions.member.${index1 + 1}.QueryStringConfig.Values.member.${index4 + 1}.Key`,
                                                        String(_field),
                                                      ),
                                                    ],
                                                  ),
                                                  Fx.Array.empty,
                                                ),
                                                Fx.Option.getOrElse(
                                                  Fx.Option.map(
                                                    Fx.Option.fromUndefinedOr(
                                                      _item4.Value,
                                                    ),
                                                    (_field) => [
                                                      Fx.Tuple.make(
                                                        `Conditions.member.${index1 + 1}.QueryStringConfig.Values.member.${index4 + 1}.Value`,
                                                        String(_field),
                                                      ),
                                                    ],
                                                  ),
                                                  Fx.Array.empty,
                                                ),
                                              ]),
                                          ),
                                      }),
                                  ),
                                  Fx.Array.empty,
                                ),
                              ]),
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _item1.HttpRequestMethodConfig,
                            ),
                            (_field) =>
                              Fx.Array.flatten([
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Values),
                                    (_field) =>
                                      Fx.Array.match(_field, {
                                        onEmpty: () => [
                                          Fx.Tuple.make(
                                            `Conditions.member.${index1 + 1}.HttpRequestMethodConfig.Values`,
                                            "",
                                          ),
                                        ],
                                        onNonEmpty: (items) =>
                                          Fx.Array.flatMap(
                                            items,
                                            (_item4, index4) => [
                                              Fx.Tuple.make(
                                                `Conditions.member.${index1 + 1}.HttpRequestMethodConfig.Values.member.${index4 + 1}`,
                                                String(_item4),
                                              ),
                                            ],
                                          ),
                                      }),
                                  ),
                                  Fx.Array.empty,
                                ),
                              ]),
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.SourceIpConfig),
                            (_field) =>
                              Fx.Array.flatten([
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Values),
                                    (_field) =>
                                      Fx.Array.match(_field, {
                                        onEmpty: () => [
                                          Fx.Tuple.make(
                                            `Conditions.member.${index1 + 1}.SourceIpConfig.Values`,
                                            "",
                                          ),
                                        ],
                                        onNonEmpty: (items) =>
                                          Fx.Array.flatMap(
                                            items,
                                            (_item4, index4) => [
                                              Fx.Tuple.make(
                                                `Conditions.member.${index1 + 1}.SourceIpConfig.Values.member.${index4 + 1}`,
                                                String(_item4),
                                              ),
                                            ],
                                          ),
                                      }),
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.IpAddressType,
                                    ),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        `Conditions.member.${index1 + 1}.SourceIpConfig.IpAddressType`,
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                              ]),
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.RegexValues),
                            (_field) =>
                              Fx.Array.match(_field, {
                                onEmpty: () => [
                                  Fx.Tuple.make(
                                    `Conditions.member.${index1 + 1}.RegexValues`,
                                    "",
                                  ),
                                ],
                                onNonEmpty: (items) =>
                                  Fx.Array.flatMap(items, (_item3, index3) => [
                                    Fx.Tuple.make(
                                      `Conditions.member.${index1 + 1}.RegexValues.member.${index3 + 1}`,
                                      String(_item3),
                                    ),
                                  ]),
                              }),
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Actions), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Actions", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          `Actions.member.${index1 + 1}.Type`,
                          String(_item1.Type),
                        ),
                      ],
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_item1.TargetGroupArn),
                          (_field) => [
                            Fx.Tuple.make(
                              `Actions.member.${index1 + 1}.TargetGroupArn`,
                              String(_field),
                            ),
                          ],
                        ),
                        Fx.Array.empty,
                      ),
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            _item1.AuthenticateOidcConfig,
                          ),
                          (_field) =>
                            Fx.Array.flatten([
                              [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.AuthenticateOidcConfig.Issuer`,
                                  String(_field.Issuer),
                                ),
                              ],
                              [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.AuthenticateOidcConfig.AuthorizationEndpoint`,
                                  String(_field.AuthorizationEndpoint),
                                ),
                              ],
                              [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.AuthenticateOidcConfig.TokenEndpoint`,
                                  String(_field.TokenEndpoint),
                                ),
                              ],
                              [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.AuthenticateOidcConfig.UserInfoEndpoint`,
                                  String(_field.UserInfoEndpoint),
                                ),
                              ],
                              [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.AuthenticateOidcConfig.ClientId`,
                                  String(_field.ClientId),
                                ),
                              ],
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.ClientSecret,
                                  ),
                                  (_field) => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.AuthenticateOidcConfig.ClientSecret`,
                                      String(_field),
                                    ),
                                  ],
                                ),
                                Fx.Array.empty,
                              ),
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.SessionCookieName,
                                  ),
                                  (_field) => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.AuthenticateOidcConfig.SessionCookieName`,
                                      String(_field),
                                    ),
                                  ],
                                ),
                                Fx.Array.empty,
                              ),
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Scope),
                                  (_field) => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.AuthenticateOidcConfig.Scope`,
                                      String(_field),
                                    ),
                                  ],
                                ),
                                Fx.Array.empty,
                              ),
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.SessionTimeout,
                                  ),
                                  (_field) => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.AuthenticateOidcConfig.SessionTimeout`,
                                      String(_field),
                                    ),
                                  ],
                                ),
                                Fx.Array.empty,
                              ),
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.AuthenticationRequestExtraParams,
                                  ),
                                  (_field) =>
                                    Fx.Array.flatMap(
                                      Fx.Record.toEntries(_field),
                                      (entry4, index4) =>
                                        Fx.Array.prepend(
                                          [
                                            Fx.Tuple.make(
                                              `Actions.member.${index1 + 1}.AuthenticateOidcConfig.AuthenticationRequestExtraParams.entry.${index4 + 1}.value`,
                                              String(entry4[1]),
                                            ),
                                          ],
                                          Fx.Tuple.make(
                                            `Actions.member.${index1 + 1}.AuthenticateOidcConfig.AuthenticationRequestExtraParams.entry.${index4 + 1}.key`,
                                            entry4[0],
                                          ),
                                        ),
                                    ),
                                ),
                                Fx.Array.empty,
                              ),
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.OnUnauthenticatedRequest,
                                  ),
                                  (_field) => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.AuthenticateOidcConfig.OnUnauthenticatedRequest`,
                                      String(_field),
                                    ),
                                  ],
                                ),
                                Fx.Array.empty,
                              ),
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.UseExistingClientSecret,
                                  ),
                                  (_field) => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.AuthenticateOidcConfig.UseExistingClientSecret`,
                                      String(_field),
                                    ),
                                  ],
                                ),
                                Fx.Array.empty,
                              ),
                            ]),
                        ),
                        Fx.Array.empty,
                      ),
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            _item1.AuthenticateCognitoConfig,
                          ),
                          (_field) =>
                            Fx.Array.flatten([
                              [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.AuthenticateCognitoConfig.UserPoolArn`,
                                  String(_field.UserPoolArn),
                                ),
                              ],
                              [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.AuthenticateCognitoConfig.UserPoolClientId`,
                                  String(_field.UserPoolClientId),
                                ),
                              ],
                              [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.AuthenticateCognitoConfig.UserPoolDomain`,
                                  String(_field.UserPoolDomain),
                                ),
                              ],
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.SessionCookieName,
                                  ),
                                  (_field) => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.AuthenticateCognitoConfig.SessionCookieName`,
                                      String(_field),
                                    ),
                                  ],
                                ),
                                Fx.Array.empty,
                              ),
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Scope),
                                  (_field) => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.AuthenticateCognitoConfig.Scope`,
                                      String(_field),
                                    ),
                                  ],
                                ),
                                Fx.Array.empty,
                              ),
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.SessionTimeout,
                                  ),
                                  (_field) => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.AuthenticateCognitoConfig.SessionTimeout`,
                                      String(_field),
                                    ),
                                  ],
                                ),
                                Fx.Array.empty,
                              ),
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.AuthenticationRequestExtraParams,
                                  ),
                                  (_field) =>
                                    Fx.Array.flatMap(
                                      Fx.Record.toEntries(_field),
                                      (entry4, index4) =>
                                        Fx.Array.prepend(
                                          [
                                            Fx.Tuple.make(
                                              `Actions.member.${index1 + 1}.AuthenticateCognitoConfig.AuthenticationRequestExtraParams.entry.${index4 + 1}.value`,
                                              String(entry4[1]),
                                            ),
                                          ],
                                          Fx.Tuple.make(
                                            `Actions.member.${index1 + 1}.AuthenticateCognitoConfig.AuthenticationRequestExtraParams.entry.${index4 + 1}.key`,
                                            entry4[0],
                                          ),
                                        ),
                                    ),
                                ),
                                Fx.Array.empty,
                              ),
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.OnUnauthenticatedRequest,
                                  ),
                                  (_field) => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.AuthenticateCognitoConfig.OnUnauthenticatedRequest`,
                                      String(_field),
                                    ),
                                  ],
                                ),
                                Fx.Array.empty,
                              ),
                            ]),
                        ),
                        Fx.Array.empty,
                      ),
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_item1.Order),
                          (_field) => [
                            Fx.Tuple.make(
                              `Actions.member.${index1 + 1}.Order`,
                              String(_field),
                            ),
                          ],
                        ),
                        Fx.Array.empty,
                      ),
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_item1.RedirectConfig),
                          (_field) =>
                            Fx.Array.flatten([
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Protocol),
                                  (_field) => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.RedirectConfig.Protocol`,
                                      String(_field),
                                    ),
                                  ],
                                ),
                                Fx.Array.empty,
                              ),
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Port),
                                  (_field) => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.RedirectConfig.Port`,
                                      String(_field),
                                    ),
                                  ],
                                ),
                                Fx.Array.empty,
                              ),
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Host),
                                  (_field) => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.RedirectConfig.Host`,
                                      String(_field),
                                    ),
                                  ],
                                ),
                                Fx.Array.empty,
                              ),
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Path),
                                  (_field) => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.RedirectConfig.Path`,
                                      String(_field),
                                    ),
                                  ],
                                ),
                                Fx.Array.empty,
                              ),
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Query),
                                  (_field) => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.RedirectConfig.Query`,
                                      String(_field),
                                    ),
                                  ],
                                ),
                                Fx.Array.empty,
                              ),
                              [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.RedirectConfig.StatusCode`,
                                  String(_field.StatusCode),
                                ),
                              ],
                            ]),
                        ),
                        Fx.Array.empty,
                      ),
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_item1.FixedResponseConfig),
                          (_field) =>
                            Fx.Array.flatten([
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.MessageBody),
                                  (_field) => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.FixedResponseConfig.MessageBody`,
                                      String(_field),
                                    ),
                                  ],
                                ),
                                Fx.Array.empty,
                              ),
                              [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.FixedResponseConfig.StatusCode`,
                                  String(_field.StatusCode),
                                ),
                              ],
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.ContentType),
                                  (_field) => [
                                    Fx.Tuple.make(
                                      `Actions.member.${index1 + 1}.FixedResponseConfig.ContentType`,
                                      String(_field),
                                    ),
                                  ],
                                ),
                                Fx.Array.empty,
                              ),
                            ]),
                        ),
                        Fx.Array.empty,
                      ),
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_item1.ForwardConfig),
                          (_field) =>
                            Fx.Array.flatten([
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.TargetGroups,
                                  ),
                                  (_field) =>
                                    Fx.Array.match(_field, {
                                      onEmpty: () => [
                                        Fx.Tuple.make(
                                          `Actions.member.${index1 + 1}.ForwardConfig.TargetGroups`,
                                          "",
                                        ),
                                      ],
                                      onNonEmpty: (items) =>
                                        Fx.Array.flatMap(
                                          items,
                                          (_item4, index4) =>
                                            Fx.Array.flatten([
                                              Fx.Option.getOrElse(
                                                Fx.Option.map(
                                                  Fx.Option.fromUndefinedOr(
                                                    _item4.TargetGroupArn,
                                                  ),
                                                  (_field) => [
                                                    Fx.Tuple.make(
                                                      `Actions.member.${index1 + 1}.ForwardConfig.TargetGroups.member.${index4 + 1}.TargetGroupArn`,
                                                      String(_field),
                                                    ),
                                                  ],
                                                ),
                                                Fx.Array.empty,
                                              ),
                                              Fx.Option.getOrElse(
                                                Fx.Option.map(
                                                  Fx.Option.fromUndefinedOr(
                                                    _item4.Weight,
                                                  ),
                                                  (_field) => [
                                                    Fx.Tuple.make(
                                                      `Actions.member.${index1 + 1}.ForwardConfig.TargetGroups.member.${index4 + 1}.Weight`,
                                                      String(_field),
                                                    ),
                                                  ],
                                                ),
                                                Fx.Array.empty,
                                              ),
                                            ]),
                                        ),
                                    }),
                                ),
                                Fx.Array.empty,
                              ),
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.TargetGroupStickinessConfig,
                                  ),
                                  (_field) =>
                                    Fx.Array.flatten([
                                      Fx.Option.getOrElse(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.Enabled,
                                          ),
                                          (_field) => [
                                            Fx.Tuple.make(
                                              `Actions.member.${index1 + 1}.ForwardConfig.TargetGroupStickinessConfig.Enabled`,
                                              String(_field),
                                            ),
                                          ],
                                        ),
                                        Fx.Array.empty,
                                      ),
                                      Fx.Option.getOrElse(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.DurationSeconds,
                                          ),
                                          (_field) => [
                                            Fx.Tuple.make(
                                              `Actions.member.${index1 + 1}.ForwardConfig.TargetGroupStickinessConfig.DurationSeconds`,
                                              String(_field),
                                            ),
                                          ],
                                        ),
                                        Fx.Array.empty,
                                      ),
                                    ]),
                                ),
                                Fx.Array.empty,
                              ),
                            ]),
                        ),
                        Fx.Array.empty,
                      ),
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_item1.JwtValidationConfig),
                          (_field) =>
                            Fx.Array.flatten([
                              [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.JwtValidationConfig.JwksEndpoint`,
                                  String(_field.JwksEndpoint),
                                ),
                              ],
                              [
                                Fx.Tuple.make(
                                  `Actions.member.${index1 + 1}.JwtValidationConfig.Issuer`,
                                  String(_field.Issuer),
                                ),
                              ],
                              Fx.Option.getOrElse(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.AdditionalClaims,
                                  ),
                                  (_field) =>
                                    Fx.Array.match(_field, {
                                      onEmpty: () => [
                                        Fx.Tuple.make(
                                          `Actions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims`,
                                          "",
                                        ),
                                      ],
                                      onNonEmpty: (items) =>
                                        Fx.Array.flatMap(
                                          items,
                                          (_item4, index4) =>
                                            Fx.Array.flatten([
                                              [
                                                Fx.Tuple.make(
                                                  `Actions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims.member.${index4 + 1}.Format`,
                                                  String(_item4.Format),
                                                ),
                                              ],
                                              [
                                                Fx.Tuple.make(
                                                  `Actions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims.member.${index4 + 1}.Name`,
                                                  String(_item4.Name),
                                                ),
                                              ],
                                              Fx.Array.match(_item4.Values, {
                                                onEmpty: () => [
                                                  Fx.Tuple.make(
                                                    `Actions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims.member.${index4 + 1}.Values`,
                                                    "",
                                                  ),
                                                ],
                                                onNonEmpty: (items) =>
                                                  Fx.Array.flatMap(
                                                    items,
                                                    (_item6, index6) => [
                                                      Fx.Tuple.make(
                                                        `Actions.member.${index1 + 1}.JwtValidationConfig.AdditionalClaims.member.${index4 + 1}.Values.member.${index6 + 1}`,
                                                        String(_item6),
                                                      ),
                                                    ],
                                                  ),
                                              }),
                                            ]),
                                        ),
                                    }),
                                ),
                                Fx.Array.empty,
                              ),
                            ]),
                        ),
                        Fx.Array.empty,
                      ),
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Transforms),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Transforms", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        [
                          Fx.Tuple.make(
                            `Transforms.member.${index1 + 1}.Type`,
                            String(_item1.Type),
                          ),
                        ],
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _item1.HostHeaderRewriteConfig,
                            ),
                            (_field) =>
                              Fx.Array.flatten([
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Rewrites),
                                    (_field) =>
                                      Fx.Array.match(_field, {
                                        onEmpty: () => [
                                          Fx.Tuple.make(
                                            `Transforms.member.${index1 + 1}.HostHeaderRewriteConfig.Rewrites`,
                                            "",
                                          ),
                                        ],
                                        onNonEmpty: (items) =>
                                          Fx.Array.flatMap(
                                            items,
                                            (_item4, index4) =>
                                              Fx.Array.flatten([
                                                [
                                                  Fx.Tuple.make(
                                                    `Transforms.member.${index1 + 1}.HostHeaderRewriteConfig.Rewrites.member.${index4 + 1}.Regex`,
                                                    String(_item4.Regex),
                                                  ),
                                                ],
                                                [
                                                  Fx.Tuple.make(
                                                    `Transforms.member.${index1 + 1}.HostHeaderRewriteConfig.Rewrites.member.${index4 + 1}.Replace`,
                                                    String(_item4.Replace),
                                                  ),
                                                ],
                                              ]),
                                          ),
                                      }),
                                  ),
                                  Fx.Array.empty,
                                ),
                              ]),
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.UrlRewriteConfig),
                            (_field) =>
                              Fx.Array.flatten([
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Rewrites),
                                    (_field) =>
                                      Fx.Array.match(_field, {
                                        onEmpty: () => [
                                          Fx.Tuple.make(
                                            `Transforms.member.${index1 + 1}.UrlRewriteConfig.Rewrites`,
                                            "",
                                          ),
                                        ],
                                        onNonEmpty: (items) =>
                                          Fx.Array.flatMap(
                                            items,
                                            (_item4, index4) =>
                                              Fx.Array.flatten([
                                                [
                                                  Fx.Tuple.make(
                                                    `Transforms.member.${index1 + 1}.UrlRewriteConfig.Rewrites.member.${index4 + 1}.Regex`,
                                                    String(_item4.Regex),
                                                  ),
                                                ],
                                                [
                                                  Fx.Tuple.make(
                                                    `Transforms.member.${index1 + 1}.UrlRewriteConfig.Rewrites.member.${index4 + 1}.Replace`,
                                                    String(_item4.Replace),
                                                  ),
                                                ],
                                              ]),
                                          ),
                                      }),
                                  ),
                                  Fx.Array.empty,
                                ),
                              ]),
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResetTransforms),
              (_field) => [Fx.Tuple.make("ResetTransforms", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ModifyRuleInput,
  output: awsQueryOutput(
    "ModifyRule",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ModifyRuleOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ModifyRuleOutput.mapFields(
        Fx.Struct.evolve({
          Rules: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Conditions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value.mapFields(
                                        Fx.Struct.evolve({
                                          Values: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  member: Schema.ArrayEnsure(
                                                    field.schema.value,
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          member: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          member: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                          HostHeaderConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                    RegexValues: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          PathPatternConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                    RegexValues: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          HttpHeaderConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                    RegexValues: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          QueryStringConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                Schema.Union([
                                                                  Schema.Literal(
                                                                    "",
                                                                  ).pipe(
                                                                    Schema.decodeTo(
                                                                      Schema.toType(
                                                                        field
                                                                          .schema
                                                                          .value,
                                                                      ),
                                                                      Fx.SchemaTransformation.transform(
                                                                        {
                                                                          decode:
                                                                            () => ({}),
                                                                          encode:
                                                                            () =>
                                                                              "",
                                                                        },
                                                                      ),
                                                                    ),
                                                                  ),
                                                                  field.schema
                                                                    .value,
                                                                ]),
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          HttpRequestMethodConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          SourceIpConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          RegexValues: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  member: Schema.ArrayEnsure(
                                                    field.schema.value,
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          member: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          member: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          Actions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value.mapFields(
                                      Fx.Struct.evolve({
                                        AuthenticateOidcConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                SessionTimeout: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                                AuthenticationRequestExtraParams:
                                                  (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Struct({
                                                        entry:
                                                          Schema.ArrayEnsure(
                                                            Schema.Struct({
                                                              key: field.schema
                                                                .key,
                                                              value:
                                                                field.schema
                                                                  .value,
                                                            }),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: (
                                                                    rows,
                                                                  ) =>
                                                                    Fx.Record.fromEntries(
                                                                      Fx.Array.map(
                                                                        rows,
                                                                        (row) =>
                                                                          Fx.Tuple.make(
                                                                            row.key,
                                                                            row.value,
                                                                          ),
                                                                      ),
                                                                    ),
                                                                  encode: (
                                                                    value,
                                                                  ) =>
                                                                    Fx.Array.map(
                                                                      Fx.Record.toEntries(
                                                                        value,
                                                                      ),
                                                                      (
                                                                        pair,
                                                                      ) => ({
                                                                        key: pair[0],
                                                                        value:
                                                                          pair[1],
                                                                      }),
                                                                    ),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                entry: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                entry: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ),
                                                UseExistingClientSecret: (
                                                  field,
                                                ) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                              }),
                                            ),
                                          ),
                                        AuthenticateCognitoConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                SessionTimeout: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                                AuthenticationRequestExtraParams:
                                                  (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Struct({
                                                        entry:
                                                          Schema.ArrayEnsure(
                                                            Schema.Struct({
                                                              key: field.schema
                                                                .key,
                                                              value:
                                                                field.schema
                                                                  .value,
                                                            }),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: (
                                                                    rows,
                                                                  ) =>
                                                                    Fx.Record.fromEntries(
                                                                      Fx.Array.map(
                                                                        rows,
                                                                        (row) =>
                                                                          Fx.Tuple.make(
                                                                            row.key,
                                                                            row.value,
                                                                          ),
                                                                      ),
                                                                    ),
                                                                  encode: (
                                                                    value,
                                                                  ) =>
                                                                    Fx.Array.map(
                                                                      Fx.Record.toEntries(
                                                                        value,
                                                                      ),
                                                                      (
                                                                        pair,
                                                                      ) => ({
                                                                        key: pair[0],
                                                                        value:
                                                                          pair[1],
                                                                      }),
                                                                    ),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                entry: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                entry: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ),
                                              }),
                                            ),
                                          ),
                                        Order: (field) =>
                                          Schema.optionalKey(
                                            Schema.toCodecStringTree(
                                              field.schema,
                                            ),
                                          ),
                                        ForwardConfig: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  TargetGroups: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Struct({
                                                          member:
                                                            Schema.ArrayEnsure(
                                                              Schema.Union([
                                                                Schema.Literal(
                                                                  "",
                                                                ).pipe(
                                                                  Schema.decodeTo(
                                                                    Schema.toType(
                                                                      field
                                                                        .schema
                                                                        .value,
                                                                    ),
                                                                    Fx.SchemaTransformation.transform(
                                                                      {
                                                                        decode:
                                                                          () => ({}),
                                                                        encode:
                                                                          () =>
                                                                            "",
                                                                      },
                                                                    ),
                                                                  ),
                                                                ),
                                                                field.schema.value.mapFields(
                                                                  Fx.Struct.evolve(
                                                                    {
                                                                      Weight: (
                                                                        field,
                                                                      ) =>
                                                                        Schema.optionalKey(
                                                                          Schema.toCodecStringTree(
                                                                            field.schema,
                                                                          ),
                                                                        ),
                                                                    },
                                                                  ),
                                                                ),
                                                              ]),
                                                            ),
                                                        }).pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: ({
                                                                  member:
                                                                    content,
                                                                }) => content,
                                                                encode: (
                                                                  content,
                                                                ) => ({
                                                                  member:
                                                                    content,
                                                                }),
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        Schema.Trim.check(
                                                          Schema.isMaxLength(0),
                                                        ).pipe(
                                                          Schema.decodeTo(
                                                            Schema.Tuple([]),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: () =>
                                                                  [] as const,
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                  TargetGroupStickinessConfig: (
                                                    field,
                                                  ) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Literal("").pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode:
                                                                  () => ({}),
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        field.schema.mapFields(
                                                          Fx.Struct.evolve({
                                                            Enabled: (field) =>
                                                              Schema.optionalKey(
                                                                Schema.toCodecStringTree(
                                                                  field.schema,
                                                                ),
                                                              ),
                                                            DurationSeconds: (
                                                              field,
                                                            ) =>
                                                              Schema.optionalKey(
                                                                Schema.toCodecStringTree(
                                                                  field.schema,
                                                                ),
                                                              ),
                                                          }),
                                                        ),
                                                      ]),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                        JwtValidationConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                AdditionalClaims: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.Union([
                                                      Schema.Struct({
                                                        member:
                                                          Schema.ArrayEnsure(
                                                            field.schema.value.mapFields(
                                                              Fx.Struct.evolve({
                                                                Values: (
                                                                  field,
                                                                ) =>
                                                                  Schema.Union([
                                                                    Schema.Struct(
                                                                      {
                                                                        member:
                                                                          Schema.ArrayEnsure(
                                                                            field.value,
                                                                          ),
                                                                      },
                                                                    ).pipe(
                                                                      Schema.decodeTo(
                                                                        Schema.toType(
                                                                          field,
                                                                        ),
                                                                        Fx.SchemaTransformation.transform(
                                                                          {
                                                                            decode:
                                                                              ({
                                                                                member:
                                                                                  content,
                                                                              }) =>
                                                                                content,
                                                                            encode:
                                                                              (
                                                                                content,
                                                                              ) => ({
                                                                                member:
                                                                                  content,
                                                                              }),
                                                                          },
                                                                        ),
                                                                      ),
                                                                    ),
                                                                    Schema.Trim.check(
                                                                      Schema.isMaxLength(
                                                                        0,
                                                                      ),
                                                                    ).pipe(
                                                                      Schema.decodeTo(
                                                                        Schema.Tuple(
                                                                          [],
                                                                        ),
                                                                        Fx.SchemaTransformation.transform(
                                                                          {
                                                                            decode:
                                                                              () =>
                                                                                [] as const,
                                                                            encode:
                                                                              () =>
                                                                                "",
                                                                          },
                                                                        ),
                                                                      ),
                                                                    ),
                                                                  ]),
                                                              }),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                member: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                member: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                      Schema.Trim.check(
                                                        Schema.isMaxLength(0),
                                                      ).pipe(
                                                        Schema.decodeTo(
                                                          Schema.Tuple([]),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: () =>
                                                                [] as const,
                                                              encode: () => "",
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                              }),
                                            ),
                                          ),
                                      }),
                                    ),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          IsDefault: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          Transforms: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value.mapFields(
                                      Fx.Struct.evolve({
                                        HostHeaderRewriteConfig: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  Rewrites: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Struct({
                                                          member:
                                                            Schema.ArrayEnsure(
                                                              field.schema
                                                                .value,
                                                            ),
                                                        }).pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: ({
                                                                  member:
                                                                    content,
                                                                }) => content,
                                                                encode: (
                                                                  content,
                                                                ) => ({
                                                                  member:
                                                                    content,
                                                                }),
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        Schema.Trim.check(
                                                          Schema.isMaxLength(0),
                                                        ).pipe(
                                                          Schema.decodeTo(
                                                            Schema.Tuple([]),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: () =>
                                                                  [] as const,
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                        UrlRewriteConfig: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  Rewrites: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Struct({
                                                          member:
                                                            Schema.ArrayEnsure(
                                                              field.schema
                                                                .value,
                                                            ),
                                                        }).pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: ({
                                                                  member:
                                                                    content,
                                                                }) => content,
                                                                encode: (
                                                                  content,
                                                                ) => ({
                                                                  member:
                                                                    content,
                                                                }),
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        Schema.Trim.check(
                                                          Schema.isMaxLength(0),
                                                        ).pipe(
                                                          Schema.decodeTo(
                                                            Schema.Tuple([]),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: () =>
                                                                  [] as const,
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                      }),
                                    ),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.IncompatibleProtocolsException,
    elasticLoadBalancingV2Errors.InvalidLoadBalancerActionException,
    elasticLoadBalancingV2Errors.OperationNotPermittedException,
    elasticLoadBalancingV2Errors.RuleNotFoundException,
    elasticLoadBalancingV2Errors.TargetGroupAssociationLimitException,
    elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
    elasticLoadBalancingV2Errors.TooManyActionsException,
    elasticLoadBalancingV2Errors.TooManyRegistrationsForTargetIdException,
    elasticLoadBalancingV2Errors.TooManyTargetsException,
    elasticLoadBalancingV2Errors.TooManyUniqueTargetGroupsPerLoadBalancerException,
    elasticLoadBalancingV2Errors.UnsupportedProtocolException,
  ],
} as const;

const modifyTargetGroupOperation = {
  name: "ModifyTargetGroup",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      ModifyTargetGroupInput,
      "ModifyTargetGroup",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TargetGroupArn", String(_value.TargetGroupArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.HealthCheckProtocol),
              (_field) => [
                Fx.Tuple.make("HealthCheckProtocol", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.HealthCheckPort),
              (_field) => [Fx.Tuple.make("HealthCheckPort", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.HealthCheckPath),
              (_field) => [Fx.Tuple.make("HealthCheckPath", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.HealthCheckEnabled),
              (_field) => [Fx.Tuple.make("HealthCheckEnabled", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.HealthCheckIntervalSeconds),
              (_field) => [
                Fx.Tuple.make("HealthCheckIntervalSeconds", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.HealthCheckTimeoutSeconds),
              (_field) => [
                Fx.Tuple.make("HealthCheckTimeoutSeconds", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.HealthyThresholdCount),
              (_field) => [
                Fx.Tuple.make("HealthyThresholdCount", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UnhealthyThresholdCount),
              (_field) => [
                Fx.Tuple.make("UnhealthyThresholdCount", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Matcher), (_field) =>
              Fx.Array.flatten([
                Fx.Option.getOrElse(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(_field.HttpCode),
                    (_field) => [
                      Fx.Tuple.make("Matcher.HttpCode", String(_field)),
                    ],
                  ),
                  Fx.Array.empty,
                ),
                Fx.Option.getOrElse(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(_field.GrpcCode),
                    (_field) => [
                      Fx.Tuple.make("Matcher.GrpcCode", String(_field)),
                    ],
                  ),
                  Fx.Array.empty,
                ),
              ]),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ModifyTargetGroupInput,
  output: awsQueryOutput(
    "ModifyTargetGroup",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ModifyTargetGroupOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ModifyTargetGroupOutput.mapFields(
        Fx.Struct.evolve({
          TargetGroups: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Port: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          HealthCheckEnabled: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          HealthCheckIntervalSeconds: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          HealthCheckTimeoutSeconds: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          HealthyThresholdCount: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          UnhealthyThresholdCount: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          Matcher: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          LoadBalancerArns: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          TargetControlPort: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
    elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
  ],
} as const;

const modifyTargetGroupAttributesOperation = {
  name: "ModifyTargetGroupAttributes",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      ModifyTargetGroupAttributesInput,
      "ModifyTargetGroupAttributes",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TargetGroupArn", String(_value.TargetGroupArn))],
          Fx.Array.match(_value.Attributes, {
            onEmpty: () => [Fx.Tuple.make("Attributes", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.Key),
                      (_field) => [
                        Fx.Tuple.make(
                          `Attributes.member.${index1 + 1}.Key`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.Value),
                      (_field) => [
                        Fx.Tuple.make(
                          `Attributes.member.${index1 + 1}.Value`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
              ),
          }),
        ]),
    ),
  },
  input: ModifyTargetGroupAttributesInput,
  output: awsQueryOutput(
    "ModifyTargetGroupAttributes",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ModifyTargetGroupAttributesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ModifyTargetGroupAttributesOutput.mapFields(
        Fx.Struct.evolve({
          Attributes: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
    elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
  ],
} as const;

const modifyTrustStoreOperation = {
  name: "ModifyTrustStore",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      ModifyTrustStoreInput,
      "ModifyTrustStore",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TrustStoreArn", String(_value.TrustStoreArn))],
          [
            Fx.Tuple.make(
              "CaCertificatesBundleS3Bucket",
              String(_value.CaCertificatesBundleS3Bucket),
            ),
          ],
          [
            Fx.Tuple.make(
              "CaCertificatesBundleS3Key",
              String(_value.CaCertificatesBundleS3Key),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(
                _value.CaCertificatesBundleS3ObjectVersion,
              ),
              (_field) => [
                Fx.Tuple.make(
                  "CaCertificatesBundleS3ObjectVersion",
                  String(_field),
                ),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ModifyTrustStoreInput,
  output: awsQueryOutput(
    "ModifyTrustStore",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ModifyTrustStoreOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ModifyTrustStoreOutput.mapFields(
        Fx.Struct.evolve({
          TrustStores: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          NumberOfCaCertificates: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          TotalRevokedEntries: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.CaCertificatesBundleNotFoundException,
    elasticLoadBalancingV2Errors.InvalidCaCertificatesBundleException,
    elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
  ],
} as const;

const registerTargetsOperation = {
  name: "RegisterTargets",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      RegisterTargetsInput,
      "RegisterTargets",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TargetGroupArn", String(_value.TargetGroupArn))],
          Fx.Array.match(_value.Targets, {
            onEmpty: () => [Fx.Tuple.make("Targets", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      `Targets.member.${index1 + 1}.Id`,
                      String(_item1.Id),
                    ),
                  ],
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.Port),
                      (_field) => [
                        Fx.Tuple.make(
                          `Targets.member.${index1 + 1}.Port`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.AvailabilityZone),
                      (_field) => [
                        Fx.Tuple.make(
                          `Targets.member.${index1 + 1}.AvailabilityZone`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.QuicServerId),
                      (_field) => [
                        Fx.Tuple.make(
                          `Targets.member.${index1 + 1}.QuicServerId`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
              ),
          }),
        ]),
    ),
  },
  input: RegisterTargetsInput,
  output: awsQueryOutput(
    "RegisterTargets",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(RegisterTargetsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      RegisterTargetsOutput,
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.InvalidTargetException,
    elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
    elasticLoadBalancingV2Errors.TooManyRegistrationsForTargetIdException,
    elasticLoadBalancingV2Errors.TooManyTargetsException,
  ],
} as const;

const removeListenerCertificatesOperation = {
  name: "RemoveListenerCertificates",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      RemoveListenerCertificatesInput,
      "RemoveListenerCertificates",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ListenerArn", String(_value.ListenerArn))],
          Fx.Array.match(_value.Certificates, {
            onEmpty: () => [Fx.Tuple.make("Certificates", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.CertificateArn),
                      (_field) => [
                        Fx.Tuple.make(
                          `Certificates.member.${index1 + 1}.CertificateArn`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.IsDefault),
                      (_field) => [
                        Fx.Tuple.make(
                          `Certificates.member.${index1 + 1}.IsDefault`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
              ),
          }),
        ]),
    ),
  },
  input: RemoveListenerCertificatesInput,
  output: awsQueryOutput(
    "RemoveListenerCertificates",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(RemoveListenerCertificatesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      RemoveListenerCertificatesOutput,
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.ListenerNotFoundException,
    elasticLoadBalancingV2Errors.OperationNotPermittedException,
  ],
} as const;

const removeTagsOperation = {
  name: "RemoveTags",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      RemoveTagsInput,
      "RemoveTags",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          Fx.Array.match(_value.ResourceArns, {
            onEmpty: () => [Fx.Tuple.make("ResourceArns", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  `ResourceArns.member.${index1 + 1}`,
                  String(_item1),
                ),
              ]),
          }),
          Fx.Array.match(_value.TagKeys, {
            onEmpty: () => [Fx.Tuple.make("TagKeys", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(`TagKeys.member.${index1 + 1}`, String(_item1)),
              ]),
          }),
        ]),
    ),
  },
  input: RemoveTagsInput,
  output: awsQueryOutput(
    "RemoveTags",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(RemoveTagsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      RemoveTagsOutput,
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.ListenerNotFoundException,
    elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
    elasticLoadBalancingV2Errors.RuleNotFoundException,
    elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
    elasticLoadBalancingV2Errors.TooManyTagsException,
    elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
  ],
} as const;

const removeTrustStoreRevocationsOperation = {
  name: "RemoveTrustStoreRevocations",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      RemoveTrustStoreRevocationsInput,
      "RemoveTrustStoreRevocations",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TrustStoreArn", String(_value.TrustStoreArn))],
          Fx.Array.match(_value.RevocationIds, {
            onEmpty: () => [Fx.Tuple.make("RevocationIds", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  `RevocationIds.member.${index1 + 1}`,
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: RemoveTrustStoreRevocationsInput,
  output: awsQueryOutput(
    "RemoveTrustStoreRevocations",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(RemoveTrustStoreRevocationsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      RemoveTrustStoreRevocationsOutput,
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.RevocationIdNotFoundException,
    elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
  ],
} as const;

const setIpAddressTypeOperation = {
  name: "SetIpAddressType",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      SetIpAddressTypeInput,
      "SetIpAddressType",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("LoadBalancerArn", String(_value.LoadBalancerArn))],
          [Fx.Tuple.make("IpAddressType", String(_value.IpAddressType))],
        ]),
    ),
  },
  input: SetIpAddressTypeInput,
  output: awsQueryOutput(
    "SetIpAddressType",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(SetIpAddressTypeOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      SetIpAddressTypeOutput,
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
    elasticLoadBalancingV2Errors.InvalidSubnetException,
    elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
  ],
} as const;

const setRulePrioritiesOperation = {
  name: "SetRulePriorities",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      SetRulePrioritiesInput,
      "SetRulePriorities",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          Fx.Array.match(_value.RulePriorities, {
            onEmpty: () => [Fx.Tuple.make("RulePriorities", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.RuleArn),
                      (_field) => [
                        Fx.Tuple.make(
                          `RulePriorities.member.${index1 + 1}.RuleArn`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.Priority),
                      (_field) => [
                        Fx.Tuple.make(
                          `RulePriorities.member.${index1 + 1}.Priority`,
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
              ),
          }),
        ]),
    ),
  },
  input: SetRulePrioritiesInput,
  output: awsQueryOutput(
    "SetRulePriorities",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(SetRulePrioritiesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      SetRulePrioritiesOutput.mapFields(
        Fx.Struct.evolve({
          Rules: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Conditions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value.mapFields(
                                        Fx.Struct.evolve({
                                          Values: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  member: Schema.ArrayEnsure(
                                                    field.schema.value,
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          member: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          member: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                          HostHeaderConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                    RegexValues: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          PathPatternConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                    RegexValues: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          HttpHeaderConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                    RegexValues: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          QueryStringConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                Schema.Union([
                                                                  Schema.Literal(
                                                                    "",
                                                                  ).pipe(
                                                                    Schema.decodeTo(
                                                                      Schema.toType(
                                                                        field
                                                                          .schema
                                                                          .value,
                                                                      ),
                                                                      Fx.SchemaTransformation.transform(
                                                                        {
                                                                          decode:
                                                                            () => ({}),
                                                                          encode:
                                                                            () =>
                                                                              "",
                                                                        },
                                                                      ),
                                                                    ),
                                                                  ),
                                                                  field.schema
                                                                    .value,
                                                                ]),
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          HttpRequestMethodConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          SourceIpConfig: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          RegexValues: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  member: Schema.ArrayEnsure(
                                                    field.schema.value,
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          member: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          member: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          Actions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value.mapFields(
                                      Fx.Struct.evolve({
                                        AuthenticateOidcConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                SessionTimeout: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                                AuthenticationRequestExtraParams:
                                                  (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Struct({
                                                        entry:
                                                          Schema.ArrayEnsure(
                                                            Schema.Struct({
                                                              key: field.schema
                                                                .key,
                                                              value:
                                                                field.schema
                                                                  .value,
                                                            }),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: (
                                                                    rows,
                                                                  ) =>
                                                                    Fx.Record.fromEntries(
                                                                      Fx.Array.map(
                                                                        rows,
                                                                        (row) =>
                                                                          Fx.Tuple.make(
                                                                            row.key,
                                                                            row.value,
                                                                          ),
                                                                      ),
                                                                    ),
                                                                  encode: (
                                                                    value,
                                                                  ) =>
                                                                    Fx.Array.map(
                                                                      Fx.Record.toEntries(
                                                                        value,
                                                                      ),
                                                                      (
                                                                        pair,
                                                                      ) => ({
                                                                        key: pair[0],
                                                                        value:
                                                                          pair[1],
                                                                      }),
                                                                    ),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                entry: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                entry: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ),
                                                UseExistingClientSecret: (
                                                  field,
                                                ) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                              }),
                                            ),
                                          ),
                                        AuthenticateCognitoConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                SessionTimeout: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                                AuthenticationRequestExtraParams:
                                                  (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Struct({
                                                        entry:
                                                          Schema.ArrayEnsure(
                                                            Schema.Struct({
                                                              key: field.schema
                                                                .key,
                                                              value:
                                                                field.schema
                                                                  .value,
                                                            }),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: (
                                                                    rows,
                                                                  ) =>
                                                                    Fx.Record.fromEntries(
                                                                      Fx.Array.map(
                                                                        rows,
                                                                        (row) =>
                                                                          Fx.Tuple.make(
                                                                            row.key,
                                                                            row.value,
                                                                          ),
                                                                      ),
                                                                    ),
                                                                  encode: (
                                                                    value,
                                                                  ) =>
                                                                    Fx.Array.map(
                                                                      Fx.Record.toEntries(
                                                                        value,
                                                                      ),
                                                                      (
                                                                        pair,
                                                                      ) => ({
                                                                        key: pair[0],
                                                                        value:
                                                                          pair[1],
                                                                      }),
                                                                    ),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                entry: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                entry: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ),
                                              }),
                                            ),
                                          ),
                                        Order: (field) =>
                                          Schema.optionalKey(
                                            Schema.toCodecStringTree(
                                              field.schema,
                                            ),
                                          ),
                                        ForwardConfig: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  TargetGroups: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Struct({
                                                          member:
                                                            Schema.ArrayEnsure(
                                                              Schema.Union([
                                                                Schema.Literal(
                                                                  "",
                                                                ).pipe(
                                                                  Schema.decodeTo(
                                                                    Schema.toType(
                                                                      field
                                                                        .schema
                                                                        .value,
                                                                    ),
                                                                    Fx.SchemaTransformation.transform(
                                                                      {
                                                                        decode:
                                                                          () => ({}),
                                                                        encode:
                                                                          () =>
                                                                            "",
                                                                      },
                                                                    ),
                                                                  ),
                                                                ),
                                                                field.schema.value.mapFields(
                                                                  Fx.Struct.evolve(
                                                                    {
                                                                      Weight: (
                                                                        field,
                                                                      ) =>
                                                                        Schema.optionalKey(
                                                                          Schema.toCodecStringTree(
                                                                            field.schema,
                                                                          ),
                                                                        ),
                                                                    },
                                                                  ),
                                                                ),
                                                              ]),
                                                            ),
                                                        }).pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: ({
                                                                  member:
                                                                    content,
                                                                }) => content,
                                                                encode: (
                                                                  content,
                                                                ) => ({
                                                                  member:
                                                                    content,
                                                                }),
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        Schema.Trim.check(
                                                          Schema.isMaxLength(0),
                                                        ).pipe(
                                                          Schema.decodeTo(
                                                            Schema.Tuple([]),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: () =>
                                                                  [] as const,
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                  TargetGroupStickinessConfig: (
                                                    field,
                                                  ) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Literal("").pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode:
                                                                  () => ({}),
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        field.schema.mapFields(
                                                          Fx.Struct.evolve({
                                                            Enabled: (field) =>
                                                              Schema.optionalKey(
                                                                Schema.toCodecStringTree(
                                                                  field.schema,
                                                                ),
                                                              ),
                                                            DurationSeconds: (
                                                              field,
                                                            ) =>
                                                              Schema.optionalKey(
                                                                Schema.toCodecStringTree(
                                                                  field.schema,
                                                                ),
                                                              ),
                                                          }),
                                                        ),
                                                      ]),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                        JwtValidationConfig: (field) =>
                                          Schema.optionalKey(
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                AdditionalClaims: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.Union([
                                                      Schema.Struct({
                                                        member:
                                                          Schema.ArrayEnsure(
                                                            field.schema.value.mapFields(
                                                              Fx.Struct.evolve({
                                                                Values: (
                                                                  field,
                                                                ) =>
                                                                  Schema.Union([
                                                                    Schema.Struct(
                                                                      {
                                                                        member:
                                                                          Schema.ArrayEnsure(
                                                                            field.value,
                                                                          ),
                                                                      },
                                                                    ).pipe(
                                                                      Schema.decodeTo(
                                                                        Schema.toType(
                                                                          field,
                                                                        ),
                                                                        Fx.SchemaTransformation.transform(
                                                                          {
                                                                            decode:
                                                                              ({
                                                                                member:
                                                                                  content,
                                                                              }) =>
                                                                                content,
                                                                            encode:
                                                                              (
                                                                                content,
                                                                              ) => ({
                                                                                member:
                                                                                  content,
                                                                              }),
                                                                          },
                                                                        ),
                                                                      ),
                                                                    ),
                                                                    Schema.Trim.check(
                                                                      Schema.isMaxLength(
                                                                        0,
                                                                      ),
                                                                    ).pipe(
                                                                      Schema.decodeTo(
                                                                        Schema.Tuple(
                                                                          [],
                                                                        ),
                                                                        Fx.SchemaTransformation.transform(
                                                                          {
                                                                            decode:
                                                                              () =>
                                                                                [] as const,
                                                                            encode:
                                                                              () =>
                                                                                "",
                                                                          },
                                                                        ),
                                                                      ),
                                                                    ),
                                                                  ]),
                                                              }),
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                member: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                member: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                      Schema.Trim.check(
                                                        Schema.isMaxLength(0),
                                                      ).pipe(
                                                        Schema.decodeTo(
                                                          Schema.Tuple([]),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: () =>
                                                                [] as const,
                                                              encode: () => "",
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                              }),
                                            ),
                                          ),
                                      }),
                                    ),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          IsDefault: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          Transforms: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value.mapFields(
                                      Fx.Struct.evolve({
                                        HostHeaderRewriteConfig: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  Rewrites: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Struct({
                                                          member:
                                                            Schema.ArrayEnsure(
                                                              field.schema
                                                                .value,
                                                            ),
                                                        }).pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: ({
                                                                  member:
                                                                    content,
                                                                }) => content,
                                                                encode: (
                                                                  content,
                                                                ) => ({
                                                                  member:
                                                                    content,
                                                                }),
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        Schema.Trim.check(
                                                          Schema.isMaxLength(0),
                                                        ).pipe(
                                                          Schema.decodeTo(
                                                            Schema.Tuple([]),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: () =>
                                                                  [] as const,
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                        UrlRewriteConfig: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  Rewrites: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.Union([
                                                        Schema.Struct({
                                                          member:
                                                            Schema.ArrayEnsure(
                                                              field.schema
                                                                .value,
                                                            ),
                                                        }).pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: ({
                                                                  member:
                                                                    content,
                                                                }) => content,
                                                                encode: (
                                                                  content,
                                                                ) => ({
                                                                  member:
                                                                    content,
                                                                }),
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        Schema.Trim.check(
                                                          Schema.isMaxLength(0),
                                                        ).pipe(
                                                          Schema.decodeTo(
                                                            Schema.Tuple([]),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: () =>
                                                                  [] as const,
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                      }),
                                    ),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.OperationNotPermittedException,
    elasticLoadBalancingV2Errors.PriorityInUseException,
    elasticLoadBalancingV2Errors.RuleNotFoundException,
  ],
} as const;

const setSecurityGroupsOperation = {
  name: "SetSecurityGroups",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      SetSecurityGroupsInput,
      "SetSecurityGroups",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("LoadBalancerArn", String(_value.LoadBalancerArn))],
          Fx.Array.match(_value.SecurityGroups, {
            onEmpty: () => [Fx.Tuple.make("SecurityGroups", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  `SecurityGroups.member.${index1 + 1}`,
                  String(_item1),
                ),
              ]),
          }),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(
                _value.EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic,
              ),
              (_field) => [
                Fx.Tuple.make(
                  "EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic",
                  String(_field),
                ),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: SetSecurityGroupsInput,
  output: awsQueryOutput(
    "SetSecurityGroups",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(SetSecurityGroupsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      SetSecurityGroupsOutput.mapFields(
        Fx.Struct.evolve({
          SecurityGroupIds: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
    elasticLoadBalancingV2Errors.InvalidSecurityGroupException,
    elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
  ],
} as const;

const setSubnetsOperation = {
  name: "SetSubnets",
  method: "POST",
  path: "/",
  requestFields: {
    payload: awsQueryForm(
      SetSubnetsInput,
      "SetSubnets",
      "2015-12-01",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("LoadBalancerArn", String(_value.LoadBalancerArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Subnets), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Subnets", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) => [
                    Fx.Tuple.make(
                      `Subnets.member.${index1 + 1}`,
                      String(_item1),
                    ),
                  ]),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.SubnetMappings),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("SubnetMappings", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.SubnetId),
                            (_field) => [
                              Fx.Tuple.make(
                                `SubnetMappings.member.${index1 + 1}.SubnetId`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.AllocationId),
                            (_field) => [
                              Fx.Tuple.make(
                                `SubnetMappings.member.${index1 + 1}.AllocationId`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _item1.PrivateIPv4Address,
                            ),
                            (_field) => [
                              Fx.Tuple.make(
                                `SubnetMappings.member.${index1 + 1}.PrivateIPv4Address`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.IPv6Address),
                            (_field) => [
                              Fx.Tuple.make(
                                `SubnetMappings.member.${index1 + 1}.IPv6Address`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _item1.SourceNatIpv6Prefix,
                            ),
                            (_field) => [
                              Fx.Tuple.make(
                                `SubnetMappings.member.${index1 + 1}.SourceNatIpv6Prefix`,
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.IpAddressType),
              (_field) => [Fx.Tuple.make("IpAddressType", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.EnablePrefixForIpv6SourceNat),
              (_field) => [
                Fx.Tuple.make("EnablePrefixForIpv6SourceNat", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: SetSubnetsInput,
  output: awsQueryOutput(
    "SetSubnets",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(SetSubnetsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      SetSubnetsOutput.mapFields(
        Fx.Struct.evolve({
          AvailabilityZones: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          LoadBalancerAddresses: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value,
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          SourceNatIpv6Prefixes: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    elasticLoadBalancingV2Errors.AllocationIdNotFoundException,
    elasticLoadBalancingV2Errors.AvailabilityZoneNotSupportedException,
    elasticLoadBalancingV2Errors.CapacityReservationPendingException,
    elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
    elasticLoadBalancingV2Errors.InvalidSubnetException,
    elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
    elasticLoadBalancingV2Errors.SubnetNotFoundException,
  ],
} as const;

/** The makeElasticLoadBalancingV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeElasticLoadBalancingV2Client = Fx.Effect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(elasticLoadBalancingV2Service);
    const bindOperationPages = aws.bindOperationPages(
      elasticLoadBalancingV2Service,
    );
    return {
      /** Adds the specified SSL server certificate to the certificate list for the specified HTTPS or TLS listener. */
      addListenerCertificates: bindOperation(addListenerCertificatesOperation),
      /** Adds the specified tags to the specified Elastic Load Balancing resource. You can tag your Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, trust stores, listeners, and rules. */
      addTags: bindOperation(addTagsOperation),
      /** Adds the specified revocation file to the specified trust store. */
      addTrustStoreRevocations: bindOperation(
        addTrustStoreRevocationsOperation,
      ),
      /** Creates a listener for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. */
      createListener: bindOperation(createListenerOperation),
      /** Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. */
      createLoadBalancer: bindOperation(createLoadBalancerOperation),
      /** Creates a rule for the specified listener. The listener must be associated with an Application Load Balancer or a dual-stack Network Load Balancer. */
      createRule: bindOperation(createRuleOperation),
      /** Creates a target group. */
      createTargetGroup: bindOperation(createTargetGroupOperation),
      /** Creates a trust store. */
      createTrustStore: bindOperation(createTrustStoreOperation),
      /** Deletes the specified listener. */
      deleteListener: bindOperation(deleteListenerOperation),
      /** Deletes the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. Deleting a load balancer also deletes its listeners. */
      deleteLoadBalancer: bindOperation(deleteLoadBalancerOperation),
      /** Deletes the specified rule. */
      deleteRule: bindOperation(deleteRuleOperation),
      /** Deletes a shared trust store association. */
      deleteSharedTrustStoreAssociation: bindOperation(
        deleteSharedTrustStoreAssociationOperation,
      ),
      /** Deletes the specified target group. */
      deleteTargetGroup: bindOperation(deleteTargetGroupOperation),
      /** Deletes a trust store. */
      deleteTrustStore: bindOperation(deleteTrustStoreOperation),
      /** Deregisters the specified targets from the specified target group. After the targets are deregistered, they no longer receive traffic from the load balancer. */
      deregisterTargets: bindOperation(deregisterTargetsOperation),
      /** Describes the current Elastic Load Balancing resource limits for your Amazon Web Services account. This call returns one page. Use describeAccountLimitsPages to read subsequent pages. */
      describeAccountLimits: bindOperation(describeAccountLimitsOperation),
      /** Describes the capacity reservation status for the specified load balancer. */
      describeCapacityReservation: bindOperation(
        describeCapacityReservationOperation,
      ),
      /** Describes the attributes for the specified listener. */
      describeListenerAttributes: bindOperation(
        describeListenerAttributesOperation,
      ),
      /** Describes the default certificate and the certificate list for the specified HTTPS or TLS listener. This call returns one page. Use describeListenerCertificatesPages to read subsequent pages. */
      describeListenerCertificates: bindOperation(
        describeListenerCertificatesOperation,
      ),
      /** Describes the specified listeners or the listeners for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one or more listeners. This call returns one page. Use describeListenersPages to read subsequent pages. */
      describeListeners: bindOperation(describeListenersOperation),
      /** Describes the attributes for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. */
      describeLoadBalancerAttributes: bindOperation(
        describeLoadBalancerAttributesOperation,
      ),
      /** Describes the specified load balancers or all of your load balancers. This call returns one page. Use describeLoadBalancersPages to read subsequent pages. */
      describeLoadBalancers: bindOperation(describeLoadBalancersOperation),
      /** Describes the specified rules or the rules for the specified listener. You must specify either a listener or rules. This call returns one page. Use describeRulesPages to read subsequent pages. */
      describeRules: bindOperation(describeRulesOperation),
      /** Describes the specified policies or all policies used for SSL negotiation. */
      describeSSLPolicies: bindOperation(describeSSLPoliciesOperation),
      /** Describes the tags for the specified Elastic Load Balancing resources. You can describe the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules. */
      describeTags: bindOperation(describeTagsOperation),
      /** Describes the attributes for the specified target group. */
      describeTargetGroupAttributes: bindOperation(
        describeTargetGroupAttributesOperation,
      ),
      /** Describes the specified target groups or all of your target groups. By default, all target groups are described. Alternatively, you can specify one of the following to filter the results: the ARN of the load balancer, the names of one or more target groups, or the ARNs of one or more target groups. This call returns one page. Use describeTargetGroupsPages to read subsequent pages. */
      describeTargetGroups: bindOperation(describeTargetGroupsOperation),
      /** Describes the health of the specified targets or all of your targets. */
      describeTargetHealth: bindOperation(describeTargetHealthOperation),
      /** Describes all resources associated with the specified trust store. This call returns one page. Use describeTrustStoreAssociationsPages to read subsequent pages. */
      describeTrustStoreAssociations: bindOperation(
        describeTrustStoreAssociationsOperation,
      ),
      /** Describes the revocation files in use by the specified trust store or revocation files. This call returns one page. Use describeTrustStoreRevocationsPages to read subsequent pages. */
      describeTrustStoreRevocations: bindOperation(
        describeTrustStoreRevocationsOperation,
      ),
      /** Describes all trust stores for the specified account. This call returns one page. Use describeTrustStoresPages to read subsequent pages. */
      describeTrustStores: bindOperation(describeTrustStoresOperation),
      /** Retrieves the resource policy for a specified resource. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation),
      /** Retrieves the ca certificate bundle. */
      getTrustStoreCaCertificatesBundle: bindOperation(
        getTrustStoreCaCertificatesBundleOperation,
      ),
      /** Retrieves the specified revocation file. */
      getTrustStoreRevocationContent: bindOperation(
        getTrustStoreRevocationContentOperation,
      ),
      /** Modifies the capacity reservation of the specified load balancer. */
      modifyCapacityReservation: bindOperation(
        modifyCapacityReservationOperation,
      ),
      /** [Application Load Balancers] Modify the IP pool associated to a load balancer. */
      modifyIpPools: bindOperation(modifyIpPoolsOperation),
      /** Replaces the specified properties of the specified listener. Any properties that you do not specify remain unchanged. */
      modifyListener: bindOperation(modifyListenerOperation),
      /** Modifies the specified attributes of the specified listener. */
      modifyListenerAttributes: bindOperation(
        modifyListenerAttributesOperation,
      ),
      /** Modifies the specified attributes of the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. */
      modifyLoadBalancerAttributes: bindOperation(
        modifyLoadBalancerAttributesOperation,
      ),
      /** Replaces the specified properties of the specified rule. Any properties that you do not specify are unchanged. */
      modifyRule: bindOperation(modifyRuleOperation),
      /** Modifies the health checks used when evaluating the health state of the targets in the specified target group. */
      modifyTargetGroup: bindOperation(modifyTargetGroupOperation),
      /** Modifies the specified attributes of the specified target group. */
      modifyTargetGroupAttributes: bindOperation(
        modifyTargetGroupAttributesOperation,
      ),
      /** Update the ca certificate bundle for the specified trust store. */
      modifyTrustStore: bindOperation(modifyTrustStoreOperation),
      /** Registers the specified targets with the specified target group. */
      registerTargets: bindOperation(registerTargetsOperation),
      /** Removes the specified certificate from the certificate list for the specified HTTPS or TLS listener. */
      removeListenerCertificates: bindOperation(
        removeListenerCertificatesOperation,
      ),
      /** Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules. */
      removeTags: bindOperation(removeTagsOperation),
      /** Removes the specified revocation file from the specified trust store. */
      removeTrustStoreRevocations: bindOperation(
        removeTrustStoreRevocationsOperation,
      ),
      /** Sets the type of IP addresses used by the subnets of the specified load balancer. */
      setIpAddressType: bindOperation(setIpAddressTypeOperation),
      /** Sets the priorities of the specified rules. */
      setRulePriorities: bindOperation(setRulePrioritiesOperation),
      /** Associates the specified security groups with the specified Application Load Balancer or Network Load Balancer. The specified security groups override the previously associated security groups. */
      setSecurityGroups: bindOperation(setSecurityGroupsOperation),
      /** Enables the Availability Zones for the specified public subnets for the specified Application Load Balancer, Network Load Balancer or Gateway Load Balancer. The specified subnets replace the previously enabled subnets. */
      setSubnets: bindOperation(setSubnetsOperation),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeAccountLimitsPages: bindOperationPages(
        describeAccountLimitsOperation,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeListenerCertificatesPages: bindOperationPages(
        describeListenerCertificatesOperation,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeListenersPages: bindOperationPages(describeListenersOperation),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeLoadBalancersPages: bindOperationPages(
        describeLoadBalancersOperation,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRulesPages: bindOperationPages(describeRulesOperation),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeTargetGroupsPages: bindOperationPages(
        describeTargetGroupsOperation,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeTrustStoreAssociationsPages: bindOperationPages(
        describeTrustStoreAssociationsOperation,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeTrustStoreRevocationsPages: bindOperationPages(
        describeTrustStoreRevocationsOperation,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeTrustStoresPages: bindOperationPages(
        describeTrustStoresOperation,
      ),
    };
  },
);

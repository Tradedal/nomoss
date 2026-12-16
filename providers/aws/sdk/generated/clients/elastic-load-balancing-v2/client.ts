import {
  awsQueryClient as AwsClient,
  awsQueryOperationClient as AwsOperationClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Void as FxSchema_Void } from "effect/Schema";
import {
  AddListenerCertificatesInput as Schemas_AddListenerCertificatesInput,
  AddListenerCertificatesOutput as Schemas_AddListenerCertificatesOutput,
  AddTagsInput as Schemas_AddTagsInput,
  AddTrustStoreRevocationsInput as Schemas_AddTrustStoreRevocationsInput,
  AddTrustStoreRevocationsOutput as Schemas_AddTrustStoreRevocationsOutput,
  ALPNPolicyNotSupportedException as Schemas_ALPNPolicyNotSupportedException,
  AllocationIdNotFoundException as Schemas_AllocationIdNotFoundException,
  AvailabilityZoneNotSupportedException as Schemas_AvailabilityZoneNotSupportedException,
  CaCertificatesBundleNotFoundException as Schemas_CaCertificatesBundleNotFoundException,
  CapacityDecreaseRequestsLimitExceededException as Schemas_CapacityDecreaseRequestsLimitExceededException,
  CapacityReservationPendingException as Schemas_CapacityReservationPendingException,
  CapacityUnitsLimitExceededException as Schemas_CapacityUnitsLimitExceededException,
  CertificateNotFoundException as Schemas_CertificateNotFoundException,
  CreateListenerInput as Schemas_CreateListenerInput,
  CreateListenerOutput as Schemas_CreateListenerOutput,
  CreateLoadBalancerInput as Schemas_CreateLoadBalancerInput,
  CreateLoadBalancerOutput as Schemas_CreateLoadBalancerOutput,
  CreateRuleInput as Schemas_CreateRuleInput,
  CreateRuleOutput as Schemas_CreateRuleOutput,
  CreateTargetGroupInput as Schemas_CreateTargetGroupInput,
  CreateTargetGroupOutput as Schemas_CreateTargetGroupOutput,
  CreateTrustStoreInput as Schemas_CreateTrustStoreInput,
  CreateTrustStoreOutput as Schemas_CreateTrustStoreOutput,
  DeleteAssociationSameAccountException as Schemas_DeleteAssociationSameAccountException,
  DeleteListenerInput as Schemas_DeleteListenerInput,
  DeleteListenerOutput as Schemas_DeleteListenerOutput,
  DeleteLoadBalancerInput as Schemas_DeleteLoadBalancerInput,
  DeleteRuleInput as Schemas_DeleteRuleInput,
  DeleteRuleOutput as Schemas_DeleteRuleOutput,
  DeleteSharedTrustStoreAssociationInput as Schemas_DeleteSharedTrustStoreAssociationInput,
  DeleteSharedTrustStoreAssociationOutput as Schemas_DeleteSharedTrustStoreAssociationOutput,
  DeleteTargetGroupInput as Schemas_DeleteTargetGroupInput,
  DeleteTargetGroupOutput as Schemas_DeleteTargetGroupOutput,
  DeleteTrustStoreInput as Schemas_DeleteTrustStoreInput,
  DeleteTrustStoreOutput as Schemas_DeleteTrustStoreOutput,
  DeregisterTargetsInput as Schemas_DeregisterTargetsInput,
  DeregisterTargetsOutput as Schemas_DeregisterTargetsOutput,
  DescribeAccountLimitsInput as Schemas_DescribeAccountLimitsInput,
  DescribeAccountLimitsOutput as Schemas_DescribeAccountLimitsOutput,
  DescribeCapacityReservationInput as Schemas_DescribeCapacityReservationInput,
  DescribeCapacityReservationOutput as Schemas_DescribeCapacityReservationOutput,
  DescribeListenerAttributesInput as Schemas_DescribeListenerAttributesInput,
  DescribeListenerAttributesOutput as Schemas_DescribeListenerAttributesOutput,
  DescribeListenerCertificatesInput as Schemas_DescribeListenerCertificatesInput,
  DescribeListenerCertificatesOutput as Schemas_DescribeListenerCertificatesOutput,
  DescribeListenersInput as Schemas_DescribeListenersInput,
  DescribeListenersOutput as Schemas_DescribeListenersOutput,
  DescribeLoadBalancerAttributesInput as Schemas_DescribeLoadBalancerAttributesInput,
  DescribeLoadBalancerAttributesOutput as Schemas_DescribeLoadBalancerAttributesOutput,
  DescribeLoadBalancersInput as Schemas_DescribeLoadBalancersInput,
  DescribeLoadBalancersOutput as Schemas_DescribeLoadBalancersOutput,
  DescribeRulesInput as Schemas_DescribeRulesInput,
  DescribeRulesOutput as Schemas_DescribeRulesOutput,
  DescribeSSLPoliciesInput as Schemas_DescribeSSLPoliciesInput,
  DescribeSSLPoliciesOutput as Schemas_DescribeSSLPoliciesOutput,
  DescribeTagsInput as Schemas_DescribeTagsInput,
  DescribeTagsOutput as Schemas_DescribeTagsOutput,
  DescribeTargetGroupAttributesInput as Schemas_DescribeTargetGroupAttributesInput,
  DescribeTargetGroupAttributesOutput as Schemas_DescribeTargetGroupAttributesOutput,
  DescribeTargetGroupsInput as Schemas_DescribeTargetGroupsInput,
  DescribeTargetGroupsOutput as Schemas_DescribeTargetGroupsOutput,
  DescribeTargetHealthInput as Schemas_DescribeTargetHealthInput,
  DescribeTargetHealthOutput as Schemas_DescribeTargetHealthOutput,
  DescribeTrustStoreAssociationsInput as Schemas_DescribeTrustStoreAssociationsInput,
  DescribeTrustStoreAssociationsOutput as Schemas_DescribeTrustStoreAssociationsOutput,
  DescribeTrustStoreRevocationsInput as Schemas_DescribeTrustStoreRevocationsInput,
  DescribeTrustStoreRevocationsOutput as Schemas_DescribeTrustStoreRevocationsOutput,
  DescribeTrustStoresInput as Schemas_DescribeTrustStoresInput,
  DescribeTrustStoresOutput as Schemas_DescribeTrustStoresOutput,
  DuplicateListenerException as Schemas_DuplicateListenerException,
  DuplicateLoadBalancerNameException as Schemas_DuplicateLoadBalancerNameException,
  DuplicateTagKeysException as Schemas_DuplicateTagKeysException,
  DuplicateTargetGroupNameException as Schemas_DuplicateTargetGroupNameException,
  DuplicateTrustStoreNameException as Schemas_DuplicateTrustStoreNameException,
  GetResourcePolicyInput as Schemas_GetResourcePolicyInput,
  GetResourcePolicyOutput as Schemas_GetResourcePolicyOutput,
  GetTrustStoreCaCertificatesBundleInput as Schemas_GetTrustStoreCaCertificatesBundleInput,
  GetTrustStoreCaCertificatesBundleOutput as Schemas_GetTrustStoreCaCertificatesBundleOutput,
  GetTrustStoreRevocationContentInput as Schemas_GetTrustStoreRevocationContentInput,
  GetTrustStoreRevocationContentOutput as Schemas_GetTrustStoreRevocationContentOutput,
  HealthUnavailableException as Schemas_HealthUnavailableException,
  IncompatibleProtocolsException as Schemas_IncompatibleProtocolsException,
  InsufficientCapacityException as Schemas_InsufficientCapacityException,
  InvalidCaCertificatesBundleException as Schemas_InvalidCaCertificatesBundleException,
  InvalidConfigurationRequestException as Schemas_InvalidConfigurationRequestException,
  InvalidLoadBalancerActionException as Schemas_InvalidLoadBalancerActionException,
  InvalidRevocationContentException as Schemas_InvalidRevocationContentException,
  InvalidSchemeException as Schemas_InvalidSchemeException,
  InvalidSecurityGroupException as Schemas_InvalidSecurityGroupException,
  InvalidSubnetException as Schemas_InvalidSubnetException,
  InvalidTargetException as Schemas_InvalidTargetException,
  ListenerNotFoundException as Schemas_ListenerNotFoundException,
  LoadBalancerNotFoundException as Schemas_LoadBalancerNotFoundException,
  ModifyCapacityReservationInput as Schemas_ModifyCapacityReservationInput,
  ModifyCapacityReservationOutput as Schemas_ModifyCapacityReservationOutput,
  ModifyIpPoolsInput as Schemas_ModifyIpPoolsInput,
  ModifyIpPoolsOutput as Schemas_ModifyIpPoolsOutput,
  ModifyListenerAttributesInput as Schemas_ModifyListenerAttributesInput,
  ModifyListenerAttributesOutput as Schemas_ModifyListenerAttributesOutput,
  ModifyListenerInput as Schemas_ModifyListenerInput,
  ModifyListenerOutput as Schemas_ModifyListenerOutput,
  ModifyLoadBalancerAttributesInput as Schemas_ModifyLoadBalancerAttributesInput,
  ModifyLoadBalancerAttributesOutput as Schemas_ModifyLoadBalancerAttributesOutput,
  ModifyRuleInput as Schemas_ModifyRuleInput,
  ModifyRuleOutput as Schemas_ModifyRuleOutput,
  ModifyTargetGroupAttributesInput as Schemas_ModifyTargetGroupAttributesInput,
  ModifyTargetGroupAttributesOutput as Schemas_ModifyTargetGroupAttributesOutput,
  ModifyTargetGroupInput as Schemas_ModifyTargetGroupInput,
  ModifyTargetGroupOutput as Schemas_ModifyTargetGroupOutput,
  ModifyTrustStoreInput as Schemas_ModifyTrustStoreInput,
  ModifyTrustStoreOutput as Schemas_ModifyTrustStoreOutput,
  OperationNotPermittedException as Schemas_OperationNotPermittedException,
  PriorityInUseException as Schemas_PriorityInUseException,
  PriorRequestNotCompleteException as Schemas_PriorRequestNotCompleteException,
  RegisterTargetsInput as Schemas_RegisterTargetsInput,
  RegisterTargetsOutput as Schemas_RegisterTargetsOutput,
  RemoveListenerCertificatesInput as Schemas_RemoveListenerCertificatesInput,
  RemoveListenerCertificatesOutput as Schemas_RemoveListenerCertificatesOutput,
  RemoveTagsInput as Schemas_RemoveTagsInput,
  RemoveTrustStoreRevocationsInput as Schemas_RemoveTrustStoreRevocationsInput,
  RemoveTrustStoreRevocationsOutput as Schemas_RemoveTrustStoreRevocationsOutput,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RevocationContentNotFoundException as Schemas_RevocationContentNotFoundException,
  RevocationIdNotFoundException as Schemas_RevocationIdNotFoundException,
  RuleNotFoundException as Schemas_RuleNotFoundException,
  SetIpAddressTypeInput as Schemas_SetIpAddressTypeInput,
  SetIpAddressTypeOutput as Schemas_SetIpAddressTypeOutput,
  SetRulePrioritiesInput as Schemas_SetRulePrioritiesInput,
  SetRulePrioritiesOutput as Schemas_SetRulePrioritiesOutput,
  SetSecurityGroupsInput as Schemas_SetSecurityGroupsInput,
  SetSecurityGroupsOutput as Schemas_SetSecurityGroupsOutput,
  SetSubnetsInput as Schemas_SetSubnetsInput,
  SetSubnetsOutput as Schemas_SetSubnetsOutput,
  SSLPolicyNotFoundException as Schemas_SSLPolicyNotFoundException,
  SubnetNotFoundException as Schemas_SubnetNotFoundException,
  TargetGroupAssociationLimitException as Schemas_TargetGroupAssociationLimitException,
  TargetGroupNotFoundException as Schemas_TargetGroupNotFoundException,
  TooManyActionsException as Schemas_TooManyActionsException,
  TooManyCertificatesException as Schemas_TooManyCertificatesException,
  TooManyListenersException as Schemas_TooManyListenersException,
  TooManyLoadBalancersException as Schemas_TooManyLoadBalancersException,
  TooManyRegistrationsForTargetIdException as Schemas_TooManyRegistrationsForTargetIdException,
  TooManyRulesException as Schemas_TooManyRulesException,
  TooManyTagsException as Schemas_TooManyTagsException,
  TooManyTargetGroupsException as Schemas_TooManyTargetGroupsException,
  TooManyTargetsException as Schemas_TooManyTargetsException,
  TooManyTrustStoreRevocationEntriesException as Schemas_TooManyTrustStoreRevocationEntriesException,
  TooManyTrustStoresException as Schemas_TooManyTrustStoresException,
  TooManyUniqueTargetGroupsPerLoadBalancerException as Schemas_TooManyUniqueTargetGroupsPerLoadBalancerException,
  TrustStoreAssociationNotFoundException as Schemas_TrustStoreAssociationNotFoundException,
  TrustStoreInUseException as Schemas_TrustStoreInUseException,
  TrustStoreNotFoundException as Schemas_TrustStoreNotFoundException,
  TrustStoreNotReadyException as Schemas_TrustStoreNotReadyException,
  UnsupportedProtocolException as Schemas_UnsupportedProtocolException,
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

const elasticLoadBalancingV2ErrorCertificateNotFoundException = {
  name: "CertificateNotFoundException",
  code: "CertificateNotFound",
  retryable: null,
  schema: Schemas_CertificateNotFoundException,
};

const elasticLoadBalancingV2ErrorListenerNotFoundException = {
  name: "ListenerNotFoundException",
  code: "ListenerNotFound",
  retryable: null,
  schema: Schemas_ListenerNotFoundException,
};

const elasticLoadBalancingV2ErrorTooManyCertificatesException = {
  name: "TooManyCertificatesException",
  code: "TooManyCertificates",
  retryable: null,
  schema: Schemas_TooManyCertificatesException,
};

const elasticLoadBalancingV2ErrorDuplicateTagKeysException = {
  name: "DuplicateTagKeysException",
  code: "DuplicateTagKeys",
  retryable: null,
  schema: Schemas_DuplicateTagKeysException,
};

const elasticLoadBalancingV2ErrorLoadBalancerNotFoundException = {
  name: "LoadBalancerNotFoundException",
  code: "LoadBalancerNotFound",
  retryable: null,
  schema: Schemas_LoadBalancerNotFoundException,
};

const elasticLoadBalancingV2ErrorRuleNotFoundException = {
  name: "RuleNotFoundException",
  code: "RuleNotFound",
  retryable: null,
  schema: Schemas_RuleNotFoundException,
};

const elasticLoadBalancingV2ErrorTargetGroupNotFoundException = {
  name: "TargetGroupNotFoundException",
  code: "TargetGroupNotFound",
  retryable: null,
  schema: Schemas_TargetGroupNotFoundException,
};

const elasticLoadBalancingV2ErrorTooManyTagsException = {
  name: "TooManyTagsException",
  code: "TooManyTags",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const elasticLoadBalancingV2ErrorTrustStoreNotFoundException = {
  name: "TrustStoreNotFoundException",
  code: "TrustStoreNotFound",
  retryable: null,
  schema: Schemas_TrustStoreNotFoundException,
};

const elasticLoadBalancingV2ErrorInvalidRevocationContentException = {
  name: "InvalidRevocationContentException",
  code: "InvalidRevocationContent",
  retryable: null,
  schema: Schemas_InvalidRevocationContentException,
};

const elasticLoadBalancingV2ErrorRevocationContentNotFoundException = {
  name: "RevocationContentNotFoundException",
  code: "RevocationContentNotFound",
  retryable: null,
  schema: Schemas_RevocationContentNotFoundException,
};

const elasticLoadBalancingV2ErrorTooManyTrustStoreRevocationEntriesException = {
  name: "TooManyTrustStoreRevocationEntriesException",
  code: "TooManyTrustStoreRevocationEntries",
  retryable: null,
  schema: Schemas_TooManyTrustStoreRevocationEntriesException,
};

const elasticLoadBalancingV2ErrorALPNPolicyNotSupportedException = {
  name: "ALPNPolicyNotSupportedException",
  code: "ALPNPolicyNotFound",
  retryable: null,
  schema: Schemas_ALPNPolicyNotSupportedException,
};

const elasticLoadBalancingV2ErrorDuplicateListenerException = {
  name: "DuplicateListenerException",
  code: "DuplicateListener",
  retryable: null,
  schema: Schemas_DuplicateListenerException,
};

const elasticLoadBalancingV2ErrorIncompatibleProtocolsException = {
  name: "IncompatibleProtocolsException",
  code: "IncompatibleProtocols",
  retryable: null,
  schema: Schemas_IncompatibleProtocolsException,
};

const elasticLoadBalancingV2ErrorInvalidConfigurationRequestException = {
  name: "InvalidConfigurationRequestException",
  code: "InvalidConfigurationRequest",
  retryable: null,
  schema: Schemas_InvalidConfigurationRequestException,
};

const elasticLoadBalancingV2ErrorInvalidLoadBalancerActionException = {
  name: "InvalidLoadBalancerActionException",
  code: "InvalidLoadBalancerAction",
  retryable: null,
  schema: Schemas_InvalidLoadBalancerActionException,
};

const elasticLoadBalancingV2ErrorSSLPolicyNotFoundException = {
  name: "SSLPolicyNotFoundException",
  code: "SSLPolicyNotFound",
  retryable: null,
  schema: Schemas_SSLPolicyNotFoundException,
};

const elasticLoadBalancingV2ErrorTargetGroupAssociationLimitException = {
  name: "TargetGroupAssociationLimitException",
  code: "TargetGroupAssociationLimit",
  retryable: null,
  schema: Schemas_TargetGroupAssociationLimitException,
};

const elasticLoadBalancingV2ErrorTooManyActionsException = {
  name: "TooManyActionsException",
  code: "TooManyActions",
  retryable: null,
  schema: Schemas_TooManyActionsException,
};

const elasticLoadBalancingV2ErrorTooManyListenersException = {
  name: "TooManyListenersException",
  code: "TooManyListeners",
  retryable: null,
  schema: Schemas_TooManyListenersException,
};

const elasticLoadBalancingV2ErrorTooManyRegistrationsForTargetIdException = {
  name: "TooManyRegistrationsForTargetIdException",
  code: "TooManyRegistrationsForTargetId",
  retryable: null,
  schema: Schemas_TooManyRegistrationsForTargetIdException,
};

const elasticLoadBalancingV2ErrorTooManyTargetsException = {
  name: "TooManyTargetsException",
  code: "TooManyTargets",
  retryable: null,
  schema: Schemas_TooManyTargetsException,
};

const elasticLoadBalancingV2ErrorTooManyUniqueTargetGroupsPerLoadBalancerException =
  {
    name: "TooManyUniqueTargetGroupsPerLoadBalancerException",
    code: "TooManyUniqueTargetGroupsPerLoadBalancer",
    retryable: null,
    schema: Schemas_TooManyUniqueTargetGroupsPerLoadBalancerException,
  };

const elasticLoadBalancingV2ErrorTrustStoreNotReadyException = {
  name: "TrustStoreNotReadyException",
  code: "TrustStoreNotReady",
  retryable: null,
  schema: Schemas_TrustStoreNotReadyException,
};

const elasticLoadBalancingV2ErrorUnsupportedProtocolException = {
  name: "UnsupportedProtocolException",
  code: "UnsupportedProtocol",
  retryable: null,
  schema: Schemas_UnsupportedProtocolException,
};

const elasticLoadBalancingV2ErrorAllocationIdNotFoundException = {
  name: "AllocationIdNotFoundException",
  code: "AllocationIdNotFound",
  retryable: null,
  schema: Schemas_AllocationIdNotFoundException,
};

const elasticLoadBalancingV2ErrorAvailabilityZoneNotSupportedException = {
  name: "AvailabilityZoneNotSupportedException",
  code: "AvailabilityZoneNotSupported",
  retryable: null,
  schema: Schemas_AvailabilityZoneNotSupportedException,
};

const elasticLoadBalancingV2ErrorDuplicateLoadBalancerNameException = {
  name: "DuplicateLoadBalancerNameException",
  code: "DuplicateLoadBalancerName",
  retryable: null,
  schema: Schemas_DuplicateLoadBalancerNameException,
};

const elasticLoadBalancingV2ErrorInvalidSchemeException = {
  name: "InvalidSchemeException",
  code: "InvalidScheme",
  retryable: null,
  schema: Schemas_InvalidSchemeException,
};

const elasticLoadBalancingV2ErrorInvalidSecurityGroupException = {
  name: "InvalidSecurityGroupException",
  code: "InvalidSecurityGroup",
  retryable: null,
  schema: Schemas_InvalidSecurityGroupException,
};

const elasticLoadBalancingV2ErrorInvalidSubnetException = {
  name: "InvalidSubnetException",
  code: "InvalidSubnet",
  retryable: null,
  schema: Schemas_InvalidSubnetException,
};

const elasticLoadBalancingV2ErrorOperationNotPermittedException = {
  name: "OperationNotPermittedException",
  code: "OperationNotPermitted",
  retryable: null,
  schema: Schemas_OperationNotPermittedException,
};

const elasticLoadBalancingV2ErrorResourceInUseException = {
  name: "ResourceInUseException",
  code: "ResourceInUse",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const elasticLoadBalancingV2ErrorSubnetNotFoundException = {
  name: "SubnetNotFoundException",
  code: "SubnetNotFound",
  retryable: null,
  schema: Schemas_SubnetNotFoundException,
};

const elasticLoadBalancingV2ErrorTooManyLoadBalancersException = {
  name: "TooManyLoadBalancersException",
  code: "TooManyLoadBalancers",
  retryable: null,
  schema: Schemas_TooManyLoadBalancersException,
};

const elasticLoadBalancingV2ErrorPriorityInUseException = {
  name: "PriorityInUseException",
  code: "PriorityInUse",
  retryable: null,
  schema: Schemas_PriorityInUseException,
};

const elasticLoadBalancingV2ErrorTooManyRulesException = {
  name: "TooManyRulesException",
  code: "TooManyRules",
  retryable: null,
  schema: Schemas_TooManyRulesException,
};

const elasticLoadBalancingV2ErrorTooManyTargetGroupsException = {
  name: "TooManyTargetGroupsException",
  code: "TooManyTargetGroups",
  retryable: null,
  schema: Schemas_TooManyTargetGroupsException,
};

const elasticLoadBalancingV2ErrorDuplicateTargetGroupNameException = {
  name: "DuplicateTargetGroupNameException",
  code: "DuplicateTargetGroupName",
  retryable: null,
  schema: Schemas_DuplicateTargetGroupNameException,
};

const elasticLoadBalancingV2ErrorCaCertificatesBundleNotFoundException = {
  name: "CaCertificatesBundleNotFoundException",
  code: "CaCertificatesBundleNotFound",
  retryable: null,
  schema: Schemas_CaCertificatesBundleNotFoundException,
};

const elasticLoadBalancingV2ErrorDuplicateTrustStoreNameException = {
  name: "DuplicateTrustStoreNameException",
  code: "DuplicateTrustStoreName",
  retryable: null,
  schema: Schemas_DuplicateTrustStoreNameException,
};

const elasticLoadBalancingV2ErrorInvalidCaCertificatesBundleException = {
  name: "InvalidCaCertificatesBundleException",
  code: "InvalidCaCertificatesBundle",
  retryable: null,
  schema: Schemas_InvalidCaCertificatesBundleException,
};

const elasticLoadBalancingV2ErrorTooManyTrustStoresException = {
  name: "TooManyTrustStoresException",
  code: "TooManyTrustStores",
  retryable: null,
  schema: Schemas_TooManyTrustStoresException,
};

const elasticLoadBalancingV2ErrorDeleteAssociationSameAccountException = {
  name: "DeleteAssociationSameAccountException",
  code: "DeleteAssociationSameAccount",
  retryable: null,
  schema: Schemas_DeleteAssociationSameAccountException,
};

const elasticLoadBalancingV2ErrorTrustStoreAssociationNotFoundException = {
  name: "TrustStoreAssociationNotFoundException",
  code: "AssociationNotFound",
  retryable: null,
  schema: Schemas_TrustStoreAssociationNotFoundException,
};

const elasticLoadBalancingV2ErrorTrustStoreInUseException = {
  name: "TrustStoreInUseException",
  code: "TrustStoreInUse",
  retryable: null,
  schema: Schemas_TrustStoreInUseException,
};

const elasticLoadBalancingV2ErrorInvalidTargetException = {
  name: "InvalidTargetException",
  code: "InvalidTarget",
  retryable: null,
  schema: Schemas_InvalidTargetException,
};

const elasticLoadBalancingV2ErrorHealthUnavailableException = {
  name: "HealthUnavailableException",
  code: "HealthUnavailable",
  retryable: null,
  schema: Schemas_HealthUnavailableException,
};

const elasticLoadBalancingV2ErrorRevocationIdNotFoundException = {
  name: "RevocationIdNotFoundException",
  code: "RevocationIdNotFound",
  retryable: null,
  schema: Schemas_RevocationIdNotFoundException,
};

const elasticLoadBalancingV2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFound",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const elasticLoadBalancingV2ErrorCapacityDecreaseRequestsLimitExceededException =
  {
    name: "CapacityDecreaseRequestsLimitExceededException",
    code: "CapacityDecreaseRequestLimitExceeded",
    retryable: null,
    schema: Schemas_CapacityDecreaseRequestsLimitExceededException,
  };

const elasticLoadBalancingV2ErrorCapacityReservationPendingException = {
  name: "CapacityReservationPendingException",
  code: "CapacityReservationPending",
  retryable: null,
  schema: Schemas_CapacityReservationPendingException,
};

const elasticLoadBalancingV2ErrorCapacityUnitsLimitExceededException = {
  name: "CapacityUnitsLimitExceededException",
  code: "CapacityUnitsLimitExceeded",
  retryable: null,
  schema: Schemas_CapacityUnitsLimitExceededException,
};

const elasticLoadBalancingV2ErrorInsufficientCapacityException = {
  name: "InsufficientCapacityException",
  code: "InsufficientCapacity",
  retryable: null,
  schema: Schemas_InsufficientCapacityException,
};

const elasticLoadBalancingV2ErrorPriorRequestNotCompleteException = {
  name: "PriorRequestNotCompleteException",
  code: "PriorRequestNotComplete",
  retryable: null,
  schema: Schemas_PriorRequestNotCompleteException,
};

const addListenerCertificatesOperation = () =>
  queryOperation({
    name: "AddListenerCertificates",
    input: Schemas_AddListenerCertificatesInput,
    output: Schemas_AddListenerCertificatesOutput,
    errors: [
      elasticLoadBalancingV2ErrorCertificateNotFoundException,
      elasticLoadBalancingV2ErrorListenerNotFoundException,
      elasticLoadBalancingV2ErrorTooManyCertificatesException,
    ],
  } as const);

const addTagsOperation = () =>
  queryOperation({
    name: "AddTags",
    input: Schemas_AddTagsInput,
    output: FxSchema_Void,
    errors: [
      elasticLoadBalancingV2ErrorDuplicateTagKeysException,
      elasticLoadBalancingV2ErrorListenerNotFoundException,
      elasticLoadBalancingV2ErrorLoadBalancerNotFoundException,
      elasticLoadBalancingV2ErrorRuleNotFoundException,
      elasticLoadBalancingV2ErrorTargetGroupNotFoundException,
      elasticLoadBalancingV2ErrorTooManyTagsException,
      elasticLoadBalancingV2ErrorTrustStoreNotFoundException,
    ],
  } as const);

const addTrustStoreRevocationsOperation = () =>
  queryOperation({
    name: "AddTrustStoreRevocations",
    input: Schemas_AddTrustStoreRevocationsInput,
    output: Schemas_AddTrustStoreRevocationsOutput,
    errors: [
      elasticLoadBalancingV2ErrorInvalidRevocationContentException,
      elasticLoadBalancingV2ErrorRevocationContentNotFoundException,
      elasticLoadBalancingV2ErrorTooManyTrustStoreRevocationEntriesException,
      elasticLoadBalancingV2ErrorTrustStoreNotFoundException,
    ],
  } as const);

const createListenerOperation = () =>
  queryOperation({
    name: "CreateListener",
    input: Schemas_CreateListenerInput,
    output: Schemas_CreateListenerOutput,
    errors: [
      elasticLoadBalancingV2ErrorALPNPolicyNotSupportedException,
      elasticLoadBalancingV2ErrorCertificateNotFoundException,
      elasticLoadBalancingV2ErrorDuplicateListenerException,
      elasticLoadBalancingV2ErrorIncompatibleProtocolsException,
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorInvalidLoadBalancerActionException,
      elasticLoadBalancingV2ErrorLoadBalancerNotFoundException,
      elasticLoadBalancingV2ErrorSSLPolicyNotFoundException,
      elasticLoadBalancingV2ErrorTargetGroupAssociationLimitException,
      elasticLoadBalancingV2ErrorTargetGroupNotFoundException,
      elasticLoadBalancingV2ErrorTooManyActionsException,
      elasticLoadBalancingV2ErrorTooManyCertificatesException,
      elasticLoadBalancingV2ErrorTooManyListenersException,
      elasticLoadBalancingV2ErrorTooManyRegistrationsForTargetIdException,
      elasticLoadBalancingV2ErrorTooManyTagsException,
      elasticLoadBalancingV2ErrorTooManyTargetsException,
      elasticLoadBalancingV2ErrorTooManyUniqueTargetGroupsPerLoadBalancerException,
      elasticLoadBalancingV2ErrorTrustStoreNotFoundException,
      elasticLoadBalancingV2ErrorTrustStoreNotReadyException,
      elasticLoadBalancingV2ErrorUnsupportedProtocolException,
    ],
  } as const);

const createLoadBalancerOperation = () =>
  queryOperation({
    name: "CreateLoadBalancer",
    input: Schemas_CreateLoadBalancerInput,
    output: Schemas_CreateLoadBalancerOutput,
    errors: [
      elasticLoadBalancingV2ErrorAllocationIdNotFoundException,
      elasticLoadBalancingV2ErrorAvailabilityZoneNotSupportedException,
      elasticLoadBalancingV2ErrorDuplicateLoadBalancerNameException,
      elasticLoadBalancingV2ErrorDuplicateTagKeysException,
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorInvalidSchemeException,
      elasticLoadBalancingV2ErrorInvalidSecurityGroupException,
      elasticLoadBalancingV2ErrorInvalidSubnetException,
      elasticLoadBalancingV2ErrorOperationNotPermittedException,
      elasticLoadBalancingV2ErrorResourceInUseException,
      elasticLoadBalancingV2ErrorSubnetNotFoundException,
      elasticLoadBalancingV2ErrorTooManyLoadBalancersException,
      elasticLoadBalancingV2ErrorTooManyTagsException,
    ],
  } as const);

const createRuleOperation = () =>
  queryOperation({
    name: "CreateRule",
    input: Schemas_CreateRuleInput,
    output: Schemas_CreateRuleOutput,
    errors: [
      elasticLoadBalancingV2ErrorIncompatibleProtocolsException,
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorInvalidLoadBalancerActionException,
      elasticLoadBalancingV2ErrorListenerNotFoundException,
      elasticLoadBalancingV2ErrorPriorityInUseException,
      elasticLoadBalancingV2ErrorTargetGroupAssociationLimitException,
      elasticLoadBalancingV2ErrorTargetGroupNotFoundException,
      elasticLoadBalancingV2ErrorTooManyActionsException,
      elasticLoadBalancingV2ErrorTooManyRegistrationsForTargetIdException,
      elasticLoadBalancingV2ErrorTooManyRulesException,
      elasticLoadBalancingV2ErrorTooManyTagsException,
      elasticLoadBalancingV2ErrorTooManyTargetGroupsException,
      elasticLoadBalancingV2ErrorTooManyTargetsException,
      elasticLoadBalancingV2ErrorTooManyUniqueTargetGroupsPerLoadBalancerException,
      elasticLoadBalancingV2ErrorUnsupportedProtocolException,
    ],
  } as const);

const createTargetGroupOperation = () =>
  queryOperation({
    name: "CreateTargetGroup",
    input: Schemas_CreateTargetGroupInput,
    output: Schemas_CreateTargetGroupOutput,
    errors: [
      elasticLoadBalancingV2ErrorDuplicateTargetGroupNameException,
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorTooManyTagsException,
      elasticLoadBalancingV2ErrorTooManyTargetGroupsException,
    ],
  } as const);

const createTrustStoreOperation = () =>
  queryOperation({
    name: "CreateTrustStore",
    input: Schemas_CreateTrustStoreInput,
    output: Schemas_CreateTrustStoreOutput,
    errors: [
      elasticLoadBalancingV2ErrorCaCertificatesBundleNotFoundException,
      elasticLoadBalancingV2ErrorDuplicateTagKeysException,
      elasticLoadBalancingV2ErrorDuplicateTrustStoreNameException,
      elasticLoadBalancingV2ErrorInvalidCaCertificatesBundleException,
      elasticLoadBalancingV2ErrorTooManyTagsException,
      elasticLoadBalancingV2ErrorTooManyTrustStoresException,
    ],
  } as const);

const deleteListenerOperation = () =>
  queryOperation({
    name: "DeleteListener",
    input: Schemas_DeleteListenerInput,
    output: Schemas_DeleteListenerOutput,
    errors: [
      elasticLoadBalancingV2ErrorListenerNotFoundException,
      elasticLoadBalancingV2ErrorResourceInUseException,
    ],
  } as const);

const deleteLoadBalancerOperation = () =>
  queryOperation({
    name: "DeleteLoadBalancer",
    input: Schemas_DeleteLoadBalancerInput,
    output: FxSchema_Void,
    errors: [
      elasticLoadBalancingV2ErrorLoadBalancerNotFoundException,
      elasticLoadBalancingV2ErrorOperationNotPermittedException,
      elasticLoadBalancingV2ErrorResourceInUseException,
    ],
  } as const);

const deleteRuleOperation = () =>
  queryOperation({
    name: "DeleteRule",
    input: Schemas_DeleteRuleInput,
    output: Schemas_DeleteRuleOutput,
    errors: [
      elasticLoadBalancingV2ErrorOperationNotPermittedException,
      elasticLoadBalancingV2ErrorRuleNotFoundException,
    ],
  } as const);

const deleteSharedTrustStoreAssociationOperation = () =>
  queryOperation({
    name: "DeleteSharedTrustStoreAssociation",
    input: Schemas_DeleteSharedTrustStoreAssociationInput,
    output: Schemas_DeleteSharedTrustStoreAssociationOutput,
    errors: [
      elasticLoadBalancingV2ErrorDeleteAssociationSameAccountException,
      elasticLoadBalancingV2ErrorTrustStoreAssociationNotFoundException,
      elasticLoadBalancingV2ErrorTrustStoreNotFoundException,
    ],
  } as const);

const deleteTargetGroupOperation = () =>
  queryOperation({
    name: "DeleteTargetGroup",
    input: Schemas_DeleteTargetGroupInput,
    output: Schemas_DeleteTargetGroupOutput,
    errors: [elasticLoadBalancingV2ErrorResourceInUseException],
  } as const);

const deleteTrustStoreOperation = () =>
  queryOperation({
    name: "DeleteTrustStore",
    input: Schemas_DeleteTrustStoreInput,
    output: Schemas_DeleteTrustStoreOutput,
    errors: [
      elasticLoadBalancingV2ErrorTrustStoreInUseException,
      elasticLoadBalancingV2ErrorTrustStoreNotFoundException,
    ],
  } as const);

const deregisterTargetsOperation = () =>
  queryOperation({
    name: "DeregisterTargets",
    input: Schemas_DeregisterTargetsInput,
    output: Schemas_DeregisterTargetsOutput,
    errors: [
      elasticLoadBalancingV2ErrorInvalidTargetException,
      elasticLoadBalancingV2ErrorTargetGroupNotFoundException,
    ],
  } as const);

const describeAccountLimitsOperation = () =>
  queryOperation({
    name: "DescribeAccountLimits",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    input: Schemas_DescribeAccountLimitsInput,
    output: Schemas_DescribeAccountLimitsOutput,
    errors: [],
  } as const);

const describeCapacityReservationOperation = () =>
  queryOperation({
    name: "DescribeCapacityReservation",
    input: Schemas_DescribeCapacityReservationInput,
    output: Schemas_DescribeCapacityReservationOutput,
    errors: [elasticLoadBalancingV2ErrorLoadBalancerNotFoundException],
  } as const);

const describeListenerAttributesOperation = () =>
  queryOperation({
    name: "DescribeListenerAttributes",
    input: Schemas_DescribeListenerAttributesInput,
    output: Schemas_DescribeListenerAttributesOutput,
    errors: [elasticLoadBalancingV2ErrorListenerNotFoundException],
  } as const);

const describeListenerCertificatesOperation = () =>
  queryOperation({
    name: "DescribeListenerCertificates",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    input: Schemas_DescribeListenerCertificatesInput,
    output: Schemas_DescribeListenerCertificatesOutput,
    errors: [elasticLoadBalancingV2ErrorListenerNotFoundException],
  } as const);

const describeListenersOperation = () =>
  queryOperation({
    name: "DescribeListeners",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    input: Schemas_DescribeListenersInput,
    output: Schemas_DescribeListenersOutput,
    errors: [
      elasticLoadBalancingV2ErrorListenerNotFoundException,
      elasticLoadBalancingV2ErrorLoadBalancerNotFoundException,
      elasticLoadBalancingV2ErrorUnsupportedProtocolException,
    ],
  } as const);

const describeLoadBalancerAttributesOperation = () =>
  queryOperation({
    name: "DescribeLoadBalancerAttributes",
    input: Schemas_DescribeLoadBalancerAttributesInput,
    output: Schemas_DescribeLoadBalancerAttributesOutput,
    errors: [elasticLoadBalancingV2ErrorLoadBalancerNotFoundException],
  } as const);

const describeLoadBalancersOperation = () =>
  queryOperation({
    name: "DescribeLoadBalancers",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    input: Schemas_DescribeLoadBalancersInput,
    output: Schemas_DescribeLoadBalancersOutput,
    errors: [elasticLoadBalancingV2ErrorLoadBalancerNotFoundException],
  } as const);

const describeRulesOperation = () =>
  queryOperation({
    name: "DescribeRules",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    input: Schemas_DescribeRulesInput,
    output: Schemas_DescribeRulesOutput,
    errors: [
      elasticLoadBalancingV2ErrorListenerNotFoundException,
      elasticLoadBalancingV2ErrorRuleNotFoundException,
      elasticLoadBalancingV2ErrorUnsupportedProtocolException,
    ],
  } as const);

const describeSSLPoliciesOperation = () =>
  queryOperation({
    name: "DescribeSSLPolicies",
    input: Schemas_DescribeSSLPoliciesInput,
    output: Schemas_DescribeSSLPoliciesOutput,
    errors: [elasticLoadBalancingV2ErrorSSLPolicyNotFoundException],
  } as const);

const describeTagsOperation = () =>
  queryOperation({
    name: "DescribeTags",
    input: Schemas_DescribeTagsInput,
    output: Schemas_DescribeTagsOutput,
    errors: [
      elasticLoadBalancingV2ErrorListenerNotFoundException,
      elasticLoadBalancingV2ErrorLoadBalancerNotFoundException,
      elasticLoadBalancingV2ErrorRuleNotFoundException,
      elasticLoadBalancingV2ErrorTargetGroupNotFoundException,
      elasticLoadBalancingV2ErrorTrustStoreNotFoundException,
    ],
  } as const);

const describeTargetGroupAttributesOperation = () =>
  queryOperation({
    name: "DescribeTargetGroupAttributes",
    input: Schemas_DescribeTargetGroupAttributesInput,
    output: Schemas_DescribeTargetGroupAttributesOutput,
    errors: [elasticLoadBalancingV2ErrorTargetGroupNotFoundException],
  } as const);

const describeTargetGroupsOperation = () =>
  queryOperation({
    name: "DescribeTargetGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    input: Schemas_DescribeTargetGroupsInput,
    output: Schemas_DescribeTargetGroupsOutput,
    errors: [
      elasticLoadBalancingV2ErrorLoadBalancerNotFoundException,
      elasticLoadBalancingV2ErrorTargetGroupNotFoundException,
    ],
  } as const);

const describeTargetHealthOperation = () =>
  queryOperation({
    name: "DescribeTargetHealth",
    input: Schemas_DescribeTargetHealthInput,
    output: Schemas_DescribeTargetHealthOutput,
    errors: [
      elasticLoadBalancingV2ErrorHealthUnavailableException,
      elasticLoadBalancingV2ErrorInvalidTargetException,
      elasticLoadBalancingV2ErrorTargetGroupNotFoundException,
    ],
  } as const);

const describeTrustStoreAssociationsOperation = () =>
  queryOperation({
    name: "DescribeTrustStoreAssociations",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    input: Schemas_DescribeTrustStoreAssociationsInput,
    output: Schemas_DescribeTrustStoreAssociationsOutput,
    errors: [elasticLoadBalancingV2ErrorTrustStoreNotFoundException],
  } as const);

const describeTrustStoreRevocationsOperation = () =>
  queryOperation({
    name: "DescribeTrustStoreRevocations",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    input: Schemas_DescribeTrustStoreRevocationsInput,
    output: Schemas_DescribeTrustStoreRevocationsOutput,
    errors: [
      elasticLoadBalancingV2ErrorRevocationIdNotFoundException,
      elasticLoadBalancingV2ErrorTrustStoreNotFoundException,
    ],
  } as const);

const describeTrustStoresOperation = () =>
  queryOperation({
    name: "DescribeTrustStores",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    input: Schemas_DescribeTrustStoresInput,
    output: Schemas_DescribeTrustStoresOutput,
    errors: [elasticLoadBalancingV2ErrorTrustStoreNotFoundException],
  } as const);

const getResourcePolicyOperation = () =>
  queryOperation({
    name: "GetResourcePolicy",
    input: Schemas_GetResourcePolicyInput,
    output: Schemas_GetResourcePolicyOutput,
    errors: [elasticLoadBalancingV2ErrorResourceNotFoundException],
  } as const);

const getTrustStoreCaCertificatesBundleOperation = () =>
  queryOperation({
    name: "GetTrustStoreCaCertificatesBundle",
    input: Schemas_GetTrustStoreCaCertificatesBundleInput,
    output: Schemas_GetTrustStoreCaCertificatesBundleOutput,
    errors: [elasticLoadBalancingV2ErrorTrustStoreNotFoundException],
  } as const);

const getTrustStoreRevocationContentOperation = () =>
  queryOperation({
    name: "GetTrustStoreRevocationContent",
    input: Schemas_GetTrustStoreRevocationContentInput,
    output: Schemas_GetTrustStoreRevocationContentOutput,
    errors: [
      elasticLoadBalancingV2ErrorRevocationIdNotFoundException,
      elasticLoadBalancingV2ErrorTrustStoreNotFoundException,
    ],
  } as const);

const modifyCapacityReservationOperation = () =>
  queryOperation({
    name: "ModifyCapacityReservation",
    input: Schemas_ModifyCapacityReservationInput,
    output: Schemas_ModifyCapacityReservationOutput,
    errors: [
      elasticLoadBalancingV2ErrorCapacityDecreaseRequestsLimitExceededException,
      elasticLoadBalancingV2ErrorCapacityReservationPendingException,
      elasticLoadBalancingV2ErrorCapacityUnitsLimitExceededException,
      elasticLoadBalancingV2ErrorInsufficientCapacityException,
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorLoadBalancerNotFoundException,
      elasticLoadBalancingV2ErrorOperationNotPermittedException,
      elasticLoadBalancingV2ErrorPriorRequestNotCompleteException,
    ],
  } as const);

const modifyIpPoolsOperation = () =>
  queryOperation({
    name: "ModifyIpPools",
    input: Schemas_ModifyIpPoolsInput,
    output: Schemas_ModifyIpPoolsOutput,
    errors: [elasticLoadBalancingV2ErrorLoadBalancerNotFoundException],
  } as const);

const modifyListenerOperation = () =>
  queryOperation({
    name: "ModifyListener",
    input: Schemas_ModifyListenerInput,
    output: Schemas_ModifyListenerOutput,
    errors: [
      elasticLoadBalancingV2ErrorALPNPolicyNotSupportedException,
      elasticLoadBalancingV2ErrorCertificateNotFoundException,
      elasticLoadBalancingV2ErrorDuplicateListenerException,
      elasticLoadBalancingV2ErrorIncompatibleProtocolsException,
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorInvalidLoadBalancerActionException,
      elasticLoadBalancingV2ErrorListenerNotFoundException,
      elasticLoadBalancingV2ErrorSSLPolicyNotFoundException,
      elasticLoadBalancingV2ErrorTargetGroupAssociationLimitException,
      elasticLoadBalancingV2ErrorTargetGroupNotFoundException,
      elasticLoadBalancingV2ErrorTooManyActionsException,
      elasticLoadBalancingV2ErrorTooManyCertificatesException,
      elasticLoadBalancingV2ErrorTooManyListenersException,
      elasticLoadBalancingV2ErrorTooManyRegistrationsForTargetIdException,
      elasticLoadBalancingV2ErrorTooManyTargetsException,
      elasticLoadBalancingV2ErrorTooManyUniqueTargetGroupsPerLoadBalancerException,
      elasticLoadBalancingV2ErrorTrustStoreNotFoundException,
      elasticLoadBalancingV2ErrorTrustStoreNotReadyException,
      elasticLoadBalancingV2ErrorUnsupportedProtocolException,
    ],
  } as const);

const modifyListenerAttributesOperation = () =>
  queryOperation({
    name: "ModifyListenerAttributes",
    input: Schemas_ModifyListenerAttributesInput,
    output: Schemas_ModifyListenerAttributesOutput,
    errors: [
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorListenerNotFoundException,
    ],
  } as const);

const modifyLoadBalancerAttributesOperation = () =>
  queryOperation({
    name: "ModifyLoadBalancerAttributes",
    input: Schemas_ModifyLoadBalancerAttributesInput,
    output: Schemas_ModifyLoadBalancerAttributesOutput,
    errors: [
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorLoadBalancerNotFoundException,
    ],
  } as const);

const modifyRuleOperation = () =>
  queryOperation({
    name: "ModifyRule",
    input: Schemas_ModifyRuleInput,
    output: Schemas_ModifyRuleOutput,
    errors: [
      elasticLoadBalancingV2ErrorIncompatibleProtocolsException,
      elasticLoadBalancingV2ErrorInvalidLoadBalancerActionException,
      elasticLoadBalancingV2ErrorOperationNotPermittedException,
      elasticLoadBalancingV2ErrorRuleNotFoundException,
      elasticLoadBalancingV2ErrorTargetGroupAssociationLimitException,
      elasticLoadBalancingV2ErrorTargetGroupNotFoundException,
      elasticLoadBalancingV2ErrorTooManyActionsException,
      elasticLoadBalancingV2ErrorTooManyRegistrationsForTargetIdException,
      elasticLoadBalancingV2ErrorTooManyTargetsException,
      elasticLoadBalancingV2ErrorTooManyUniqueTargetGroupsPerLoadBalancerException,
      elasticLoadBalancingV2ErrorUnsupportedProtocolException,
    ],
  } as const);

const modifyTargetGroupOperation = () =>
  queryOperation({
    name: "ModifyTargetGroup",
    input: Schemas_ModifyTargetGroupInput,
    output: Schemas_ModifyTargetGroupOutput,
    errors: [
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorTargetGroupNotFoundException,
    ],
  } as const);

const modifyTargetGroupAttributesOperation = () =>
  queryOperation({
    name: "ModifyTargetGroupAttributes",
    input: Schemas_ModifyTargetGroupAttributesInput,
    output: Schemas_ModifyTargetGroupAttributesOutput,
    errors: [
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorTargetGroupNotFoundException,
    ],
  } as const);

const modifyTrustStoreOperation = () =>
  queryOperation({
    name: "ModifyTrustStore",
    input: Schemas_ModifyTrustStoreInput,
    output: Schemas_ModifyTrustStoreOutput,
    errors: [
      elasticLoadBalancingV2ErrorCaCertificatesBundleNotFoundException,
      elasticLoadBalancingV2ErrorInvalidCaCertificatesBundleException,
      elasticLoadBalancingV2ErrorTrustStoreNotFoundException,
    ],
  } as const);

const registerTargetsOperation = () =>
  queryOperation({
    name: "RegisterTargets",
    input: Schemas_RegisterTargetsInput,
    output: Schemas_RegisterTargetsOutput,
    errors: [
      elasticLoadBalancingV2ErrorInvalidTargetException,
      elasticLoadBalancingV2ErrorTargetGroupNotFoundException,
      elasticLoadBalancingV2ErrorTooManyRegistrationsForTargetIdException,
      elasticLoadBalancingV2ErrorTooManyTargetsException,
    ],
  } as const);

const removeListenerCertificatesOperation = () =>
  queryOperation({
    name: "RemoveListenerCertificates",
    input: Schemas_RemoveListenerCertificatesInput,
    output: Schemas_RemoveListenerCertificatesOutput,
    errors: [
      elasticLoadBalancingV2ErrorListenerNotFoundException,
      elasticLoadBalancingV2ErrorOperationNotPermittedException,
    ],
  } as const);

const removeTagsOperation = () =>
  queryOperation({
    name: "RemoveTags",
    input: Schemas_RemoveTagsInput,
    output: FxSchema_Void,
    errors: [
      elasticLoadBalancingV2ErrorListenerNotFoundException,
      elasticLoadBalancingV2ErrorLoadBalancerNotFoundException,
      elasticLoadBalancingV2ErrorRuleNotFoundException,
      elasticLoadBalancingV2ErrorTargetGroupNotFoundException,
      elasticLoadBalancingV2ErrorTooManyTagsException,
      elasticLoadBalancingV2ErrorTrustStoreNotFoundException,
    ],
  } as const);

const removeTrustStoreRevocationsOperation = () =>
  queryOperation({
    name: "RemoveTrustStoreRevocations",
    input: Schemas_RemoveTrustStoreRevocationsInput,
    output: Schemas_RemoveTrustStoreRevocationsOutput,
    errors: [
      elasticLoadBalancingV2ErrorRevocationIdNotFoundException,
      elasticLoadBalancingV2ErrorTrustStoreNotFoundException,
    ],
  } as const);

const setIpAddressTypeOperation = () =>
  queryOperation({
    name: "SetIpAddressType",
    input: Schemas_SetIpAddressTypeInput,
    output: Schemas_SetIpAddressTypeOutput,
    errors: [
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorInvalidSubnetException,
      elasticLoadBalancingV2ErrorLoadBalancerNotFoundException,
    ],
  } as const);

const setRulePrioritiesOperation = () =>
  queryOperation({
    name: "SetRulePriorities",
    input: Schemas_SetRulePrioritiesInput,
    output: Schemas_SetRulePrioritiesOutput,
    errors: [
      elasticLoadBalancingV2ErrorOperationNotPermittedException,
      elasticLoadBalancingV2ErrorPriorityInUseException,
      elasticLoadBalancingV2ErrorRuleNotFoundException,
    ],
  } as const);

const setSecurityGroupsOperation = () =>
  queryOperation({
    name: "SetSecurityGroups",
    input: Schemas_SetSecurityGroupsInput,
    output: Schemas_SetSecurityGroupsOutput,
    errors: [
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorInvalidSecurityGroupException,
      elasticLoadBalancingV2ErrorLoadBalancerNotFoundException,
    ],
  } as const);

const setSubnetsOperation = () =>
  queryOperation({
    name: "SetSubnets",
    input: Schemas_SetSubnetsInput,
    output: Schemas_SetSubnetsOutput,
    errors: [
      elasticLoadBalancingV2ErrorAllocationIdNotFoundException,
      elasticLoadBalancingV2ErrorAvailabilityZoneNotSupportedException,
      elasticLoadBalancingV2ErrorCapacityReservationPendingException,
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorInvalidSubnetException,
      elasticLoadBalancingV2ErrorLoadBalancerNotFoundException,
      elasticLoadBalancingV2ErrorSubnetNotFoundException,
    ],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(
  elasticLoadBalancingV2Service.version,
);

/** Adds the specified SSL server certificate to the certificate list for the specified HTTPS or TLS listener. */
export const makeAddListenerCertificates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      addListenerCertificatesOperation(),
    ),
  );

/** Adds the specified tags to the specified Elastic Load Balancing resource. You can tag your Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, trust stores, listeners, and rules. Success means AWS accepted the request. */
export const makeAddTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(addTagsOperation()),
  );

/** Adds the specified revocation file to the specified trust store. */
export const makeAddTrustStoreRevocations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      addTrustStoreRevocationsOperation(),
    ),
  );

/** Creates a listener for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. */
export const makeCreateListener = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(createListenerOperation()),
  );

/** Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. */
export const makeCreateLoadBalancer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      createLoadBalancerOperation(),
    ),
  );

/** Creates a rule for the specified listener. The listener must be associated with an Application Load Balancer or a dual-stack Network Load Balancer. */
export const makeCreateRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(createRuleOperation()),
  );

/** Creates a target group. */
export const makeCreateTargetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      createTargetGroupOperation(),
    ),
  );

/** Creates a trust store. */
export const makeCreateTrustStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      createTrustStoreOperation(),
    ),
  );

/** Deletes the specified listener. */
export const makeDeleteListener = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(deleteListenerOperation()),
  );

/** Deletes the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. Deleting a load balancer also deletes its listeners. Success means AWS accepted the request. */
export const makeDeleteLoadBalancer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      deleteLoadBalancerOperation(),
    ),
  );

/** Deletes the specified rule. */
export const makeDeleteRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(deleteRuleOperation()),
  );

/** Deletes a shared trust store association. */
export const makeDeleteSharedTrustStoreAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      deleteSharedTrustStoreAssociationOperation(),
    ),
  );

/** Deletes the specified target group. */
export const makeDeleteTargetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      deleteTargetGroupOperation(),
    ),
  );

/** Deletes a trust store. */
export const makeDeleteTrustStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      deleteTrustStoreOperation(),
    ),
  );

/** Deregisters the specified targets from the specified target group. After the targets are deregistered, they no longer receive traffic from the load balancer. */
export const makeDeregisterTargets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      deregisterTargetsOperation(),
    ),
  );

/** Describes the current Elastic Load Balancing resource limits for your Amazon Web Services account. This call returns one page. Use describeAccountLimitsPages to read subsequent pages. */
export const makeDescribeAccountLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeAccountLimitsOperation(),
    ),
  );

/** Describes the capacity reservation status for the specified load balancer. */
export const makeDescribeCapacityReservation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeCapacityReservationOperation(),
    ),
  );

/** Describes the attributes for the specified listener. */
export const makeDescribeListenerAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeListenerAttributesOperation(),
    ),
  );

/** Describes the default certificate and the certificate list for the specified HTTPS or TLS listener. This call returns one page. Use describeListenerCertificatesPages to read subsequent pages. */
export const makeDescribeListenerCertificates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeListenerCertificatesOperation(),
    ),
  );

/** Describes the specified listeners or the listeners for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one or more listeners. This call returns one page. Use describeListenersPages to read subsequent pages. */
export const makeDescribeListeners = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeListenersOperation(),
    ),
  );

/** Describes the attributes for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. */
export const makeDescribeLoadBalancerAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeLoadBalancerAttributesOperation(),
    ),
  );

/** Describes the specified load balancers or all of your load balancers. This call returns one page. Use describeLoadBalancersPages to read subsequent pages. */
export const makeDescribeLoadBalancers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeLoadBalancersOperation(),
    ),
  );

/** Describes the specified rules or the rules for the specified listener. You must specify either a listener or rules. This call returns one page. Use describeRulesPages to read subsequent pages. */
export const makeDescribeRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(describeRulesOperation()),
  );

/** Describes the specified policies or all policies used for SSL negotiation. */
export const makeDescribeSSLPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeSSLPoliciesOperation(),
    ),
  );

/** Describes the tags for the specified Elastic Load Balancing resources. You can describe the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules. */
export const makeDescribeTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(describeTagsOperation()),
  );

/** Describes the attributes for the specified target group. */
export const makeDescribeTargetGroupAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeTargetGroupAttributesOperation(),
    ),
  );

/** Describes the specified target groups or all of your target groups. By default, all target groups are described. Alternatively, you can specify one of the following to filter the results: the ARN of the load balancer, the names of one or more target groups, or the ARNs of one or more target groups. This call returns one page. Use describeTargetGroupsPages to read subsequent pages. */
export const makeDescribeTargetGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeTargetGroupsOperation(),
    ),
  );

/** Describes the health of the specified targets or all of your targets. */
export const makeDescribeTargetHealth = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeTargetHealthOperation(),
    ),
  );

/** Describes all resources associated with the specified trust store. This call returns one page. Use describeTrustStoreAssociationsPages to read subsequent pages. */
export const makeDescribeTrustStoreAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeTrustStoreAssociationsOperation(),
    ),
  );

/** Describes the revocation files in use by the specified trust store or revocation files. This call returns one page. Use describeTrustStoreRevocationsPages to read subsequent pages. */
export const makeDescribeTrustStoreRevocations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeTrustStoreRevocationsOperation(),
    ),
  );

/** Describes all trust stores for the specified account. This call returns one page. Use describeTrustStoresPages to read subsequent pages. */
export const makeDescribeTrustStores = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeTrustStoresOperation(),
    ),
  );

/** Retrieves the resource policy for a specified resource. */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      getResourcePolicyOperation(),
    ),
  );

/** Retrieves the ca certificate bundle. */
export const makeGetTrustStoreCaCertificatesBundle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      getTrustStoreCaCertificatesBundleOperation(),
    ),
  );

/** Retrieves the specified revocation file. */
export const makeGetTrustStoreRevocationContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      getTrustStoreRevocationContentOperation(),
    ),
  );

/** Modifies the capacity reservation of the specified load balancer. */
export const makeModifyCapacityReservation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      modifyCapacityReservationOperation(),
    ),
  );

/** [Application Load Balancers] Modify the IP pool associated to a load balancer. */
export const makeModifyIpPools = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(modifyIpPoolsOperation()),
  );

/** Replaces the specified properties of the specified listener. Any properties that you do not specify remain unchanged. */
export const makeModifyListener = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(modifyListenerOperation()),
  );

/** Modifies the specified attributes of the specified listener. */
export const makeModifyListenerAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      modifyListenerAttributesOperation(),
    ),
  );

/** Modifies the specified attributes of the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. */
export const makeModifyLoadBalancerAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      modifyLoadBalancerAttributesOperation(),
    ),
  );

/** Replaces the specified properties of the specified rule. Any properties that you do not specify are unchanged. */
export const makeModifyRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(modifyRuleOperation()),
  );

/** Modifies the health checks used when evaluating the health state of the targets in the specified target group. */
export const makeModifyTargetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      modifyTargetGroupOperation(),
    ),
  );

/** Modifies the specified attributes of the specified target group. */
export const makeModifyTargetGroupAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      modifyTargetGroupAttributesOperation(),
    ),
  );

/** Update the ca certificate bundle for the specified trust store. */
export const makeModifyTrustStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      modifyTrustStoreOperation(),
    ),
  );

/** Registers the specified targets with the specified target group. */
export const makeRegisterTargets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      registerTargetsOperation(),
    ),
  );

/** Removes the specified certificate from the certificate list for the specified HTTPS or TLS listener. */
export const makeRemoveListenerCertificates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      removeListenerCertificatesOperation(),
    ),
  );

/** Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules. Success means AWS accepted the request. */
export const makeRemoveTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(removeTagsOperation()),
  );

/** Removes the specified revocation file from the specified trust store. */
export const makeRemoveTrustStoreRevocations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      removeTrustStoreRevocationsOperation(),
    ),
  );

/** Sets the type of IP addresses used by the subnets of the specified load balancer. */
export const makeSetIpAddressType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      setIpAddressTypeOperation(),
    ),
  );

/** Sets the priorities of the specified rules. */
export const makeSetRulePriorities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      setRulePrioritiesOperation(),
    ),
  );

/** Associates the specified security groups with the specified Application Load Balancer or Network Load Balancer. The specified security groups override the previously associated security groups. */
export const makeSetSecurityGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      setSecurityGroupsOperation(),
    ),
  );

/** Enables the Availability Zones for the specified public subnets for the specified Application Load Balancer, Network Load Balancer or Gateway Load Balancer. The specified subnets replace the previously enabled subnets. */
export const makeSetSubnets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(setSubnetsOperation()),
  );

/** The makeElasticLoadBalancingV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeElasticLoadBalancingV2Client = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(elasticLoadBalancingV2Service);
    const bindOperationPages = aws.bindOperationPages(
      elasticLoadBalancingV2Service,
    );
    const describeAccountLimitsOperationDefinition =
      describeAccountLimitsOperation();
    const describeListenerCertificatesOperationDefinition =
      describeListenerCertificatesOperation();
    const describeListenersOperationDefinition = describeListenersOperation();
    const describeLoadBalancersOperationDefinition =
      describeLoadBalancersOperation();
    const describeRulesOperationDefinition = describeRulesOperation();
    const describeTargetGroupsOperationDefinition =
      describeTargetGroupsOperation();
    const describeTrustStoreAssociationsOperationDefinition =
      describeTrustStoreAssociationsOperation();
    const describeTrustStoreRevocationsOperationDefinition =
      describeTrustStoreRevocationsOperation();
    const describeTrustStoresOperationDefinition =
      describeTrustStoresOperation();
    return {
      /** Adds the specified SSL server certificate to the certificate list for the specified HTTPS or TLS listener. */
      addListenerCertificates: bindOperation(
        addListenerCertificatesOperation(),
      ),
      /** Adds the specified tags to the specified Elastic Load Balancing resource. You can tag your Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, trust stores, listeners, and rules. Success means AWS accepted the request. */
      addTags: bindOperation(addTagsOperation()),
      /** Adds the specified revocation file to the specified trust store. */
      addTrustStoreRevocations: bindOperation(
        addTrustStoreRevocationsOperation(),
      ),
      /** Creates a listener for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. */
      createListener: bindOperation(createListenerOperation()),
      /** Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. */
      createLoadBalancer: bindOperation(createLoadBalancerOperation()),
      /** Creates a rule for the specified listener. The listener must be associated with an Application Load Balancer or a dual-stack Network Load Balancer. */
      createRule: bindOperation(createRuleOperation()),
      /** Creates a target group. */
      createTargetGroup: bindOperation(createTargetGroupOperation()),
      /** Creates a trust store. */
      createTrustStore: bindOperation(createTrustStoreOperation()),
      /** Deletes the specified listener. */
      deleteListener: bindOperation(deleteListenerOperation()),
      /** Deletes the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. Deleting a load balancer also deletes its listeners. Success means AWS accepted the request. */
      deleteLoadBalancer: bindOperation(deleteLoadBalancerOperation()),
      /** Deletes the specified rule. */
      deleteRule: bindOperation(deleteRuleOperation()),
      /** Deletes a shared trust store association. */
      deleteSharedTrustStoreAssociation: bindOperation(
        deleteSharedTrustStoreAssociationOperation(),
      ),
      /** Deletes the specified target group. */
      deleteTargetGroup: bindOperation(deleteTargetGroupOperation()),
      /** Deletes a trust store. */
      deleteTrustStore: bindOperation(deleteTrustStoreOperation()),
      /** Deregisters the specified targets from the specified target group. After the targets are deregistered, they no longer receive traffic from the load balancer. */
      deregisterTargets: bindOperation(deregisterTargetsOperation()),
      /** Describes the current Elastic Load Balancing resource limits for your Amazon Web Services account. This call returns one page. Use describeAccountLimitsPages to read subsequent pages. */
      describeAccountLimits: bindOperation(
        describeAccountLimitsOperationDefinition,
      ),
      /** Describes the capacity reservation status for the specified load balancer. */
      describeCapacityReservation: bindOperation(
        describeCapacityReservationOperation(),
      ),
      /** Describes the attributes for the specified listener. */
      describeListenerAttributes: bindOperation(
        describeListenerAttributesOperation(),
      ),
      /** Describes the default certificate and the certificate list for the specified HTTPS or TLS listener. This call returns one page. Use describeListenerCertificatesPages to read subsequent pages. */
      describeListenerCertificates: bindOperation(
        describeListenerCertificatesOperationDefinition,
      ),
      /** Describes the specified listeners or the listeners for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one or more listeners. This call returns one page. Use describeListenersPages to read subsequent pages. */
      describeListeners: bindOperation(describeListenersOperationDefinition),
      /** Describes the attributes for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. */
      describeLoadBalancerAttributes: bindOperation(
        describeLoadBalancerAttributesOperation(),
      ),
      /** Describes the specified load balancers or all of your load balancers. This call returns one page. Use describeLoadBalancersPages to read subsequent pages. */
      describeLoadBalancers: bindOperation(
        describeLoadBalancersOperationDefinition,
      ),
      /** Describes the specified rules or the rules for the specified listener. You must specify either a listener or rules. This call returns one page. Use describeRulesPages to read subsequent pages. */
      describeRules: bindOperation(describeRulesOperationDefinition),
      /** Describes the specified policies or all policies used for SSL negotiation. */
      describeSSLPolicies: bindOperation(describeSSLPoliciesOperation()),
      /** Describes the tags for the specified Elastic Load Balancing resources. You can describe the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules. */
      describeTags: bindOperation(describeTagsOperation()),
      /** Describes the attributes for the specified target group. */
      describeTargetGroupAttributes: bindOperation(
        describeTargetGroupAttributesOperation(),
      ),
      /** Describes the specified target groups or all of your target groups. By default, all target groups are described. Alternatively, you can specify one of the following to filter the results: the ARN of the load balancer, the names of one or more target groups, or the ARNs of one or more target groups. This call returns one page. Use describeTargetGroupsPages to read subsequent pages. */
      describeTargetGroups: bindOperation(
        describeTargetGroupsOperationDefinition,
      ),
      /** Describes the health of the specified targets or all of your targets. */
      describeTargetHealth: bindOperation(describeTargetHealthOperation()),
      /** Describes all resources associated with the specified trust store. This call returns one page. Use describeTrustStoreAssociationsPages to read subsequent pages. */
      describeTrustStoreAssociations: bindOperation(
        describeTrustStoreAssociationsOperationDefinition,
      ),
      /** Describes the revocation files in use by the specified trust store or revocation files. This call returns one page. Use describeTrustStoreRevocationsPages to read subsequent pages. */
      describeTrustStoreRevocations: bindOperation(
        describeTrustStoreRevocationsOperationDefinition,
      ),
      /** Describes all trust stores for the specified account. This call returns one page. Use describeTrustStoresPages to read subsequent pages. */
      describeTrustStores: bindOperation(
        describeTrustStoresOperationDefinition,
      ),
      /** Retrieves the resource policy for a specified resource. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Retrieves the ca certificate bundle. */
      getTrustStoreCaCertificatesBundle: bindOperation(
        getTrustStoreCaCertificatesBundleOperation(),
      ),
      /** Retrieves the specified revocation file. */
      getTrustStoreRevocationContent: bindOperation(
        getTrustStoreRevocationContentOperation(),
      ),
      /** Modifies the capacity reservation of the specified load balancer. */
      modifyCapacityReservation: bindOperation(
        modifyCapacityReservationOperation(),
      ),
      /** [Application Load Balancers] Modify the IP pool associated to a load balancer. */
      modifyIpPools: bindOperation(modifyIpPoolsOperation()),
      /** Replaces the specified properties of the specified listener. Any properties that you do not specify remain unchanged. */
      modifyListener: bindOperation(modifyListenerOperation()),
      /** Modifies the specified attributes of the specified listener. */
      modifyListenerAttributes: bindOperation(
        modifyListenerAttributesOperation(),
      ),
      /** Modifies the specified attributes of the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. */
      modifyLoadBalancerAttributes: bindOperation(
        modifyLoadBalancerAttributesOperation(),
      ),
      /** Replaces the specified properties of the specified rule. Any properties that you do not specify are unchanged. */
      modifyRule: bindOperation(modifyRuleOperation()),
      /** Modifies the health checks used when evaluating the health state of the targets in the specified target group. */
      modifyTargetGroup: bindOperation(modifyTargetGroupOperation()),
      /** Modifies the specified attributes of the specified target group. */
      modifyTargetGroupAttributes: bindOperation(
        modifyTargetGroupAttributesOperation(),
      ),
      /** Update the ca certificate bundle for the specified trust store. */
      modifyTrustStore: bindOperation(modifyTrustStoreOperation()),
      /** Registers the specified targets with the specified target group. */
      registerTargets: bindOperation(registerTargetsOperation()),
      /** Removes the specified certificate from the certificate list for the specified HTTPS or TLS listener. */
      removeListenerCertificates: bindOperation(
        removeListenerCertificatesOperation(),
      ),
      /** Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules. Success means AWS accepted the request. */
      removeTags: bindOperation(removeTagsOperation()),
      /** Removes the specified revocation file from the specified trust store. */
      removeTrustStoreRevocations: bindOperation(
        removeTrustStoreRevocationsOperation(),
      ),
      /** Sets the type of IP addresses used by the subnets of the specified load balancer. */
      setIpAddressType: bindOperation(setIpAddressTypeOperation()),
      /** Sets the priorities of the specified rules. */
      setRulePriorities: bindOperation(setRulePrioritiesOperation()),
      /** Associates the specified security groups with the specified Application Load Balancer or Network Load Balancer. The specified security groups override the previously associated security groups. */
      setSecurityGroups: bindOperation(setSecurityGroupsOperation()),
      /** Enables the Availability Zones for the specified public subnets for the specified Application Load Balancer, Network Load Balancer or Gateway Load Balancer. The specified subnets replace the previously enabled subnets. */
      setSubnets: bindOperation(setSubnetsOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeAccountLimitsPages: bindOperationPages(
        describeAccountLimitsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeListenerCertificatesPages: bindOperationPages(
        describeListenerCertificatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeListenersPages: bindOperationPages(
        describeListenersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeLoadBalancersPages: bindOperationPages(
        describeLoadBalancersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRulesPages: bindOperationPages(describeRulesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeTargetGroupsPages: bindOperationPages(
        describeTargetGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeTrustStoreAssociationsPages: bindOperationPages(
        describeTrustStoreAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeTrustStoreRevocationsPages: bindOperationPages(
        describeTrustStoreRevocationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeTrustStoresPages: bindOperationPages(
        describeTrustStoresOperationDefinition,
      ),
    };
  },
);

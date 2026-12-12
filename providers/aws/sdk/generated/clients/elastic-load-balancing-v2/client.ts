import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import {
  awsQueryClient as AwsClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import * as FxEffect from "effect/Effect";
import * as Schemas from "./schemas.js";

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
  schema: Schemas.CertificateNotFoundException,
};

const elasticLoadBalancingV2ErrorListenerNotFoundException = {
  name: "ListenerNotFoundException",
  code: "ListenerNotFound",
  retryable: null,
  schema: Schemas.ListenerNotFoundException,
};

const elasticLoadBalancingV2ErrorTooManyCertificatesException = {
  name: "TooManyCertificatesException",
  code: "TooManyCertificates",
  retryable: null,
  schema: Schemas.TooManyCertificatesException,
};

const elasticLoadBalancingV2ErrorDuplicateTagKeysException = {
  name: "DuplicateTagKeysException",
  code: "DuplicateTagKeys",
  retryable: null,
  schema: Schemas.DuplicateTagKeysException,
};

const elasticLoadBalancingV2ErrorLoadBalancerNotFoundException = {
  name: "LoadBalancerNotFoundException",
  code: "LoadBalancerNotFound",
  retryable: null,
  schema: Schemas.LoadBalancerNotFoundException,
};

const elasticLoadBalancingV2ErrorRuleNotFoundException = {
  name: "RuleNotFoundException",
  code: "RuleNotFound",
  retryable: null,
  schema: Schemas.RuleNotFoundException,
};

const elasticLoadBalancingV2ErrorTargetGroupNotFoundException = {
  name: "TargetGroupNotFoundException",
  code: "TargetGroupNotFound",
  retryable: null,
  schema: Schemas.TargetGroupNotFoundException,
};

const elasticLoadBalancingV2ErrorTooManyTagsException = {
  name: "TooManyTagsException",
  code: "TooManyTags",
  retryable: null,
  schema: Schemas.TooManyTagsException,
};

const elasticLoadBalancingV2ErrorTrustStoreNotFoundException = {
  name: "TrustStoreNotFoundException",
  code: "TrustStoreNotFound",
  retryable: null,
  schema: Schemas.TrustStoreNotFoundException,
};

const elasticLoadBalancingV2ErrorInvalidRevocationContentException = {
  name: "InvalidRevocationContentException",
  code: "InvalidRevocationContent",
  retryable: null,
  schema: Schemas.InvalidRevocationContentException,
};

const elasticLoadBalancingV2ErrorRevocationContentNotFoundException = {
  name: "RevocationContentNotFoundException",
  code: "RevocationContentNotFound",
  retryable: null,
  schema: Schemas.RevocationContentNotFoundException,
};

const elasticLoadBalancingV2ErrorTooManyTrustStoreRevocationEntriesException = {
  name: "TooManyTrustStoreRevocationEntriesException",
  code: "TooManyTrustStoreRevocationEntries",
  retryable: null,
  schema: Schemas.TooManyTrustStoreRevocationEntriesException,
};

const elasticLoadBalancingV2ErrorALPNPolicyNotSupportedException = {
  name: "ALPNPolicyNotSupportedException",
  code: "ALPNPolicyNotFound",
  retryable: null,
  schema: Schemas.ALPNPolicyNotSupportedException,
};

const elasticLoadBalancingV2ErrorDuplicateListenerException = {
  name: "DuplicateListenerException",
  code: "DuplicateListener",
  retryable: null,
  schema: Schemas.DuplicateListenerException,
};

const elasticLoadBalancingV2ErrorIncompatibleProtocolsException = {
  name: "IncompatibleProtocolsException",
  code: "IncompatibleProtocols",
  retryable: null,
  schema: Schemas.IncompatibleProtocolsException,
};

const elasticLoadBalancingV2ErrorInvalidConfigurationRequestException = {
  name: "InvalidConfigurationRequestException",
  code: "InvalidConfigurationRequest",
  retryable: null,
  schema: Schemas.InvalidConfigurationRequestException,
};

const elasticLoadBalancingV2ErrorInvalidLoadBalancerActionException = {
  name: "InvalidLoadBalancerActionException",
  code: "InvalidLoadBalancerAction",
  retryable: null,
  schema: Schemas.InvalidLoadBalancerActionException,
};

const elasticLoadBalancingV2ErrorSSLPolicyNotFoundException = {
  name: "SSLPolicyNotFoundException",
  code: "SSLPolicyNotFound",
  retryable: null,
  schema: Schemas.SSLPolicyNotFoundException,
};

const elasticLoadBalancingV2ErrorTargetGroupAssociationLimitException = {
  name: "TargetGroupAssociationLimitException",
  code: "TargetGroupAssociationLimit",
  retryable: null,
  schema: Schemas.TargetGroupAssociationLimitException,
};

const elasticLoadBalancingV2ErrorTooManyActionsException = {
  name: "TooManyActionsException",
  code: "TooManyActions",
  retryable: null,
  schema: Schemas.TooManyActionsException,
};

const elasticLoadBalancingV2ErrorTooManyListenersException = {
  name: "TooManyListenersException",
  code: "TooManyListeners",
  retryable: null,
  schema: Schemas.TooManyListenersException,
};

const elasticLoadBalancingV2ErrorTooManyRegistrationsForTargetIdException = {
  name: "TooManyRegistrationsForTargetIdException",
  code: "TooManyRegistrationsForTargetId",
  retryable: null,
  schema: Schemas.TooManyRegistrationsForTargetIdException,
};

const elasticLoadBalancingV2ErrorTooManyTargetsException = {
  name: "TooManyTargetsException",
  code: "TooManyTargets",
  retryable: null,
  schema: Schemas.TooManyTargetsException,
};

const elasticLoadBalancingV2ErrorTooManyUniqueTargetGroupsPerLoadBalancerException =
  {
    name: "TooManyUniqueTargetGroupsPerLoadBalancerException",
    code: "TooManyUniqueTargetGroupsPerLoadBalancer",
    retryable: null,
    schema: Schemas.TooManyUniqueTargetGroupsPerLoadBalancerException,
  };

const elasticLoadBalancingV2ErrorTrustStoreNotReadyException = {
  name: "TrustStoreNotReadyException",
  code: "TrustStoreNotReady",
  retryable: null,
  schema: Schemas.TrustStoreNotReadyException,
};

const elasticLoadBalancingV2ErrorUnsupportedProtocolException = {
  name: "UnsupportedProtocolException",
  code: "UnsupportedProtocol",
  retryable: null,
  schema: Schemas.UnsupportedProtocolException,
};

const elasticLoadBalancingV2ErrorAllocationIdNotFoundException = {
  name: "AllocationIdNotFoundException",
  code: "AllocationIdNotFound",
  retryable: null,
  schema: Schemas.AllocationIdNotFoundException,
};

const elasticLoadBalancingV2ErrorAvailabilityZoneNotSupportedException = {
  name: "AvailabilityZoneNotSupportedException",
  code: "AvailabilityZoneNotSupported",
  retryable: null,
  schema: Schemas.AvailabilityZoneNotSupportedException,
};

const elasticLoadBalancingV2ErrorDuplicateLoadBalancerNameException = {
  name: "DuplicateLoadBalancerNameException",
  code: "DuplicateLoadBalancerName",
  retryable: null,
  schema: Schemas.DuplicateLoadBalancerNameException,
};

const elasticLoadBalancingV2ErrorInvalidSchemeException = {
  name: "InvalidSchemeException",
  code: "InvalidScheme",
  retryable: null,
  schema: Schemas.InvalidSchemeException,
};

const elasticLoadBalancingV2ErrorInvalidSecurityGroupException = {
  name: "InvalidSecurityGroupException",
  code: "InvalidSecurityGroup",
  retryable: null,
  schema: Schemas.InvalidSecurityGroupException,
};

const elasticLoadBalancingV2ErrorInvalidSubnetException = {
  name: "InvalidSubnetException",
  code: "InvalidSubnet",
  retryable: null,
  schema: Schemas.InvalidSubnetException,
};

const elasticLoadBalancingV2ErrorOperationNotPermittedException = {
  name: "OperationNotPermittedException",
  code: "OperationNotPermitted",
  retryable: null,
  schema: Schemas.OperationNotPermittedException,
};

const elasticLoadBalancingV2ErrorResourceInUseException = {
  name: "ResourceInUseException",
  code: "ResourceInUse",
  retryable: null,
  schema: Schemas.ResourceInUseException,
};

const elasticLoadBalancingV2ErrorSubnetNotFoundException = {
  name: "SubnetNotFoundException",
  code: "SubnetNotFound",
  retryable: null,
  schema: Schemas.SubnetNotFoundException,
};

const elasticLoadBalancingV2ErrorTooManyLoadBalancersException = {
  name: "TooManyLoadBalancersException",
  code: "TooManyLoadBalancers",
  retryable: null,
  schema: Schemas.TooManyLoadBalancersException,
};

const elasticLoadBalancingV2ErrorPriorityInUseException = {
  name: "PriorityInUseException",
  code: "PriorityInUse",
  retryable: null,
  schema: Schemas.PriorityInUseException,
};

const elasticLoadBalancingV2ErrorTooManyRulesException = {
  name: "TooManyRulesException",
  code: "TooManyRules",
  retryable: null,
  schema: Schemas.TooManyRulesException,
};

const elasticLoadBalancingV2ErrorTooManyTargetGroupsException = {
  name: "TooManyTargetGroupsException",
  code: "TooManyTargetGroups",
  retryable: null,
  schema: Schemas.TooManyTargetGroupsException,
};

const elasticLoadBalancingV2ErrorDuplicateTargetGroupNameException = {
  name: "DuplicateTargetGroupNameException",
  code: "DuplicateTargetGroupName",
  retryable: null,
  schema: Schemas.DuplicateTargetGroupNameException,
};

const elasticLoadBalancingV2ErrorCaCertificatesBundleNotFoundException = {
  name: "CaCertificatesBundleNotFoundException",
  code: "CaCertificatesBundleNotFound",
  retryable: null,
  schema: Schemas.CaCertificatesBundleNotFoundException,
};

const elasticLoadBalancingV2ErrorDuplicateTrustStoreNameException = {
  name: "DuplicateTrustStoreNameException",
  code: "DuplicateTrustStoreName",
  retryable: null,
  schema: Schemas.DuplicateTrustStoreNameException,
};

const elasticLoadBalancingV2ErrorInvalidCaCertificatesBundleException = {
  name: "InvalidCaCertificatesBundleException",
  code: "InvalidCaCertificatesBundle",
  retryable: null,
  schema: Schemas.InvalidCaCertificatesBundleException,
};

const elasticLoadBalancingV2ErrorTooManyTrustStoresException = {
  name: "TooManyTrustStoresException",
  code: "TooManyTrustStores",
  retryable: null,
  schema: Schemas.TooManyTrustStoresException,
};

const elasticLoadBalancingV2ErrorDeleteAssociationSameAccountException = {
  name: "DeleteAssociationSameAccountException",
  code: "DeleteAssociationSameAccount",
  retryable: null,
  schema: Schemas.DeleteAssociationSameAccountException,
};

const elasticLoadBalancingV2ErrorTrustStoreAssociationNotFoundException = {
  name: "TrustStoreAssociationNotFoundException",
  code: "AssociationNotFound",
  retryable: null,
  schema: Schemas.TrustStoreAssociationNotFoundException,
};

const elasticLoadBalancingV2ErrorTrustStoreInUseException = {
  name: "TrustStoreInUseException",
  code: "TrustStoreInUse",
  retryable: null,
  schema: Schemas.TrustStoreInUseException,
};

const elasticLoadBalancingV2ErrorInvalidTargetException = {
  name: "InvalidTargetException",
  code: "InvalidTarget",
  retryable: null,
  schema: Schemas.InvalidTargetException,
};

const elasticLoadBalancingV2ErrorHealthUnavailableException = {
  name: "HealthUnavailableException",
  code: "HealthUnavailable",
  retryable: null,
  schema: Schemas.HealthUnavailableException,
};

const elasticLoadBalancingV2ErrorRevocationIdNotFoundException = {
  name: "RevocationIdNotFoundException",
  code: "RevocationIdNotFound",
  retryable: null,
  schema: Schemas.RevocationIdNotFoundException,
};

const elasticLoadBalancingV2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFound",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const elasticLoadBalancingV2ErrorCapacityDecreaseRequestsLimitExceededException =
  {
    name: "CapacityDecreaseRequestsLimitExceededException",
    code: "CapacityDecreaseRequestLimitExceeded",
    retryable: null,
    schema: Schemas.CapacityDecreaseRequestsLimitExceededException,
  };

const elasticLoadBalancingV2ErrorCapacityReservationPendingException = {
  name: "CapacityReservationPendingException",
  code: "CapacityReservationPending",
  retryable: null,
  schema: Schemas.CapacityReservationPendingException,
};

const elasticLoadBalancingV2ErrorCapacityUnitsLimitExceededException = {
  name: "CapacityUnitsLimitExceededException",
  code: "CapacityUnitsLimitExceeded",
  retryable: null,
  schema: Schemas.CapacityUnitsLimitExceededException,
};

const elasticLoadBalancingV2ErrorInsufficientCapacityException = {
  name: "InsufficientCapacityException",
  code: "InsufficientCapacity",
  retryable: null,
  schema: Schemas.InsufficientCapacityException,
};

const elasticLoadBalancingV2ErrorPriorRequestNotCompleteException = {
  name: "PriorRequestNotCompleteException",
  code: "PriorRequestNotComplete",
  retryable: null,
  schema: Schemas.PriorRequestNotCompleteException,
};

const addListenerCertificatesOperation = () =>
  queryOperation({
    name: "AddListenerCertificates",
    input: Schemas.AddListenerCertificatesInput,
    output: Schemas.AddListenerCertificatesOutput,
    errors: [
      elasticLoadBalancingV2ErrorCertificateNotFoundException,
      elasticLoadBalancingV2ErrorListenerNotFoundException,
      elasticLoadBalancingV2ErrorTooManyCertificatesException,
    ],
  } as const);

const addTagsOperation = () =>
  queryOperation({
    name: "AddTags",
    input: Schemas.AddTagsInput,
    output: Schemas.AddTagsOutput,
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
    input: Schemas.AddTrustStoreRevocationsInput,
    output: Schemas.AddTrustStoreRevocationsOutput,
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
    input: Schemas.CreateListenerInput,
    output: Schemas.CreateListenerOutput,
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
    input: Schemas.CreateLoadBalancerInput,
    output: Schemas.CreateLoadBalancerOutput,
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
    input: Schemas.CreateRuleInput,
    output: Schemas.CreateRuleOutput,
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
    input: Schemas.CreateTargetGroupInput,
    output: Schemas.CreateTargetGroupOutput,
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
    input: Schemas.CreateTrustStoreInput,
    output: Schemas.CreateTrustStoreOutput,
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
    input: Schemas.DeleteListenerInput,
    output: Schemas.DeleteListenerOutput,
    errors: [
      elasticLoadBalancingV2ErrorListenerNotFoundException,
      elasticLoadBalancingV2ErrorResourceInUseException,
    ],
  } as const);

const deleteLoadBalancerOperation = () =>
  queryOperation({
    name: "DeleteLoadBalancer",
    input: Schemas.DeleteLoadBalancerInput,
    output: Schemas.DeleteLoadBalancerOutput,
    errors: [
      elasticLoadBalancingV2ErrorLoadBalancerNotFoundException,
      elasticLoadBalancingV2ErrorOperationNotPermittedException,
      elasticLoadBalancingV2ErrorResourceInUseException,
    ],
  } as const);

const deleteRuleOperation = () =>
  queryOperation({
    name: "DeleteRule",
    input: Schemas.DeleteRuleInput,
    output: Schemas.DeleteRuleOutput,
    errors: [
      elasticLoadBalancingV2ErrorOperationNotPermittedException,
      elasticLoadBalancingV2ErrorRuleNotFoundException,
    ],
  } as const);

const deleteSharedTrustStoreAssociationOperation = () =>
  queryOperation({
    name: "DeleteSharedTrustStoreAssociation",
    input: Schemas.DeleteSharedTrustStoreAssociationInput,
    output: Schemas.DeleteSharedTrustStoreAssociationOutput,
    errors: [
      elasticLoadBalancingV2ErrorDeleteAssociationSameAccountException,
      elasticLoadBalancingV2ErrorTrustStoreAssociationNotFoundException,
      elasticLoadBalancingV2ErrorTrustStoreNotFoundException,
    ],
  } as const);

const deleteTargetGroupOperation = () =>
  queryOperation({
    name: "DeleteTargetGroup",
    input: Schemas.DeleteTargetGroupInput,
    output: Schemas.DeleteTargetGroupOutput,
    errors: [elasticLoadBalancingV2ErrorResourceInUseException],
  } as const);

const deleteTrustStoreOperation = () =>
  queryOperation({
    name: "DeleteTrustStore",
    input: Schemas.DeleteTrustStoreInput,
    output: Schemas.DeleteTrustStoreOutput,
    errors: [
      elasticLoadBalancingV2ErrorTrustStoreInUseException,
      elasticLoadBalancingV2ErrorTrustStoreNotFoundException,
    ],
  } as const);

const deregisterTargetsOperation = () =>
  queryOperation({
    name: "DeregisterTargets",
    input: Schemas.DeregisterTargetsInput,
    output: Schemas.DeregisterTargetsOutput,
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
    input: Schemas.DescribeAccountLimitsInput,
    output: Schemas.DescribeAccountLimitsOutput,
    errors: [],
  } as const);

const describeCapacityReservationOperation = () =>
  queryOperation({
    name: "DescribeCapacityReservation",
    input: Schemas.DescribeCapacityReservationInput,
    output: Schemas.DescribeCapacityReservationOutput,
    errors: [elasticLoadBalancingV2ErrorLoadBalancerNotFoundException],
  } as const);

const describeListenerAttributesOperation = () =>
  queryOperation({
    name: "DescribeListenerAttributes",
    input: Schemas.DescribeListenerAttributesInput,
    output: Schemas.DescribeListenerAttributesOutput,
    errors: [elasticLoadBalancingV2ErrorListenerNotFoundException],
  } as const);

const describeListenerCertificatesOperation = () =>
  queryOperation({
    name: "DescribeListenerCertificates",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    input: Schemas.DescribeListenerCertificatesInput,
    output: Schemas.DescribeListenerCertificatesOutput,
    errors: [elasticLoadBalancingV2ErrorListenerNotFoundException],
  } as const);

const describeListenersOperation = () =>
  queryOperation({
    name: "DescribeListeners",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    input: Schemas.DescribeListenersInput,
    output: Schemas.DescribeListenersOutput,
    errors: [
      elasticLoadBalancingV2ErrorListenerNotFoundException,
      elasticLoadBalancingV2ErrorLoadBalancerNotFoundException,
      elasticLoadBalancingV2ErrorUnsupportedProtocolException,
    ],
  } as const);

const describeLoadBalancerAttributesOperation = () =>
  queryOperation({
    name: "DescribeLoadBalancerAttributes",
    input: Schemas.DescribeLoadBalancerAttributesInput,
    output: Schemas.DescribeLoadBalancerAttributesOutput,
    errors: [elasticLoadBalancingV2ErrorLoadBalancerNotFoundException],
  } as const);

const describeLoadBalancersOperation = () =>
  queryOperation({
    name: "DescribeLoadBalancers",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    input: Schemas.DescribeLoadBalancersInput,
    output: Schemas.DescribeLoadBalancersOutput,
    errors: [elasticLoadBalancingV2ErrorLoadBalancerNotFoundException],
  } as const);

const describeRulesOperation = () =>
  queryOperation({
    name: "DescribeRules",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    input: Schemas.DescribeRulesInput,
    output: Schemas.DescribeRulesOutput,
    errors: [
      elasticLoadBalancingV2ErrorListenerNotFoundException,
      elasticLoadBalancingV2ErrorRuleNotFoundException,
      elasticLoadBalancingV2ErrorUnsupportedProtocolException,
    ],
  } as const);

const describeSSLPoliciesOperation = () =>
  queryOperation({
    name: "DescribeSSLPolicies",
    input: Schemas.DescribeSSLPoliciesInput,
    output: Schemas.DescribeSSLPoliciesOutput,
    errors: [elasticLoadBalancingV2ErrorSSLPolicyNotFoundException],
  } as const);

const describeTagsOperation = () =>
  queryOperation({
    name: "DescribeTags",
    input: Schemas.DescribeTagsInput,
    output: Schemas.DescribeTagsOutput,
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
    input: Schemas.DescribeTargetGroupAttributesInput,
    output: Schemas.DescribeTargetGroupAttributesOutput,
    errors: [elasticLoadBalancingV2ErrorTargetGroupNotFoundException],
  } as const);

const describeTargetGroupsOperation = () =>
  queryOperation({
    name: "DescribeTargetGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    input: Schemas.DescribeTargetGroupsInput,
    output: Schemas.DescribeTargetGroupsOutput,
    errors: [
      elasticLoadBalancingV2ErrorLoadBalancerNotFoundException,
      elasticLoadBalancingV2ErrorTargetGroupNotFoundException,
    ],
  } as const);

const describeTargetHealthOperation = () =>
  queryOperation({
    name: "DescribeTargetHealth",
    input: Schemas.DescribeTargetHealthInput,
    output: Schemas.DescribeTargetHealthOutput,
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
    input: Schemas.DescribeTrustStoreAssociationsInput,
    output: Schemas.DescribeTrustStoreAssociationsOutput,
    errors: [elasticLoadBalancingV2ErrorTrustStoreNotFoundException],
  } as const);

const describeTrustStoreRevocationsOperation = () =>
  queryOperation({
    name: "DescribeTrustStoreRevocations",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    input: Schemas.DescribeTrustStoreRevocationsInput,
    output: Schemas.DescribeTrustStoreRevocationsOutput,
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
    input: Schemas.DescribeTrustStoresInput,
    output: Schemas.DescribeTrustStoresOutput,
    errors: [elasticLoadBalancingV2ErrorTrustStoreNotFoundException],
  } as const);

const getResourcePolicyOperation = () =>
  queryOperation({
    name: "GetResourcePolicy",
    input: Schemas.GetResourcePolicyInput,
    output: Schemas.GetResourcePolicyOutput,
    errors: [elasticLoadBalancingV2ErrorResourceNotFoundException],
  } as const);

const getTrustStoreCaCertificatesBundleOperation = () =>
  queryOperation({
    name: "GetTrustStoreCaCertificatesBundle",
    input: Schemas.GetTrustStoreCaCertificatesBundleInput,
    output: Schemas.GetTrustStoreCaCertificatesBundleOutput,
    errors: [elasticLoadBalancingV2ErrorTrustStoreNotFoundException],
  } as const);

const getTrustStoreRevocationContentOperation = () =>
  queryOperation({
    name: "GetTrustStoreRevocationContent",
    input: Schemas.GetTrustStoreRevocationContentInput,
    output: Schemas.GetTrustStoreRevocationContentOutput,
    errors: [
      elasticLoadBalancingV2ErrorRevocationIdNotFoundException,
      elasticLoadBalancingV2ErrorTrustStoreNotFoundException,
    ],
  } as const);

const modifyCapacityReservationOperation = () =>
  queryOperation({
    name: "ModifyCapacityReservation",
    input: Schemas.ModifyCapacityReservationInput,
    output: Schemas.ModifyCapacityReservationOutput,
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
    input: Schemas.ModifyIpPoolsInput,
    output: Schemas.ModifyIpPoolsOutput,
    errors: [elasticLoadBalancingV2ErrorLoadBalancerNotFoundException],
  } as const);

const modifyListenerOperation = () =>
  queryOperation({
    name: "ModifyListener",
    input: Schemas.ModifyListenerInput,
    output: Schemas.ModifyListenerOutput,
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
    input: Schemas.ModifyListenerAttributesInput,
    output: Schemas.ModifyListenerAttributesOutput,
    errors: [
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorListenerNotFoundException,
    ],
  } as const);

const modifyLoadBalancerAttributesOperation = () =>
  queryOperation({
    name: "ModifyLoadBalancerAttributes",
    input: Schemas.ModifyLoadBalancerAttributesInput,
    output: Schemas.ModifyLoadBalancerAttributesOutput,
    errors: [
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorLoadBalancerNotFoundException,
    ],
  } as const);

const modifyRuleOperation = () =>
  queryOperation({
    name: "ModifyRule",
    input: Schemas.ModifyRuleInput,
    output: Schemas.ModifyRuleOutput,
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
    input: Schemas.ModifyTargetGroupInput,
    output: Schemas.ModifyTargetGroupOutput,
    errors: [
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorTargetGroupNotFoundException,
    ],
  } as const);

const modifyTargetGroupAttributesOperation = () =>
  queryOperation({
    name: "ModifyTargetGroupAttributes",
    input: Schemas.ModifyTargetGroupAttributesInput,
    output: Schemas.ModifyTargetGroupAttributesOutput,
    errors: [
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorTargetGroupNotFoundException,
    ],
  } as const);

const modifyTrustStoreOperation = () =>
  queryOperation({
    name: "ModifyTrustStore",
    input: Schemas.ModifyTrustStoreInput,
    output: Schemas.ModifyTrustStoreOutput,
    errors: [
      elasticLoadBalancingV2ErrorCaCertificatesBundleNotFoundException,
      elasticLoadBalancingV2ErrorInvalidCaCertificatesBundleException,
      elasticLoadBalancingV2ErrorTrustStoreNotFoundException,
    ],
  } as const);

const registerTargetsOperation = () =>
  queryOperation({
    name: "RegisterTargets",
    input: Schemas.RegisterTargetsInput,
    output: Schemas.RegisterTargetsOutput,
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
    input: Schemas.RemoveListenerCertificatesInput,
    output: Schemas.RemoveListenerCertificatesOutput,
    errors: [
      elasticLoadBalancingV2ErrorListenerNotFoundException,
      elasticLoadBalancingV2ErrorOperationNotPermittedException,
    ],
  } as const);

const removeTagsOperation = () =>
  queryOperation({
    name: "RemoveTags",
    input: Schemas.RemoveTagsInput,
    output: Schemas.RemoveTagsOutput,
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
    input: Schemas.RemoveTrustStoreRevocationsInput,
    output: Schemas.RemoveTrustStoreRevocationsOutput,
    errors: [
      elasticLoadBalancingV2ErrorRevocationIdNotFoundException,
      elasticLoadBalancingV2ErrorTrustStoreNotFoundException,
    ],
  } as const);

const setIpAddressTypeOperation = () =>
  queryOperation({
    name: "SetIpAddressType",
    input: Schemas.SetIpAddressTypeInput,
    output: Schemas.SetIpAddressTypeOutput,
    errors: [
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorInvalidSubnetException,
      elasticLoadBalancingV2ErrorLoadBalancerNotFoundException,
    ],
  } as const);

const setRulePrioritiesOperation = () =>
  queryOperation({
    name: "SetRulePriorities",
    input: Schemas.SetRulePrioritiesInput,
    output: Schemas.SetRulePrioritiesOutput,
    errors: [
      elasticLoadBalancingV2ErrorOperationNotPermittedException,
      elasticLoadBalancingV2ErrorPriorityInUseException,
      elasticLoadBalancingV2ErrorRuleNotFoundException,
    ],
  } as const);

const setSecurityGroupsOperation = () =>
  queryOperation({
    name: "SetSecurityGroups",
    input: Schemas.SetSecurityGroupsInput,
    output: Schemas.SetSecurityGroupsOutput,
    errors: [
      elasticLoadBalancingV2ErrorInvalidConfigurationRequestException,
      elasticLoadBalancingV2ErrorInvalidSecurityGroupException,
      elasticLoadBalancingV2ErrorLoadBalancerNotFoundException,
    ],
  } as const);

const setSubnetsOperation = () =>
  queryOperation({
    name: "SetSubnets",
    input: Schemas.SetSubnetsInput,
    output: Schemas.SetSubnetsOutput,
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
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      addListenerCertificatesOperation(),
    ),
  );

/** Adds the specified tags to the specified Elastic Load Balancing resource. You can tag your Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, trust stores, listeners, and rules. */
export const makeAddTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(addTagsOperation()),
  );

/** Adds the specified revocation file to the specified trust store. */
export const makeAddTrustStoreRevocations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      addTrustStoreRevocationsOperation(),
    ),
  );

/** Creates a listener for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. */
export const makeCreateListener = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(createListenerOperation()),
  );

/** Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. */
export const makeCreateLoadBalancer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      createLoadBalancerOperation(),
    ),
  );

/** Creates a rule for the specified listener. The listener must be associated with an Application Load Balancer or a dual-stack Network Load Balancer. */
export const makeCreateRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(createRuleOperation()),
  );

/** Creates a target group. */
export const makeCreateTargetGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      createTargetGroupOperation(),
    ),
  );

/** Creates a trust store. */
export const makeCreateTrustStore = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      createTrustStoreOperation(),
    ),
  );

/** Deletes the specified listener. */
export const makeDeleteListener = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(deleteListenerOperation()),
  );

/** Deletes the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. Deleting a load balancer also deletes its listeners. */
export const makeDeleteLoadBalancer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      deleteLoadBalancerOperation(),
    ),
  );

/** Deletes the specified rule. */
export const makeDeleteRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(deleteRuleOperation()),
  );

/** Deletes a shared trust store association. */
export const makeDeleteSharedTrustStoreAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      deleteSharedTrustStoreAssociationOperation(),
    ),
  );

/** Deletes the specified target group. */
export const makeDeleteTargetGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      deleteTargetGroupOperation(),
    ),
  );

/** Deletes a trust store. */
export const makeDeleteTrustStore = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      deleteTrustStoreOperation(),
    ),
  );

/** Deregisters the specified targets from the specified target group. After the targets are deregistered, they no longer receive traffic from the load balancer. */
export const makeDeregisterTargets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      deregisterTargetsOperation(),
    ),
  );

/** Describes the current Elastic Load Balancing resource limits for your Amazon Web Services account. This call returns one page. Use describeAccountLimitsPages to read subsequent pages. */
export const makeDescribeAccountLimits = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeAccountLimitsOperation(),
    ),
  );

/** Describes the capacity reservation status for the specified load balancer. */
export const makeDescribeCapacityReservation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeCapacityReservationOperation(),
    ),
  );

/** Describes the attributes for the specified listener. */
export const makeDescribeListenerAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeListenerAttributesOperation(),
    ),
  );

/** Describes the default certificate and the certificate list for the specified HTTPS or TLS listener. This call returns one page. Use describeListenerCertificatesPages to read subsequent pages. */
export const makeDescribeListenerCertificates = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeListenerCertificatesOperation(),
    ),
  );

/** Describes the specified listeners or the listeners for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one or more listeners. This call returns one page. Use describeListenersPages to read subsequent pages. */
export const makeDescribeListeners = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeListenersOperation(),
    ),
  );

/** Describes the attributes for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. */
export const makeDescribeLoadBalancerAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeLoadBalancerAttributesOperation(),
    ),
  );

/** Describes the specified load balancers or all of your load balancers. This call returns one page. Use describeLoadBalancersPages to read subsequent pages. */
export const makeDescribeLoadBalancers = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeLoadBalancersOperation(),
    ),
  );

/** Describes the specified rules or the rules for the specified listener. You must specify either a listener or rules. This call returns one page. Use describeRulesPages to read subsequent pages. */
export const makeDescribeRules = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(describeRulesOperation()),
  );

/** Describes the specified policies or all policies used for SSL negotiation. */
export const makeDescribeSSLPolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeSSLPoliciesOperation(),
    ),
  );

/** Describes the tags for the specified Elastic Load Balancing resources. You can describe the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules. */
export const makeDescribeTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(describeTagsOperation()),
  );

/** Describes the attributes for the specified target group. */
export const makeDescribeTargetGroupAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeTargetGroupAttributesOperation(),
    ),
  );

/** Describes the specified target groups or all of your target groups. By default, all target groups are described. Alternatively, you can specify one of the following to filter the results: the ARN of the load balancer, the names of one or more target groups, or the ARNs of one or more target groups. This call returns one page. Use describeTargetGroupsPages to read subsequent pages. */
export const makeDescribeTargetGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeTargetGroupsOperation(),
    ),
  );

/** Describes the health of the specified targets or all of your targets. */
export const makeDescribeTargetHealth = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeTargetHealthOperation(),
    ),
  );

/** Describes all resources associated with the specified trust store. This call returns one page. Use describeTrustStoreAssociationsPages to read subsequent pages. */
export const makeDescribeTrustStoreAssociations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeTrustStoreAssociationsOperation(),
    ),
  );

/** Describes the revocation files in use by the specified trust store or revocation files. This call returns one page. Use describeTrustStoreRevocationsPages to read subsequent pages. */
export const makeDescribeTrustStoreRevocations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeTrustStoreRevocationsOperation(),
    ),
  );

/** Describes all trust stores for the specified account. This call returns one page. Use describeTrustStoresPages to read subsequent pages. */
export const makeDescribeTrustStores = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      describeTrustStoresOperation(),
    ),
  );

/** Retrieves the resource policy for a specified resource. */
export const makeGetResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      getResourcePolicyOperation(),
    ),
  );

/** Retrieves the ca certificate bundle. */
export const makeGetTrustStoreCaCertificatesBundle = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      getTrustStoreCaCertificatesBundleOperation(),
    ),
  );

/** Retrieves the specified revocation file. */
export const makeGetTrustStoreRevocationContent = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      getTrustStoreRevocationContentOperation(),
    ),
  );

/** Modifies the capacity reservation of the specified load balancer. */
export const makeModifyCapacityReservation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      modifyCapacityReservationOperation(),
    ),
  );

/** [Application Load Balancers] Modify the IP pool associated to a load balancer. */
export const makeModifyIpPools = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(modifyIpPoolsOperation()),
  );

/** Replaces the specified properties of the specified listener. Any properties that you do not specify remain unchanged. */
export const makeModifyListener = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(modifyListenerOperation()),
  );

/** Modifies the specified attributes of the specified listener. */
export const makeModifyListenerAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      modifyListenerAttributesOperation(),
    ),
  );

/** Modifies the specified attributes of the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. */
export const makeModifyLoadBalancerAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      modifyLoadBalancerAttributesOperation(),
    ),
  );

/** Replaces the specified properties of the specified rule. Any properties that you do not specify are unchanged. */
export const makeModifyRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(modifyRuleOperation()),
  );

/** Modifies the health checks used when evaluating the health state of the targets in the specified target group. */
export const makeModifyTargetGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      modifyTargetGroupOperation(),
    ),
  );

/** Modifies the specified attributes of the specified target group. */
export const makeModifyTargetGroupAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      modifyTargetGroupAttributesOperation(),
    ),
  );

/** Update the ca certificate bundle for the specified trust store. */
export const makeModifyTrustStore = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      modifyTrustStoreOperation(),
    ),
  );

/** Registers the specified targets with the specified target group. */
export const makeRegisterTargets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      registerTargetsOperation(),
    ),
  );

/** Removes the specified certificate from the certificate list for the specified HTTPS or TLS listener. */
export const makeRemoveListenerCertificates = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      removeListenerCertificatesOperation(),
    ),
  );

/** Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules. */
export const makeRemoveTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(removeTagsOperation()),
  );

/** Removes the specified revocation file from the specified trust store. */
export const makeRemoveTrustStoreRevocations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      removeTrustStoreRevocationsOperation(),
    ),
  );

/** Sets the type of IP addresses used by the subnets of the specified load balancer. */
export const makeSetIpAddressType = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      setIpAddressTypeOperation(),
    ),
  );

/** Sets the priorities of the specified rules. */
export const makeSetRulePriorities = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      setRulePrioritiesOperation(),
    ),
  );

/** Associates the specified security groups with the specified Application Load Balancer or Network Load Balancer. The specified security groups override the previously associated security groups. */
export const makeSetSecurityGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(
      setSecurityGroupsOperation(),
    ),
  );

/** Enables the Availability Zones for the specified public subnets for the specified Application Load Balancer, Network Load Balancer or Gateway Load Balancer. The specified subnets replace the previously enabled subnets. */
export const makeSetSubnets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingV2Service)(setSubnetsOperation()),
  );

/** The makeElasticLoadBalancingV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeElasticLoadBalancingV2Client = /* @__PURE__ */ FxEffect.map(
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
      /** Adds the specified tags to the specified Elastic Load Balancing resource. You can tag your Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, trust stores, listeners, and rules. */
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
      /** Deletes the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. Deleting a load balancer also deletes its listeners. */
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
      /** Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules. */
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

import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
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

const elasticLoadBalancingV2Errors = {
  CertificateNotFoundException: {
    name: "CertificateNotFoundException",
    code: "CertificateNotFound",
    retryable: null,
    schema: Schemas.CertificateNotFoundException,
  },
  ListenerNotFoundException: {
    name: "ListenerNotFoundException",
    code: "ListenerNotFound",
    retryable: null,
    schema: Schemas.ListenerNotFoundException,
  },
  TooManyCertificatesException: {
    name: "TooManyCertificatesException",
    code: "TooManyCertificates",
    retryable: null,
    schema: Schemas.TooManyCertificatesException,
  },
  DuplicateTagKeysException: {
    name: "DuplicateTagKeysException",
    code: "DuplicateTagKeys",
    retryable: null,
    schema: Schemas.DuplicateTagKeysException,
  },
  LoadBalancerNotFoundException: {
    name: "LoadBalancerNotFoundException",
    code: "LoadBalancerNotFound",
    retryable: null,
    schema: Schemas.LoadBalancerNotFoundException,
  },
  RuleNotFoundException: {
    name: "RuleNotFoundException",
    code: "RuleNotFound",
    retryable: null,
    schema: Schemas.RuleNotFoundException,
  },
  TargetGroupNotFoundException: {
    name: "TargetGroupNotFoundException",
    code: "TargetGroupNotFound",
    retryable: null,
    schema: Schemas.TargetGroupNotFoundException,
  },
  TooManyTagsException: {
    name: "TooManyTagsException",
    code: "TooManyTags",
    retryable: null,
    schema: Schemas.TooManyTagsException,
  },
  TrustStoreNotFoundException: {
    name: "TrustStoreNotFoundException",
    code: "TrustStoreNotFound",
    retryable: null,
    schema: Schemas.TrustStoreNotFoundException,
  },
  InvalidRevocationContentException: {
    name: "InvalidRevocationContentException",
    code: "InvalidRevocationContent",
    retryable: null,
    schema: Schemas.InvalidRevocationContentException,
  },
  RevocationContentNotFoundException: {
    name: "RevocationContentNotFoundException",
    code: "RevocationContentNotFound",
    retryable: null,
    schema: Schemas.RevocationContentNotFoundException,
  },
  TooManyTrustStoreRevocationEntriesException: {
    name: "TooManyTrustStoreRevocationEntriesException",
    code: "TooManyTrustStoreRevocationEntries",
    retryable: null,
    schema: Schemas.TooManyTrustStoreRevocationEntriesException,
  },
  ALPNPolicyNotSupportedException: {
    name: "ALPNPolicyNotSupportedException",
    code: "ALPNPolicyNotFound",
    retryable: null,
    schema: Schemas.ALPNPolicyNotSupportedException,
  },
  DuplicateListenerException: {
    name: "DuplicateListenerException",
    code: "DuplicateListener",
    retryable: null,
    schema: Schemas.DuplicateListenerException,
  },
  IncompatibleProtocolsException: {
    name: "IncompatibleProtocolsException",
    code: "IncompatibleProtocols",
    retryable: null,
    schema: Schemas.IncompatibleProtocolsException,
  },
  InvalidConfigurationRequestException: {
    name: "InvalidConfigurationRequestException",
    code: "InvalidConfigurationRequest",
    retryable: null,
    schema: Schemas.InvalidConfigurationRequestException,
  },
  InvalidLoadBalancerActionException: {
    name: "InvalidLoadBalancerActionException",
    code: "InvalidLoadBalancerAction",
    retryable: null,
    schema: Schemas.InvalidLoadBalancerActionException,
  },
  SSLPolicyNotFoundException: {
    name: "SSLPolicyNotFoundException",
    code: "SSLPolicyNotFound",
    retryable: null,
    schema: Schemas.SSLPolicyNotFoundException,
  },
  TargetGroupAssociationLimitException: {
    name: "TargetGroupAssociationLimitException",
    code: "TargetGroupAssociationLimit",
    retryable: null,
    schema: Schemas.TargetGroupAssociationLimitException,
  },
  TooManyActionsException: {
    name: "TooManyActionsException",
    code: "TooManyActions",
    retryable: null,
    schema: Schemas.TooManyActionsException,
  },
  TooManyListenersException: {
    name: "TooManyListenersException",
    code: "TooManyListeners",
    retryable: null,
    schema: Schemas.TooManyListenersException,
  },
  TooManyRegistrationsForTargetIdException: {
    name: "TooManyRegistrationsForTargetIdException",
    code: "TooManyRegistrationsForTargetId",
    retryable: null,
    schema: Schemas.TooManyRegistrationsForTargetIdException,
  },
  TooManyTargetsException: {
    name: "TooManyTargetsException",
    code: "TooManyTargets",
    retryable: null,
    schema: Schemas.TooManyTargetsException,
  },
  TooManyUniqueTargetGroupsPerLoadBalancerException: {
    name: "TooManyUniqueTargetGroupsPerLoadBalancerException",
    code: "TooManyUniqueTargetGroupsPerLoadBalancer",
    retryable: null,
    schema: Schemas.TooManyUniqueTargetGroupsPerLoadBalancerException,
  },
  TrustStoreNotReadyException: {
    name: "TrustStoreNotReadyException",
    code: "TrustStoreNotReady",
    retryable: null,
    schema: Schemas.TrustStoreNotReadyException,
  },
  UnsupportedProtocolException: {
    name: "UnsupportedProtocolException",
    code: "UnsupportedProtocol",
    retryable: null,
    schema: Schemas.UnsupportedProtocolException,
  },
  AllocationIdNotFoundException: {
    name: "AllocationIdNotFoundException",
    code: "AllocationIdNotFound",
    retryable: null,
    schema: Schemas.AllocationIdNotFoundException,
  },
  AvailabilityZoneNotSupportedException: {
    name: "AvailabilityZoneNotSupportedException",
    code: "AvailabilityZoneNotSupported",
    retryable: null,
    schema: Schemas.AvailabilityZoneNotSupportedException,
  },
  DuplicateLoadBalancerNameException: {
    name: "DuplicateLoadBalancerNameException",
    code: "DuplicateLoadBalancerName",
    retryable: null,
    schema: Schemas.DuplicateLoadBalancerNameException,
  },
  InvalidSchemeException: {
    name: "InvalidSchemeException",
    code: "InvalidScheme",
    retryable: null,
    schema: Schemas.InvalidSchemeException,
  },
  InvalidSecurityGroupException: {
    name: "InvalidSecurityGroupException",
    code: "InvalidSecurityGroup",
    retryable: null,
    schema: Schemas.InvalidSecurityGroupException,
  },
  InvalidSubnetException: {
    name: "InvalidSubnetException",
    code: "InvalidSubnet",
    retryable: null,
    schema: Schemas.InvalidSubnetException,
  },
  OperationNotPermittedException: {
    name: "OperationNotPermittedException",
    code: "OperationNotPermitted",
    retryable: null,
    schema: Schemas.OperationNotPermittedException,
  },
  ResourceInUseException: {
    name: "ResourceInUseException",
    code: "ResourceInUse",
    retryable: null,
    schema: Schemas.ResourceInUseException,
  },
  SubnetNotFoundException: {
    name: "SubnetNotFoundException",
    code: "SubnetNotFound",
    retryable: null,
    schema: Schemas.SubnetNotFoundException,
  },
  TooManyLoadBalancersException: {
    name: "TooManyLoadBalancersException",
    code: "TooManyLoadBalancers",
    retryable: null,
    schema: Schemas.TooManyLoadBalancersException,
  },
  PriorityInUseException: {
    name: "PriorityInUseException",
    code: "PriorityInUse",
    retryable: null,
    schema: Schemas.PriorityInUseException,
  },
  TooManyRulesException: {
    name: "TooManyRulesException",
    code: "TooManyRules",
    retryable: null,
    schema: Schemas.TooManyRulesException,
  },
  TooManyTargetGroupsException: {
    name: "TooManyTargetGroupsException",
    code: "TooManyTargetGroups",
    retryable: null,
    schema: Schemas.TooManyTargetGroupsException,
  },
  DuplicateTargetGroupNameException: {
    name: "DuplicateTargetGroupNameException",
    code: "DuplicateTargetGroupName",
    retryable: null,
    schema: Schemas.DuplicateTargetGroupNameException,
  },
  CaCertificatesBundleNotFoundException: {
    name: "CaCertificatesBundleNotFoundException",
    code: "CaCertificatesBundleNotFound",
    retryable: null,
    schema: Schemas.CaCertificatesBundleNotFoundException,
  },
  DuplicateTrustStoreNameException: {
    name: "DuplicateTrustStoreNameException",
    code: "DuplicateTrustStoreName",
    retryable: null,
    schema: Schemas.DuplicateTrustStoreNameException,
  },
  InvalidCaCertificatesBundleException: {
    name: "InvalidCaCertificatesBundleException",
    code: "InvalidCaCertificatesBundle",
    retryable: null,
    schema: Schemas.InvalidCaCertificatesBundleException,
  },
  TooManyTrustStoresException: {
    name: "TooManyTrustStoresException",
    code: "TooManyTrustStores",
    retryable: null,
    schema: Schemas.TooManyTrustStoresException,
  },
  DeleteAssociationSameAccountException: {
    name: "DeleteAssociationSameAccountException",
    code: "DeleteAssociationSameAccount",
    retryable: null,
    schema: Schemas.DeleteAssociationSameAccountException,
  },
  TrustStoreAssociationNotFoundException: {
    name: "TrustStoreAssociationNotFoundException",
    code: "AssociationNotFound",
    retryable: null,
    schema: Schemas.TrustStoreAssociationNotFoundException,
  },
  TrustStoreInUseException: {
    name: "TrustStoreInUseException",
    code: "TrustStoreInUse",
    retryable: null,
    schema: Schemas.TrustStoreInUseException,
  },
  InvalidTargetException: {
    name: "InvalidTargetException",
    code: "InvalidTarget",
    retryable: null,
    schema: Schemas.InvalidTargetException,
  },
  HealthUnavailableException: {
    name: "HealthUnavailableException",
    code: "HealthUnavailable",
    retryable: null,
    schema: Schemas.HealthUnavailableException,
  },
  RevocationIdNotFoundException: {
    name: "RevocationIdNotFoundException",
    code: "RevocationIdNotFound",
    retryable: null,
    schema: Schemas.RevocationIdNotFoundException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    code: "ResourceNotFound",
    retryable: null,
    schema: Schemas.ResourceNotFoundException,
  },
  CapacityDecreaseRequestsLimitExceededException: {
    name: "CapacityDecreaseRequestsLimitExceededException",
    code: "CapacityDecreaseRequestLimitExceeded",
    retryable: null,
    schema: Schemas.CapacityDecreaseRequestsLimitExceededException,
  },
  CapacityReservationPendingException: {
    name: "CapacityReservationPendingException",
    code: "CapacityReservationPending",
    retryable: null,
    schema: Schemas.CapacityReservationPendingException,
  },
  CapacityUnitsLimitExceededException: {
    name: "CapacityUnitsLimitExceededException",
    code: "CapacityUnitsLimitExceeded",
    retryable: null,
    schema: Schemas.CapacityUnitsLimitExceededException,
  },
  InsufficientCapacityException: {
    name: "InsufficientCapacityException",
    code: "InsufficientCapacity",
    retryable: null,
    schema: Schemas.InsufficientCapacityException,
  },
  PriorRequestNotCompleteException: {
    name: "PriorRequestNotCompleteException",
    code: "PriorRequestNotComplete",
    retryable: null,
    schema: Schemas.PriorRequestNotCompleteException,
  },
};

/** The makeElasticLoadBalancingV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeElasticLoadBalancingV2Client = Fx.Effect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(elasticLoadBalancingV2Service);
    const bindOperationPages = aws.bindOperationPages(
      elasticLoadBalancingV2Service,
    );
    const queryOperation = aws.queryCodec.operation(
      elasticLoadBalancingV2Service.version,
    );
    const addListenerCertificatesOperation = queryOperation({
      name: "AddListenerCertificates",
      input: Schemas.AddListenerCertificatesInput,
      output: Schemas.AddListenerCertificatesOutput,
      errors: [
        elasticLoadBalancingV2Errors.CertificateNotFoundException,
        elasticLoadBalancingV2Errors.ListenerNotFoundException,
        elasticLoadBalancingV2Errors.TooManyCertificatesException,
      ],
    } as const);
    const addTagsOperation = queryOperation({
      name: "AddTags",
      input: Schemas.AddTagsInput,
      output: Schemas.AddTagsOutput,
      errors: [
        elasticLoadBalancingV2Errors.DuplicateTagKeysException,
        elasticLoadBalancingV2Errors.ListenerNotFoundException,
        elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
        elasticLoadBalancingV2Errors.RuleNotFoundException,
        elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
        elasticLoadBalancingV2Errors.TooManyTagsException,
        elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
      ],
    } as const);
    const addTrustStoreRevocationsOperation = queryOperation({
      name: "AddTrustStoreRevocations",
      input: Schemas.AddTrustStoreRevocationsInput,
      output: Schemas.AddTrustStoreRevocationsOutput,
      errors: [
        elasticLoadBalancingV2Errors.InvalidRevocationContentException,
        elasticLoadBalancingV2Errors.RevocationContentNotFoundException,
        elasticLoadBalancingV2Errors.TooManyTrustStoreRevocationEntriesException,
        elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
      ],
    } as const);
    const createListenerOperation = queryOperation({
      name: "CreateListener",
      input: Schemas.CreateListenerInput,
      output: Schemas.CreateListenerOutput,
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
    } as const);
    const createLoadBalancerOperation = queryOperation({
      name: "CreateLoadBalancer",
      input: Schemas.CreateLoadBalancerInput,
      output: Schemas.CreateLoadBalancerOutput,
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
    } as const);
    const createRuleOperation = queryOperation({
      name: "CreateRule",
      input: Schemas.CreateRuleInput,
      output: Schemas.CreateRuleOutput,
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
    } as const);
    const createTargetGroupOperation = queryOperation({
      name: "CreateTargetGroup",
      input: Schemas.CreateTargetGroupInput,
      output: Schemas.CreateTargetGroupOutput,
      errors: [
        elasticLoadBalancingV2Errors.DuplicateTargetGroupNameException,
        elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
        elasticLoadBalancingV2Errors.TooManyTagsException,
        elasticLoadBalancingV2Errors.TooManyTargetGroupsException,
      ],
    } as const);
    const createTrustStoreOperation = queryOperation({
      name: "CreateTrustStore",
      input: Schemas.CreateTrustStoreInput,
      output: Schemas.CreateTrustStoreOutput,
      errors: [
        elasticLoadBalancingV2Errors.CaCertificatesBundleNotFoundException,
        elasticLoadBalancingV2Errors.DuplicateTagKeysException,
        elasticLoadBalancingV2Errors.DuplicateTrustStoreNameException,
        elasticLoadBalancingV2Errors.InvalidCaCertificatesBundleException,
        elasticLoadBalancingV2Errors.TooManyTagsException,
        elasticLoadBalancingV2Errors.TooManyTrustStoresException,
      ],
    } as const);
    const deleteListenerOperation = queryOperation({
      name: "DeleteListener",
      input: Schemas.DeleteListenerInput,
      output: Schemas.DeleteListenerOutput,
      errors: [
        elasticLoadBalancingV2Errors.ListenerNotFoundException,
        elasticLoadBalancingV2Errors.ResourceInUseException,
      ],
    } as const);
    const deleteLoadBalancerOperation = queryOperation({
      name: "DeleteLoadBalancer",
      input: Schemas.DeleteLoadBalancerInput,
      output: Schemas.DeleteLoadBalancerOutput,
      errors: [
        elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
        elasticLoadBalancingV2Errors.OperationNotPermittedException,
        elasticLoadBalancingV2Errors.ResourceInUseException,
      ],
    } as const);
    const deleteRuleOperation = queryOperation({
      name: "DeleteRule",
      input: Schemas.DeleteRuleInput,
      output: Schemas.DeleteRuleOutput,
      errors: [
        elasticLoadBalancingV2Errors.OperationNotPermittedException,
        elasticLoadBalancingV2Errors.RuleNotFoundException,
      ],
    } as const);
    const deleteSharedTrustStoreAssociationOperation = queryOperation({
      name: "DeleteSharedTrustStoreAssociation",
      input: Schemas.DeleteSharedTrustStoreAssociationInput,
      output: Schemas.DeleteSharedTrustStoreAssociationOutput,
      errors: [
        elasticLoadBalancingV2Errors.DeleteAssociationSameAccountException,
        elasticLoadBalancingV2Errors.TrustStoreAssociationNotFoundException,
        elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
      ],
    } as const);
    const deleteTargetGroupOperation = queryOperation({
      name: "DeleteTargetGroup",
      input: Schemas.DeleteTargetGroupInput,
      output: Schemas.DeleteTargetGroupOutput,
      errors: [elasticLoadBalancingV2Errors.ResourceInUseException],
    } as const);
    const deleteTrustStoreOperation = queryOperation({
      name: "DeleteTrustStore",
      input: Schemas.DeleteTrustStoreInput,
      output: Schemas.DeleteTrustStoreOutput,
      errors: [
        elasticLoadBalancingV2Errors.TrustStoreInUseException,
        elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
      ],
    } as const);
    const deregisterTargetsOperation = queryOperation({
      name: "DeregisterTargets",
      input: Schemas.DeregisterTargetsInput,
      output: Schemas.DeregisterTargetsOutput,
      errors: [
        elasticLoadBalancingV2Errors.InvalidTargetException,
        elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
      ],
    } as const);
    const describeAccountLimitsOperation = queryOperation({
      name: "DescribeAccountLimits",
      pagination: {
        inputToken: "Marker",
        outputToken: "NextMarker",
      },
      input: Schemas.DescribeAccountLimitsInput,
      output: Schemas.DescribeAccountLimitsOutput,
      errors: [],
    } as const);
    const describeCapacityReservationOperation = queryOperation({
      name: "DescribeCapacityReservation",
      input: Schemas.DescribeCapacityReservationInput,
      output: Schemas.DescribeCapacityReservationOutput,
      errors: [elasticLoadBalancingV2Errors.LoadBalancerNotFoundException],
    } as const);
    const describeListenerAttributesOperation = queryOperation({
      name: "DescribeListenerAttributes",
      input: Schemas.DescribeListenerAttributesInput,
      output: Schemas.DescribeListenerAttributesOutput,
      errors: [elasticLoadBalancingV2Errors.ListenerNotFoundException],
    } as const);
    const describeListenerCertificatesOperation = queryOperation({
      name: "DescribeListenerCertificates",
      pagination: {
        inputToken: "Marker",
        outputToken: "NextMarker",
      },
      input: Schemas.DescribeListenerCertificatesInput,
      output: Schemas.DescribeListenerCertificatesOutput,
      errors: [elasticLoadBalancingV2Errors.ListenerNotFoundException],
    } as const);
    const describeListenersOperation = queryOperation({
      name: "DescribeListeners",
      pagination: {
        inputToken: "Marker",
        outputToken: "NextMarker",
      },
      input: Schemas.DescribeListenersInput,
      output: Schemas.DescribeListenersOutput,
      errors: [
        elasticLoadBalancingV2Errors.ListenerNotFoundException,
        elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
        elasticLoadBalancingV2Errors.UnsupportedProtocolException,
      ],
    } as const);
    const describeLoadBalancerAttributesOperation = queryOperation({
      name: "DescribeLoadBalancerAttributes",
      input: Schemas.DescribeLoadBalancerAttributesInput,
      output: Schemas.DescribeLoadBalancerAttributesOutput,
      errors: [elasticLoadBalancingV2Errors.LoadBalancerNotFoundException],
    } as const);
    const describeLoadBalancersOperation = queryOperation({
      name: "DescribeLoadBalancers",
      pagination: {
        inputToken: "Marker",
        outputToken: "NextMarker",
      },
      input: Schemas.DescribeLoadBalancersInput,
      output: Schemas.DescribeLoadBalancersOutput,
      errors: [elasticLoadBalancingV2Errors.LoadBalancerNotFoundException],
    } as const);
    const describeRulesOperation = queryOperation({
      name: "DescribeRules",
      pagination: {
        inputToken: "Marker",
        outputToken: "NextMarker",
      },
      input: Schemas.DescribeRulesInput,
      output: Schemas.DescribeRulesOutput,
      errors: [
        elasticLoadBalancingV2Errors.ListenerNotFoundException,
        elasticLoadBalancingV2Errors.RuleNotFoundException,
        elasticLoadBalancingV2Errors.UnsupportedProtocolException,
      ],
    } as const);
    const describeSSLPoliciesOperation = queryOperation({
      name: "DescribeSSLPolicies",
      input: Schemas.DescribeSSLPoliciesInput,
      output: Schemas.DescribeSSLPoliciesOutput,
      errors: [elasticLoadBalancingV2Errors.SSLPolicyNotFoundException],
    } as const);
    const describeTagsOperation = queryOperation({
      name: "DescribeTags",
      input: Schemas.DescribeTagsInput,
      output: Schemas.DescribeTagsOutput,
      errors: [
        elasticLoadBalancingV2Errors.ListenerNotFoundException,
        elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
        elasticLoadBalancingV2Errors.RuleNotFoundException,
        elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
        elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
      ],
    } as const);
    const describeTargetGroupAttributesOperation = queryOperation({
      name: "DescribeTargetGroupAttributes",
      input: Schemas.DescribeTargetGroupAttributesInput,
      output: Schemas.DescribeTargetGroupAttributesOutput,
      errors: [elasticLoadBalancingV2Errors.TargetGroupNotFoundException],
    } as const);
    const describeTargetGroupsOperation = queryOperation({
      name: "DescribeTargetGroups",
      pagination: {
        inputToken: "Marker",
        outputToken: "NextMarker",
      },
      input: Schemas.DescribeTargetGroupsInput,
      output: Schemas.DescribeTargetGroupsOutput,
      errors: [
        elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
        elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
      ],
    } as const);
    const describeTargetHealthOperation = queryOperation({
      name: "DescribeTargetHealth",
      input: Schemas.DescribeTargetHealthInput,
      output: Schemas.DescribeTargetHealthOutput,
      errors: [
        elasticLoadBalancingV2Errors.HealthUnavailableException,
        elasticLoadBalancingV2Errors.InvalidTargetException,
        elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
      ],
    } as const);
    const describeTrustStoreAssociationsOperation = queryOperation({
      name: "DescribeTrustStoreAssociations",
      pagination: {
        inputToken: "Marker",
        outputToken: "NextMarker",
      },
      input: Schemas.DescribeTrustStoreAssociationsInput,
      output: Schemas.DescribeTrustStoreAssociationsOutput,
      errors: [elasticLoadBalancingV2Errors.TrustStoreNotFoundException],
    } as const);
    const describeTrustStoreRevocationsOperation = queryOperation({
      name: "DescribeTrustStoreRevocations",
      pagination: {
        inputToken: "Marker",
        outputToken: "NextMarker",
      },
      input: Schemas.DescribeTrustStoreRevocationsInput,
      output: Schemas.DescribeTrustStoreRevocationsOutput,
      errors: [
        elasticLoadBalancingV2Errors.RevocationIdNotFoundException,
        elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
      ],
    } as const);
    const describeTrustStoresOperation = queryOperation({
      name: "DescribeTrustStores",
      pagination: {
        inputToken: "Marker",
        outputToken: "NextMarker",
      },
      input: Schemas.DescribeTrustStoresInput,
      output: Schemas.DescribeTrustStoresOutput,
      errors: [elasticLoadBalancingV2Errors.TrustStoreNotFoundException],
    } as const);
    const getResourcePolicyOperation = queryOperation({
      name: "GetResourcePolicy",
      input: Schemas.GetResourcePolicyInput,
      output: Schemas.GetResourcePolicyOutput,
      errors: [elasticLoadBalancingV2Errors.ResourceNotFoundException],
    } as const);
    const getTrustStoreCaCertificatesBundleOperation = queryOperation({
      name: "GetTrustStoreCaCertificatesBundle",
      input: Schemas.GetTrustStoreCaCertificatesBundleInput,
      output: Schemas.GetTrustStoreCaCertificatesBundleOutput,
      errors: [elasticLoadBalancingV2Errors.TrustStoreNotFoundException],
    } as const);
    const getTrustStoreRevocationContentOperation = queryOperation({
      name: "GetTrustStoreRevocationContent",
      input: Schemas.GetTrustStoreRevocationContentInput,
      output: Schemas.GetTrustStoreRevocationContentOutput,
      errors: [
        elasticLoadBalancingV2Errors.RevocationIdNotFoundException,
        elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
      ],
    } as const);
    const modifyCapacityReservationOperation = queryOperation({
      name: "ModifyCapacityReservation",
      input: Schemas.ModifyCapacityReservationInput,
      output: Schemas.ModifyCapacityReservationOutput,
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
    } as const);
    const modifyIpPoolsOperation = queryOperation({
      name: "ModifyIpPools",
      input: Schemas.ModifyIpPoolsInput,
      output: Schemas.ModifyIpPoolsOutput,
      errors: [elasticLoadBalancingV2Errors.LoadBalancerNotFoundException],
    } as const);
    const modifyListenerOperation = queryOperation({
      name: "ModifyListener",
      input: Schemas.ModifyListenerInput,
      output: Schemas.ModifyListenerOutput,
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
    } as const);
    const modifyListenerAttributesOperation = queryOperation({
      name: "ModifyListenerAttributes",
      input: Schemas.ModifyListenerAttributesInput,
      output: Schemas.ModifyListenerAttributesOutput,
      errors: [
        elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
        elasticLoadBalancingV2Errors.ListenerNotFoundException,
      ],
    } as const);
    const modifyLoadBalancerAttributesOperation = queryOperation({
      name: "ModifyLoadBalancerAttributes",
      input: Schemas.ModifyLoadBalancerAttributesInput,
      output: Schemas.ModifyLoadBalancerAttributesOutput,
      errors: [
        elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
        elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
      ],
    } as const);
    const modifyRuleOperation = queryOperation({
      name: "ModifyRule",
      input: Schemas.ModifyRuleInput,
      output: Schemas.ModifyRuleOutput,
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
    } as const);
    const modifyTargetGroupOperation = queryOperation({
      name: "ModifyTargetGroup",
      input: Schemas.ModifyTargetGroupInput,
      output: Schemas.ModifyTargetGroupOutput,
      errors: [
        elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
        elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
      ],
    } as const);
    const modifyTargetGroupAttributesOperation = queryOperation({
      name: "ModifyTargetGroupAttributes",
      input: Schemas.ModifyTargetGroupAttributesInput,
      output: Schemas.ModifyTargetGroupAttributesOutput,
      errors: [
        elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
        elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
      ],
    } as const);
    const modifyTrustStoreOperation = queryOperation({
      name: "ModifyTrustStore",
      input: Schemas.ModifyTrustStoreInput,
      output: Schemas.ModifyTrustStoreOutput,
      errors: [
        elasticLoadBalancingV2Errors.CaCertificatesBundleNotFoundException,
        elasticLoadBalancingV2Errors.InvalidCaCertificatesBundleException,
        elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
      ],
    } as const);
    const registerTargetsOperation = queryOperation({
      name: "RegisterTargets",
      input: Schemas.RegisterTargetsInput,
      output: Schemas.RegisterTargetsOutput,
      errors: [
        elasticLoadBalancingV2Errors.InvalidTargetException,
        elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
        elasticLoadBalancingV2Errors.TooManyRegistrationsForTargetIdException,
        elasticLoadBalancingV2Errors.TooManyTargetsException,
      ],
    } as const);
    const removeListenerCertificatesOperation = queryOperation({
      name: "RemoveListenerCertificates",
      input: Schemas.RemoveListenerCertificatesInput,
      output: Schemas.RemoveListenerCertificatesOutput,
      errors: [
        elasticLoadBalancingV2Errors.ListenerNotFoundException,
        elasticLoadBalancingV2Errors.OperationNotPermittedException,
      ],
    } as const);
    const removeTagsOperation = queryOperation({
      name: "RemoveTags",
      input: Schemas.RemoveTagsInput,
      output: Schemas.RemoveTagsOutput,
      errors: [
        elasticLoadBalancingV2Errors.ListenerNotFoundException,
        elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
        elasticLoadBalancingV2Errors.RuleNotFoundException,
        elasticLoadBalancingV2Errors.TargetGroupNotFoundException,
        elasticLoadBalancingV2Errors.TooManyTagsException,
        elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
      ],
    } as const);
    const removeTrustStoreRevocationsOperation = queryOperation({
      name: "RemoveTrustStoreRevocations",
      input: Schemas.RemoveTrustStoreRevocationsInput,
      output: Schemas.RemoveTrustStoreRevocationsOutput,
      errors: [
        elasticLoadBalancingV2Errors.RevocationIdNotFoundException,
        elasticLoadBalancingV2Errors.TrustStoreNotFoundException,
      ],
    } as const);
    const setIpAddressTypeOperation = queryOperation({
      name: "SetIpAddressType",
      input: Schemas.SetIpAddressTypeInput,
      output: Schemas.SetIpAddressTypeOutput,
      errors: [
        elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
        elasticLoadBalancingV2Errors.InvalidSubnetException,
        elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
      ],
    } as const);
    const setRulePrioritiesOperation = queryOperation({
      name: "SetRulePriorities",
      input: Schemas.SetRulePrioritiesInput,
      output: Schemas.SetRulePrioritiesOutput,
      errors: [
        elasticLoadBalancingV2Errors.OperationNotPermittedException,
        elasticLoadBalancingV2Errors.PriorityInUseException,
        elasticLoadBalancingV2Errors.RuleNotFoundException,
      ],
    } as const);
    const setSecurityGroupsOperation = queryOperation({
      name: "SetSecurityGroups",
      input: Schemas.SetSecurityGroupsInput,
      output: Schemas.SetSecurityGroupsOutput,
      errors: [
        elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
        elasticLoadBalancingV2Errors.InvalidSecurityGroupException,
        elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
      ],
    } as const);
    const setSubnetsOperation = queryOperation({
      name: "SetSubnets",
      input: Schemas.SetSubnetsInput,
      output: Schemas.SetSubnetsOutput,
      errors: [
        elasticLoadBalancingV2Errors.AllocationIdNotFoundException,
        elasticLoadBalancingV2Errors.AvailabilityZoneNotSupportedException,
        elasticLoadBalancingV2Errors.CapacityReservationPendingException,
        elasticLoadBalancingV2Errors.InvalidConfigurationRequestException,
        elasticLoadBalancingV2Errors.InvalidSubnetException,
        elasticLoadBalancingV2Errors.LoadBalancerNotFoundException,
        elasticLoadBalancingV2Errors.SubnetNotFoundException,
      ],
    } as const);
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

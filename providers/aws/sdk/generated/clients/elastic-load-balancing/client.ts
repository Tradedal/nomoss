import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import {
  awsQueryClient as AwsClient,
  awsQueryOperationClient as AwsOperationClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { map as FxEffect_map } from "effect/Effect";
import {
  AccessPointNotFoundException as Schemas_AccessPointNotFoundException,
  AddAvailabilityZonesInput as Schemas_AddAvailabilityZonesInput,
  AddAvailabilityZonesOutput as Schemas_AddAvailabilityZonesOutput,
  AddTagsInput as Schemas_AddTagsInput,
  AddTagsOutput as Schemas_AddTagsOutput,
  ApplySecurityGroupsToLoadBalancerInput as Schemas_ApplySecurityGroupsToLoadBalancerInput,
  ApplySecurityGroupsToLoadBalancerOutput as Schemas_ApplySecurityGroupsToLoadBalancerOutput,
  AttachLoadBalancerToSubnetsInput as Schemas_AttachLoadBalancerToSubnetsInput,
  AttachLoadBalancerToSubnetsOutput as Schemas_AttachLoadBalancerToSubnetsOutput,
  CertificateNotFoundException as Schemas_CertificateNotFoundException,
  ConfigureHealthCheckInput as Schemas_ConfigureHealthCheckInput,
  ConfigureHealthCheckOutput as Schemas_ConfigureHealthCheckOutput,
  CreateAccessPointInput as Schemas_CreateAccessPointInput,
  CreateAccessPointOutput as Schemas_CreateAccessPointOutput,
  CreateAppCookieStickinessPolicyInput as Schemas_CreateAppCookieStickinessPolicyInput,
  CreateAppCookieStickinessPolicyOutput as Schemas_CreateAppCookieStickinessPolicyOutput,
  CreateLBCookieStickinessPolicyInput as Schemas_CreateLBCookieStickinessPolicyInput,
  CreateLBCookieStickinessPolicyOutput as Schemas_CreateLBCookieStickinessPolicyOutput,
  CreateLoadBalancerListenerInput as Schemas_CreateLoadBalancerListenerInput,
  CreateLoadBalancerListenerOutput as Schemas_CreateLoadBalancerListenerOutput,
  CreateLoadBalancerPolicyInput as Schemas_CreateLoadBalancerPolicyInput,
  CreateLoadBalancerPolicyOutput as Schemas_CreateLoadBalancerPolicyOutput,
  DeleteAccessPointInput as Schemas_DeleteAccessPointInput,
  DeleteAccessPointOutput as Schemas_DeleteAccessPointOutput,
  DeleteLoadBalancerListenerInput as Schemas_DeleteLoadBalancerListenerInput,
  DeleteLoadBalancerListenerOutput as Schemas_DeleteLoadBalancerListenerOutput,
  DeleteLoadBalancerPolicyInput as Schemas_DeleteLoadBalancerPolicyInput,
  DeleteLoadBalancerPolicyOutput as Schemas_DeleteLoadBalancerPolicyOutput,
  DependencyThrottleException as Schemas_DependencyThrottleException,
  DeregisterEndPointsInput as Schemas_DeregisterEndPointsInput,
  DeregisterEndPointsOutput as Schemas_DeregisterEndPointsOutput,
  DescribeAccessPointsInput as Schemas_DescribeAccessPointsInput,
  DescribeAccessPointsOutput as Schemas_DescribeAccessPointsOutput,
  DescribeAccountLimitsInput as Schemas_DescribeAccountLimitsInput,
  DescribeAccountLimitsOutput as Schemas_DescribeAccountLimitsOutput,
  DescribeEndPointStateInput as Schemas_DescribeEndPointStateInput,
  DescribeEndPointStateOutput as Schemas_DescribeEndPointStateOutput,
  DescribeLoadBalancerAttributesInput as Schemas_DescribeLoadBalancerAttributesInput,
  DescribeLoadBalancerAttributesOutput as Schemas_DescribeLoadBalancerAttributesOutput,
  DescribeLoadBalancerPoliciesInput as Schemas_DescribeLoadBalancerPoliciesInput,
  DescribeLoadBalancerPoliciesOutput as Schemas_DescribeLoadBalancerPoliciesOutput,
  DescribeLoadBalancerPolicyTypesInput as Schemas_DescribeLoadBalancerPolicyTypesInput,
  DescribeLoadBalancerPolicyTypesOutput as Schemas_DescribeLoadBalancerPolicyTypesOutput,
  DescribeTagsInput as Schemas_DescribeTagsInput,
  DescribeTagsOutput as Schemas_DescribeTagsOutput,
  DetachLoadBalancerFromSubnetsInput as Schemas_DetachLoadBalancerFromSubnetsInput,
  DetachLoadBalancerFromSubnetsOutput as Schemas_DetachLoadBalancerFromSubnetsOutput,
  DuplicateAccessPointNameException as Schemas_DuplicateAccessPointNameException,
  DuplicateListenerException as Schemas_DuplicateListenerException,
  DuplicatePolicyNameException as Schemas_DuplicatePolicyNameException,
  DuplicateTagKeysException as Schemas_DuplicateTagKeysException,
  InvalidConfigurationRequestException as Schemas_InvalidConfigurationRequestException,
  InvalidEndPointException as Schemas_InvalidEndPointException,
  InvalidSchemeException as Schemas_InvalidSchemeException,
  InvalidSecurityGroupException as Schemas_InvalidSecurityGroupException,
  InvalidSubnetException as Schemas_InvalidSubnetException,
  ListenerNotFoundException as Schemas_ListenerNotFoundException,
  LoadBalancerAttributeNotFoundException as Schemas_LoadBalancerAttributeNotFoundException,
  ModifyLoadBalancerAttributesInput as Schemas_ModifyLoadBalancerAttributesInput,
  ModifyLoadBalancerAttributesOutput as Schemas_ModifyLoadBalancerAttributesOutput,
  OperationNotPermittedException as Schemas_OperationNotPermittedException,
  PolicyNotFoundException as Schemas_PolicyNotFoundException,
  PolicyTypeNotFoundException as Schemas_PolicyTypeNotFoundException,
  RegisterEndPointsInput as Schemas_RegisterEndPointsInput,
  RegisterEndPointsOutput as Schemas_RegisterEndPointsOutput,
  RemoveAvailabilityZonesInput as Schemas_RemoveAvailabilityZonesInput,
  RemoveAvailabilityZonesOutput as Schemas_RemoveAvailabilityZonesOutput,
  RemoveTagsInput as Schemas_RemoveTagsInput,
  RemoveTagsOutput as Schemas_RemoveTagsOutput,
  SetLoadBalancerListenerSSLCertificateInput as Schemas_SetLoadBalancerListenerSSLCertificateInput,
  SetLoadBalancerListenerSSLCertificateOutput as Schemas_SetLoadBalancerListenerSSLCertificateOutput,
  SetLoadBalancerPoliciesForBackendServerInput as Schemas_SetLoadBalancerPoliciesForBackendServerInput,
  SetLoadBalancerPoliciesForBackendServerOutput as Schemas_SetLoadBalancerPoliciesForBackendServerOutput,
  SetLoadBalancerPoliciesOfListenerInput as Schemas_SetLoadBalancerPoliciesOfListenerInput,
  SetLoadBalancerPoliciesOfListenerOutput as Schemas_SetLoadBalancerPoliciesOfListenerOutput,
  SubnetNotFoundException as Schemas_SubnetNotFoundException,
  TooManyAccessPointsException as Schemas_TooManyAccessPointsException,
  TooManyPoliciesException as Schemas_TooManyPoliciesException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UnsupportedProtocolException as Schemas_UnsupportedProtocolException,
} from "./schemas.js";

export const elasticLoadBalancingService: AwsServiceDefinition = {
  service: "com.amazonaws.elasticloadbalancing#ElasticLoadBalancing_v7",
  version: "2012-06-01",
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
  xmlNamespace: "http://elasticloadbalancing.amazonaws.com/doc/2012-06-01/",
};

const elasticLoadBalancingErrorAccessPointNotFoundException = {
  name: "AccessPointNotFoundException",
  code: "LoadBalancerNotFound",
  retryable: null,
  schema: Schemas_AccessPointNotFoundException,
};

const elasticLoadBalancingErrorDuplicateTagKeysException = {
  name: "DuplicateTagKeysException",
  code: "DuplicateTagKeys",
  retryable: null,
  schema: Schemas_DuplicateTagKeysException,
};

const elasticLoadBalancingErrorTooManyTagsException = {
  name: "TooManyTagsException",
  code: "TooManyTags",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const elasticLoadBalancingErrorInvalidConfigurationRequestException = {
  name: "InvalidConfigurationRequestException",
  code: "InvalidConfigurationRequest",
  retryable: null,
  schema: Schemas_InvalidConfigurationRequestException,
};

const elasticLoadBalancingErrorInvalidSecurityGroupException = {
  name: "InvalidSecurityGroupException",
  code: "InvalidSecurityGroup",
  retryable: null,
  schema: Schemas_InvalidSecurityGroupException,
};

const elasticLoadBalancingErrorInvalidSubnetException = {
  name: "InvalidSubnetException",
  code: "InvalidSubnet",
  retryable: null,
  schema: Schemas_InvalidSubnetException,
};

const elasticLoadBalancingErrorSubnetNotFoundException = {
  name: "SubnetNotFoundException",
  code: "SubnetNotFound",
  retryable: null,
  schema: Schemas_SubnetNotFoundException,
};

const elasticLoadBalancingErrorDuplicatePolicyNameException = {
  name: "DuplicatePolicyNameException",
  code: "DuplicatePolicyName",
  retryable: null,
  schema: Schemas_DuplicatePolicyNameException,
};

const elasticLoadBalancingErrorTooManyPoliciesException = {
  name: "TooManyPoliciesException",
  code: "TooManyPolicies",
  retryable: null,
  schema: Schemas_TooManyPoliciesException,
};

const elasticLoadBalancingErrorCertificateNotFoundException = {
  name: "CertificateNotFoundException",
  code: "CertificateNotFound",
  retryable: null,
  schema: Schemas_CertificateNotFoundException,
};

const elasticLoadBalancingErrorDuplicateAccessPointNameException = {
  name: "DuplicateAccessPointNameException",
  code: "DuplicateLoadBalancerName",
  retryable: null,
  schema: Schemas_DuplicateAccessPointNameException,
};

const elasticLoadBalancingErrorInvalidSchemeException = {
  name: "InvalidSchemeException",
  code: "InvalidScheme",
  retryable: null,
  schema: Schemas_InvalidSchemeException,
};

const elasticLoadBalancingErrorOperationNotPermittedException = {
  name: "OperationNotPermittedException",
  code: "OperationNotPermitted",
  retryable: null,
  schema: Schemas_OperationNotPermittedException,
};

const elasticLoadBalancingErrorTooManyAccessPointsException = {
  name: "TooManyAccessPointsException",
  code: "TooManyLoadBalancers",
  retryable: null,
  schema: Schemas_TooManyAccessPointsException,
};

const elasticLoadBalancingErrorUnsupportedProtocolException = {
  name: "UnsupportedProtocolException",
  code: "UnsupportedProtocol",
  retryable: null,
  schema: Schemas_UnsupportedProtocolException,
};

const elasticLoadBalancingErrorDuplicateListenerException = {
  name: "DuplicateListenerException",
  code: "DuplicateListener",
  retryable: null,
  schema: Schemas_DuplicateListenerException,
};

const elasticLoadBalancingErrorPolicyTypeNotFoundException = {
  name: "PolicyTypeNotFoundException",
  code: "PolicyTypeNotFound",
  retryable: null,
  schema: Schemas_PolicyTypeNotFoundException,
};

const elasticLoadBalancingErrorInvalidEndPointException = {
  name: "InvalidEndPointException",
  code: "InvalidInstance",
  retryable: null,
  schema: Schemas_InvalidEndPointException,
};

const elasticLoadBalancingErrorLoadBalancerAttributeNotFoundException = {
  name: "LoadBalancerAttributeNotFoundException",
  code: "LoadBalancerAttributeNotFound",
  retryable: null,
  schema: Schemas_LoadBalancerAttributeNotFoundException,
};

const elasticLoadBalancingErrorPolicyNotFoundException = {
  name: "PolicyNotFoundException",
  code: "PolicyNotFound",
  retryable: null,
  schema: Schemas_PolicyNotFoundException,
};

const elasticLoadBalancingErrorDependencyThrottleException = {
  name: "DependencyThrottleException",
  code: "DependencyThrottle",
  retryable: null,
  schema: Schemas_DependencyThrottleException,
};

const elasticLoadBalancingErrorListenerNotFoundException = {
  name: "ListenerNotFoundException",
  code: "ListenerNotFound",
  retryable: null,
  schema: Schemas_ListenerNotFoundException,
};

const addTagsOperation = () =>
  queryOperation({
    name: "AddTags",
    input: Schemas_AddTagsInput,
    output: Schemas_AddTagsOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorDuplicateTagKeysException,
      elasticLoadBalancingErrorTooManyTagsException,
    ],
  } as const);

const applySecurityGroupsToLoadBalancerOperation = () =>
  queryOperation({
    name: "ApplySecurityGroupsToLoadBalancer",
    input: Schemas_ApplySecurityGroupsToLoadBalancerInput,
    output: Schemas_ApplySecurityGroupsToLoadBalancerOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorInvalidConfigurationRequestException,
      elasticLoadBalancingErrorInvalidSecurityGroupException,
    ],
  } as const);

const attachLoadBalancerToSubnetsOperation = () =>
  queryOperation({
    name: "AttachLoadBalancerToSubnets",
    input: Schemas_AttachLoadBalancerToSubnetsInput,
    output: Schemas_AttachLoadBalancerToSubnetsOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorInvalidConfigurationRequestException,
      elasticLoadBalancingErrorInvalidSubnetException,
      elasticLoadBalancingErrorSubnetNotFoundException,
    ],
  } as const);

const configureHealthCheckOperation = () =>
  queryOperation({
    name: "ConfigureHealthCheck",
    input: Schemas_ConfigureHealthCheckInput,
    output: Schemas_ConfigureHealthCheckOutput,
    errors: [elasticLoadBalancingErrorAccessPointNotFoundException],
  } as const);

const createAppCookieStickinessPolicyOperation = () =>
  queryOperation({
    name: "CreateAppCookieStickinessPolicy",
    input: Schemas_CreateAppCookieStickinessPolicyInput,
    output: Schemas_CreateAppCookieStickinessPolicyOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorDuplicatePolicyNameException,
      elasticLoadBalancingErrorInvalidConfigurationRequestException,
      elasticLoadBalancingErrorTooManyPoliciesException,
    ],
  } as const);

const createLBCookieStickinessPolicyOperation = () =>
  queryOperation({
    name: "CreateLBCookieStickinessPolicy",
    input: Schemas_CreateLBCookieStickinessPolicyInput,
    output: Schemas_CreateLBCookieStickinessPolicyOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorDuplicatePolicyNameException,
      elasticLoadBalancingErrorInvalidConfigurationRequestException,
      elasticLoadBalancingErrorTooManyPoliciesException,
    ],
  } as const);

const createLoadBalancerOperation = () =>
  queryOperation({
    name: "CreateLoadBalancer",
    input: Schemas_CreateAccessPointInput,
    output: Schemas_CreateAccessPointOutput,
    errors: [
      elasticLoadBalancingErrorCertificateNotFoundException,
      elasticLoadBalancingErrorDuplicateAccessPointNameException,
      elasticLoadBalancingErrorDuplicateTagKeysException,
      elasticLoadBalancingErrorInvalidConfigurationRequestException,
      elasticLoadBalancingErrorInvalidSchemeException,
      elasticLoadBalancingErrorInvalidSecurityGroupException,
      elasticLoadBalancingErrorInvalidSubnetException,
      elasticLoadBalancingErrorOperationNotPermittedException,
      elasticLoadBalancingErrorSubnetNotFoundException,
      elasticLoadBalancingErrorTooManyAccessPointsException,
      elasticLoadBalancingErrorTooManyTagsException,
      elasticLoadBalancingErrorUnsupportedProtocolException,
    ],
  } as const);

const createLoadBalancerListenersOperation = () =>
  queryOperation({
    name: "CreateLoadBalancerListeners",
    input: Schemas_CreateLoadBalancerListenerInput,
    output: Schemas_CreateLoadBalancerListenerOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorCertificateNotFoundException,
      elasticLoadBalancingErrorDuplicateListenerException,
      elasticLoadBalancingErrorInvalidConfigurationRequestException,
      elasticLoadBalancingErrorUnsupportedProtocolException,
    ],
  } as const);

const createLoadBalancerPolicyOperation = () =>
  queryOperation({
    name: "CreateLoadBalancerPolicy",
    input: Schemas_CreateLoadBalancerPolicyInput,
    output: Schemas_CreateLoadBalancerPolicyOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorDuplicatePolicyNameException,
      elasticLoadBalancingErrorInvalidConfigurationRequestException,
      elasticLoadBalancingErrorPolicyTypeNotFoundException,
      elasticLoadBalancingErrorTooManyPoliciesException,
    ],
  } as const);

const deleteLoadBalancerOperation = () =>
  queryOperation({
    name: "DeleteLoadBalancer",
    input: Schemas_DeleteAccessPointInput,
    output: Schemas_DeleteAccessPointOutput,
    errors: [],
  } as const);

const deleteLoadBalancerListenersOperation = () =>
  queryOperation({
    name: "DeleteLoadBalancerListeners",
    input: Schemas_DeleteLoadBalancerListenerInput,
    output: Schemas_DeleteLoadBalancerListenerOutput,
    errors: [elasticLoadBalancingErrorAccessPointNotFoundException],
  } as const);

const deleteLoadBalancerPolicyOperation = () =>
  queryOperation({
    name: "DeleteLoadBalancerPolicy",
    input: Schemas_DeleteLoadBalancerPolicyInput,
    output: Schemas_DeleteLoadBalancerPolicyOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorInvalidConfigurationRequestException,
    ],
  } as const);

const deregisterInstancesFromLoadBalancerOperation = () =>
  queryOperation({
    name: "DeregisterInstancesFromLoadBalancer",
    input: Schemas_DeregisterEndPointsInput,
    output: Schemas_DeregisterEndPointsOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorInvalidEndPointException,
    ],
  } as const);

const describeAccountLimitsOperation = () =>
  queryOperation({
    name: "DescribeAccountLimits",
    input: Schemas_DescribeAccountLimitsInput,
    output: Schemas_DescribeAccountLimitsOutput,
    errors: [],
  } as const);

const describeInstanceHealthOperation = () =>
  queryOperation({
    name: "DescribeInstanceHealth",
    input: Schemas_DescribeEndPointStateInput,
    output: Schemas_DescribeEndPointStateOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorInvalidEndPointException,
    ],
  } as const);

const describeLoadBalancerAttributesOperation = () =>
  queryOperation({
    name: "DescribeLoadBalancerAttributes",
    input: Schemas_DescribeLoadBalancerAttributesInput,
    output: Schemas_DescribeLoadBalancerAttributesOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorLoadBalancerAttributeNotFoundException,
    ],
  } as const);

const describeLoadBalancerPoliciesOperation = () =>
  queryOperation({
    name: "DescribeLoadBalancerPolicies",
    input: Schemas_DescribeLoadBalancerPoliciesInput,
    output: Schemas_DescribeLoadBalancerPoliciesOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorPolicyNotFoundException,
    ],
  } as const);

const describeLoadBalancerPolicyTypesOperation = () =>
  queryOperation({
    name: "DescribeLoadBalancerPolicyTypes",
    input: Schemas_DescribeLoadBalancerPolicyTypesInput,
    output: Schemas_DescribeLoadBalancerPolicyTypesOutput,
    errors: [elasticLoadBalancingErrorPolicyTypeNotFoundException],
  } as const);

const describeLoadBalancersOperation = () =>
  queryOperation({
    name: "DescribeLoadBalancers",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    input: Schemas_DescribeAccessPointsInput,
    output: Schemas_DescribeAccessPointsOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorDependencyThrottleException,
    ],
  } as const);

const describeTagsOperation = () =>
  queryOperation({
    name: "DescribeTags",
    input: Schemas_DescribeTagsInput,
    output: Schemas_DescribeTagsOutput,
    errors: [elasticLoadBalancingErrorAccessPointNotFoundException],
  } as const);

const detachLoadBalancerFromSubnetsOperation = () =>
  queryOperation({
    name: "DetachLoadBalancerFromSubnets",
    input: Schemas_DetachLoadBalancerFromSubnetsInput,
    output: Schemas_DetachLoadBalancerFromSubnetsOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorInvalidConfigurationRequestException,
    ],
  } as const);

const disableAvailabilityZonesForLoadBalancerOperation = () =>
  queryOperation({
    name: "DisableAvailabilityZonesForLoadBalancer",
    input: Schemas_RemoveAvailabilityZonesInput,
    output: Schemas_RemoveAvailabilityZonesOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorInvalidConfigurationRequestException,
    ],
  } as const);

const enableAvailabilityZonesForLoadBalancerOperation = () =>
  queryOperation({
    name: "EnableAvailabilityZonesForLoadBalancer",
    input: Schemas_AddAvailabilityZonesInput,
    output: Schemas_AddAvailabilityZonesOutput,
    errors: [elasticLoadBalancingErrorAccessPointNotFoundException],
  } as const);

const modifyLoadBalancerAttributesOperation = () =>
  queryOperation({
    name: "ModifyLoadBalancerAttributes",
    input: Schemas_ModifyLoadBalancerAttributesInput,
    output: Schemas_ModifyLoadBalancerAttributesOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorInvalidConfigurationRequestException,
      elasticLoadBalancingErrorLoadBalancerAttributeNotFoundException,
    ],
  } as const);

const registerInstancesWithLoadBalancerOperation = () =>
  queryOperation({
    name: "RegisterInstancesWithLoadBalancer",
    input: Schemas_RegisterEndPointsInput,
    output: Schemas_RegisterEndPointsOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorInvalidEndPointException,
    ],
  } as const);

const removeTagsOperation = () =>
  queryOperation({
    name: "RemoveTags",
    input: Schemas_RemoveTagsInput,
    output: Schemas_RemoveTagsOutput,
    errors: [elasticLoadBalancingErrorAccessPointNotFoundException],
  } as const);

const setLoadBalancerListenerSSLCertificateOperation = () =>
  queryOperation({
    name: "SetLoadBalancerListenerSSLCertificate",
    input: Schemas_SetLoadBalancerListenerSSLCertificateInput,
    output: Schemas_SetLoadBalancerListenerSSLCertificateOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorCertificateNotFoundException,
      elasticLoadBalancingErrorInvalidConfigurationRequestException,
      elasticLoadBalancingErrorListenerNotFoundException,
      elasticLoadBalancingErrorUnsupportedProtocolException,
    ],
  } as const);

const setLoadBalancerPoliciesForBackendServerOperation = () =>
  queryOperation({
    name: "SetLoadBalancerPoliciesForBackendServer",
    input: Schemas_SetLoadBalancerPoliciesForBackendServerInput,
    output: Schemas_SetLoadBalancerPoliciesForBackendServerOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorInvalidConfigurationRequestException,
      elasticLoadBalancingErrorPolicyNotFoundException,
    ],
  } as const);

const setLoadBalancerPoliciesOfListenerOperation = () =>
  queryOperation({
    name: "SetLoadBalancerPoliciesOfListener",
    input: Schemas_SetLoadBalancerPoliciesOfListenerInput,
    output: Schemas_SetLoadBalancerPoliciesOfListenerOutput,
    errors: [
      elasticLoadBalancingErrorAccessPointNotFoundException,
      elasticLoadBalancingErrorInvalidConfigurationRequestException,
      elasticLoadBalancingErrorListenerNotFoundException,
      elasticLoadBalancingErrorPolicyNotFoundException,
    ],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(
  elasticLoadBalancingService.version,
);

/** Adds the specified tags to the specified load balancer. Each load balancer can have a maximum of 10 tags. */
export const makeAddTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(addTagsOperation()),
  );

/** Associates one or more security groups with your load balancer in a virtual private cloud (VPC). The specified security groups override the previously associated security groups. */
export const makeApplySecurityGroupsToLoadBalancer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      applySecurityGroupsToLoadBalancerOperation(),
    ),
  );

/** Adds one or more subnets to the set of configured subnets for the specified load balancer. */
export const makeAttachLoadBalancerToSubnets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      attachLoadBalancerToSubnetsOperation(),
    ),
  );

/** Specifies the health check settings to use when evaluating the health state of your EC2 instances. */
export const makeConfigureHealthCheck = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      configureHealthCheckOperation(),
    ),
  );

/** Generates a stickiness policy with sticky session lifetimes that follow that of an application-generated cookie. This policy can be associated only with HTTP/HTTPS listeners. */
export const makeCreateAppCookieStickinessPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      createAppCookieStickinessPolicyOperation(),
    ),
  );

/** Generates a stickiness policy with sticky session lifetimes controlled by the lifetime of the browser (user-agent) or a specified expiration period. This policy can be associated only with HTTP/HTTPS listeners. */
export const makeCreateLBCookieStickinessPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      createLBCookieStickinessPolicyOperation(),
    ),
  );

/** Creates a Classic Load Balancer. */
export const makeCreateLoadBalancer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      createLoadBalancerOperation(),
    ),
  );

/** Creates one or more listeners for the specified load balancer. If a listener with the specified port does not already exist, it is created; otherwise, the properties of the new listener must match the properties of the existing listener. */
export const makeCreateLoadBalancerListeners = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      createLoadBalancerListenersOperation(),
    ),
  );

/** Creates a policy with the specified attributes for the specified load balancer. */
export const makeCreateLoadBalancerPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      createLoadBalancerPolicyOperation(),
    ),
  );

/** Deletes the specified load balancer. */
export const makeDeleteLoadBalancer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      deleteLoadBalancerOperation(),
    ),
  );

/** Deletes the specified listeners from the specified load balancer. */
export const makeDeleteLoadBalancerListeners = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      deleteLoadBalancerListenersOperation(),
    ),
  );

/** Deletes the specified policy from the specified load balancer. This policy must not be enabled for any listeners. */
export const makeDeleteLoadBalancerPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      deleteLoadBalancerPolicyOperation(),
    ),
  );

/** Deregisters the specified instances from the specified load balancer. After the instance is deregistered, it no longer receives traffic from the load balancer. */
export const makeDeregisterInstancesFromLoadBalancer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      deregisterInstancesFromLoadBalancerOperation(),
    ),
  );

/** Describes the current Elastic Load Balancing resource limits for your AWS account. */
export const makeDescribeAccountLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      describeAccountLimitsOperation(),
    ),
  );

/** Describes the state of the specified instances with respect to the specified load balancer. If no instances are specified, the call describes the state of all instances that are currently registered with the load balancer. If instances are specified, their state is returned even if they are no longer registered with the load balancer. The state of terminated instances is not returned. */
export const makeDescribeInstanceHealth = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      describeInstanceHealthOperation(),
    ),
  );

/** Describes the attributes for the specified load balancer. */
export const makeDescribeLoadBalancerAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      describeLoadBalancerAttributesOperation(),
    ),
  );

/** Describes the specified policies. */
export const makeDescribeLoadBalancerPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      describeLoadBalancerPoliciesOperation(),
    ),
  );

/** Describes the specified load balancer policy types or all load balancer policy types. */
export const makeDescribeLoadBalancerPolicyTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      describeLoadBalancerPolicyTypesOperation(),
    ),
  );

/** Describes the specified the load balancers. If no load balancers are specified, the call describes all of your load balancers. This call returns one page. Use describeLoadBalancersPages to read subsequent pages. */
export const makeDescribeLoadBalancers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      describeLoadBalancersOperation(),
    ),
  );

/** Describes the tags associated with the specified load balancers. */
export const makeDescribeTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(describeTagsOperation()),
  );

/** Removes the specified subnets from the set of configured subnets for the load balancer. */
export const makeDetachLoadBalancerFromSubnets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      detachLoadBalancerFromSubnetsOperation(),
    ),
  );

/** Removes the specified Availability Zones from the set of Availability Zones for the specified load balancer in EC2-Classic or a default VPC. */
export const makeDisableAvailabilityZonesForLoadBalancer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      disableAvailabilityZonesForLoadBalancerOperation(),
    ),
  );

/** Adds the specified Availability Zones to the set of Availability Zones for the specified load balancer in EC2-Classic or a default VPC. */
export const makeEnableAvailabilityZonesForLoadBalancer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      enableAvailabilityZonesForLoadBalancerOperation(),
    ),
  );

/** Modifies the attributes of the specified load balancer. */
export const makeModifyLoadBalancerAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      modifyLoadBalancerAttributesOperation(),
    ),
  );

/** Adds the specified instances to the specified load balancer. */
export const makeRegisterInstancesWithLoadBalancer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      registerInstancesWithLoadBalancerOperation(),
    ),
  );

/** Removes one or more tags from the specified load balancer. */
export const makeRemoveTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(removeTagsOperation()),
  );

/** Sets the certificate that terminates the specified listener's SSL connections. The specified certificate replaces any prior certificate that was used on the same load balancer and port. */
export const makeSetLoadBalancerListenerSSLCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      setLoadBalancerListenerSSLCertificateOperation(),
    ),
  );

/** Replaces the set of policies associated with the specified port on which the EC2 instance is listening with a new set of policies. At this time, only the back-end server authentication policy type can be applied to the instance ports; this policy type is composed of multiple public key policies. */
export const makeSetLoadBalancerPoliciesForBackendServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      setLoadBalancerPoliciesForBackendServerOperation(),
    ),
  );

/** Replaces the current set of policies for the specified load balancer port with the specified set of policies. */
export const makeSetLoadBalancerPoliciesOfListener = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticLoadBalancingService)(
      setLoadBalancerPoliciesOfListenerOperation(),
    ),
  );

/** The makeElasticLoadBalancingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeElasticLoadBalancingClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(elasticLoadBalancingService);
    const bindOperationPages = aws.bindOperationPages(
      elasticLoadBalancingService,
    );
    const describeLoadBalancersOperationDefinition =
      describeLoadBalancersOperation();
    return {
      /** Adds the specified tags to the specified load balancer. Each load balancer can have a maximum of 10 tags. */
      addTags: bindOperation(addTagsOperation()),
      /** Associates one or more security groups with your load balancer in a virtual private cloud (VPC). The specified security groups override the previously associated security groups. */
      applySecurityGroupsToLoadBalancer: bindOperation(
        applySecurityGroupsToLoadBalancerOperation(),
      ),
      /** Adds one or more subnets to the set of configured subnets for the specified load balancer. */
      attachLoadBalancerToSubnets: bindOperation(
        attachLoadBalancerToSubnetsOperation(),
      ),
      /** Specifies the health check settings to use when evaluating the health state of your EC2 instances. */
      configureHealthCheck: bindOperation(configureHealthCheckOperation()),
      /** Generates a stickiness policy with sticky session lifetimes that follow that of an application-generated cookie. This policy can be associated only with HTTP/HTTPS listeners. */
      createAppCookieStickinessPolicy: bindOperation(
        createAppCookieStickinessPolicyOperation(),
      ),
      /** Generates a stickiness policy with sticky session lifetimes controlled by the lifetime of the browser (user-agent) or a specified expiration period. This policy can be associated only with HTTP/HTTPS listeners. */
      createLBCookieStickinessPolicy: bindOperation(
        createLBCookieStickinessPolicyOperation(),
      ),
      /** Creates a Classic Load Balancer. */
      createLoadBalancer: bindOperation(createLoadBalancerOperation()),
      /** Creates one or more listeners for the specified load balancer. If a listener with the specified port does not already exist, it is created; otherwise, the properties of the new listener must match the properties of the existing listener. */
      createLoadBalancerListeners: bindOperation(
        createLoadBalancerListenersOperation(),
      ),
      /** Creates a policy with the specified attributes for the specified load balancer. */
      createLoadBalancerPolicy: bindOperation(
        createLoadBalancerPolicyOperation(),
      ),
      /** Deletes the specified load balancer. */
      deleteLoadBalancer: bindOperation(deleteLoadBalancerOperation()),
      /** Deletes the specified listeners from the specified load balancer. */
      deleteLoadBalancerListeners: bindOperation(
        deleteLoadBalancerListenersOperation(),
      ),
      /** Deletes the specified policy from the specified load balancer. This policy must not be enabled for any listeners. */
      deleteLoadBalancerPolicy: bindOperation(
        deleteLoadBalancerPolicyOperation(),
      ),
      /** Deregisters the specified instances from the specified load balancer. After the instance is deregistered, it no longer receives traffic from the load balancer. */
      deregisterInstancesFromLoadBalancer: bindOperation(
        deregisterInstancesFromLoadBalancerOperation(),
      ),
      /** Describes the current Elastic Load Balancing resource limits for your AWS account. */
      describeAccountLimits: bindOperation(describeAccountLimitsOperation()),
      /** Describes the state of the specified instances with respect to the specified load balancer. If no instances are specified, the call describes the state of all instances that are currently registered with the load balancer. If instances are specified, their state is returned even if they are no longer registered with the load balancer. The state of terminated instances is not returned. */
      describeInstanceHealth: bindOperation(describeInstanceHealthOperation()),
      /** Describes the attributes for the specified load balancer. */
      describeLoadBalancerAttributes: bindOperation(
        describeLoadBalancerAttributesOperation(),
      ),
      /** Describes the specified policies. */
      describeLoadBalancerPolicies: bindOperation(
        describeLoadBalancerPoliciesOperation(),
      ),
      /** Describes the specified load balancer policy types or all load balancer policy types. */
      describeLoadBalancerPolicyTypes: bindOperation(
        describeLoadBalancerPolicyTypesOperation(),
      ),
      /** Describes the specified the load balancers. If no load balancers are specified, the call describes all of your load balancers. This call returns one page. Use describeLoadBalancersPages to read subsequent pages. */
      describeLoadBalancers: bindOperation(
        describeLoadBalancersOperationDefinition,
      ),
      /** Describes the tags associated with the specified load balancers. */
      describeTags: bindOperation(describeTagsOperation()),
      /** Removes the specified subnets from the set of configured subnets for the load balancer. */
      detachLoadBalancerFromSubnets: bindOperation(
        detachLoadBalancerFromSubnetsOperation(),
      ),
      /** Removes the specified Availability Zones from the set of Availability Zones for the specified load balancer in EC2-Classic or a default VPC. */
      disableAvailabilityZonesForLoadBalancer: bindOperation(
        disableAvailabilityZonesForLoadBalancerOperation(),
      ),
      /** Adds the specified Availability Zones to the set of Availability Zones for the specified load balancer in EC2-Classic or a default VPC. */
      enableAvailabilityZonesForLoadBalancer: bindOperation(
        enableAvailabilityZonesForLoadBalancerOperation(),
      ),
      /** Modifies the attributes of the specified load balancer. */
      modifyLoadBalancerAttributes: bindOperation(
        modifyLoadBalancerAttributesOperation(),
      ),
      /** Adds the specified instances to the specified load balancer. */
      registerInstancesWithLoadBalancer: bindOperation(
        registerInstancesWithLoadBalancerOperation(),
      ),
      /** Removes one or more tags from the specified load balancer. */
      removeTags: bindOperation(removeTagsOperation()),
      /** Sets the certificate that terminates the specified listener's SSL connections. The specified certificate replaces any prior certificate that was used on the same load balancer and port. */
      setLoadBalancerListenerSSLCertificate: bindOperation(
        setLoadBalancerListenerSSLCertificateOperation(),
      ),
      /** Replaces the set of policies associated with the specified port on which the EC2 instance is listening with a new set of policies. At this time, only the back-end server authentication policy type can be applied to the instance ports; this policy type is composed of multiple public key policies. */
      setLoadBalancerPoliciesForBackendServer: bindOperation(
        setLoadBalancerPoliciesForBackendServerOperation(),
      ),
      /** Replaces the current set of policies for the specified load balancer port with the specified set of policies. */
      setLoadBalancerPoliciesOfListener: bindOperation(
        setLoadBalancerPoliciesOfListenerOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeLoadBalancersPages: bindOperationPages(
        describeLoadBalancersOperationDefinition,
      ),
    };
  },
);

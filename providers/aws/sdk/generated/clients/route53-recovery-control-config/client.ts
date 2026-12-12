import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateClusterRequest as Schemas_CreateClusterRequest,
  CreateClusterResponseContent as Schemas_CreateClusterResponseContent,
  CreateControlPanelRequest as Schemas_CreateControlPanelRequest,
  CreateControlPanelResponseContent as Schemas_CreateControlPanelResponseContent,
  CreateRoutingControlRequest as Schemas_CreateRoutingControlRequest,
  CreateRoutingControlResponseContent as Schemas_CreateRoutingControlResponseContent,
  CreateSafetyRuleRequest as Schemas_CreateSafetyRuleRequest,
  CreateSafetyRuleResponseContent as Schemas_CreateSafetyRuleResponseContent,
  DeleteClusterRequest as Schemas_DeleteClusterRequest,
  DeleteControlPanelRequest as Schemas_DeleteControlPanelRequest,
  DeleteRoutingControlRequest as Schemas_DeleteRoutingControlRequest,
  DeleteSafetyRuleRequest as Schemas_DeleteSafetyRuleRequest,
  DescribeClusterRequest as Schemas_DescribeClusterRequest,
  DescribeClusterResponseContent as Schemas_DescribeClusterResponseContent,
  DescribeControlPanelRequest as Schemas_DescribeControlPanelRequest,
  DescribeControlPanelResponseContent as Schemas_DescribeControlPanelResponseContent,
  DescribeRoutingControlRequest as Schemas_DescribeRoutingControlRequest,
  DescribeRoutingControlResponseContent as Schemas_DescribeRoutingControlResponseContent,
  DescribeSafetyRuleRequest as Schemas_DescribeSafetyRuleRequest,
  DescribeSafetyRuleResponseContent as Schemas_DescribeSafetyRuleResponseContent,
  GetResourcePolicyRequest as Schemas_GetResourcePolicyRequest,
  GetResourcePolicyResponseContent as Schemas_GetResourcePolicyResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAssociatedRoute53HealthChecksRequest as Schemas_ListAssociatedRoute53HealthChecksRequest,
  ListAssociatedRoute53HealthChecksResponseContent as Schemas_ListAssociatedRoute53HealthChecksResponseContent,
  ListClustersRequest as Schemas_ListClustersRequest,
  ListClustersResponseContent as Schemas_ListClustersResponseContent,
  ListControlPanelsRequest as Schemas_ListControlPanelsRequest,
  ListControlPanelsResponseContent as Schemas_ListControlPanelsResponseContent,
  ListRoutingControlsRequest as Schemas_ListRoutingControlsRequest,
  ListRoutingControlsResponseContent as Schemas_ListRoutingControlsResponseContent,
  ListSafetyRulesRequest as Schemas_ListSafetyRulesRequest,
  ListSafetyRulesResponseContent as Schemas_ListSafetyRulesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateClusterRequest as Schemas_UpdateClusterRequest,
  UpdateClusterResponseContent as Schemas_UpdateClusterResponseContent,
  UpdateControlPanelRequest as Schemas_UpdateControlPanelRequest,
  UpdateControlPanelResponseContent as Schemas_UpdateControlPanelResponseContent,
  UpdateRoutingControlRequest as Schemas_UpdateRoutingControlRequest,
  UpdateRoutingControlResponseContent as Schemas_UpdateRoutingControlResponseContent,
  UpdateSafetyRuleRequest as Schemas_UpdateSafetyRuleRequest,
  UpdateSafetyRuleResponseContent as Schemas_UpdateSafetyRuleResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const route53RecoveryControlConfigService: AwsServiceDefinition = {
  service:
    "com.amazonaws.route53recoverycontrolconfig#Route53RecoveryControlConfig",
  version: "2020-11-02",
  protocol: "restJson1",
  signingName: "route53-recovery-control-config",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://route53-recovery-control-config.us-west-2.amazonaws.com",
        signingRegion: "us-west-2",
      },
      {
        locations: ["us-west-2", "us-gov-west-1"],
        url: "https://route53-recovery-control-config.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://route53-recovery-control-config.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53-recovery-control-config.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://route53-recovery-control-config.{region}.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://route53-recovery-control-config.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53-recovery-control-config.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53-recovery-control-config.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://route53-recovery-control-config.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53-recovery-control-config.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://route53-recovery-control-config.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53-recovery-control-config.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://route53-recovery-control-config-fips.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://route53-recovery-control-config-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://route53-recovery-control-config-fips.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53-recovery-control-config-fips.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://route53-recovery-control-config-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://route53-recovery-control-config-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53-recovery-control-config-fips.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53-recovery-control-config-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://route53-recovery-control-config-fips.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53-recovery-control-config-fips.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://route53-recovery-control-config-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53-recovery-control-config-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://arc-recovery-control-config.us-west-2.api.aws",
        signingRegion: "us-west-2",
      },
      {
        locations: ["us-west-2"],
        url: "https://arc-recovery-control-config.{region}.api.aws",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://route53-recovery-control-config.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://route53-recovery-control-config.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53-recovery-control-config.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://route53-recovery-control-config.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://route53-recovery-control-config.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53-recovery-control-config.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53-recovery-control-config.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://route53-recovery-control-config.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53-recovery-control-config.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://route53-recovery-control-config.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53-recovery-control-config.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://route53-recovery-control-config-fips.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://route53-recovery-control-config-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://route53-recovery-control-config-fips.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53-recovery-control-config-fips.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://route53-recovery-control-config-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://route53-recovery-control-config-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53-recovery-control-config-fips.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53-recovery-control-config-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://route53-recovery-control-config-fips.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53-recovery-control-config-fips.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://route53-recovery-control-config-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53-recovery-control-config-fips.{region}.api.amazonwebservices.eu",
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
};

const route53RecoveryControlConfigErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const route53RecoveryControlConfigErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const route53RecoveryControlConfigErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const route53RecoveryControlConfigErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const route53RecoveryControlConfigErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const route53RecoveryControlConfigErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const route53RecoveryControlConfigErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const createClusterOperation = () =>
  ({
    name: "CreateCluster",
    method: "POST",
    path: "/cluster",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateClusterRequest.mapFields(
        FxStruct_pick(["NetworkType", "ClusterName", "ClientToken", "Tags"]),
      ),
    },
    input: Schemas_CreateClusterRequest,
    output: Schemas_CreateClusterResponseContent,
    errors: [
      route53RecoveryControlConfigErrorAccessDeniedException,
      route53RecoveryControlConfigErrorConflictException,
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorServiceQuotaExceededException,
      route53RecoveryControlConfigErrorThrottlingException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const createControlPanelOperation = () =>
  ({
    name: "CreateControlPanel",
    method: "POST",
    path: "/controlpanel",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateControlPanelRequest.mapFields(
        FxStruct_pick([
          "ClusterArn",
          "ClientToken",
          "ControlPanelName",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateControlPanelRequest,
    output: Schemas_CreateControlPanelResponseContent,
    errors: [
      route53RecoveryControlConfigErrorAccessDeniedException,
      route53RecoveryControlConfigErrorConflictException,
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorServiceQuotaExceededException,
      route53RecoveryControlConfigErrorThrottlingException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const createRoutingControlOperation = () =>
  ({
    name: "CreateRoutingControl",
    method: "POST",
    path: "/routingcontrol",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateRoutingControlRequest.mapFields(
        FxStruct_pick([
          "ClusterArn",
          "RoutingControlName",
          "ControlPanelArn",
          "ClientToken",
        ]),
      ),
    },
    input: Schemas_CreateRoutingControlRequest,
    output: Schemas_CreateRoutingControlResponseContent,
    errors: [
      route53RecoveryControlConfigErrorAccessDeniedException,
      route53RecoveryControlConfigErrorConflictException,
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorServiceQuotaExceededException,
      route53RecoveryControlConfigErrorThrottlingException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const createSafetyRuleOperation = () =>
  ({
    name: "CreateSafetyRule",
    method: "POST",
    path: "/safetyrule",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSafetyRuleRequest.mapFields(
        FxStruct_pick(["AssertionRule", "ClientToken", "GatingRule", "Tags"]),
      ),
    },
    input: Schemas_CreateSafetyRuleRequest,
    output: Schemas_CreateSafetyRuleResponseContent,
    errors: [
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const deleteClusterOperation = () =>
  ({
    name: "DeleteCluster",
    method: "DELETE",
    path: "/cluster/:ClusterArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteClusterRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
    },
    input: Schemas_DeleteClusterRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      route53RecoveryControlConfigErrorAccessDeniedException,
      route53RecoveryControlConfigErrorConflictException,
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorThrottlingException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const deleteControlPanelOperation = () =>
  ({
    name: "DeleteControlPanel",
    method: "DELETE",
    path: "/controlpanel/:ControlPanelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteControlPanelRequest.mapFields(
        FxStruct_pick(["ControlPanelArn"]),
      ),
    },
    input: Schemas_DeleteControlPanelRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      route53RecoveryControlConfigErrorAccessDeniedException,
      route53RecoveryControlConfigErrorConflictException,
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorThrottlingException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const deleteRoutingControlOperation = () =>
  ({
    name: "DeleteRoutingControl",
    method: "DELETE",
    path: "/routingcontrol/:RoutingControlArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRoutingControlRequest.mapFields(
        FxStruct_pick(["RoutingControlArn"]),
      ),
    },
    input: Schemas_DeleteRoutingControlRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      route53RecoveryControlConfigErrorAccessDeniedException,
      route53RecoveryControlConfigErrorConflictException,
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorThrottlingException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const deleteSafetyRuleOperation = () =>
  ({
    name: "DeleteSafetyRule",
    method: "DELETE",
    path: "/safetyrule/:SafetyRuleArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSafetyRuleRequest.mapFields(
        FxStruct_pick(["SafetyRuleArn"]),
      ),
    },
    input: Schemas_DeleteSafetyRuleRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const describeClusterOperation = () =>
  ({
    name: "DescribeCluster",
    method: "GET",
    path: "/cluster/:ClusterArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeClusterRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
    },
    input: Schemas_DescribeClusterRequest,
    output: Schemas_DescribeClusterResponseContent,
    errors: [
      route53RecoveryControlConfigErrorAccessDeniedException,
      route53RecoveryControlConfigErrorConflictException,
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorThrottlingException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const describeControlPanelOperation = () =>
  ({
    name: "DescribeControlPanel",
    method: "GET",
    path: "/controlpanel/:ControlPanelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeControlPanelRequest.mapFields(
        FxStruct_pick(["ControlPanelArn"]),
      ),
    },
    input: Schemas_DescribeControlPanelRequest,
    output: Schemas_DescribeControlPanelResponseContent,
    errors: [
      route53RecoveryControlConfigErrorAccessDeniedException,
      route53RecoveryControlConfigErrorConflictException,
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorThrottlingException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const describeRoutingControlOperation = () =>
  ({
    name: "DescribeRoutingControl",
    method: "GET",
    path: "/routingcontrol/:RoutingControlArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeRoutingControlRequest.mapFields(
        FxStruct_pick(["RoutingControlArn"]),
      ),
    },
    input: Schemas_DescribeRoutingControlRequest,
    output: Schemas_DescribeRoutingControlResponseContent,
    errors: [
      route53RecoveryControlConfigErrorAccessDeniedException,
      route53RecoveryControlConfigErrorConflictException,
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorThrottlingException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const describeSafetyRuleOperation = () =>
  ({
    name: "DescribeSafetyRule",
    method: "GET",
    path: "/safetyrule/:SafetyRuleArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeSafetyRuleRequest.mapFields(
        FxStruct_pick(["SafetyRuleArn"]),
      ),
    },
    input: Schemas_DescribeSafetyRuleRequest,
    output: Schemas_DescribeSafetyRuleResponseContent,
    errors: [
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "GET",
    path: "/resourcePolicy/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourcePolicyRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_GetResourcePolicyRequest,
    output: Schemas_GetResourcePolicyResponseContent,
    errors: [
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
    ],
  }) as const;

const listAssociatedRoute53HealthChecksOperation = () =>
  ({
    name: "ListAssociatedRoute53HealthChecks",
    method: "GET",
    path: "/routingcontrol/:RoutingControlArn/associatedRoute53HealthChecks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAssociatedRoute53HealthChecksRequest.mapFields(
        FxStruct_pick(["RoutingControlArn"]),
      ),
      query: Schemas_ListAssociatedRoute53HealthChecksRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListAssociatedRoute53HealthChecksRequest,
    output: Schemas_ListAssociatedRoute53HealthChecksResponseContent,
    errors: [
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const listClustersOperation = () =>
  ({
    name: "ListClusters",
    method: "GET",
    path: "/cluster",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListClustersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListClustersRequest,
    output: Schemas_ListClustersResponseContent,
    errors: [
      route53RecoveryControlConfigErrorAccessDeniedException,
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorThrottlingException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const listControlPanelsOperation = () =>
  ({
    name: "ListControlPanels",
    method: "GET",
    path: "/controlpanels",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListControlPanelsRequest.mapFields(
        FxStruct_pick(["ClusterArn", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListControlPanelsRequest,
    output: Schemas_ListControlPanelsResponseContent,
    errors: [
      route53RecoveryControlConfigErrorAccessDeniedException,
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorThrottlingException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const listRoutingControlsOperation = () =>
  ({
    name: "ListRoutingControls",
    method: "GET",
    path: "/controlpanel/:ControlPanelArn/routingcontrols",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRoutingControlsRequest.mapFields(
        FxStruct_pick(["ControlPanelArn"]),
      ),
      query: Schemas_ListRoutingControlsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListRoutingControlsRequest,
    output: Schemas_ListRoutingControlsResponseContent,
    errors: [
      route53RecoveryControlConfigErrorAccessDeniedException,
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorThrottlingException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const listSafetyRulesOperation = () =>
  ({
    name: "ListSafetyRules",
    method: "GET",
    path: "/controlpanel/:ControlPanelArn/safetyrules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSafetyRulesRequest.mapFields(
        FxStruct_pick(["ControlPanelArn"]),
      ),
      query: Schemas_ListSafetyRulesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListSafetyRulesRequest,
    output: Schemas_ListSafetyRulesResponseContent,
    errors: [
      route53RecoveryControlConfigErrorAccessDeniedException,
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorThrottlingException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["TagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const updateClusterOperation = () =>
  ({
    name: "UpdateCluster",
    method: "PUT",
    path: "/cluster",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateClusterRequest.mapFields(
        FxStruct_pick(["ClusterArn", "NetworkType"]),
      ),
    },
    input: Schemas_UpdateClusterRequest,
    output: Schemas_UpdateClusterResponseContent,
    errors: [
      route53RecoveryControlConfigErrorAccessDeniedException,
      route53RecoveryControlConfigErrorConflictException,
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorThrottlingException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const updateControlPanelOperation = () =>
  ({
    name: "UpdateControlPanel",
    method: "PUT",
    path: "/controlpanel",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateControlPanelRequest.mapFields(
        FxStruct_pick(["ControlPanelArn", "ControlPanelName"]),
      ),
    },
    input: Schemas_UpdateControlPanelRequest,
    output: Schemas_UpdateControlPanelResponseContent,
    errors: [
      route53RecoveryControlConfigErrorAccessDeniedException,
      route53RecoveryControlConfigErrorConflictException,
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorThrottlingException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const updateRoutingControlOperation = () =>
  ({
    name: "UpdateRoutingControl",
    method: "PUT",
    path: "/routingcontrol",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateRoutingControlRequest.mapFields(
        FxStruct_pick(["RoutingControlName", "RoutingControlArn"]),
      ),
    },
    input: Schemas_UpdateRoutingControlRequest,
    output: Schemas_UpdateRoutingControlResponseContent,
    errors: [
      route53RecoveryControlConfigErrorAccessDeniedException,
      route53RecoveryControlConfigErrorConflictException,
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorThrottlingException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

const updateSafetyRuleOperation = () =>
  ({
    name: "UpdateSafetyRule",
    method: "PUT",
    path: "/safetyrule",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateSafetyRuleRequest.mapFields(
        FxStruct_pick(["GatingRuleUpdate", "AssertionRuleUpdate"]),
      ),
    },
    input: Schemas_UpdateSafetyRuleRequest,
    output: Schemas_UpdateSafetyRuleResponseContent,
    errors: [
      route53RecoveryControlConfigErrorInternalServerException,
      route53RecoveryControlConfigErrorResourceNotFoundException,
      route53RecoveryControlConfigErrorValidationException,
    ],
  }) as const;

/** Create a new cluster. A cluster is a set of redundant Regional endpoints against which you can run API calls to update or get the state of one or more routing controls. Each cluster has a name, status, Amazon Resource Name (ARN), and an array of the five cluster endpoints (one for each supported Amazon Web Services Region) that you can use with API calls to the cluster data plane. */
export const makeCreateCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      createClusterOperation(),
    ),
  );

/** Creates a new control panel. A control panel represents a group of routing controls that can be changed together in a single transaction. You can use a control panel to centrally view the operational status of applications across your organization, and trigger multi-app failovers in a single transaction, for example, to fail over an Availability Zone or Amazon Web Services Region. */
export const makeCreateControlPanel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      createControlPanelOperation(),
    ),
  );

/** Creates a new routing control. */
export const makeCreateRoutingControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      createRoutingControlOperation(),
    ),
  );

/** Creates a safety rule in a control panel. Safety rules let you add safeguards around changing routing control states, and for enabling and disabling routing controls, to help prevent unexpected outcomes. */
export const makeCreateSafetyRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      createSafetyRuleOperation(),
    ),
  );

/** Delete a cluster. Success means AWS accepted the request. */
export const makeDeleteCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      deleteClusterOperation(),
    ),
  );

/** Deletes a control panel. Success means AWS accepted the request. */
export const makeDeleteControlPanel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      deleteControlPanelOperation(),
    ),
  );

/** Deletes a routing control. Success means AWS accepted the request. */
export const makeDeleteRoutingControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      deleteRoutingControlOperation(),
    ),
  );

/** Deletes a safety rule. Success means AWS accepted the request. */
export const makeDeleteSafetyRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      deleteSafetyRuleOperation(),
    ),
  );

/** Display the details about a cluster. The response includes the cluster name, endpoints, status, and Amazon Resource Name (ARN). */
export const makeDescribeCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      describeClusterOperation(),
    ),
  );

/** Displays details about a control panel. */
export const makeDescribeControlPanel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      describeControlPanelOperation(),
    ),
  );

/** Displays details about a routing control. A routing control has one of two states: ON and OFF. You can map the routing control state to the state of an Amazon Route 53 health check, which can be used to control routing. */
export const makeDescribeRoutingControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      describeRoutingControlOperation(),
    ),
  );

/** Returns information about a safety rule. */
export const makeDescribeSafetyRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      describeSafetyRuleOperation(),
    ),
  );

/** Get information about the resource policy for a cluster. */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      getResourcePolicyOperation(),
    ),
  );

/** Returns an array of all Amazon Route 53 health checks associated with a specific routing control. This call returns one page. Use listAssociatedRoute53HealthChecksPages to read subsequent pages. */
export const makeListAssociatedRoute53HealthChecks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      listAssociatedRoute53HealthChecksOperation(),
    ),
  );

/** Returns an array of all the clusters in an account. This call returns one page. Use listClustersPages to read subsequent pages. */
export const makeListClusters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      listClustersOperation(),
    ),
  );

/** Returns an array of control panels in an account or in a cluster. This call returns one page. Use listControlPanelsPages to read subsequent pages. */
export const makeListControlPanels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      listControlPanelsOperation(),
    ),
  );

/** Returns an array of routing controls for a control panel. A routing control is an Amazon Route 53 Application Recovery Controller construct that has one of two states: ON and OFF. You can map the routing control state to the state of an Amazon Route 53 health check, which can be used to control routing. This call returns one page. Use listRoutingControlsPages to read subsequent pages. */
export const makeListRoutingControls = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      listRoutingControlsOperation(),
    ),
  );

/** List the safety rules (the assertion rules and gating rules) that you've defined for the routing controls in a control panel. This call returns one page. Use listSafetyRulesPages to read subsequent pages. */
export const makeListSafetyRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      listSafetyRulesOperation(),
    ),
  );

/** Lists the tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      listTagsForResourceOperation(),
    ),
  );

/** Adds a tag to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      tagResourceOperation(),
    ),
  );

/** Removes a tag from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      untagResourceOperation(),
    ),
  );

/** Updates an existing cluster. You can only update the network type of a cluster. */
export const makeUpdateCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      updateClusterOperation(),
    ),
  );

/** Updates a control panel. The only update you can make to a control panel is to change the name of the control panel. */
export const makeUpdateControlPanel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      updateControlPanelOperation(),
    ),
  );

/** Updates a routing control. You can only update the name of the routing control. To get or update the routing control state, see the Recovery Cluster (data plane) API actions for Amazon Route 53 Application Recovery Controller. */
export const makeUpdateRoutingControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      updateRoutingControlOperation(),
    ),
  );

/** Update a safety rule (an assertion rule or gating rule). You can only update the name and the waiting period for a safety rule. To make other updates, delete the safety rule and create a new one. */
export const makeUpdateSafetyRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryControlConfigService)(
      updateSafetyRuleOperation(),
    ),
  );

/** The makeRoute53RecoveryControlConfigClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRoute53RecoveryControlConfigClient =
  /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
    const bindOperation = aws.bindOperation(
      route53RecoveryControlConfigService,
    );
    const bindOperationPages = aws.bindOperationPages(
      route53RecoveryControlConfigService,
    );
    const listAssociatedRoute53HealthChecksOperationDefinition =
      listAssociatedRoute53HealthChecksOperation();
    const listClustersOperationDefinition = listClustersOperation();
    const listControlPanelsOperationDefinition = listControlPanelsOperation();
    const listRoutingControlsOperationDefinition =
      listRoutingControlsOperation();
    const listSafetyRulesOperationDefinition = listSafetyRulesOperation();
    return {
      /** Create a new cluster. A cluster is a set of redundant Regional endpoints against which you can run API calls to update or get the state of one or more routing controls. Each cluster has a name, status, Amazon Resource Name (ARN), and an array of the five cluster endpoints (one for each supported Amazon Web Services Region) that you can use with API calls to the cluster data plane. */
      createCluster: bindOperation(createClusterOperation()),
      /** Creates a new control panel. A control panel represents a group of routing controls that can be changed together in a single transaction. You can use a control panel to centrally view the operational status of applications across your organization, and trigger multi-app failovers in a single transaction, for example, to fail over an Availability Zone or Amazon Web Services Region. */
      createControlPanel: bindOperation(createControlPanelOperation()),
      /** Creates a new routing control. */
      createRoutingControl: bindOperation(createRoutingControlOperation()),
      /** Creates a safety rule in a control panel. Safety rules let you add safeguards around changing routing control states, and for enabling and disabling routing controls, to help prevent unexpected outcomes. */
      createSafetyRule: bindOperation(createSafetyRuleOperation()),
      /** Delete a cluster. Success means AWS accepted the request. */
      deleteCluster: bindOperation(deleteClusterOperation()),
      /** Deletes a control panel. Success means AWS accepted the request. */
      deleteControlPanel: bindOperation(deleteControlPanelOperation()),
      /** Deletes a routing control. Success means AWS accepted the request. */
      deleteRoutingControl: bindOperation(deleteRoutingControlOperation()),
      /** Deletes a safety rule. Success means AWS accepted the request. */
      deleteSafetyRule: bindOperation(deleteSafetyRuleOperation()),
      /** Display the details about a cluster. The response includes the cluster name, endpoints, status, and Amazon Resource Name (ARN). */
      describeCluster: bindOperation(describeClusterOperation()),
      /** Displays details about a control panel. */
      describeControlPanel: bindOperation(describeControlPanelOperation()),
      /** Displays details about a routing control. A routing control has one of two states: ON and OFF. You can map the routing control state to the state of an Amazon Route 53 health check, which can be used to control routing. */
      describeRoutingControl: bindOperation(describeRoutingControlOperation()),
      /** Returns information about a safety rule. */
      describeSafetyRule: bindOperation(describeSafetyRuleOperation()),
      /** Get information about the resource policy for a cluster. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Returns an array of all Amazon Route 53 health checks associated with a specific routing control. This call returns one page. Use listAssociatedRoute53HealthChecksPages to read subsequent pages. */
      listAssociatedRoute53HealthChecks: bindOperation(
        listAssociatedRoute53HealthChecksOperationDefinition,
      ),
      /** Returns an array of all the clusters in an account. This call returns one page. Use listClustersPages to read subsequent pages. */
      listClusters: bindOperation(listClustersOperationDefinition),
      /** Returns an array of control panels in an account or in a cluster. This call returns one page. Use listControlPanelsPages to read subsequent pages. */
      listControlPanels: bindOperation(listControlPanelsOperationDefinition),
      /** Returns an array of routing controls for a control panel. A routing control is an Amazon Route 53 Application Recovery Controller construct that has one of two states: ON and OFF. You can map the routing control state to the state of an Amazon Route 53 health check, which can be used to control routing. This call returns one page. Use listRoutingControlsPages to read subsequent pages. */
      listRoutingControls: bindOperation(
        listRoutingControlsOperationDefinition,
      ),
      /** List the safety rules (the assertion rules and gating rules) that you've defined for the routing controls in a control panel. This call returns one page. Use listSafetyRulesPages to read subsequent pages. */
      listSafetyRules: bindOperation(listSafetyRulesOperationDefinition),
      /** Lists the tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds a tag to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing cluster. You can only update the network type of a cluster. */
      updateCluster: bindOperation(updateClusterOperation()),
      /** Updates a control panel. The only update you can make to a control panel is to change the name of the control panel. */
      updateControlPanel: bindOperation(updateControlPanelOperation()),
      /** Updates a routing control. You can only update the name of the routing control. To get or update the routing control state, see the Recovery Cluster (data plane) API actions for Amazon Route 53 Application Recovery Controller. */
      updateRoutingControl: bindOperation(updateRoutingControlOperation()),
      /** Update a safety rule (an assertion rule or gating rule). You can only update the name and the waiting period for a safety rule. To make other updates, delete the safety rule and create a new one. */
      updateSafetyRule: bindOperation(updateSafetyRuleOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssociatedRoute53HealthChecksPages: bindOperationPages(
        listAssociatedRoute53HealthChecksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listClustersPages: bindOperationPages(listClustersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listControlPanelsPages: bindOperationPages(
        listControlPanelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRoutingControlsPages: bindOperationPages(
        listRoutingControlsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSafetyRulesPages: bindOperationPages(
        listSafetyRulesOperationDefinition,
      ),
    };
  });

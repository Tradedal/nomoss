import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateAddonInstanceRequest as Schemas_CreateAddonInstanceRequest,
  CreateAddonInstanceResponse as Schemas_CreateAddonInstanceResponse,
  CreateAddonSubscriptionRequest as Schemas_CreateAddonSubscriptionRequest,
  CreateAddonSubscriptionResponse as Schemas_CreateAddonSubscriptionResponse,
  CreateAddressListImportJobRequest as Schemas_CreateAddressListImportJobRequest,
  CreateAddressListImportJobResponse as Schemas_CreateAddressListImportJobResponse,
  CreateAddressListRequest as Schemas_CreateAddressListRequest,
  CreateAddressListResponse as Schemas_CreateAddressListResponse,
  CreateArchiveRequest as Schemas_CreateArchiveRequest,
  CreateArchiveResponse as Schemas_CreateArchiveResponse,
  CreateIngressPointRequest as Schemas_CreateIngressPointRequest,
  CreateIngressPointResponse as Schemas_CreateIngressPointResponse,
  CreateRelayRequest as Schemas_CreateRelayRequest,
  CreateRelayResponse as Schemas_CreateRelayResponse,
  CreateRuleSetRequest as Schemas_CreateRuleSetRequest,
  CreateRuleSetResponse as Schemas_CreateRuleSetResponse,
  CreateTrafficPolicyRequest as Schemas_CreateTrafficPolicyRequest,
  CreateTrafficPolicyResponse as Schemas_CreateTrafficPolicyResponse,
  DeleteAddonInstanceRequest as Schemas_DeleteAddonInstanceRequest,
  DeleteAddonSubscriptionRequest as Schemas_DeleteAddonSubscriptionRequest,
  DeleteAddressListRequest as Schemas_DeleteAddressListRequest,
  DeleteArchiveRequest as Schemas_DeleteArchiveRequest,
  DeleteIngressPointRequest as Schemas_DeleteIngressPointRequest,
  DeleteRelayRequest as Schemas_DeleteRelayRequest,
  DeleteRuleSetRequest as Schemas_DeleteRuleSetRequest,
  DeleteTrafficPolicyRequest as Schemas_DeleteTrafficPolicyRequest,
  DeregisterMemberFromAddressListRequest as Schemas_DeregisterMemberFromAddressListRequest,
  GetAddonInstanceRequest as Schemas_GetAddonInstanceRequest,
  GetAddonInstanceResponse as Schemas_GetAddonInstanceResponse,
  GetAddonSubscriptionRequest as Schemas_GetAddonSubscriptionRequest,
  GetAddonSubscriptionResponse as Schemas_GetAddonSubscriptionResponse,
  GetAddressListImportJobRequest as Schemas_GetAddressListImportJobRequest,
  GetAddressListImportJobResponse as Schemas_GetAddressListImportJobResponse,
  GetAddressListRequest as Schemas_GetAddressListRequest,
  GetAddressListResponse as Schemas_GetAddressListResponse,
  GetArchiveExportRequest as Schemas_GetArchiveExportRequest,
  GetArchiveExportResponse as Schemas_GetArchiveExportResponse,
  GetArchiveMessageContentRequest as Schemas_GetArchiveMessageContentRequest,
  GetArchiveMessageContentResponse as Schemas_GetArchiveMessageContentResponse,
  GetArchiveMessageRequest as Schemas_GetArchiveMessageRequest,
  GetArchiveMessageResponse as Schemas_GetArchiveMessageResponse,
  GetArchiveRequest as Schemas_GetArchiveRequest,
  GetArchiveResponse as Schemas_GetArchiveResponse,
  GetArchiveSearchRequest as Schemas_GetArchiveSearchRequest,
  GetArchiveSearchResponse as Schemas_GetArchiveSearchResponse,
  GetArchiveSearchResultsRequest as Schemas_GetArchiveSearchResultsRequest,
  GetArchiveSearchResultsResponse as Schemas_GetArchiveSearchResultsResponse,
  GetIngressPointRequest as Schemas_GetIngressPointRequest,
  GetIngressPointResponse as Schemas_GetIngressPointResponse,
  GetMemberOfAddressListRequest as Schemas_GetMemberOfAddressListRequest,
  GetMemberOfAddressListResponse as Schemas_GetMemberOfAddressListResponse,
  GetRelayRequest as Schemas_GetRelayRequest,
  GetRelayResponse as Schemas_GetRelayResponse,
  GetRuleSetRequest as Schemas_GetRuleSetRequest,
  GetRuleSetResponse as Schemas_GetRuleSetResponse,
  GetTrafficPolicyRequest as Schemas_GetTrafficPolicyRequest,
  GetTrafficPolicyResponse as Schemas_GetTrafficPolicyResponse,
  ListAddonInstancesRequest as Schemas_ListAddonInstancesRequest,
  ListAddonInstancesResponse as Schemas_ListAddonInstancesResponse,
  ListAddonSubscriptionsRequest as Schemas_ListAddonSubscriptionsRequest,
  ListAddonSubscriptionsResponse as Schemas_ListAddonSubscriptionsResponse,
  ListAddressListImportJobsRequest as Schemas_ListAddressListImportJobsRequest,
  ListAddressListImportJobsResponse as Schemas_ListAddressListImportJobsResponse,
  ListAddressListsRequest as Schemas_ListAddressListsRequest,
  ListAddressListsResponse as Schemas_ListAddressListsResponse,
  ListArchiveExportsRequest as Schemas_ListArchiveExportsRequest,
  ListArchiveExportsResponse as Schemas_ListArchiveExportsResponse,
  ListArchiveSearchesRequest as Schemas_ListArchiveSearchesRequest,
  ListArchiveSearchesResponse as Schemas_ListArchiveSearchesResponse,
  ListArchivesRequest as Schemas_ListArchivesRequest,
  ListArchivesResponse as Schemas_ListArchivesResponse,
  ListIngressPointsRequest as Schemas_ListIngressPointsRequest,
  ListIngressPointsResponse as Schemas_ListIngressPointsResponse,
  ListMembersOfAddressListRequest as Schemas_ListMembersOfAddressListRequest,
  ListMembersOfAddressListResponse as Schemas_ListMembersOfAddressListResponse,
  ListRelaysRequest as Schemas_ListRelaysRequest,
  ListRelaysResponse as Schemas_ListRelaysResponse,
  ListRuleSetsRequest as Schemas_ListRuleSetsRequest,
  ListRuleSetsResponse as Schemas_ListRuleSetsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListTrafficPoliciesRequest as Schemas_ListTrafficPoliciesRequest,
  ListTrafficPoliciesResponse as Schemas_ListTrafficPoliciesResponse,
  RegisterMemberToAddressListRequest as Schemas_RegisterMemberToAddressListRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartAddressListImportJobRequest as Schemas_StartAddressListImportJobRequest,
  StartArchiveExportRequest as Schemas_StartArchiveExportRequest,
  StartArchiveExportResponse as Schemas_StartArchiveExportResponse,
  StartArchiveSearchRequest as Schemas_StartArchiveSearchRequest,
  StartArchiveSearchResponse as Schemas_StartArchiveSearchResponse,
  StopAddressListImportJobRequest as Schemas_StopAddressListImportJobRequest,
  StopArchiveExportRequest as Schemas_StopArchiveExportRequest,
  StopArchiveSearchRequest as Schemas_StopArchiveSearchRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateArchiveRequest as Schemas_UpdateArchiveRequest,
  UpdateIngressPointRequest as Schemas_UpdateIngressPointRequest,
  UpdateRelayRequest as Schemas_UpdateRelayRequest,
  UpdateRuleSetRequest as Schemas_UpdateRuleSetRequest,
  UpdateTrafficPolicyRequest as Schemas_UpdateTrafficPolicyRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const mailManagerService: AwsServiceDefinition = {
  service: "com.amazonaws.mailmanager#MailManagerSvc",
  version: "2023-10-17",
  protocol: "awsJson1_0",
  signingName: "ses",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mail-manager.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mail-manager.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mail-manager.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mail-manager.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mail-manager.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mail-manager.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mail-manager-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mail-manager-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mail-manager-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mail-manager-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mail-manager-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mail-manager-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mail-manager.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mail-manager.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mail-manager.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mail-manager.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mail-manager.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mail-manager.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mail-manager-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mail-manager-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mail-manager-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mail-manager-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mail-manager-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mail-manager-fips.{region}.api.amazonwebservices.eu",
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

const mailManagerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const mailManagerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const mailManagerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const mailManagerErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const mailManagerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const mailManagerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const createAddonInstanceOperation = () =>
  ({
    name: "CreateAddonInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.CreateAddonInstance",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateAddonInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateAddonInstanceRequest,
    output: Schemas_CreateAddonInstanceResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorServiceQuotaExceededException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorConflictException,
    ],
  }) as const;

const createAddonSubscriptionOperation = () =>
  ({
    name: "CreateAddonSubscription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.CreateAddonSubscription",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateAddonSubscriptionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateAddonSubscriptionRequest,
    output: Schemas_CreateAddonSubscriptionResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorServiceQuotaExceededException,
      mailManagerErrorConflictException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const createAddressListOperation = () =>
  ({
    name: "CreateAddressList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.CreateAddressList",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateAddressListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateAddressListRequest,
    output: Schemas_CreateAddressListResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorServiceQuotaExceededException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorConflictException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const createAddressListImportJobOperation = () =>
  ({
    name: "CreateAddressListImportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.CreateAddressListImportJob",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateAddressListImportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateAddressListImportJobRequest,
    output: Schemas_CreateAddressListImportJobResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const createArchiveOperation = () =>
  ({
    name: "CreateArchive",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.CreateArchive",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateArchiveRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateArchiveRequest,
    output: Schemas_CreateArchiveResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorServiceQuotaExceededException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorConflictException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const createIngressPointOperation = () =>
  ({
    name: "CreateIngressPoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.CreateIngressPoint",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateIngressPointRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateIngressPointRequest,
    output: Schemas_CreateIngressPointResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorServiceQuotaExceededException,
      mailManagerErrorConflictException,
    ],
  }) as const;

const createRelayOperation = () =>
  ({
    name: "CreateRelay",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.CreateRelay",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateRelayRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateRelayRequest,
    output: Schemas_CreateRelayResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorServiceQuotaExceededException,
      mailManagerErrorConflictException,
    ],
  }) as const;

const createRuleSetOperation = () =>
  ({
    name: "CreateRuleSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.CreateRuleSet",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateRuleSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateRuleSetRequest,
    output: Schemas_CreateRuleSetResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorServiceQuotaExceededException,
      mailManagerErrorConflictException,
    ],
  }) as const;

const createTrafficPolicyOperation = () =>
  ({
    name: "CreateTrafficPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.CreateTrafficPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateTrafficPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateTrafficPolicyRequest,
    output: Schemas_CreateTrafficPolicyResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorServiceQuotaExceededException,
      mailManagerErrorConflictException,
    ],
  }) as const;

const deleteAddonInstanceOperation = () =>
  ({
    name: "DeleteAddonInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.DeleteAddonInstance",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteAddonInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteAddonInstanceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorConflictException,
    ],
  }) as const;

const deleteAddonSubscriptionOperation = () =>
  ({
    name: "DeleteAddonSubscription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.DeleteAddonSubscription",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteAddonSubscriptionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteAddonSubscriptionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorConflictException,
    ],
  }) as const;

const deleteAddressListOperation = () =>
  ({
    name: "DeleteAddressList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.DeleteAddressList",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteAddressListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteAddressListRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorConflictException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const deleteArchiveOperation = () =>
  ({
    name: "DeleteArchive",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.DeleteArchive",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteArchiveRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteArchiveRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorConflictException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const deleteIngressPointOperation = () =>
  ({
    name: "DeleteIngressPoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.DeleteIngressPoint",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteIngressPointRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteIngressPointRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorConflictException,
    ],
  }) as const;

const deleteRelayOperation = () =>
  ({
    name: "DeleteRelay",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.DeleteRelay",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteRelayRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteRelayRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorConflictException,
    ],
  }) as const;

const deleteRuleSetOperation = () =>
  ({
    name: "DeleteRuleSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.DeleteRuleSet",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteRuleSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteRuleSetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorConflictException,
    ],
  }) as const;

const deleteTrafficPolicyOperation = () =>
  ({
    name: "DeleteTrafficPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.DeleteTrafficPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteTrafficPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteTrafficPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorConflictException,
    ],
  }) as const;

const deregisterMemberFromAddressListOperation = () =>
  ({
    name: "DeregisterMemberFromAddressList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.DeregisterMemberFromAddressList",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeregisterMemberFromAddressListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeregisterMemberFromAddressListRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorConflictException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const getAddonInstanceOperation = () =>
  ({
    name: "GetAddonInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.GetAddonInstance",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetAddonInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAddonInstanceRequest,
    output: Schemas_GetAddonInstanceResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorResourceNotFoundException,
    ],
  }) as const;

const getAddonSubscriptionOperation = () =>
  ({
    name: "GetAddonSubscription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.GetAddonSubscription",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetAddonSubscriptionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAddonSubscriptionRequest,
    output: Schemas_GetAddonSubscriptionResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorResourceNotFoundException,
    ],
  }) as const;

const getAddressListOperation = () =>
  ({
    name: "GetAddressList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.GetAddressList",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetAddressListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAddressListRequest,
    output: Schemas_GetAddressListResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const getAddressListImportJobOperation = () =>
  ({
    name: "GetAddressListImportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.GetAddressListImportJob",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetAddressListImportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAddressListImportJobRequest,
    output: Schemas_GetAddressListImportJobResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const getArchiveOperation = () =>
  ({
    name: "GetArchive",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.GetArchive",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetArchiveRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetArchiveRequest,
    output: Schemas_GetArchiveResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const getArchiveExportOperation = () =>
  ({
    name: "GetArchiveExport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.GetArchiveExport",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetArchiveExportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetArchiveExportRequest,
    output: Schemas_GetArchiveExportResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const getArchiveMessageOperation = () =>
  ({
    name: "GetArchiveMessage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.GetArchiveMessage",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetArchiveMessageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetArchiveMessageRequest,
    output: Schemas_GetArchiveMessageResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const getArchiveMessageContentOperation = () =>
  ({
    name: "GetArchiveMessageContent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.GetArchiveMessageContent",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetArchiveMessageContentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetArchiveMessageContentRequest,
    output: Schemas_GetArchiveMessageContentResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const getArchiveSearchOperation = () =>
  ({
    name: "GetArchiveSearch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.GetArchiveSearch",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetArchiveSearchRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetArchiveSearchRequest,
    output: Schemas_GetArchiveSearchResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const getArchiveSearchResultsOperation = () =>
  ({
    name: "GetArchiveSearchResults",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.GetArchiveSearchResults",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetArchiveSearchResultsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetArchiveSearchResultsRequest,
    output: Schemas_GetArchiveSearchResultsResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorConflictException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const getIngressPointOperation = () =>
  ({
    name: "GetIngressPoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.GetIngressPoint",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetIngressPointRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetIngressPointRequest,
    output: Schemas_GetIngressPointResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorResourceNotFoundException,
    ],
  }) as const;

const getMemberOfAddressListOperation = () =>
  ({
    name: "GetMemberOfAddressList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.GetMemberOfAddressList",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetMemberOfAddressListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetMemberOfAddressListRequest,
    output: Schemas_GetMemberOfAddressListResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const getRelayOperation = () =>
  ({
    name: "GetRelay",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.GetRelay",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetRelayRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetRelayRequest,
    output: Schemas_GetRelayResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorResourceNotFoundException,
    ],
  }) as const;

const getRuleSetOperation = () =>
  ({
    name: "GetRuleSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.GetRuleSet",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetRuleSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetRuleSetRequest,
    output: Schemas_GetRuleSetResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorResourceNotFoundException,
    ],
  }) as const;

const getTrafficPolicyOperation = () =>
  ({
    name: "GetTrafficPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.GetTrafficPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetTrafficPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetTrafficPolicyRequest,
    output: Schemas_GetTrafficPolicyResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorResourceNotFoundException,
    ],
  }) as const;

const listAddonInstancesOperation = () =>
  ({
    name: "ListAddonInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.ListAddonInstances",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAddonInstancesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAddonInstancesRequest,
    output: Schemas_ListAddonInstancesResponse,
    errors: [mailManagerErrorValidationException],
  }) as const;

const listAddonSubscriptionsOperation = () =>
  ({
    name: "ListAddonSubscriptions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.ListAddonSubscriptions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAddonSubscriptionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAddonSubscriptionsRequest,
    output: Schemas_ListAddonSubscriptionsResponse,
    errors: [mailManagerErrorValidationException],
  }) as const;

const listAddressListImportJobsOperation = () =>
  ({
    name: "ListAddressListImportJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.ListAddressListImportJobs",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAddressListImportJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAddressListImportJobsRequest,
    output: Schemas_ListAddressListImportJobsResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const listAddressListsOperation = () =>
  ({
    name: "ListAddressLists",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.ListAddressLists",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAddressListsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAddressListsRequest,
    output: Schemas_ListAddressListsResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const listArchiveExportsOperation = () =>
  ({
    name: "ListArchiveExports",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.ListArchiveExports",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListArchiveExportsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListArchiveExportsRequest,
    output: Schemas_ListArchiveExportsResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const listArchiveSearchesOperation = () =>
  ({
    name: "ListArchiveSearches",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.ListArchiveSearches",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListArchiveSearchesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListArchiveSearchesRequest,
    output: Schemas_ListArchiveSearchesResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const listArchivesOperation = () =>
  ({
    name: "ListArchives",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.ListArchives",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListArchivesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListArchivesRequest,
    output: Schemas_ListArchivesResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const listIngressPointsOperation = () =>
  ({
    name: "ListIngressPoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.ListIngressPoints",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListIngressPointsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListIngressPointsRequest,
    output: Schemas_ListIngressPointsResponse,
    errors: [mailManagerErrorValidationException],
  }) as const;

const listMembersOfAddressListOperation = () =>
  ({
    name: "ListMembersOfAddressList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.ListMembersOfAddressList",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListMembersOfAddressListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListMembersOfAddressListRequest,
    output: Schemas_ListMembersOfAddressListResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const listRelaysOperation = () =>
  ({
    name: "ListRelays",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.ListRelays",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListRelaysRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListRelaysRequest,
    output: Schemas_ListRelaysResponse,
    errors: [mailManagerErrorValidationException],
  }) as const;

const listRuleSetsOperation = () =>
  ({
    name: "ListRuleSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.ListRuleSets",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListRuleSetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListRuleSetsRequest,
    output: Schemas_ListRuleSetsResponse,
    errors: [mailManagerErrorValidationException],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorResourceNotFoundException,
    ],
  }) as const;

const listTrafficPoliciesOperation = () =>
  ({
    name: "ListTrafficPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.ListTrafficPolicies",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListTrafficPoliciesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTrafficPoliciesRequest,
    output: Schemas_ListTrafficPoliciesResponse,
    errors: [mailManagerErrorValidationException],
  }) as const;

const registerMemberToAddressListOperation = () =>
  ({
    name: "RegisterMemberToAddressList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.RegisterMemberToAddressList",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RegisterMemberToAddressListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RegisterMemberToAddressListRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorServiceQuotaExceededException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorConflictException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const startAddressListImportJobOperation = () =>
  ({
    name: "StartAddressListImportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.StartAddressListImportJob",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StartAddressListImportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartAddressListImportJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorServiceQuotaExceededException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorConflictException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const startArchiveExportOperation = () =>
  ({
    name: "StartArchiveExport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.StartArchiveExport",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StartArchiveExportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartArchiveExportRequest,
    output: Schemas_StartArchiveExportResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorServiceQuotaExceededException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const startArchiveSearchOperation = () =>
  ({
    name: "StartArchiveSearch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.StartArchiveSearch",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StartArchiveSearchRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartArchiveSearchRequest,
    output: Schemas_StartArchiveSearchResponse,
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorServiceQuotaExceededException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorConflictException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const stopAddressListImportJobOperation = () =>
  ({
    name: "StopAddressListImportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.StopAddressListImportJob",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StopAddressListImportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StopAddressListImportJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorConflictException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const stopArchiveExportOperation = () =>
  ({
    name: "StopArchiveExport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.StopArchiveExport",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StopArchiveExportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StopArchiveExportRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const stopArchiveSearchOperation = () =>
  ({
    name: "StopArchiveSearch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.StopArchiveSearch",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StopArchiveSearchRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StopArchiveSearchRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorServiceQuotaExceededException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorConflictException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorConflictException,
    ],
  }) as const;

const updateArchiveOperation = () =>
  ({
    name: "UpdateArchive",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.UpdateArchive",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateArchiveRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateArchiveRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorServiceQuotaExceededException,
      mailManagerErrorAccessDeniedException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorConflictException,
      mailManagerErrorThrottlingException,
    ],
  }) as const;

const updateIngressPointOperation = () =>
  ({
    name: "UpdateIngressPoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.UpdateIngressPoint",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateIngressPointRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateIngressPointRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorConflictException,
    ],
  }) as const;

const updateRelayOperation = () =>
  ({
    name: "UpdateRelay",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.UpdateRelay",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateRelayRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateRelayRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorConflictException,
    ],
  }) as const;

const updateRuleSetOperation = () =>
  ({
    name: "UpdateRuleSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.UpdateRuleSet",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateRuleSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateRuleSetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorConflictException,
    ],
  }) as const;

const updateTrafficPolicyOperation = () =>
  ({
    name: "UpdateTrafficPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MailManagerSvc.UpdateTrafficPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateTrafficPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateTrafficPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorConflictException,
    ],
  }) as const;

/** Creates an Add On instance for the subscription indicated in the request. The resulting Amazon Resource Name (ARN) can be used in a conditional statement for a rule set or traffic policy. */
export const makeCreateAddonInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(createAddonInstanceOperation()),
  );

/** Creates a subscription for an Add On representing the acceptance of its terms of use and additional pricing. The subscription can then be used to create an instance for use in rule sets or traffic policies. */
export const makeCreateAddonSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(createAddonSubscriptionOperation()),
  );

/** Creates a new address list. */
export const makeCreateAddressList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(createAddressListOperation()),
  );

/** Creates an import job for an address list. */
export const makeCreateAddressListImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(
      createAddressListImportJobOperation(),
    ),
  );

/** Creates a new email archive resource for storing and retaining emails. */
export const makeCreateArchive = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(createArchiveOperation()),
  );

/** Provision a new ingress endpoint resource. */
export const makeCreateIngressPoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(createIngressPointOperation()),
  );

/** Creates a relay resource which can be used in rules to relay incoming emails to defined relay destinations. */
export const makeCreateRelay = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(createRelayOperation()),
  );

/** Provision a new rule set. */
export const makeCreateRuleSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(createRuleSetOperation()),
  );

/** Provision a new traffic policy resource. */
export const makeCreateTrafficPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(createTrafficPolicyOperation()),
  );

/** Deletes an Add On instance. Success means AWS accepted the request. */
export const makeDeleteAddonInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(deleteAddonInstanceOperation()),
  );

/** Deletes an Add On subscription. Success means AWS accepted the request. */
export const makeDeleteAddonSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(deleteAddonSubscriptionOperation()),
  );

/** Deletes an address list. Success means AWS accepted the request. */
export const makeDeleteAddressList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(deleteAddressListOperation()),
  );

/** Initiates deletion of an email archive. This changes the archive state to pending deletion. In this state, no new emails can be added, and existing archived emails become inaccessible (search, export, download). The archive and all of its contents will be permanently deleted 30 days after entering the pending deletion state, regardless of the configured retention period. Success means AWS accepted the request. */
export const makeDeleteArchive = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(deleteArchiveOperation()),
  );

/** Delete an ingress endpoint resource. Success means AWS accepted the request. */
export const makeDeleteIngressPoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(deleteIngressPointOperation()),
  );

/** Deletes an existing relay resource. Success means AWS accepted the request. */
export const makeDeleteRelay = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(deleteRelayOperation()),
  );

/** Delete a rule set. Success means AWS accepted the request. */
export const makeDeleteRuleSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(deleteRuleSetOperation()),
  );

/** Delete a traffic policy resource. Success means AWS accepted the request. */
export const makeDeleteTrafficPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(deleteTrafficPolicyOperation()),
  );

/** Removes a member from an address list. Success means AWS accepted the request. */
export const makeDeregisterMemberFromAddressList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(
      deregisterMemberFromAddressListOperation(),
    ),
  );

/** Gets detailed information about an Add On instance. */
export const makeGetAddonInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getAddonInstanceOperation()),
  );

/** Gets detailed information about an Add On subscription. */
export const makeGetAddonSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getAddonSubscriptionOperation()),
  );

/** Fetch attributes of an address list. */
export const makeGetAddressList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getAddressListOperation()),
  );

/** Fetch attributes of an import job. */
export const makeGetAddressListImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getAddressListImportJobOperation()),
  );

/** Retrieves the full details and current state of a specified email archive. */
export const makeGetArchive = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getArchiveOperation()),
  );

/** Retrieves the details and current status of a specific email archive export job. */
export const makeGetArchiveExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getArchiveExportOperation()),
  );

/** Returns a pre-signed URL that provides temporary download access to the specific email message stored in the archive. */
export const makeGetArchiveMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getArchiveMessageOperation()),
  );

/** Returns the textual content of a specific email message stored in the archive. Attachments are not included. */
export const makeGetArchiveMessageContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getArchiveMessageContentOperation()),
  );

/** Retrieves the details and current status of a specific email archive search job. */
export const makeGetArchiveSearch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getArchiveSearchOperation()),
  );

/** Returns the results of a completed email archive search job. */
export const makeGetArchiveSearchResults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getArchiveSearchResultsOperation()),
  );

/** Fetch ingress endpoint resource attributes. */
export const makeGetIngressPoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getIngressPointOperation()),
  );

/** Fetch attributes of a member in an address list. */
export const makeGetMemberOfAddressList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getMemberOfAddressListOperation()),
  );

/** Fetch the relay resource and it's attributes. */
export const makeGetRelay = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getRelayOperation()),
  );

/** Fetch attributes of a rule set. */
export const makeGetRuleSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getRuleSetOperation()),
  );

/** Fetch attributes of a traffic policy resource. */
export const makeGetTrafficPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getTrafficPolicyOperation()),
  );

/** Lists all Add On instances in your account. This call returns one page. Use listAddonInstancesPages to read subsequent pages. */
export const makeListAddonInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listAddonInstancesOperation()),
  );

/** Lists all Add On subscriptions in your account. This call returns one page. Use listAddonSubscriptionsPages to read subsequent pages. */
export const makeListAddonSubscriptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listAddonSubscriptionsOperation()),
  );

/** Lists jobs for an address list. This call returns one page. Use listAddressListImportJobsPages to read subsequent pages. */
export const makeListAddressListImportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listAddressListImportJobsOperation()),
  );

/** Lists address lists for this account. This call returns one page. Use listAddressListsPages to read subsequent pages. */
export const makeListAddressLists = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listAddressListsOperation()),
  );

/** Returns a list of email archive export jobs. This call returns one page. Use listArchiveExportsPages to read subsequent pages. */
export const makeListArchiveExports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listArchiveExportsOperation()),
  );

/** Returns a list of email archive search jobs. This call returns one page. Use listArchiveSearchesPages to read subsequent pages. */
export const makeListArchiveSearches = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listArchiveSearchesOperation()),
  );

/** Returns a list of all email archives in your account. This call returns one page. Use listArchivesPages to read subsequent pages. */
export const makeListArchives = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listArchivesOperation()),
  );

/** List all ingress endpoint resources. This call returns one page. Use listIngressPointsPages to read subsequent pages. */
export const makeListIngressPoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listIngressPointsOperation()),
  );

/** Lists members of an address list. This call returns one page. Use listMembersOfAddressListPages to read subsequent pages. */
export const makeListMembersOfAddressList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listMembersOfAddressListOperation()),
  );

/** Lists all the existing relay resources. This call returns one page. Use listRelaysPages to read subsequent pages. */
export const makeListRelays = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listRelaysOperation()),
  );

/** List rule sets for this account. This call returns one page. Use listRuleSetsPages to read subsequent pages. */
export const makeListRuleSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listRuleSetsOperation()),
  );

/** Retrieves the list of tags (keys and values) assigned to the resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listTagsForResourceOperation()),
  );

/** List traffic policy resources. This call returns one page. Use listTrafficPoliciesPages to read subsequent pages. */
export const makeListTrafficPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listTrafficPoliciesOperation()),
  );

/** Adds a member to an address list. Success means AWS accepted the request. */
export const makeRegisterMemberToAddressList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(
      registerMemberToAddressListOperation(),
    ),
  );

/** Starts an import job for an address list. Success means AWS accepted the request. */
export const makeStartAddressListImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(startAddressListImportJobOperation()),
  );

/** Initiates an export of emails from the specified archive. */
export const makeStartArchiveExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(startArchiveExportOperation()),
  );

/** Initiates a search across emails in the specified archive. */
export const makeStartArchiveSearch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(startArchiveSearchOperation()),
  );

/** Stops an ongoing import job for an address list. Success means AWS accepted the request. */
export const makeStopAddressListImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(stopAddressListImportJobOperation()),
  );

/** Stops an in-progress export of emails from an archive. Success means AWS accepted the request. */
export const makeStopArchiveExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(stopArchiveExportOperation()),
  );

/** Stops an in-progress archive search job. Success means AWS accepted the request. */
export const makeStopArchiveSearch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(stopArchiveSearchOperation()),
  );

/** Adds one or more tags (keys and values) to a specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(tagResourceOperation()),
  );

/** Remove one or more tags (keys and values) from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(untagResourceOperation()),
  );

/** Updates the attributes of an existing email archive. Success means AWS accepted the request. */
export const makeUpdateArchive = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(updateArchiveOperation()),
  );

/** Update attributes of a provisioned ingress endpoint resource. Success means AWS accepted the request. */
export const makeUpdateIngressPoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(updateIngressPointOperation()),
  );

/** Updates the attributes of an existing relay resource. Success means AWS accepted the request. */
export const makeUpdateRelay = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(updateRelayOperation()),
  );

/** Update attributes of an already provisioned rule set. Success means AWS accepted the request. */
export const makeUpdateRuleSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(updateRuleSetOperation()),
  );

/** Update attributes of an already provisioned traffic policy resource. Success means AWS accepted the request. */
export const makeUpdateTrafficPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(updateTrafficPolicyOperation()),
  );

/** The makeMailManagerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMailManagerClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(mailManagerService);
    const bindOperationPages = aws.bindOperationPages(mailManagerService);
    const listAddonInstancesOperationDefinition = listAddonInstancesOperation();
    const listAddonSubscriptionsOperationDefinition =
      listAddonSubscriptionsOperation();
    const listAddressListImportJobsOperationDefinition =
      listAddressListImportJobsOperation();
    const listAddressListsOperationDefinition = listAddressListsOperation();
    const listArchiveExportsOperationDefinition = listArchiveExportsOperation();
    const listArchiveSearchesOperationDefinition =
      listArchiveSearchesOperation();
    const listArchivesOperationDefinition = listArchivesOperation();
    const listIngressPointsOperationDefinition = listIngressPointsOperation();
    const listMembersOfAddressListOperationDefinition =
      listMembersOfAddressListOperation();
    const listRelaysOperationDefinition = listRelaysOperation();
    const listRuleSetsOperationDefinition = listRuleSetsOperation();
    const listTrafficPoliciesOperationDefinition =
      listTrafficPoliciesOperation();
    return {
      /** Creates an Add On instance for the subscription indicated in the request. The resulting Amazon Resource Name (ARN) can be used in a conditional statement for a rule set or traffic policy. */
      createAddonInstance: bindOperation(createAddonInstanceOperation()),
      /** Creates a subscription for an Add On representing the acceptance of its terms of use and additional pricing. The subscription can then be used to create an instance for use in rule sets or traffic policies. */
      createAddonSubscription: bindOperation(
        createAddonSubscriptionOperation(),
      ),
      /** Creates a new address list. */
      createAddressList: bindOperation(createAddressListOperation()),
      /** Creates an import job for an address list. */
      createAddressListImportJob: bindOperation(
        createAddressListImportJobOperation(),
      ),
      /** Creates a new email archive resource for storing and retaining emails. */
      createArchive: bindOperation(createArchiveOperation()),
      /** Provision a new ingress endpoint resource. */
      createIngressPoint: bindOperation(createIngressPointOperation()),
      /** Creates a relay resource which can be used in rules to relay incoming emails to defined relay destinations. */
      createRelay: bindOperation(createRelayOperation()),
      /** Provision a new rule set. */
      createRuleSet: bindOperation(createRuleSetOperation()),
      /** Provision a new traffic policy resource. */
      createTrafficPolicy: bindOperation(createTrafficPolicyOperation()),
      /** Deletes an Add On instance. Success means AWS accepted the request. */
      deleteAddonInstance: bindOperation(deleteAddonInstanceOperation()),
      /** Deletes an Add On subscription. Success means AWS accepted the request. */
      deleteAddonSubscription: bindOperation(
        deleteAddonSubscriptionOperation(),
      ),
      /** Deletes an address list. Success means AWS accepted the request. */
      deleteAddressList: bindOperation(deleteAddressListOperation()),
      /** Initiates deletion of an email archive. This changes the archive state to pending deletion. In this state, no new emails can be added, and existing archived emails become inaccessible (search, export, download). The archive and all of its contents will be permanently deleted 30 days after entering the pending deletion state, regardless of the configured retention period. Success means AWS accepted the request. */
      deleteArchive: bindOperation(deleteArchiveOperation()),
      /** Delete an ingress endpoint resource. Success means AWS accepted the request. */
      deleteIngressPoint: bindOperation(deleteIngressPointOperation()),
      /** Deletes an existing relay resource. Success means AWS accepted the request. */
      deleteRelay: bindOperation(deleteRelayOperation()),
      /** Delete a rule set. Success means AWS accepted the request. */
      deleteRuleSet: bindOperation(deleteRuleSetOperation()),
      /** Delete a traffic policy resource. Success means AWS accepted the request. */
      deleteTrafficPolicy: bindOperation(deleteTrafficPolicyOperation()),
      /** Removes a member from an address list. Success means AWS accepted the request. */
      deregisterMemberFromAddressList: bindOperation(
        deregisterMemberFromAddressListOperation(),
      ),
      /** Gets detailed information about an Add On instance. */
      getAddonInstance: bindOperation(getAddonInstanceOperation()),
      /** Gets detailed information about an Add On subscription. */
      getAddonSubscription: bindOperation(getAddonSubscriptionOperation()),
      /** Fetch attributes of an address list. */
      getAddressList: bindOperation(getAddressListOperation()),
      /** Fetch attributes of an import job. */
      getAddressListImportJob: bindOperation(
        getAddressListImportJobOperation(),
      ),
      /** Retrieves the full details and current state of a specified email archive. */
      getArchive: bindOperation(getArchiveOperation()),
      /** Retrieves the details and current status of a specific email archive export job. */
      getArchiveExport: bindOperation(getArchiveExportOperation()),
      /** Returns a pre-signed URL that provides temporary download access to the specific email message stored in the archive. */
      getArchiveMessage: bindOperation(getArchiveMessageOperation()),
      /** Returns the textual content of a specific email message stored in the archive. Attachments are not included. */
      getArchiveMessageContent: bindOperation(
        getArchiveMessageContentOperation(),
      ),
      /** Retrieves the details and current status of a specific email archive search job. */
      getArchiveSearch: bindOperation(getArchiveSearchOperation()),
      /** Returns the results of a completed email archive search job. */
      getArchiveSearchResults: bindOperation(
        getArchiveSearchResultsOperation(),
      ),
      /** Fetch ingress endpoint resource attributes. */
      getIngressPoint: bindOperation(getIngressPointOperation()),
      /** Fetch attributes of a member in an address list. */
      getMemberOfAddressList: bindOperation(getMemberOfAddressListOperation()),
      /** Fetch the relay resource and it's attributes. */
      getRelay: bindOperation(getRelayOperation()),
      /** Fetch attributes of a rule set. */
      getRuleSet: bindOperation(getRuleSetOperation()),
      /** Fetch attributes of a traffic policy resource. */
      getTrafficPolicy: bindOperation(getTrafficPolicyOperation()),
      /** Lists all Add On instances in your account. This call returns one page. Use listAddonInstancesPages to read subsequent pages. */
      listAddonInstances: bindOperation(listAddonInstancesOperationDefinition),
      /** Lists all Add On subscriptions in your account. This call returns one page. Use listAddonSubscriptionsPages to read subsequent pages. */
      listAddonSubscriptions: bindOperation(
        listAddonSubscriptionsOperationDefinition,
      ),
      /** Lists jobs for an address list. This call returns one page. Use listAddressListImportJobsPages to read subsequent pages. */
      listAddressListImportJobs: bindOperation(
        listAddressListImportJobsOperationDefinition,
      ),
      /** Lists address lists for this account. This call returns one page. Use listAddressListsPages to read subsequent pages. */
      listAddressLists: bindOperation(listAddressListsOperationDefinition),
      /** Returns a list of email archive export jobs. This call returns one page. Use listArchiveExportsPages to read subsequent pages. */
      listArchiveExports: bindOperation(listArchiveExportsOperationDefinition),
      /** Returns a list of email archive search jobs. This call returns one page. Use listArchiveSearchesPages to read subsequent pages. */
      listArchiveSearches: bindOperation(
        listArchiveSearchesOperationDefinition,
      ),
      /** Returns a list of all email archives in your account. This call returns one page. Use listArchivesPages to read subsequent pages. */
      listArchives: bindOperation(listArchivesOperationDefinition),
      /** List all ingress endpoint resources. This call returns one page. Use listIngressPointsPages to read subsequent pages. */
      listIngressPoints: bindOperation(listIngressPointsOperationDefinition),
      /** Lists members of an address list. This call returns one page. Use listMembersOfAddressListPages to read subsequent pages. */
      listMembersOfAddressList: bindOperation(
        listMembersOfAddressListOperationDefinition,
      ),
      /** Lists all the existing relay resources. This call returns one page. Use listRelaysPages to read subsequent pages. */
      listRelays: bindOperation(listRelaysOperationDefinition),
      /** List rule sets for this account. This call returns one page. Use listRuleSetsPages to read subsequent pages. */
      listRuleSets: bindOperation(listRuleSetsOperationDefinition),
      /** Retrieves the list of tags (keys and values) assigned to the resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** List traffic policy resources. This call returns one page. Use listTrafficPoliciesPages to read subsequent pages. */
      listTrafficPolicies: bindOperation(
        listTrafficPoliciesOperationDefinition,
      ),
      /** Adds a member to an address list. Success means AWS accepted the request. */
      registerMemberToAddressList: bindOperation(
        registerMemberToAddressListOperation(),
      ),
      /** Starts an import job for an address list. Success means AWS accepted the request. */
      startAddressListImportJob: bindOperation(
        startAddressListImportJobOperation(),
      ),
      /** Initiates an export of emails from the specified archive. */
      startArchiveExport: bindOperation(startArchiveExportOperation()),
      /** Initiates a search across emails in the specified archive. */
      startArchiveSearch: bindOperation(startArchiveSearchOperation()),
      /** Stops an ongoing import job for an address list. Success means AWS accepted the request. */
      stopAddressListImportJob: bindOperation(
        stopAddressListImportJobOperation(),
      ),
      /** Stops an in-progress export of emails from an archive. Success means AWS accepted the request. */
      stopArchiveExport: bindOperation(stopArchiveExportOperation()),
      /** Stops an in-progress archive search job. Success means AWS accepted the request. */
      stopArchiveSearch: bindOperation(stopArchiveSearchOperation()),
      /** Adds one or more tags (keys and values) to a specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Remove one or more tags (keys and values) from a specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the attributes of an existing email archive. Success means AWS accepted the request. */
      updateArchive: bindOperation(updateArchiveOperation()),
      /** Update attributes of a provisioned ingress endpoint resource. Success means AWS accepted the request. */
      updateIngressPoint: bindOperation(updateIngressPointOperation()),
      /** Updates the attributes of an existing relay resource. Success means AWS accepted the request. */
      updateRelay: bindOperation(updateRelayOperation()),
      /** Update attributes of an already provisioned rule set. Success means AWS accepted the request. */
      updateRuleSet: bindOperation(updateRuleSetOperation()),
      /** Update attributes of an already provisioned traffic policy resource. Success means AWS accepted the request. */
      updateTrafficPolicy: bindOperation(updateTrafficPolicyOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAddonInstancesPages: bindOperationPages(
        listAddonInstancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAddonSubscriptionsPages: bindOperationPages(
        listAddonSubscriptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAddressListImportJobsPages: bindOperationPages(
        listAddressListImportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAddressListsPages: bindOperationPages(
        listAddressListsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listArchiveExportsPages: bindOperationPages(
        listArchiveExportsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listArchiveSearchesPages: bindOperationPages(
        listArchiveSearchesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listArchivesPages: bindOperationPages(listArchivesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIngressPointsPages: bindOperationPages(
        listIngressPointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMembersOfAddressListPages: bindOperationPages(
        listMembersOfAddressListOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRelaysPages: bindOperationPages(listRelaysOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRuleSetsPages: bindOperationPages(listRuleSetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTrafficPoliciesPages: bindOperationPages(
        listTrafficPoliciesOperationDefinition,
      ),
    };
  },
);

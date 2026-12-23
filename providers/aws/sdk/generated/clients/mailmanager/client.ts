import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  ConflictException,
  CreateAddonInstanceRequest,
  CreateAddonInstanceResponse,
  CreateAddonSubscriptionRequest,
  CreateAddonSubscriptionResponse,
  CreateAddressListImportJobRequest,
  CreateAddressListImportJobResponse,
  CreateAddressListRequest,
  CreateAddressListResponse,
  CreateArchiveRequest,
  CreateArchiveResponse,
  CreateIngressPointRequest,
  CreateIngressPointResponse,
  CreateRelayRequest,
  CreateRelayResponse,
  CreateRuleSetRequest,
  CreateRuleSetResponse,
  CreateTrafficPolicyRequest,
  CreateTrafficPolicyResponse,
  DeleteAddonInstanceRequest,
  DeleteAddonSubscriptionRequest,
  DeleteAddressListRequest,
  DeleteArchiveRequest,
  DeleteIngressPointRequest,
  DeleteRelayRequest,
  DeleteRuleSetRequest,
  DeleteTrafficPolicyRequest,
  DeregisterMemberFromAddressListRequest,
  GetAddonInstanceRequest,
  GetAddonInstanceResponse,
  GetAddonSubscriptionRequest,
  GetAddonSubscriptionResponse,
  GetAddressListImportJobRequest,
  GetAddressListImportJobResponse,
  GetAddressListRequest,
  GetAddressListResponse,
  GetArchiveExportRequest,
  GetArchiveExportResponse,
  GetArchiveMessageContentRequest,
  GetArchiveMessageContentResponse,
  GetArchiveMessageRequest,
  GetArchiveMessageResponse,
  GetArchiveRequest,
  GetArchiveResponse,
  GetArchiveSearchRequest,
  GetArchiveSearchResponse,
  GetArchiveSearchResultsRequest,
  GetArchiveSearchResultsResponse,
  GetIngressPointRequest,
  GetIngressPointResponse,
  GetMemberOfAddressListRequest,
  GetMemberOfAddressListResponse,
  GetRelayRequest,
  GetRelayResponse,
  GetRuleSetRequest,
  GetRuleSetResponse,
  GetTrafficPolicyRequest,
  GetTrafficPolicyResponse,
  ListAddonInstancesRequest,
  ListAddonInstancesResponse,
  ListAddonSubscriptionsRequest,
  ListAddonSubscriptionsResponse,
  ListAddressListImportJobsRequest,
  ListAddressListImportJobsResponse,
  ListAddressListsRequest,
  ListAddressListsResponse,
  ListArchiveExportsRequest,
  ListArchiveExportsResponse,
  ListArchiveSearchesRequest,
  ListArchiveSearchesResponse,
  ListArchivesRequest,
  ListArchivesResponse,
  ListIngressPointsRequest,
  ListIngressPointsResponse,
  ListMembersOfAddressListRequest,
  ListMembersOfAddressListResponse,
  ListRelaysRequest,
  ListRelaysResponse,
  ListRuleSetsRequest,
  ListRuleSetsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ListTrafficPoliciesRequest,
  ListTrafficPoliciesResponse,
  RegisterMemberToAddressListRequest,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartAddressListImportJobRequest,
  StartArchiveExportRequest,
  StartArchiveExportResponse,
  StartArchiveSearchRequest,
  StartArchiveSearchResponse,
  StopAddressListImportJobRequest,
  StopArchiveExportRequest,
  StopArchiveSearchRequest,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateArchiveRequest,
  UpdateIngressPointRequest,
  UpdateRelayRequest,
  UpdateRuleSetRequest,
  UpdateTrafficPolicyRequest,
  ValidationException,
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
  schema: ValidationException,
};

const mailManagerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const mailManagerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const mailManagerErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const mailManagerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const mailManagerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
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
      payload: CreateAddonInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateAddonInstanceRequest,
    output: CreateAddonInstanceResponse,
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
      payload: CreateAddonSubscriptionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateAddonSubscriptionRequest,
    output: CreateAddonSubscriptionResponse,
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
      payload: CreateAddressListRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateAddressListRequest,
    output: CreateAddressListResponse,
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
      payload: CreateAddressListImportJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateAddressListImportJobRequest,
    output: CreateAddressListImportJobResponse,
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
      payload: CreateArchiveRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateArchiveRequest,
    output: CreateArchiveResponse,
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
      payload: CreateIngressPointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateIngressPointRequest,
    output: CreateIngressPointResponse,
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
      payload: CreateRelayRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateRelayRequest,
    output: CreateRelayResponse,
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
      payload: CreateRuleSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateRuleSetRequest,
    output: CreateRuleSetResponse,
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
      payload: CreateTrafficPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateTrafficPolicyRequest,
    output: CreateTrafficPolicyResponse,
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
      payload: DeleteAddonInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteAddonInstanceRequest,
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
      payload: DeleteAddonSubscriptionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteAddonSubscriptionRequest,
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
      payload: DeleteAddressListRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteAddressListRequest,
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
      payload: DeleteArchiveRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteArchiveRequest,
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
      payload: DeleteIngressPointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteIngressPointRequest,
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
      payload: DeleteRelayRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteRelayRequest,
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
      payload: DeleteRuleSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteRuleSetRequest,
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
      payload: DeleteTrafficPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteTrafficPolicyRequest,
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
      payload: DeregisterMemberFromAddressListRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeregisterMemberFromAddressListRequest,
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
      payload: GetAddonInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAddonInstanceRequest,
    output: GetAddonInstanceResponse,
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
      payload: GetAddonSubscriptionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAddonSubscriptionRequest,
    output: GetAddonSubscriptionResponse,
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
      payload: GetAddressListRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAddressListRequest,
    output: GetAddressListResponse,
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
      payload: GetAddressListImportJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAddressListImportJobRequest,
    output: GetAddressListImportJobResponse,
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
      payload: GetArchiveRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetArchiveRequest,
    output: GetArchiveResponse,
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
      payload: GetArchiveExportRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetArchiveExportRequest,
    output: GetArchiveExportResponse,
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
      payload: GetArchiveMessageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetArchiveMessageRequest,
    output: GetArchiveMessageResponse,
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
      payload: GetArchiveMessageContentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetArchiveMessageContentRequest,
    output: GetArchiveMessageContentResponse,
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
      payload: GetArchiveSearchRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetArchiveSearchRequest,
    output: GetArchiveSearchResponse,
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
      payload: GetArchiveSearchResultsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetArchiveSearchResultsRequest,
    output: GetArchiveSearchResultsResponse,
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
      payload: GetIngressPointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetIngressPointRequest,
    output: GetIngressPointResponse,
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
      payload: GetMemberOfAddressListRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetMemberOfAddressListRequest,
    output: GetMemberOfAddressListResponse,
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
      payload: GetRelayRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetRelayRequest,
    output: GetRelayResponse,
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
      payload: GetRuleSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetRuleSetRequest,
    output: GetRuleSetResponse,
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
      payload: GetTrafficPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetTrafficPolicyRequest,
    output: GetTrafficPolicyResponse,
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
      payload: ListAddonInstancesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAddonInstancesRequest,
    output: ListAddonInstancesResponse,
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
      payload: ListAddonSubscriptionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAddonSubscriptionsRequest,
    output: ListAddonSubscriptionsResponse,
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
      payload: ListAddressListImportJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAddressListImportJobsRequest,
    output: ListAddressListImportJobsResponse,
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
      payload: ListAddressListsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAddressListsRequest,
    output: ListAddressListsResponse,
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
      payload: ListArchiveExportsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListArchiveExportsRequest,
    output: ListArchiveExportsResponse,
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
      payload: ListArchiveSearchesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListArchiveSearchesRequest,
    output: ListArchiveSearchesResponse,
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
      payload: ListArchivesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListArchivesRequest,
    output: ListArchivesResponse,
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
      payload: ListIngressPointsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListIngressPointsRequest,
    output: ListIngressPointsResponse,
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
      payload: ListMembersOfAddressListRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListMembersOfAddressListRequest,
    output: ListMembersOfAddressListResponse,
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
      payload: ListRelaysRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListRelaysRequest,
    output: ListRelaysResponse,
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
      payload: ListRuleSetsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListRuleSetsRequest,
    output: ListRuleSetsResponse,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: ListTrafficPoliciesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTrafficPoliciesRequest,
    output: ListTrafficPoliciesResponse,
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
      payload: RegisterMemberToAddressListRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RegisterMemberToAddressListRequest,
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
      payload: StartAddressListImportJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartAddressListImportJobRequest,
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
      payload: StartArchiveExportRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartArchiveExportRequest,
    output: StartArchiveExportResponse,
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
      payload: StartArchiveSearchRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartArchiveSearchRequest,
    output: StartArchiveSearchResponse,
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
      payload: StopAddressListImportJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StopAddressListImportJobRequest,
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
      payload: StopArchiveExportRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StopArchiveExportRequest,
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
      payload: StopArchiveSearchRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StopArchiveSearchRequest,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateArchiveRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateArchiveRequest,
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
      payload: UpdateIngressPointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateIngressPointRequest,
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
      payload: UpdateRelayRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateRelayRequest,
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
      payload: UpdateRuleSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateRuleSetRequest,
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
      payload: UpdateTrafficPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateTrafficPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mailManagerErrorValidationException,
      mailManagerErrorResourceNotFoundException,
      mailManagerErrorConflictException,
    ],
  }) as const;

/** Creates an Add On instance for the subscription indicated in the request. The resulting Amazon Resource Name (ARN) can be used in a conditional statement for a rule set or traffic policy. */
export const makeCreateAddonInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(createAddonInstanceOperation()),
  );

/** Creates a subscription for an Add On representing the acceptance of its terms of use and additional pricing. The subscription can then be used to create an instance for use in rule sets or traffic policies. */
export const makeCreateAddonSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(createAddonSubscriptionOperation()),
  );

/** Creates a new address list. */
export const makeCreateAddressList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(createAddressListOperation()),
  );

/** Creates an import job for an address list. */
export const makeCreateAddressListImportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(
      createAddressListImportJobOperation(),
    ),
  );

/** Creates a new email archive resource for storing and retaining emails. */
export const makeCreateArchive = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(createArchiveOperation()),
  );

/** Provision a new ingress endpoint resource. */
export const makeCreateIngressPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(createIngressPointOperation()),
  );

/** Creates a relay resource which can be used in rules to relay incoming emails to defined relay destinations. */
export const makeCreateRelay = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(createRelayOperation()),
  );

/** Provision a new rule set. */
export const makeCreateRuleSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(createRuleSetOperation()),
  );

/** Provision a new traffic policy resource. */
export const makeCreateTrafficPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(createTrafficPolicyOperation()),
  );

/** Deletes an Add On instance. Success means AWS accepted the request. */
export const makeDeleteAddonInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(deleteAddonInstanceOperation()),
  );

/** Deletes an Add On subscription. Success means AWS accepted the request. */
export const makeDeleteAddonSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(deleteAddonSubscriptionOperation()),
  );

/** Deletes an address list. Success means AWS accepted the request. */
export const makeDeleteAddressList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(deleteAddressListOperation()),
  );

/** Initiates deletion of an email archive. This changes the archive state to pending deletion. In this state, no new emails can be added, and existing archived emails become inaccessible (search, export, download). The archive and all of its contents will be permanently deleted 30 days after entering the pending deletion state, regardless of the configured retention period. Success means AWS accepted the request. */
export const makeDeleteArchive = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(deleteArchiveOperation()),
  );

/** Delete an ingress endpoint resource. Success means AWS accepted the request. */
export const makeDeleteIngressPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(deleteIngressPointOperation()),
  );

/** Deletes an existing relay resource. Success means AWS accepted the request. */
export const makeDeleteRelay = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(deleteRelayOperation()),
  );

/** Delete a rule set. Success means AWS accepted the request. */
export const makeDeleteRuleSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(deleteRuleSetOperation()),
  );

/** Delete a traffic policy resource. Success means AWS accepted the request. */
export const makeDeleteTrafficPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(deleteTrafficPolicyOperation()),
  );

/** Removes a member from an address list. Success means AWS accepted the request. */
export const makeDeregisterMemberFromAddressList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(
      deregisterMemberFromAddressListOperation(),
    ),
  );

/** Gets detailed information about an Add On instance. */
export const makeGetAddonInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getAddonInstanceOperation()),
  );

/** Gets detailed information about an Add On subscription. */
export const makeGetAddonSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getAddonSubscriptionOperation()),
  );

/** Fetch attributes of an address list. */
export const makeGetAddressList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getAddressListOperation()),
  );

/** Fetch attributes of an import job. */
export const makeGetAddressListImportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getAddressListImportJobOperation()),
  );

/** Retrieves the full details and current state of a specified email archive. */
export const makeGetArchive = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getArchiveOperation()),
  );

/** Retrieves the details and current status of a specific email archive export job. */
export const makeGetArchiveExport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getArchiveExportOperation()),
  );

/** Returns a pre-signed URL that provides temporary download access to the specific email message stored in the archive. */
export const makeGetArchiveMessage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getArchiveMessageOperation()),
  );

/** Returns the textual content of a specific email message stored in the archive. Attachments are not included. */
export const makeGetArchiveMessageContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getArchiveMessageContentOperation()),
  );

/** Retrieves the details and current status of a specific email archive search job. */
export const makeGetArchiveSearch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getArchiveSearchOperation()),
  );

/** Returns the results of a completed email archive search job. */
export const makeGetArchiveSearchResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getArchiveSearchResultsOperation()),
  );

/** Fetch ingress endpoint resource attributes. */
export const makeGetIngressPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getIngressPointOperation()),
  );

/** Fetch attributes of a member in an address list. */
export const makeGetMemberOfAddressList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getMemberOfAddressListOperation()),
  );

/** Fetch the relay resource and it's attributes. */
export const makeGetRelay = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getRelayOperation()),
  );

/** Fetch attributes of a rule set. */
export const makeGetRuleSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getRuleSetOperation()),
  );

/** Fetch attributes of a traffic policy resource. */
export const makeGetTrafficPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(getTrafficPolicyOperation()),
  );

/** Lists all Add On instances in your account. This call returns one page. Use listAddonInstancesPages to read subsequent pages. */
export const makeListAddonInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listAddonInstancesOperation()),
  );

/** Lists all Add On subscriptions in your account. This call returns one page. Use listAddonSubscriptionsPages to read subsequent pages. */
export const makeListAddonSubscriptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listAddonSubscriptionsOperation()),
  );

/** Lists jobs for an address list. This call returns one page. Use listAddressListImportJobsPages to read subsequent pages. */
export const makeListAddressListImportJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listAddressListImportJobsOperation()),
  );

/** Lists address lists for this account. This call returns one page. Use listAddressListsPages to read subsequent pages. */
export const makeListAddressLists = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listAddressListsOperation()),
  );

/** Returns a list of email archive export jobs. This call returns one page. Use listArchiveExportsPages to read subsequent pages. */
export const makeListArchiveExports = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listArchiveExportsOperation()),
  );

/** Returns a list of email archive search jobs. This call returns one page. Use listArchiveSearchesPages to read subsequent pages. */
export const makeListArchiveSearches = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listArchiveSearchesOperation()),
  );

/** Returns a list of all email archives in your account. This call returns one page. Use listArchivesPages to read subsequent pages. */
export const makeListArchives = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listArchivesOperation()),
  );

/** List all ingress endpoint resources. This call returns one page. Use listIngressPointsPages to read subsequent pages. */
export const makeListIngressPoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listIngressPointsOperation()),
  );

/** Lists members of an address list. This call returns one page. Use listMembersOfAddressListPages to read subsequent pages. */
export const makeListMembersOfAddressList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listMembersOfAddressListOperation()),
  );

/** Lists all the existing relay resources. This call returns one page. Use listRelaysPages to read subsequent pages. */
export const makeListRelays = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listRelaysOperation()),
  );

/** List rule sets for this account. This call returns one page. Use listRuleSetsPages to read subsequent pages. */
export const makeListRuleSets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listRuleSetsOperation()),
  );

/** Retrieves the list of tags (keys and values) assigned to the resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listTagsForResourceOperation()),
  );

/** List traffic policy resources. This call returns one page. Use listTrafficPoliciesPages to read subsequent pages. */
export const makeListTrafficPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(listTrafficPoliciesOperation()),
  );

/** Adds a member to an address list. Success means AWS accepted the request. */
export const makeRegisterMemberToAddressList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(
      registerMemberToAddressListOperation(),
    ),
  );

/** Starts an import job for an address list. Success means AWS accepted the request. */
export const makeStartAddressListImportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(startAddressListImportJobOperation()),
  );

/** Initiates an export of emails from the specified archive. */
export const makeStartArchiveExport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(startArchiveExportOperation()),
  );

/** Initiates a search across emails in the specified archive. */
export const makeStartArchiveSearch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(startArchiveSearchOperation()),
  );

/** Stops an ongoing import job for an address list. Success means AWS accepted the request. */
export const makeStopAddressListImportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(stopAddressListImportJobOperation()),
  );

/** Stops an in-progress export of emails from an archive. Success means AWS accepted the request. */
export const makeStopArchiveExport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(stopArchiveExportOperation()),
  );

/** Stops an in-progress archive search job. Success means AWS accepted the request. */
export const makeStopArchiveSearch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(stopArchiveSearchOperation()),
  );

/** Adds one or more tags (keys and values) to a specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(tagResourceOperation()),
  );

/** Remove one or more tags (keys and values) from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(untagResourceOperation()),
  );

/** Updates the attributes of an existing email archive. Success means AWS accepted the request. */
export const makeUpdateArchive = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(updateArchiveOperation()),
  );

/** Update attributes of a provisioned ingress endpoint resource. Success means AWS accepted the request. */
export const makeUpdateIngressPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(updateIngressPointOperation()),
  );

/** Updates the attributes of an existing relay resource. Success means AWS accepted the request. */
export const makeUpdateRelay = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(updateRelayOperation()),
  );

/** Update attributes of an already provisioned rule set. Success means AWS accepted the request. */
export const makeUpdateRuleSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(updateRuleSetOperation()),
  );

/** Update attributes of an already provisioned traffic policy resource. Success means AWS accepted the request. */
export const makeUpdateTrafficPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mailManagerService)(updateTrafficPolicyOperation()),
  );

/** The makeMailManagerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMailManagerClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(mailManagerService);
  const bindOperationPages = aws.bindOperationPages(mailManagerService);
  const listAddonInstancesOperationDefinition = listAddonInstancesOperation();
  const listAddonSubscriptionsOperationDefinition =
    listAddonSubscriptionsOperation();
  const listAddressListImportJobsOperationDefinition =
    listAddressListImportJobsOperation();
  const listAddressListsOperationDefinition = listAddressListsOperation();
  const listArchiveExportsOperationDefinition = listArchiveExportsOperation();
  const listArchiveSearchesOperationDefinition = listArchiveSearchesOperation();
  const listArchivesOperationDefinition = listArchivesOperation();
  const listIngressPointsOperationDefinition = listIngressPointsOperation();
  const listMembersOfAddressListOperationDefinition =
    listMembersOfAddressListOperation();
  const listRelaysOperationDefinition = listRelaysOperation();
  const listRuleSetsOperationDefinition = listRuleSetsOperation();
  const listTrafficPoliciesOperationDefinition = listTrafficPoliciesOperation();
  return {
    /** Creates an Add On instance for the subscription indicated in the request. The resulting Amazon Resource Name (ARN) can be used in a conditional statement for a rule set or traffic policy. */
    createAddonInstance: bindOperation(createAddonInstanceOperation()),
    /** Creates a subscription for an Add On representing the acceptance of its terms of use and additional pricing. The subscription can then be used to create an instance for use in rule sets or traffic policies. */
    createAddonSubscription: bindOperation(createAddonSubscriptionOperation()),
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
    deleteAddonSubscription: bindOperation(deleteAddonSubscriptionOperation()),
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
    getAddressListImportJob: bindOperation(getAddressListImportJobOperation()),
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
    getArchiveSearchResults: bindOperation(getArchiveSearchResultsOperation()),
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
    listArchiveSearches: bindOperation(listArchiveSearchesOperationDefinition),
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
    listTrafficPolicies: bindOperation(listTrafficPoliciesOperationDefinition),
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
});

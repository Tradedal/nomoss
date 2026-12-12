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
  AlreadyCreatedException as Schemas_AlreadyCreatedException,
  ConflictException as Schemas_ConflictException,
  CreateApplicationRequest as Schemas_CreateApplicationRequest,
  CreateApplicationResponseContent as Schemas_CreateApplicationResponseContent,
  CreateEntitlementRequest as Schemas_CreateEntitlementRequest,
  CreateEntitlementResponseContent as Schemas_CreateEntitlementResponseContent,
  DeleteApplicationRequest as Schemas_DeleteApplicationRequest,
  DeleteEntitlementRequest as Schemas_DeleteEntitlementRequest,
  GetApplicationRequest as Schemas_GetApplicationRequest,
  GetApplicationResponseContent as Schemas_GetApplicationResponseContent,
  GetEntitlementRequest as Schemas_GetEntitlementRequest,
  GetEntitlementResponseContent as Schemas_GetEntitlementResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListApplicationsRequest as Schemas_ListApplicationsRequest,
  ListApplicationsResponseContent as Schemas_ListApplicationsResponseContent,
  ListEntitlementsRequest as Schemas_ListEntitlementsRequest,
  ListEntitlementsResponseContent as Schemas_ListEntitlementsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const accountAccessService: AwsServiceDefinition = {
  service: "com.amazonaws.accountaccess#AWSAccountAccess",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "account-access",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://account-access.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://account-access.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://account-access.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://account-access.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://account-access.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://account-access.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://account-access-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://account-access-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://account-access-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://account-access-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://account-access-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://account-access-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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

const accountAccessErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const accountAccessErrorAlreadyCreatedException = {
  name: "AlreadyCreatedException",
  retryable: null,
  schema: Schemas_AlreadyCreatedException,
};

const accountAccessErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const accountAccessErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const accountAccessErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const accountAccessErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const accountAccessErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const accountAccessErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/applications",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateApplicationRequest.mapFields(
        FxStruct_pick(["identitySource", "tags"]),
      ),
    },
    input: Schemas_CreateApplicationRequest,
    output: Schemas_CreateApplicationResponseContent,
    errors: [
      accountAccessErrorAccessDeniedException,
      accountAccessErrorAlreadyCreatedException,
      accountAccessErrorConflictException,
      accountAccessErrorInternalServerException,
      accountAccessErrorThrottlingException,
      accountAccessErrorValidationException,
    ],
  }) as const;

const createEntitlementOperation = () =>
  ({
    name: "CreateEntitlement",
    method: "POST",
    path: "/entitlements",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateEntitlementRequest.mapFields(
        FxStruct_pick(["applicationArn", "entitlement"]),
      ),
    },
    input: Schemas_CreateEntitlementRequest,
    output: Schemas_CreateEntitlementResponseContent,
    errors: [
      accountAccessErrorAccessDeniedException,
      accountAccessErrorConflictException,
      accountAccessErrorInternalServerException,
      accountAccessErrorResourceNotFoundException,
      accountAccessErrorServiceQuotaExceededException,
      accountAccessErrorThrottlingException,
      accountAccessErrorValidationException,
    ],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    name: "DeleteApplication",
    method: "DELETE",
    path: "/applications/:applicationArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteApplicationRequest.mapFields(
        FxStruct_pick(["applicationArn"]),
      ),
    },
    input: Schemas_DeleteApplicationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      accountAccessErrorAccessDeniedException,
      accountAccessErrorConflictException,
      accountAccessErrorInternalServerException,
      accountAccessErrorResourceNotFoundException,
      accountAccessErrorThrottlingException,
      accountAccessErrorValidationException,
    ],
  }) as const;

const deleteEntitlementOperation = () =>
  ({
    name: "DeleteEntitlement",
    method: "DELETE",
    path: "/entitlements/:entitlementId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteEntitlementRequest.mapFields(
        FxStruct_pick(["entitlementId"]),
      ),
      query: Schemas_DeleteEntitlementRequest.mapFields(
        FxStruct_pick(["applicationArn"]),
      ),
    },
    input: Schemas_DeleteEntitlementRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      accountAccessErrorAccessDeniedException,
      accountAccessErrorConflictException,
      accountAccessErrorInternalServerException,
      accountAccessErrorResourceNotFoundException,
      accountAccessErrorThrottlingException,
      accountAccessErrorValidationException,
    ],
  }) as const;

const getApplicationOperation = () =>
  ({
    name: "GetApplication",
    method: "GET",
    path: "/applications/:applicationArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApplicationRequest.mapFields(
        FxStruct_pick(["applicationArn"]),
      ),
    },
    input: Schemas_GetApplicationRequest,
    output: Schemas_GetApplicationResponseContent,
    errors: [
      accountAccessErrorAccessDeniedException,
      accountAccessErrorInternalServerException,
      accountAccessErrorResourceNotFoundException,
      accountAccessErrorThrottlingException,
      accountAccessErrorValidationException,
    ],
  }) as const;

const getEntitlementOperation = () =>
  ({
    name: "GetEntitlement",
    method: "GET",
    path: "/entitlements/:entitlementId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEntitlementRequest.mapFields(
        FxStruct_pick(["entitlementId"]),
      ),
      query: Schemas_GetEntitlementRequest.mapFields(
        FxStruct_pick(["applicationArn"]),
      ),
    },
    input: Schemas_GetEntitlementRequest,
    output: Schemas_GetEntitlementResponseContent,
    errors: [
      accountAccessErrorAccessDeniedException,
      accountAccessErrorInternalServerException,
      accountAccessErrorResourceNotFoundException,
      accountAccessErrorThrottlingException,
      accountAccessErrorValidationException,
    ],
  }) as const;

const listApplicationsOperation = () =>
  ({
    name: "ListApplications",
    method: "POST",
    path: "/applications-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListApplicationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListApplicationsRequest,
    output: Schemas_ListApplicationsResponseContent,
    errors: [
      accountAccessErrorAccessDeniedException,
      accountAccessErrorInternalServerException,
      accountAccessErrorThrottlingException,
      accountAccessErrorValidationException,
    ],
  }) as const;

const listEntitlementsOperation = () =>
  ({
    name: "ListEntitlements",
    method: "POST",
    path: "/entitlements-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListEntitlementsRequest.mapFields(
        FxStruct_pick(["filter", "nextToken", "maxResults", "applicationArn"]),
      ),
    },
    input: Schemas_ListEntitlementsRequest,
    output: Schemas_ListEntitlementsResponseContent,
    errors: [
      accountAccessErrorAccessDeniedException,
      accountAccessErrorInternalServerException,
      accountAccessErrorResourceNotFoundException,
      accountAccessErrorThrottlingException,
      accountAccessErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      accountAccessErrorInternalServerException,
      accountAccessErrorResourceNotFoundException,
      accountAccessErrorThrottlingException,
      accountAccessErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      accountAccessErrorInternalServerException,
      accountAccessErrorResourceNotFoundException,
      accountAccessErrorThrottlingException,
      accountAccessErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      accountAccessErrorInternalServerException,
      accountAccessErrorResourceNotFoundException,
      accountAccessErrorThrottlingException,
      accountAccessErrorValidationException,
    ],
  }) as const;

/** Creates an account access manager instance and its Amazon Web Services account access application in the associated IAM Identity Center instance. This operation is idempotent; calling it multiple times with the same parameters returns the existing application. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountAccessService)(createApplicationOperation()),
  );

/** Creates an entitlement (assignment) in account access manager. An entitlement (assignment) grants a principal (IAM Identity Center user or group) permission to assume a specified IAM role in an Amazon Web Services account. This operation is idempotent. */
export const makeCreateEntitlement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountAccessService)(createEntitlementOperation()),
  );

/** Deletes an account access manager application. This operation is idempotent; deleting an application that has already been deleted does not return an error. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountAccessService)(deleteApplicationOperation()),
  );

/** Deletes an entitlement from an account access manager application. This operation is idempotent; deleting an entitlement that has already been deleted does not return an error. Success means AWS accepted the request. */
export const makeDeleteEntitlement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountAccessService)(deleteEntitlementOperation()),
  );

/** Retrieves details about an account access manager application, including its status, identity source, and tags. */
export const makeGetApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountAccessService)(getApplicationOperation()),
  );

/** Retrieves details about a specific entitlement for an account access manager application, including the principal, IAM role, and target account. */
export const makeGetEntitlement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountAccessService)(getEntitlementOperation()),
  );

/** Lists the account access manager applications in your account. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountAccessService)(listApplicationsOperation()),
  );

/** Lists the entitlements for a specified account access manager application. You can filter results by principal, IAM role, or account. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listEntitlementsPages to read subsequent pages. */
export const makeListEntitlements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountAccessService)(listEntitlementsOperation()),
  );

/** Lists the tags associated with an account access manager resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountAccessService)(listTagsForResourceOperation()),
  );

/** Adds tags to an account access manager resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountAccessService)(tagResourceOperation()),
  );

/** Removes tags from an account access manager resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accountAccessService)(untagResourceOperation()),
  );

/** The makeAccountAccessClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAccountAccessClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(accountAccessService);
    const bindOperationPages = aws.bindOperationPages(accountAccessService);
    const listApplicationsOperationDefinition = listApplicationsOperation();
    const listEntitlementsOperationDefinition = listEntitlementsOperation();
    return {
      /** Creates an account access manager instance and its Amazon Web Services account access application in the associated IAM Identity Center instance. This operation is idempotent; calling it multiple times with the same parameters returns the existing application. */
      createApplication: bindOperation(createApplicationOperation()),
      /** Creates an entitlement (assignment) in account access manager. An entitlement (assignment) grants a principal (IAM Identity Center user or group) permission to assume a specified IAM role in an Amazon Web Services account. This operation is idempotent. */
      createEntitlement: bindOperation(createEntitlementOperation()),
      /** Deletes an account access manager application. This operation is idempotent; deleting an application that has already been deleted does not return an error. Success means AWS accepted the request. */
      deleteApplication: bindOperation(deleteApplicationOperation()),
      /** Deletes an entitlement from an account access manager application. This operation is idempotent; deleting an entitlement that has already been deleted does not return an error. Success means AWS accepted the request. */
      deleteEntitlement: bindOperation(deleteEntitlementOperation()),
      /** Retrieves details about an account access manager application, including its status, identity source, and tags. */
      getApplication: bindOperation(getApplicationOperation()),
      /** Retrieves details about a specific entitlement for an account access manager application, including the principal, IAM role, and target account. */
      getEntitlement: bindOperation(getEntitlementOperation()),
      /** Lists the account access manager applications in your account. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listApplicationsPages to read subsequent pages. */
      listApplications: bindOperation(listApplicationsOperationDefinition),
      /** Lists the entitlements for a specified account access manager application. You can filter results by principal, IAM role, or account. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listEntitlementsPages to read subsequent pages. */
      listEntitlements: bindOperation(listEntitlementsOperationDefinition),
      /** Lists the tags associated with an account access manager resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds tags to an account access manager resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from an account access manager resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationsPages: bindOperationPages(
        listApplicationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEntitlementsPages: bindOperationPages(
        listEntitlementsOperationDefinition,
      ),
    };
  },
);

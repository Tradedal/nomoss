import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateUserRequest as Schemas_AssociateUserRequest,
  AssociateUserResponseContent as Schemas_AssociateUserResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateLicenseServerEndpointRequest as Schemas_CreateLicenseServerEndpointRequest,
  CreateLicenseServerEndpointResponseContent as Schemas_CreateLicenseServerEndpointResponseContent,
  DeleteLicenseServerEndpointRequest as Schemas_DeleteLicenseServerEndpointRequest,
  DeleteLicenseServerEndpointResponseContent as Schemas_DeleteLicenseServerEndpointResponseContent,
  DeregisterIdentityProviderRequest as Schemas_DeregisterIdentityProviderRequest,
  DeregisterIdentityProviderResponseContent as Schemas_DeregisterIdentityProviderResponseContent,
  DisassociateUserRequest as Schemas_DisassociateUserRequest,
  DisassociateUserResponseContent as Schemas_DisassociateUserResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListIdentityProvidersRequest as Schemas_ListIdentityProvidersRequest,
  ListIdentityProvidersResponseContent as Schemas_ListIdentityProvidersResponseContent,
  ListInstancesRequest as Schemas_ListInstancesRequest,
  ListInstancesResponseContent as Schemas_ListInstancesResponseContent,
  ListLicenseServerEndpointsRequest as Schemas_ListLicenseServerEndpointsRequest,
  ListLicenseServerEndpointsResponseContent as Schemas_ListLicenseServerEndpointsResponseContent,
  ListProductSubscriptionsRequest as Schemas_ListProductSubscriptionsRequest,
  ListProductSubscriptionsResponseContent as Schemas_ListProductSubscriptionsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListUserAssociationsRequest as Schemas_ListUserAssociationsRequest,
  ListUserAssociationsResponseContent as Schemas_ListUserAssociationsResponseContent,
  RegisterIdentityProviderRequest as Schemas_RegisterIdentityProviderRequest,
  RegisterIdentityProviderResponseContent as Schemas_RegisterIdentityProviderResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartProductSubscriptionRequest as Schemas_StartProductSubscriptionRequest,
  StartProductSubscriptionResponseContent as Schemas_StartProductSubscriptionResponseContent,
  StopProductSubscriptionRequest as Schemas_StopProductSubscriptionRequest,
  StopProductSubscriptionResponseContent as Schemas_StopProductSubscriptionResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateIdentityProviderSettingsRequest as Schemas_UpdateIdentityProviderSettingsRequest,
  UpdateIdentityProviderSettingsResponseContent as Schemas_UpdateIdentityProviderSettingsResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const licenseManagerUserSubscriptionsService: AwsServiceDefinition = {
  service:
    "com.amazonaws.licensemanagerusersubscriptions#LicenseManagerUserSubscriptions",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "license-manager-user-subscriptions",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://license-manager-user-subscriptions.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://license-manager-user-subscriptions.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://license-manager-user-subscriptions.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://license-manager-user-subscriptions.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://license-manager-user-subscriptions.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://license-manager-user-subscriptions.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://license-manager-user-subscriptions-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://license-manager-user-subscriptions-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://license-manager-user-subscriptions-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://license-manager-user-subscriptions-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://license-manager-user-subscriptions-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://license-manager-user-subscriptions-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://license-manager-user-subscriptions.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://license-manager-user-subscriptions.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://license-manager-user-subscriptions.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://license-manager-user-subscriptions.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://license-manager-user-subscriptions.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://license-manager-user-subscriptions.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://license-manager-user-subscriptions-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://license-manager-user-subscriptions-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://license-manager-user-subscriptions-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://license-manager-user-subscriptions-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://license-manager-user-subscriptions-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://license-manager-user-subscriptions-fips.{region}.api.amazonwebservices.eu",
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

const licenseManagerUserSubscriptionsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const licenseManagerUserSubscriptionsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const licenseManagerUserSubscriptionsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const licenseManagerUserSubscriptionsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const licenseManagerUserSubscriptionsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const licenseManagerUserSubscriptionsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const licenseManagerUserSubscriptionsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const associateUserOperation = () =>
  ({
    name: "AssociateUser",
    method: "POST",
    path: "/user/AssociateUser",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AssociateUserRequest.mapFields(
        FxStruct_pick([
          "Username",
          "InstanceId",
          "IdentityProvider",
          "Domain",
          "Tags",
        ]),
      ),
    },
    input: Schemas_AssociateUserRequest,
    output: Schemas_AssociateUserResponseContent,
    errors: [
      licenseManagerUserSubscriptionsErrorAccessDeniedException,
      licenseManagerUserSubscriptionsErrorConflictException,
      licenseManagerUserSubscriptionsErrorInternalServerException,
      licenseManagerUserSubscriptionsErrorResourceNotFoundException,
      licenseManagerUserSubscriptionsErrorServiceQuotaExceededException,
      licenseManagerUserSubscriptionsErrorThrottlingException,
      licenseManagerUserSubscriptionsErrorValidationException,
    ],
  }) as const;

const createLicenseServerEndpointOperation = () =>
  ({
    name: "CreateLicenseServerEndpoint",
    method: "POST",
    path: "/license-server/CreateLicenseServerEndpoint",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateLicenseServerEndpointRequest.mapFields(
        FxStruct_pick(["IdentityProviderArn", "LicenseServerSettings", "Tags"]),
      ),
    },
    input: Schemas_CreateLicenseServerEndpointRequest,
    output: Schemas_CreateLicenseServerEndpointResponseContent,
    errors: [
      licenseManagerUserSubscriptionsErrorAccessDeniedException,
      licenseManagerUserSubscriptionsErrorConflictException,
      licenseManagerUserSubscriptionsErrorInternalServerException,
      licenseManagerUserSubscriptionsErrorResourceNotFoundException,
      licenseManagerUserSubscriptionsErrorServiceQuotaExceededException,
      licenseManagerUserSubscriptionsErrorThrottlingException,
      licenseManagerUserSubscriptionsErrorValidationException,
    ],
  }) as const;

const deleteLicenseServerEndpointOperation = () =>
  ({
    name: "DeleteLicenseServerEndpoint",
    method: "POST",
    path: "/license-server/DeleteLicenseServerEndpoint",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteLicenseServerEndpointRequest.mapFields(
        FxStruct_pick(["ServerType", "LicenseServerEndpointArn"]),
      ),
    },
    input: Schemas_DeleteLicenseServerEndpointRequest,
    output: Schemas_DeleteLicenseServerEndpointResponseContent,
    errors: [
      licenseManagerUserSubscriptionsErrorAccessDeniedException,
      licenseManagerUserSubscriptionsErrorConflictException,
      licenseManagerUserSubscriptionsErrorInternalServerException,
      licenseManagerUserSubscriptionsErrorResourceNotFoundException,
      licenseManagerUserSubscriptionsErrorServiceQuotaExceededException,
      licenseManagerUserSubscriptionsErrorThrottlingException,
      licenseManagerUserSubscriptionsErrorValidationException,
    ],
  }) as const;

const deregisterIdentityProviderOperation = () =>
  ({
    name: "DeregisterIdentityProvider",
    method: "POST",
    path: "/identity-provider/DeregisterIdentityProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeregisterIdentityProviderRequest.mapFields(
        FxStruct_pick(["IdentityProviderArn", "Product", "IdentityProvider"]),
      ),
    },
    input: Schemas_DeregisterIdentityProviderRequest,
    output: Schemas_DeregisterIdentityProviderResponseContent,
    errors: [
      licenseManagerUserSubscriptionsErrorAccessDeniedException,
      licenseManagerUserSubscriptionsErrorConflictException,
      licenseManagerUserSubscriptionsErrorInternalServerException,
      licenseManagerUserSubscriptionsErrorResourceNotFoundException,
      licenseManagerUserSubscriptionsErrorServiceQuotaExceededException,
      licenseManagerUserSubscriptionsErrorThrottlingException,
      licenseManagerUserSubscriptionsErrorValidationException,
    ],
  }) as const;

const disassociateUserOperation = () =>
  ({
    name: "DisassociateUser",
    method: "POST",
    path: "/user/DisassociateUser",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DisassociateUserRequest.mapFields(
        FxStruct_pick([
          "InstanceUserArn",
          "Username",
          "InstanceId",
          "IdentityProvider",
          "Domain",
        ]),
      ),
    },
    input: Schemas_DisassociateUserRequest,
    output: Schemas_DisassociateUserResponseContent,
    errors: [
      licenseManagerUserSubscriptionsErrorAccessDeniedException,
      licenseManagerUserSubscriptionsErrorConflictException,
      licenseManagerUserSubscriptionsErrorInternalServerException,
      licenseManagerUserSubscriptionsErrorResourceNotFoundException,
      licenseManagerUserSubscriptionsErrorServiceQuotaExceededException,
      licenseManagerUserSubscriptionsErrorThrottlingException,
      licenseManagerUserSubscriptionsErrorValidationException,
    ],
  }) as const;

const listIdentityProvidersOperation = () =>
  ({
    name: "ListIdentityProviders",
    method: "POST",
    path: "/identity-provider/ListIdentityProviders",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListIdentityProvidersRequest.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListIdentityProvidersRequest,
    output: Schemas_ListIdentityProvidersResponseContent,
    errors: [
      licenseManagerUserSubscriptionsErrorAccessDeniedException,
      licenseManagerUserSubscriptionsErrorConflictException,
      licenseManagerUserSubscriptionsErrorInternalServerException,
      licenseManagerUserSubscriptionsErrorResourceNotFoundException,
      licenseManagerUserSubscriptionsErrorServiceQuotaExceededException,
      licenseManagerUserSubscriptionsErrorThrottlingException,
      licenseManagerUserSubscriptionsErrorValidationException,
    ],
  }) as const;

const listInstancesOperation = () =>
  ({
    name: "ListInstances",
    method: "POST",
    path: "/instance/ListInstances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListInstancesRequest.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListInstancesRequest,
    output: Schemas_ListInstancesResponseContent,
    errors: [
      licenseManagerUserSubscriptionsErrorAccessDeniedException,
      licenseManagerUserSubscriptionsErrorConflictException,
      licenseManagerUserSubscriptionsErrorInternalServerException,
      licenseManagerUserSubscriptionsErrorResourceNotFoundException,
      licenseManagerUserSubscriptionsErrorServiceQuotaExceededException,
      licenseManagerUserSubscriptionsErrorThrottlingException,
      licenseManagerUserSubscriptionsErrorValidationException,
    ],
  }) as const;

const listLicenseServerEndpointsOperation = () =>
  ({
    name: "ListLicenseServerEndpoints",
    method: "POST",
    path: "/license-server/ListLicenseServerEndpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListLicenseServerEndpointsRequest.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListLicenseServerEndpointsRequest,
    output: Schemas_ListLicenseServerEndpointsResponseContent,
    errors: [
      licenseManagerUserSubscriptionsErrorAccessDeniedException,
      licenseManagerUserSubscriptionsErrorConflictException,
      licenseManagerUserSubscriptionsErrorInternalServerException,
      licenseManagerUserSubscriptionsErrorServiceQuotaExceededException,
      licenseManagerUserSubscriptionsErrorThrottlingException,
      licenseManagerUserSubscriptionsErrorValidationException,
    ],
  }) as const;

const listProductSubscriptionsOperation = () =>
  ({
    name: "ListProductSubscriptions",
    method: "POST",
    path: "/user/ListProductSubscriptions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListProductSubscriptionsRequest.mapFields(
        FxStruct_pick([
          "Filters",
          "NextToken",
          "MaxResults",
          "Product",
          "IdentityProvider",
        ]),
      ),
    },
    input: Schemas_ListProductSubscriptionsRequest,
    output: Schemas_ListProductSubscriptionsResponseContent,
    errors: [
      licenseManagerUserSubscriptionsErrorAccessDeniedException,
      licenseManagerUserSubscriptionsErrorConflictException,
      licenseManagerUserSubscriptionsErrorInternalServerException,
      licenseManagerUserSubscriptionsErrorResourceNotFoundException,
      licenseManagerUserSubscriptionsErrorServiceQuotaExceededException,
      licenseManagerUserSubscriptionsErrorThrottlingException,
      licenseManagerUserSubscriptionsErrorValidationException,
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
      licenseManagerUserSubscriptionsErrorInternalServerException,
      licenseManagerUserSubscriptionsErrorResourceNotFoundException,
      licenseManagerUserSubscriptionsErrorValidationException,
    ],
  }) as const;

const listUserAssociationsOperation = () =>
  ({
    name: "ListUserAssociations",
    method: "POST",
    path: "/user/ListUserAssociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListUserAssociationsRequest.mapFields(
        FxStruct_pick([
          "Filters",
          "NextToken",
          "InstanceId",
          "MaxResults",
          "IdentityProvider",
        ]),
      ),
    },
    input: Schemas_ListUserAssociationsRequest,
    output: Schemas_ListUserAssociationsResponseContent,
    errors: [
      licenseManagerUserSubscriptionsErrorAccessDeniedException,
      licenseManagerUserSubscriptionsErrorConflictException,
      licenseManagerUserSubscriptionsErrorInternalServerException,
      licenseManagerUserSubscriptionsErrorResourceNotFoundException,
      licenseManagerUserSubscriptionsErrorServiceQuotaExceededException,
      licenseManagerUserSubscriptionsErrorThrottlingException,
      licenseManagerUserSubscriptionsErrorValidationException,
    ],
  }) as const;

const registerIdentityProviderOperation = () =>
  ({
    name: "RegisterIdentityProvider",
    method: "POST",
    path: "/identity-provider/RegisterIdentityProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RegisterIdentityProviderRequest.mapFields(
        FxStruct_pick(["Product", "IdentityProvider", "Settings", "Tags"]),
      ),
    },
    input: Schemas_RegisterIdentityProviderRequest,
    output: Schemas_RegisterIdentityProviderResponseContent,
    errors: [
      licenseManagerUserSubscriptionsErrorAccessDeniedException,
      licenseManagerUserSubscriptionsErrorConflictException,
      licenseManagerUserSubscriptionsErrorInternalServerException,
      licenseManagerUserSubscriptionsErrorResourceNotFoundException,
      licenseManagerUserSubscriptionsErrorServiceQuotaExceededException,
      licenseManagerUserSubscriptionsErrorThrottlingException,
      licenseManagerUserSubscriptionsErrorValidationException,
    ],
  }) as const;

const startProductSubscriptionOperation = () =>
  ({
    name: "StartProductSubscription",
    method: "POST",
    path: "/user/StartProductSubscription",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartProductSubscriptionRequest.mapFields(
        FxStruct_pick([
          "Username",
          "Product",
          "IdentityProvider",
          "Domain",
          "Tags",
        ]),
      ),
    },
    input: Schemas_StartProductSubscriptionRequest,
    output: Schemas_StartProductSubscriptionResponseContent,
    errors: [
      licenseManagerUserSubscriptionsErrorAccessDeniedException,
      licenseManagerUserSubscriptionsErrorConflictException,
      licenseManagerUserSubscriptionsErrorInternalServerException,
      licenseManagerUserSubscriptionsErrorResourceNotFoundException,
      licenseManagerUserSubscriptionsErrorServiceQuotaExceededException,
      licenseManagerUserSubscriptionsErrorThrottlingException,
      licenseManagerUserSubscriptionsErrorValidationException,
    ],
  }) as const;

const stopProductSubscriptionOperation = () =>
  ({
    name: "StopProductSubscription",
    method: "POST",
    path: "/user/StopProductSubscription",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StopProductSubscriptionRequest.mapFields(
        FxStruct_pick([
          "ProductUserArn",
          "Username",
          "Product",
          "IdentityProvider",
          "Domain",
        ]),
      ),
    },
    input: Schemas_StopProductSubscriptionRequest,
    output: Schemas_StopProductSubscriptionResponseContent,
    errors: [
      licenseManagerUserSubscriptionsErrorAccessDeniedException,
      licenseManagerUserSubscriptionsErrorConflictException,
      licenseManagerUserSubscriptionsErrorInternalServerException,
      licenseManagerUserSubscriptionsErrorResourceNotFoundException,
      licenseManagerUserSubscriptionsErrorServiceQuotaExceededException,
      licenseManagerUserSubscriptionsErrorThrottlingException,
      licenseManagerUserSubscriptionsErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "PUT",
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
      licenseManagerUserSubscriptionsErrorInternalServerException,
      licenseManagerUserSubscriptionsErrorResourceNotFoundException,
      licenseManagerUserSubscriptionsErrorValidationException,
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
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      licenseManagerUserSubscriptionsErrorInternalServerException,
      licenseManagerUserSubscriptionsErrorResourceNotFoundException,
    ],
  }) as const;

const updateIdentityProviderSettingsOperation = () =>
  ({
    name: "UpdateIdentityProviderSettings",
    method: "POST",
    path: "/identity-provider/UpdateIdentityProviderSettings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateIdentityProviderSettingsRequest.mapFields(
        FxStruct_pick([
          "IdentityProviderArn",
          "Product",
          "IdentityProvider",
          "UpdateSettings",
        ]),
      ),
    },
    input: Schemas_UpdateIdentityProviderSettingsRequest,
    output: Schemas_UpdateIdentityProviderSettingsResponseContent,
    errors: [
      licenseManagerUserSubscriptionsErrorAccessDeniedException,
      licenseManagerUserSubscriptionsErrorInternalServerException,
      licenseManagerUserSubscriptionsErrorThrottlingException,
      licenseManagerUserSubscriptionsErrorValidationException,
    ],
  }) as const;

/** Associates the user to an EC2 instance to utilize user-based subscriptions. */
export const makeAssociateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerUserSubscriptionsService)(
      associateUserOperation(),
    ),
  );

/** Creates a network endpoint for the Remote Desktop Services (RDS) license server. */
export const makeCreateLicenseServerEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerUserSubscriptionsService)(
      createLicenseServerEndpointOperation(),
    ),
  );

/** Deletes a LicenseServerEndpoint resource. */
export const makeDeleteLicenseServerEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerUserSubscriptionsService)(
      deleteLicenseServerEndpointOperation(),
    ),
  );

/** Deregisters the Active Directory identity provider from License Manager user-based subscriptions. */
export const makeDeregisterIdentityProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerUserSubscriptionsService)(
      deregisterIdentityProviderOperation(),
    ),
  );

/** Disassociates the user from an EC2 instance providing user-based subscriptions. */
export const makeDisassociateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerUserSubscriptionsService)(
      disassociateUserOperation(),
    ),
  );

/** Lists the Active Directory identity providers for user-based subscriptions. This call returns one page. Use listIdentityProvidersPages to read subsequent pages. */
export const makeListIdentityProviders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerUserSubscriptionsService)(
      listIdentityProvidersOperation(),
    ),
  );

/** Lists the EC2 instances providing user-based subscriptions. This call returns one page. Use listInstancesPages to read subsequent pages. */
export const makeListInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerUserSubscriptionsService)(
      listInstancesOperation(),
    ),
  );

/** List the Remote Desktop Services (RDS) License Server endpoints This call returns one page. Use listLicenseServerEndpointsPages to read subsequent pages. */
export const makeListLicenseServerEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerUserSubscriptionsService)(
      listLicenseServerEndpointsOperation(),
    ),
  );

/** Lists the user-based subscription products available from an identity provider. This call returns one page. Use listProductSubscriptionsPages to read subsequent pages. */
export const makeListProductSubscriptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerUserSubscriptionsService)(
      listProductSubscriptionsOperation(),
    ),
  );

/** Returns the list of tags for the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerUserSubscriptionsService)(
      listTagsForResourceOperation(),
    ),
  );

/** Lists user associations for an identity provider. This call returns one page. Use listUserAssociationsPages to read subsequent pages. */
export const makeListUserAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerUserSubscriptionsService)(
      listUserAssociationsOperation(),
    ),
  );

/** Registers an identity provider for user-based subscriptions. */
export const makeRegisterIdentityProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerUserSubscriptionsService)(
      registerIdentityProviderOperation(),
    ),
  );

/** Starts a product subscription for a user with the specified identity provider. */
export const makeStartProductSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerUserSubscriptionsService)(
      startProductSubscriptionOperation(),
    ),
  );

/** Stops a product subscription for a user with the specified identity provider. */
export const makeStopProductSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerUserSubscriptionsService)(
      stopProductSubscriptionOperation(),
    ),
  );

/** Adds tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerUserSubscriptionsService)(
      tagResourceOperation(),
    ),
  );

/** Removes tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerUserSubscriptionsService)(
      untagResourceOperation(),
    ),
  );

/** Updates additional product configuration settings for the registered identity provider. */
export const makeUpdateIdentityProviderSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerUserSubscriptionsService)(
      updateIdentityProviderSettingsOperation(),
    ),
  );

/** The makeLicenseManagerUserSubscriptionsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLicenseManagerUserSubscriptionsClient =
  /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
    const bindOperation = aws.bindOperation(
      licenseManagerUserSubscriptionsService,
    );
    const bindOperationPages = aws.bindOperationPages(
      licenseManagerUserSubscriptionsService,
    );
    const listIdentityProvidersOperationDefinition =
      listIdentityProvidersOperation();
    const listInstancesOperationDefinition = listInstancesOperation();
    const listLicenseServerEndpointsOperationDefinition =
      listLicenseServerEndpointsOperation();
    const listProductSubscriptionsOperationDefinition =
      listProductSubscriptionsOperation();
    const listUserAssociationsOperationDefinition =
      listUserAssociationsOperation();
    return {
      /** Associates the user to an EC2 instance to utilize user-based subscriptions. */
      associateUser: bindOperation(associateUserOperation()),
      /** Creates a network endpoint for the Remote Desktop Services (RDS) license server. */
      createLicenseServerEndpoint: bindOperation(
        createLicenseServerEndpointOperation(),
      ),
      /** Deletes a LicenseServerEndpoint resource. */
      deleteLicenseServerEndpoint: bindOperation(
        deleteLicenseServerEndpointOperation(),
      ),
      /** Deregisters the Active Directory identity provider from License Manager user-based subscriptions. */
      deregisterIdentityProvider: bindOperation(
        deregisterIdentityProviderOperation(),
      ),
      /** Disassociates the user from an EC2 instance providing user-based subscriptions. */
      disassociateUser: bindOperation(disassociateUserOperation()),
      /** Lists the Active Directory identity providers for user-based subscriptions. This call returns one page. Use listIdentityProvidersPages to read subsequent pages. */
      listIdentityProviders: bindOperation(
        listIdentityProvidersOperationDefinition,
      ),
      /** Lists the EC2 instances providing user-based subscriptions. This call returns one page. Use listInstancesPages to read subsequent pages. */
      listInstances: bindOperation(listInstancesOperationDefinition),
      /** List the Remote Desktop Services (RDS) License Server endpoints This call returns one page. Use listLicenseServerEndpointsPages to read subsequent pages. */
      listLicenseServerEndpoints: bindOperation(
        listLicenseServerEndpointsOperationDefinition,
      ),
      /** Lists the user-based subscription products available from an identity provider. This call returns one page. Use listProductSubscriptionsPages to read subsequent pages. */
      listProductSubscriptions: bindOperation(
        listProductSubscriptionsOperationDefinition,
      ),
      /** Returns the list of tags for the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists user associations for an identity provider. This call returns one page. Use listUserAssociationsPages to read subsequent pages. */
      listUserAssociations: bindOperation(
        listUserAssociationsOperationDefinition,
      ),
      /** Registers an identity provider for user-based subscriptions. */
      registerIdentityProvider: bindOperation(
        registerIdentityProviderOperation(),
      ),
      /** Starts a product subscription for a user with the specified identity provider. */
      startProductSubscription: bindOperation(
        startProductSubscriptionOperation(),
      ),
      /** Stops a product subscription for a user with the specified identity provider. */
      stopProductSubscription: bindOperation(
        stopProductSubscriptionOperation(),
      ),
      /** Adds tags to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates additional product configuration settings for the registered identity provider. */
      updateIdentityProviderSettings: bindOperation(
        updateIdentityProviderSettingsOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIdentityProvidersPages: bindOperationPages(
        listIdentityProvidersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInstancesPages: bindOperationPages(listInstancesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLicenseServerEndpointsPages: bindOperationPages(
        listLicenseServerEndpointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProductSubscriptionsPages: bindOperationPages(
        listProductSubscriptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUserAssociationsPages: bindOperationPages(
        listUserAssociationsOperationDefinition,
      ),
    };
  });

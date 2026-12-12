import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  DeregisterSubscriptionProviderRequest as Schemas_DeregisterSubscriptionProviderRequest,
  GetRegisteredSubscriptionProviderRequest as Schemas_GetRegisteredSubscriptionProviderRequest,
  GetRegisteredSubscriptionProviderResponseContent as Schemas_GetRegisteredSubscriptionProviderResponseContent,
  GetServiceSettingsRequest as Schemas_GetServiceSettingsRequest,
  GetServiceSettingsResponseContent as Schemas_GetServiceSettingsResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListLinuxSubscriptionInstancesRequest as Schemas_ListLinuxSubscriptionInstancesRequest,
  ListLinuxSubscriptionInstancesResponseContent as Schemas_ListLinuxSubscriptionInstancesResponseContent,
  ListLinuxSubscriptionsRequest as Schemas_ListLinuxSubscriptionsRequest,
  ListLinuxSubscriptionsResponseContent as Schemas_ListLinuxSubscriptionsResponseContent,
  ListRegisteredSubscriptionProvidersRequest as Schemas_ListRegisteredSubscriptionProvidersRequest,
  ListRegisteredSubscriptionProvidersResponseContent as Schemas_ListRegisteredSubscriptionProvidersResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  RegisterSubscriptionProviderRequest as Schemas_RegisterSubscriptionProviderRequest,
  RegisterSubscriptionProviderResponseContent as Schemas_RegisterSubscriptionProviderResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateServiceSettingsRequest as Schemas_UpdateServiceSettingsRequest,
  UpdateServiceSettingsResponseContent as Schemas_UpdateServiceSettingsResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const licenseManagerLinuxSubscriptionsService: AwsServiceDefinition = {
  service:
    "com.amazonaws.licensemanagerlinuxsubscriptions#LicenseManagerLinuxSubscriptions",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "license-manager-linux-subscriptions",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://license-manager-linux-subscriptions.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://license-manager-linux-subscriptions.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://license-manager-linux-subscriptions.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://license-manager-linux-subscriptions.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://license-manager-linux-subscriptions.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://license-manager-linux-subscriptions.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://license-manager-linux-subscriptions-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://license-manager-linux-subscriptions-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://license-manager-linux-subscriptions-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://license-manager-linux-subscriptions-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://license-manager-linux-subscriptions-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://license-manager-linux-subscriptions-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://license-manager-linux-subscriptions.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://license-manager-linux-subscriptions.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://license-manager-linux-subscriptions.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://license-manager-linux-subscriptions.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://license-manager-linux-subscriptions.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://license-manager-linux-subscriptions.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://license-manager-linux-subscriptions-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://license-manager-linux-subscriptions-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://license-manager-linux-subscriptions-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://license-manager-linux-subscriptions-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://license-manager-linux-subscriptions-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://license-manager-linux-subscriptions-fips.{region}.api.amazonwebservices.eu",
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

const licenseManagerLinuxSubscriptionsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const licenseManagerLinuxSubscriptionsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const licenseManagerLinuxSubscriptionsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const licenseManagerLinuxSubscriptionsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const deregisterSubscriptionProviderOperation = () =>
  ({
    name: "DeregisterSubscriptionProvider",
    method: "POST",
    path: "/subscription/DeregisterSubscriptionProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeregisterSubscriptionProviderRequest.mapFields(
        FxStruct_pick(["SubscriptionProviderArn"]),
      ),
    },
    input: Schemas_DeregisterSubscriptionProviderRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      licenseManagerLinuxSubscriptionsErrorInternalServerException,
      licenseManagerLinuxSubscriptionsErrorResourceNotFoundException,
      licenseManagerLinuxSubscriptionsErrorThrottlingException,
      licenseManagerLinuxSubscriptionsErrorValidationException,
    ],
  }) as const;

const getRegisteredSubscriptionProviderOperation = () =>
  ({
    name: "GetRegisteredSubscriptionProvider",
    method: "POST",
    path: "/subscription/GetRegisteredSubscriptionProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetRegisteredSubscriptionProviderRequest.mapFields(
        FxStruct_pick(["SubscriptionProviderArn"]),
      ),
    },
    input: Schemas_GetRegisteredSubscriptionProviderRequest,
    output: Schemas_GetRegisteredSubscriptionProviderResponseContent,
    errors: [
      licenseManagerLinuxSubscriptionsErrorInternalServerException,
      licenseManagerLinuxSubscriptionsErrorResourceNotFoundException,
      licenseManagerLinuxSubscriptionsErrorThrottlingException,
      licenseManagerLinuxSubscriptionsErrorValidationException,
    ],
  }) as const;

const getServiceSettingsOperation = () =>
  ({
    name: "GetServiceSettings",
    method: "POST",
    path: "/subscription/GetServiceSettings",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetServiceSettingsRequest,
    output: Schemas_GetServiceSettingsResponseContent,
    errors: [
      licenseManagerLinuxSubscriptionsErrorInternalServerException,
      licenseManagerLinuxSubscriptionsErrorThrottlingException,
      licenseManagerLinuxSubscriptionsErrorValidationException,
    ],
  }) as const;

const listLinuxSubscriptionInstancesOperation = () =>
  ({
    name: "ListLinuxSubscriptionInstances",
    method: "POST",
    path: "/subscription/ListLinuxSubscriptionInstances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListLinuxSubscriptionInstancesRequest.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListLinuxSubscriptionInstancesRequest,
    output: Schemas_ListLinuxSubscriptionInstancesResponseContent,
    errors: [
      licenseManagerLinuxSubscriptionsErrorInternalServerException,
      licenseManagerLinuxSubscriptionsErrorThrottlingException,
      licenseManagerLinuxSubscriptionsErrorValidationException,
    ],
  }) as const;

const listLinuxSubscriptionsOperation = () =>
  ({
    name: "ListLinuxSubscriptions",
    method: "POST",
    path: "/subscription/ListLinuxSubscriptions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListLinuxSubscriptionsRequest.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListLinuxSubscriptionsRequest,
    output: Schemas_ListLinuxSubscriptionsResponseContent,
    errors: [
      licenseManagerLinuxSubscriptionsErrorInternalServerException,
      licenseManagerLinuxSubscriptionsErrorThrottlingException,
      licenseManagerLinuxSubscriptionsErrorValidationException,
    ],
  }) as const;

const listRegisteredSubscriptionProvidersOperation = () =>
  ({
    name: "ListRegisteredSubscriptionProviders",
    method: "POST",
    path: "/subscription/ListRegisteredSubscriptionProviders",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListRegisteredSubscriptionProvidersRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "MaxResults",
          "SubscriptionProviderSources",
        ]),
      ),
    },
    input: Schemas_ListRegisteredSubscriptionProvidersRequest,
    output: Schemas_ListRegisteredSubscriptionProvidersResponseContent,
    errors: [
      licenseManagerLinuxSubscriptionsErrorInternalServerException,
      licenseManagerLinuxSubscriptionsErrorThrottlingException,
      licenseManagerLinuxSubscriptionsErrorValidationException,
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
      licenseManagerLinuxSubscriptionsErrorInternalServerException,
      licenseManagerLinuxSubscriptionsErrorResourceNotFoundException,
      licenseManagerLinuxSubscriptionsErrorValidationException,
    ],
  }) as const;

const registerSubscriptionProviderOperation = () =>
  ({
    name: "RegisterSubscriptionProvider",
    method: "POST",
    path: "/subscription/RegisterSubscriptionProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RegisterSubscriptionProviderRequest.mapFields(
        FxStruct_pick(["SecretArn", "SubscriptionProviderSource", "Tags"]),
      ),
    },
    input: Schemas_RegisterSubscriptionProviderRequest,
    output: Schemas_RegisterSubscriptionProviderResponseContent,
    errors: [
      licenseManagerLinuxSubscriptionsErrorInternalServerException,
      licenseManagerLinuxSubscriptionsErrorThrottlingException,
      licenseManagerLinuxSubscriptionsErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "PUT",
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
      licenseManagerLinuxSubscriptionsErrorInternalServerException,
      licenseManagerLinuxSubscriptionsErrorResourceNotFoundException,
      licenseManagerLinuxSubscriptionsErrorValidationException,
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
      licenseManagerLinuxSubscriptionsErrorInternalServerException,
      licenseManagerLinuxSubscriptionsErrorResourceNotFoundException,
    ],
  }) as const;

const updateServiceSettingsOperation = () =>
  ({
    name: "UpdateServiceSettings",
    method: "POST",
    path: "/subscription/UpdateServiceSettings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateServiceSettingsRequest.mapFields(
        FxStruct_pick([
          "LinuxSubscriptionsDiscovery",
          "AllowUpdate",
          "LinuxSubscriptionsDiscoverySettings",
        ]),
      ),
    },
    input: Schemas_UpdateServiceSettingsRequest,
    output: Schemas_UpdateServiceSettingsResponseContent,
    errors: [
      licenseManagerLinuxSubscriptionsErrorInternalServerException,
      licenseManagerLinuxSubscriptionsErrorThrottlingException,
      licenseManagerLinuxSubscriptionsErrorValidationException,
    ],
  }) as const;

/** Remove a third-party subscription provider from the Bring Your Own License (BYOL) subscriptions registered to your account. Success means AWS accepted the request. */
export const makeDeregisterSubscriptionProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerLinuxSubscriptionsService)(
      deregisterSubscriptionProviderOperation(),
    ),
  );

/** Get details for a Bring Your Own License (BYOL) subscription that's registered to your account. */
export const makeGetRegisteredSubscriptionProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerLinuxSubscriptionsService)(
      getRegisteredSubscriptionProviderOperation(),
    ),
  );

/** Lists the Linux subscriptions service settings for your account. */
export const makeGetServiceSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerLinuxSubscriptionsService)(
      getServiceSettingsOperation(),
    ),
  );

/** Lists the running Amazon EC2 instances that were discovered with commercial Linux subscriptions. This call returns one page. Use listLinuxSubscriptionInstancesPages to read subsequent pages. */
export const makeListLinuxSubscriptionInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerLinuxSubscriptionsService)(
      listLinuxSubscriptionInstancesOperation(),
    ),
  );

/** Lists the Linux subscriptions that have been discovered. If you have linked your organization, the returned results will include data aggregated across your accounts in Organizations. This call returns one page. Use listLinuxSubscriptionsPages to read subsequent pages. */
export const makeListLinuxSubscriptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerLinuxSubscriptionsService)(
      listLinuxSubscriptionsOperation(),
    ),
  );

/** List Bring Your Own License (BYOL) subscription registration resources for your account. This call returns one page. Use listRegisteredSubscriptionProvidersPages to read subsequent pages. */
export const makeListRegisteredSubscriptionProviders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerLinuxSubscriptionsService)(
      listRegisteredSubscriptionProvidersOperation(),
    ),
  );

/** List the metadata tags that are assigned to the specified Amazon Web Services resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerLinuxSubscriptionsService)(
      listTagsForResourceOperation(),
    ),
  );

/** Register the supported third-party subscription provider for your Bring Your Own License (BYOL) subscription. */
export const makeRegisterSubscriptionProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerLinuxSubscriptionsService)(
      registerSubscriptionProviderOperation(),
    ),
  );

/** Add metadata tags to the specified Amazon Web Services resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerLinuxSubscriptionsService)(
      tagResourceOperation(),
    ),
  );

/** Remove one or more metadata tag from the specified Amazon Web Services resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerLinuxSubscriptionsService)(
      untagResourceOperation(),
    ),
  );

/** Updates the service settings for Linux subscriptions. */
export const makeUpdateServiceSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(licenseManagerLinuxSubscriptionsService)(
      updateServiceSettingsOperation(),
    ),
  );

/** The makeLicenseManagerLinuxSubscriptionsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLicenseManagerLinuxSubscriptionsClient =
  /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
    const bindOperation = aws.bindOperation(
      licenseManagerLinuxSubscriptionsService,
    );
    const bindOperationPages = aws.bindOperationPages(
      licenseManagerLinuxSubscriptionsService,
    );
    const listLinuxSubscriptionInstancesOperationDefinition =
      listLinuxSubscriptionInstancesOperation();
    const listLinuxSubscriptionsOperationDefinition =
      listLinuxSubscriptionsOperation();
    const listRegisteredSubscriptionProvidersOperationDefinition =
      listRegisteredSubscriptionProvidersOperation();
    return {
      /** Remove a third-party subscription provider from the Bring Your Own License (BYOL) subscriptions registered to your account. Success means AWS accepted the request. */
      deregisterSubscriptionProvider: bindOperation(
        deregisterSubscriptionProviderOperation(),
      ),
      /** Get details for a Bring Your Own License (BYOL) subscription that's registered to your account. */
      getRegisteredSubscriptionProvider: bindOperation(
        getRegisteredSubscriptionProviderOperation(),
      ),
      /** Lists the Linux subscriptions service settings for your account. */
      getServiceSettings: bindOperation(getServiceSettingsOperation()),
      /** Lists the running Amazon EC2 instances that were discovered with commercial Linux subscriptions. This call returns one page. Use listLinuxSubscriptionInstancesPages to read subsequent pages. */
      listLinuxSubscriptionInstances: bindOperation(
        listLinuxSubscriptionInstancesOperationDefinition,
      ),
      /** Lists the Linux subscriptions that have been discovered. If you have linked your organization, the returned results will include data aggregated across your accounts in Organizations. This call returns one page. Use listLinuxSubscriptionsPages to read subsequent pages. */
      listLinuxSubscriptions: bindOperation(
        listLinuxSubscriptionsOperationDefinition,
      ),
      /** List Bring Your Own License (BYOL) subscription registration resources for your account. This call returns one page. Use listRegisteredSubscriptionProvidersPages to read subsequent pages. */
      listRegisteredSubscriptionProviders: bindOperation(
        listRegisteredSubscriptionProvidersOperationDefinition,
      ),
      /** List the metadata tags that are assigned to the specified Amazon Web Services resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Register the supported third-party subscription provider for your Bring Your Own License (BYOL) subscription. */
      registerSubscriptionProvider: bindOperation(
        registerSubscriptionProviderOperation(),
      ),
      /** Add metadata tags to the specified Amazon Web Services resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Remove one or more metadata tag from the specified Amazon Web Services resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the service settings for Linux subscriptions. */
      updateServiceSettings: bindOperation(updateServiceSettingsOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLinuxSubscriptionInstancesPages: bindOperationPages(
        listLinuxSubscriptionInstancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLinuxSubscriptionsPages: bindOperationPages(
        listLinuxSubscriptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRegisteredSubscriptionProvidersPages: bindOperationPages(
        listRegisteredSubscriptionProvidersOperationDefinition,
      ),
    };
  });

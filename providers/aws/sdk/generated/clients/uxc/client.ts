import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  GetAccountCustomizationsInput as Schemas_GetAccountCustomizationsInput,
  GetAccountCustomizationsResponseContent as Schemas_GetAccountCustomizationsResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListServicesInput as Schemas_ListServicesInput,
  ListServicesResponseContent as Schemas_ListServicesResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
  UpdateAccountCustomizationsInput as Schemas_UpdateAccountCustomizationsInput,
  UpdateAccountCustomizationsResponseContent as Schemas_UpdateAccountCustomizationsResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const uxcService: AwsServiceDefinition = {
  service: "com.amazonaws.uxc#AWSAccountUXSetting",
  version: "2024-07-01",
  protocol: "restJson1",
  signingName: "uxc",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://uxc.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://uxc.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://uxc.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://uxc.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://uxc.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://uxc.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://uxc-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://uxc-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://uxc-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://uxc-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://uxc-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://uxc-fips.{region}.api.amazonwebservices.eu",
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

const uxcErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const uxcErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const uxcErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const uxcErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const getAccountCustomizationsOperation = () =>
  ({
    name: "GetAccountCustomizations",
    method: "GET",
    path: "/v1/account-customizations",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetAccountCustomizationsInput,
    output: Schemas_GetAccountCustomizationsResponseContent,
    errors: [
      uxcErrorAccessDeniedException,
      uxcErrorInternalServerException,
      uxcErrorThrottlingException,
      uxcErrorValidationException,
    ],
  }) as const;

const listServicesOperation = () =>
  ({
    name: "ListServices",
    method: "GET",
    path: "/v1/services",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListServicesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListServicesInput,
    output: Schemas_ListServicesResponseContent,
    errors: [
      uxcErrorAccessDeniedException,
      uxcErrorInternalServerException,
      uxcErrorThrottlingException,
      uxcErrorValidationException,
    ],
  }) as const;

const updateAccountCustomizationsOperation = () =>
  ({
    name: "UpdateAccountCustomizations",
    method: "PATCH",
    path: "/v1/account-customizations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateAccountCustomizationsInput.mapFields(
        FxStruct_pick(["visibleRegions", "accountColor", "visibleServices"]),
      ),
    },
    input: Schemas_UpdateAccountCustomizationsInput,
    output: Schemas_UpdateAccountCustomizationsResponseContent,
    errors: [
      uxcErrorAccessDeniedException,
      uxcErrorInternalServerException,
      uxcErrorThrottlingException,
      uxcErrorValidationException,
    ],
  }) as const;

/** Returns the current account customization settings, including account color, visible services, and visible Regions. Settings that you have not configured return their default values: visible Regions and visible services return `null`, and account color returns `none`. */
export const makeGetAccountCustomizations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(uxcService)(getAccountCustomizationsOperation()),
  );

/** Returns a paginated list of Amazon Web Services service identifiers that you can use as values for the visibleServices setting in UpdateAccountCustomizations. The available services vary by Amazon Web Services partition. Use pagination to retrieve all results. This call returns one page. Use listServicesPages to read subsequent pages. */
export const makeListServices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(uxcService)(listServicesOperation()),
  );

/** Updates one or more account customization settings. You can update account color, visible services, and visible Regions in a single request. Only the settings that you include in the request body are modified. Omitted settings remain unchanged. To reset a setting to its default behavior, set the value to null for visible Regions and visible services, or none for account color. This operation is idempotent. */
export const makeUpdateAccountCustomizations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(uxcService)(updateAccountCustomizationsOperation()),
  );

/** The makeuxcClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeuxcClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(uxcService);
  const bindOperationPages = aws.bindOperationPages(uxcService);
  const listServicesOperationDefinition = listServicesOperation();
  return {
    /** Returns the current account customization settings, including account color, visible services, and visible Regions. Settings that you have not configured return their default values: visible Regions and visible services return `null`, and account color returns `none`. */
    getAccountCustomizations: bindOperation(
      getAccountCustomizationsOperation(),
    ),
    /** Returns a paginated list of Amazon Web Services service identifiers that you can use as values for the visibleServices setting in UpdateAccountCustomizations. The available services vary by Amazon Web Services partition. Use pagination to retrieve all results. This call returns one page. Use listServicesPages to read subsequent pages. */
    listServices: bindOperation(listServicesOperationDefinition),
    /** Updates one or more account customization settings. You can update account color, visible services, and visible Regions in a single request. Only the settings that you include in the request body are modified. Omitted settings remain unchanged. To reset a setting to its default behavior, set the value to null for visible Regions and visible services, or none for account color. This operation is idempotent. */
    updateAccountCustomizations: bindOperation(
      updateAccountCustomizationsOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listServicesPages: bindOperationPages(listServicesOperationDefinition),
  };
});

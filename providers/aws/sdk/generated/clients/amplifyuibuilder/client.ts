import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonPayloadText } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import {
  asText as HttpApiSchema_asText,
  Empty as HttpApiSchema_Empty,
} from "effect/http-api/HttpApiSchema";
import { encodeTo as FxSchema_encodeTo } from "effect/Schema";
import {
  forbidden as FxSchemaGetter_forbidden,
  transform as FxSchemaGetter_transform,
} from "effect/SchemaGetter";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  CodegenJob as Schemas_CodegenJob,
  Component1 as Schemas_Component1,
  CreateComponentRequest as Schemas_CreateComponentRequest,
  CreateFormRequest as Schemas_CreateFormRequest,
  CreateThemeRequest as Schemas_CreateThemeRequest,
  DeleteComponentRequest as Schemas_DeleteComponentRequest,
  DeleteFormRequest as Schemas_DeleteFormRequest,
  DeleteThemeRequest as Schemas_DeleteThemeRequest,
  ExchangeCodeForTokenRequest as Schemas_ExchangeCodeForTokenRequest,
  ExchangeCodeForTokenResponseContent as Schemas_ExchangeCodeForTokenResponseContent,
  ExportComponentsRequest as Schemas_ExportComponentsRequest,
  ExportComponentsResponseContent as Schemas_ExportComponentsResponseContent,
  ExportFormsRequest as Schemas_ExportFormsRequest,
  ExportFormsResponseContent as Schemas_ExportFormsResponseContent,
  ExportThemesRequest as Schemas_ExportThemesRequest,
  ExportThemesResponseContent as Schemas_ExportThemesResponseContent,
  Form1 as Schemas_Form1,
  GetCodegenJobRequest as Schemas_GetCodegenJobRequest,
  GetComponentRequest as Schemas_GetComponentRequest,
  GetFormRequest as Schemas_GetFormRequest,
  GetMetadataRequest as Schemas_GetMetadataRequest,
  GetMetadataResponseContent as Schemas_GetMetadataResponseContent,
  GetThemeRequest as Schemas_GetThemeRequest,
  InternalServerException as Schemas_InternalServerException,
  InvalidParameterException as Schemas_InvalidParameterException,
  ListCodegenJobsRequest as Schemas_ListCodegenJobsRequest,
  ListCodegenJobsResponseContent as Schemas_ListCodegenJobsResponseContent,
  ListComponentsRequest as Schemas_ListComponentsRequest,
  ListComponentsResponseContent as Schemas_ListComponentsResponseContent,
  ListFormsRequest as Schemas_ListFormsRequest,
  ListFormsResponseContent as Schemas_ListFormsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListThemesRequest as Schemas_ListThemesRequest,
  ListThemesResponseContent as Schemas_ListThemesResponseContent,
  PutMetadataFlagRequest as Schemas_PutMetadataFlagRequest,
  RefreshTokenRequest as Schemas_RefreshTokenRequest,
  RefreshTokenResponseContent as Schemas_RefreshTokenResponseContent,
  ResourceConflictException as Schemas_ResourceConflictException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartCodegenJobRequest as Schemas_StartCodegenJobRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  Theme1 as Schemas_Theme1,
  ThrottlingException as Schemas_ThrottlingException,
  UnauthorizedException as Schemas_UnauthorizedException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateComponentRequest as Schemas_UpdateComponentRequest,
  UpdateFormRequest as Schemas_UpdateFormRequest,
  UpdateThemeRequest as Schemas_UpdateThemeRequest,
} from "./schemas.js";

export const amplifyUiBuilderService: AwsServiceDefinition = {
  service: "com.amazonaws.amplifyuibuilder#AmplifyUIBuilder",
  version: "2021-08-11",
  protocol: "restJson1",
  signingName: "amplifyuibuilder",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://amplifyuibuilder.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://amplifyuibuilder.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://amplifyuibuilder.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://amplifyuibuilder.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://amplifyuibuilder.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://amplifyuibuilder.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://amplifyuibuilder-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://amplifyuibuilder-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://amplifyuibuilder-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://amplifyuibuilder-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://amplifyuibuilder-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://amplifyuibuilder-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://amplifyuibuilder.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://amplifyuibuilder.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://amplifyuibuilder.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://amplifyuibuilder.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://amplifyuibuilder.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://amplifyuibuilder.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://amplifyuibuilder-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://amplifyuibuilder-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://amplifyuibuilder-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://amplifyuibuilder-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://amplifyuibuilder-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://amplifyuibuilder-fips.{region}.api.amazonwebservices.eu",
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

const amplifyUiBuilderErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const amplifyUiBuilderErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const amplifyUiBuilderErrorResourceConflictException = {
  name: "ResourceConflictException",
  retryable: null,
  schema: Schemas_ResourceConflictException,
};

const amplifyUiBuilderErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const amplifyUiBuilderErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const amplifyUiBuilderErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const amplifyUiBuilderErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const createComponentOperation = () =>
  ({
    name: "CreateComponent",
    method: "POST",
    path: "/app/:appId/environment/:environmentName/components",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateComponentRequest.mapFields(
        FxStruct_pick(["environmentName", "appId"]),
      ),
      query: Schemas_CreateComponentRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
      payload: Schemas_CreateComponentRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_CreateComponentRequest.fields.componentToCreate,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.componentToCreate,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_CreateComponentRequest,
    output: Schemas_Component1,
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorResourceConflictException,
      amplifyUiBuilderErrorServiceQuotaExceededException,
    ],
  }) as const;

const createFormOperation = () =>
  ({
    name: "CreateForm",
    method: "POST",
    path: "/app/:appId/environment/:environmentName/forms",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateFormRequest.mapFields(
        FxStruct_pick(["environmentName", "appId"]),
      ),
      query: Schemas_CreateFormRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
      payload: Schemas_CreateFormRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(Schemas_CreateFormRequest.fields.formToCreate),
          {
            encode: FxSchemaGetter_transform((value) => value.formToCreate),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_CreateFormRequest,
    output: Schemas_Form1,
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorResourceConflictException,
      amplifyUiBuilderErrorServiceQuotaExceededException,
    ],
  }) as const;

const createThemeOperation = () =>
  ({
    name: "CreateTheme",
    method: "POST",
    path: "/app/:appId/environment/:environmentName/themes",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateThemeRequest.mapFields(
        FxStruct_pick(["environmentName", "appId"]),
      ),
      query: Schemas_CreateThemeRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
      payload: Schemas_CreateThemeRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(Schemas_CreateThemeRequest.fields.themeToCreate),
          {
            encode: FxSchemaGetter_transform((value) => value.themeToCreate),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_CreateThemeRequest,
    output: Schemas_Theme1,
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorResourceConflictException,
      amplifyUiBuilderErrorServiceQuotaExceededException,
    ],
  }) as const;

const deleteComponentOperation = () =>
  ({
    name: "DeleteComponent",
    method: "DELETE",
    path: "/app/:appId/environment/:environmentName/components/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteComponentRequest.mapFields(
        FxStruct_pick(["environmentName", "appId", "id"]),
      ),
    },
    input: Schemas_DeleteComponentRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorResourceNotFoundException,
    ],
  }) as const;

const deleteFormOperation = () =>
  ({
    name: "DeleteForm",
    method: "DELETE",
    path: "/app/:appId/environment/:environmentName/forms/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteFormRequest.mapFields(
        FxStruct_pick(["environmentName", "appId", "id"]),
      ),
    },
    input: Schemas_DeleteFormRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorResourceNotFoundException,
    ],
  }) as const;

const deleteThemeOperation = () =>
  ({
    name: "DeleteTheme",
    method: "DELETE",
    path: "/app/:appId/environment/:environmentName/themes/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteThemeRequest.mapFields(
        FxStruct_pick(["environmentName", "appId", "id"]),
      ),
    },
    input: Schemas_DeleteThemeRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorResourceNotFoundException,
    ],
  }) as const;

const exchangeCodeForTokenOperation = () =>
  ({
    name: "ExchangeCodeForToken",
    method: "POST",
    path: "/tokens/:provider",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ExchangeCodeForTokenRequest.mapFields(
        FxStruct_pick(["provider"]),
      ),
      payload: Schemas_ExchangeCodeForTokenRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_ExchangeCodeForTokenRequest.fields.request,
          ),
          {
            encode: FxSchemaGetter_transform((value) => value.request),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_ExchangeCodeForTokenRequest,
    output: Schemas_ExchangeCodeForTokenResponseContent,
    errors: [amplifyUiBuilderErrorInvalidParameterException],
  }) as const;

const exportComponentsOperation = () =>
  ({
    name: "ExportComponents",
    method: "GET",
    path: "/export/app/:appId/environment/:environmentName/components",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ExportComponentsRequest.mapFields(
        FxStruct_pick(["environmentName", "appId"]),
      ),
      query: Schemas_ExportComponentsRequest.mapFields(
        FxStruct_pick(["nextToken"]),
      ),
    },
    input: Schemas_ExportComponentsRequest,
    output: Schemas_ExportComponentsResponseContent,
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
    ],
  }) as const;

const exportFormsOperation = () =>
  ({
    name: "ExportForms",
    method: "GET",
    path: "/export/app/:appId/environment/:environmentName/forms",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ExportFormsRequest.mapFields(
        FxStruct_pick(["environmentName", "appId"]),
      ),
      query: Schemas_ExportFormsRequest.mapFields(FxStruct_pick(["nextToken"])),
    },
    input: Schemas_ExportFormsRequest,
    output: Schemas_ExportFormsResponseContent,
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
    ],
  }) as const;

const exportThemesOperation = () =>
  ({
    name: "ExportThemes",
    method: "GET",
    path: "/export/app/:appId/environment/:environmentName/themes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ExportThemesRequest.mapFields(
        FxStruct_pick(["environmentName", "appId"]),
      ),
      query: Schemas_ExportThemesRequest.mapFields(
        FxStruct_pick(["nextToken"]),
      ),
    },
    input: Schemas_ExportThemesRequest,
    output: Schemas_ExportThemesResponseContent,
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
    ],
  }) as const;

const getCodegenJobOperation = () =>
  ({
    name: "GetCodegenJob",
    method: "GET",
    path: "/app/:appId/environment/:environmentName/codegen-jobs/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCodegenJobRequest.mapFields(
        FxStruct_pick(["environmentName", "appId", "id"]),
      ),
    },
    input: Schemas_GetCodegenJobRequest,
    output: Schemas_CodegenJob,
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorResourceNotFoundException,
      amplifyUiBuilderErrorThrottlingException,
    ],
  }) as const;

const getComponentOperation = () =>
  ({
    name: "GetComponent",
    method: "GET",
    path: "/app/:appId/environment/:environmentName/components/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetComponentRequest.mapFields(
        FxStruct_pick(["environmentName", "appId", "id"]),
      ),
    },
    input: Schemas_GetComponentRequest,
    output: Schemas_Component1,
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorResourceNotFoundException,
    ],
  }) as const;

const getFormOperation = () =>
  ({
    name: "GetForm",
    method: "GET",
    path: "/app/:appId/environment/:environmentName/forms/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFormRequest.mapFields(
        FxStruct_pick(["environmentName", "appId", "id"]),
      ),
    },
    input: Schemas_GetFormRequest,
    output: Schemas_Form1,
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorResourceNotFoundException,
    ],
  }) as const;

const getMetadataOperation = () =>
  ({
    name: "GetMetadata",
    method: "GET",
    path: "/app/:appId/environment/:environmentName/metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMetadataRequest.mapFields(
        FxStruct_pick(["environmentName", "appId"]),
      ),
    },
    input: Schemas_GetMetadataRequest,
    output: Schemas_GetMetadataResponseContent,
    errors: [
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorUnauthorizedException,
    ],
  }) as const;

const getThemeOperation = () =>
  ({
    name: "GetTheme",
    method: "GET",
    path: "/app/:appId/environment/:environmentName/themes/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetThemeRequest.mapFields(
        FxStruct_pick(["environmentName", "appId", "id"]),
      ),
    },
    input: Schemas_GetThemeRequest,
    output: Schemas_Theme1,
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorResourceNotFoundException,
    ],
  }) as const;

const listCodegenJobsOperation = () =>
  ({
    name: "ListCodegenJobs",
    method: "GET",
    path: "/app/:appId/environment/:environmentName/codegen-jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCodegenJobsRequest.mapFields(
        FxStruct_pick(["environmentName", "appId"]),
      ),
      query: Schemas_ListCodegenJobsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListCodegenJobsRequest,
    output: Schemas_ListCodegenJobsResponseContent,
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorThrottlingException,
    ],
  }) as const;

const listComponentsOperation = () =>
  ({
    name: "ListComponents",
    method: "GET",
    path: "/app/:appId/environment/:environmentName/components",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListComponentsRequest.mapFields(
        FxStruct_pick(["environmentName", "appId"]),
      ),
      query: Schemas_ListComponentsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListComponentsRequest,
    output: Schemas_ListComponentsResponseContent,
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
    ],
  }) as const;

const listFormsOperation = () =>
  ({
    name: "ListForms",
    method: "GET",
    path: "/app/:appId/environment/:environmentName/forms",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListFormsRequest.mapFields(
        FxStruct_pick(["environmentName", "appId"]),
      ),
      query: Schemas_ListFormsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListFormsRequest,
    output: Schemas_ListFormsResponseContent,
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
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
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorResourceNotFoundException,
      amplifyUiBuilderErrorThrottlingException,
      amplifyUiBuilderErrorUnauthorizedException,
    ],
  }) as const;

const listThemesOperation = () =>
  ({
    name: "ListThemes",
    method: "GET",
    path: "/app/:appId/environment/:environmentName/themes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListThemesRequest.mapFields(
        FxStruct_pick(["environmentName", "appId"]),
      ),
      query: Schemas_ListThemesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListThemesRequest,
    output: Schemas_ListThemesResponseContent,
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
    ],
  }) as const;

const putMetadataFlagOperation = () =>
  ({
    name: "PutMetadataFlag",
    method: "PUT",
    path: "/app/:appId/environment/:environmentName/metadata/features/:featureName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutMetadataFlagRequest.mapFields(
        FxStruct_pick(["featureName", "environmentName", "appId"]),
      ),
      payload: Schemas_PutMetadataFlagRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(Schemas_PutMetadataFlagRequest.fields.body),
          {
            encode: FxSchemaGetter_transform((value) => value.body),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_PutMetadataFlagRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorUnauthorizedException,
    ],
  }) as const;

const refreshTokenOperation = () =>
  ({
    name: "RefreshToken",
    method: "POST",
    path: "/tokens/:provider/refresh",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RefreshTokenRequest.mapFields(
        FxStruct_pick(["provider"]),
      ),
      payload: Schemas_RefreshTokenRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_RefreshTokenRequest.fields.refreshTokenBody,
          ),
          {
            encode: FxSchemaGetter_transform((value) => value.refreshTokenBody),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_RefreshTokenRequest,
    output: Schemas_RefreshTokenResponseContent,
    errors: [amplifyUiBuilderErrorInvalidParameterException],
  }) as const;

const startCodegenJobOperation = () =>
  ({
    name: "StartCodegenJob",
    method: "POST",
    path: "/app/:appId/environment/:environmentName/codegen-jobs",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartCodegenJobRequest.mapFields(
        FxStruct_pick(["environmentName", "appId"]),
      ),
      query: Schemas_StartCodegenJobRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
      payload: Schemas_StartCodegenJobRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_StartCodegenJobRequest.fields.codegenJobToCreate,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.codegenJobToCreate,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_StartCodegenJobRequest,
    output: Schemas_CodegenJob,
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorThrottlingException,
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
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorResourceNotFoundException,
      amplifyUiBuilderErrorThrottlingException,
      amplifyUiBuilderErrorUnauthorizedException,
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
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorResourceNotFoundException,
      amplifyUiBuilderErrorThrottlingException,
      amplifyUiBuilderErrorUnauthorizedException,
    ],
  }) as const;

const updateComponentOperation = () =>
  ({
    name: "UpdateComponent",
    method: "PATCH",
    path: "/app/:appId/environment/:environmentName/components/:id",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateComponentRequest.mapFields(
        FxStruct_pick(["environmentName", "appId", "id"]),
      ),
      query: Schemas_UpdateComponentRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
      payload: Schemas_UpdateComponentRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateComponentRequest.fields.updatedComponent,
          ),
          {
            encode: FxSchemaGetter_transform((value) => value.updatedComponent),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateComponentRequest,
    output: Schemas_Component1,
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorResourceConflictException,
    ],
  }) as const;

const updateFormOperation = () =>
  ({
    name: "UpdateForm",
    method: "PATCH",
    path: "/app/:appId/environment/:environmentName/forms/:id",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateFormRequest.mapFields(
        FxStruct_pick(["environmentName", "appId", "id"]),
      ),
      query: Schemas_UpdateFormRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
      payload: Schemas_UpdateFormRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(Schemas_UpdateFormRequest.fields.updatedForm),
          {
            encode: FxSchemaGetter_transform((value) => value.updatedForm),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateFormRequest,
    output: Schemas_Form1,
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorResourceConflictException,
    ],
  }) as const;

const updateThemeOperation = () =>
  ({
    name: "UpdateTheme",
    method: "PATCH",
    path: "/app/:appId/environment/:environmentName/themes/:id",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateThemeRequest.mapFields(
        FxStruct_pick(["environmentName", "appId", "id"]),
      ),
      query: Schemas_UpdateThemeRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
      payload: Schemas_UpdateThemeRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(Schemas_UpdateThemeRequest.fields.updatedTheme),
          {
            encode: FxSchemaGetter_transform((value) => value.updatedTheme),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateThemeRequest,
    output: Schemas_Theme1,
    errors: [
      amplifyUiBuilderErrorInternalServerException,
      amplifyUiBuilderErrorInvalidParameterException,
      amplifyUiBuilderErrorResourceConflictException,
    ],
  }) as const;

/** Creates a new component for an Amplify app. */
export const makeCreateComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(createComponentOperation()),
  );

/** Creates a new form for an Amplify app. */
export const makeCreateForm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(createFormOperation()),
  );

/** Creates a theme to apply to the components in an Amplify app. */
export const makeCreateTheme = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(createThemeOperation()),
  );

/** Deletes a component from an Amplify app. Success means AWS accepted the request. */
export const makeDeleteComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(deleteComponentOperation()),
  );

/** Deletes a form from an Amplify app. Success means AWS accepted the request. */
export const makeDeleteForm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(deleteFormOperation()),
  );

/** Deletes a theme from an Amplify app. Success means AWS accepted the request. */
export const makeDeleteTheme = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(deleteThemeOperation()),
  );

/** This is for internal use. */
export const makeExchangeCodeForToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(exchangeCodeForTokenOperation()),
  );

/** Exports component configurations to code that is ready to integrate into an Amplify app. This call returns one page. Use exportComponentsPages to read subsequent pages. */
export const makeExportComponents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(exportComponentsOperation()),
  );

/** Exports form configurations to code that is ready to integrate into an Amplify app. This call returns one page. Use exportFormsPages to read subsequent pages. */
export const makeExportForms = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(exportFormsOperation()),
  );

/** Exports theme configurations to code that is ready to integrate into an Amplify app. This call returns one page. Use exportThemesPages to read subsequent pages. */
export const makeExportThemes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(exportThemesOperation()),
  );

/** Returns an existing code generation job. */
export const makeGetCodegenJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(getCodegenJobOperation()),
  );

/** Returns an existing component for an Amplify app. */
export const makeGetComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(getComponentOperation()),
  );

/** Returns an existing form for an Amplify app. */
export const makeGetForm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(getFormOperation()),
  );

/** Returns existing metadata for an Amplify app. */
export const makeGetMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(getMetadataOperation()),
  );

/** Returns an existing theme for an Amplify app. */
export const makeGetTheme = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(getThemeOperation()),
  );

/** Retrieves a list of code generation jobs for a specified Amplify app and backend environment. This call returns one page. Use listCodegenJobsPages to read subsequent pages. */
export const makeListCodegenJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(listCodegenJobsOperation()),
  );

/** Retrieves a list of components for a specified Amplify app and backend environment. This call returns one page. Use listComponentsPages to read subsequent pages. */
export const makeListComponents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(listComponentsOperation()),
  );

/** Retrieves a list of forms for a specified Amplify app and backend environment. This call returns one page. Use listFormsPages to read subsequent pages. */
export const makeListForms = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(listFormsOperation()),
  );

/** Returns a list of tags for a specified Amazon Resource Name (ARN). */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(listTagsForResourceOperation()),
  );

/** Retrieves a list of themes for a specified Amplify app and backend environment. This call returns one page. Use listThemesPages to read subsequent pages. */
export const makeListThemes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(listThemesOperation()),
  );

/** Stores the metadata information about a feature on a form. Success means AWS accepted the request. */
export const makePutMetadataFlag = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(putMetadataFlagOperation()),
  );

/** This is for internal use. */
export const makeRefreshToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(refreshTokenOperation()),
  );

/** Starts a code generation job for a specified Amplify app and backend environment. */
export const makeStartCodegenJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(startCodegenJobOperation()),
  );

/** Tags the resource with a tag key and value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(tagResourceOperation()),
  );

/** Untags a resource with a specified Amazon Resource Name (ARN). Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(untagResourceOperation()),
  );

/** Updates an existing component. */
export const makeUpdateComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(updateComponentOperation()),
  );

/** Updates an existing form. */
export const makeUpdateForm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(updateFormOperation()),
  );

/** Updates an existing theme. */
export const makeUpdateTheme = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyUiBuilderService)(updateThemeOperation()),
  );

/** The makeAmplifyUIBuilderClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAmplifyUIBuilderClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(amplifyUiBuilderService);
    const bindOperationPages = aws.bindOperationPages(amplifyUiBuilderService);
    const exportComponentsOperationDefinition = exportComponentsOperation();
    const exportFormsOperationDefinition = exportFormsOperation();
    const exportThemesOperationDefinition = exportThemesOperation();
    const listCodegenJobsOperationDefinition = listCodegenJobsOperation();
    const listComponentsOperationDefinition = listComponentsOperation();
    const listFormsOperationDefinition = listFormsOperation();
    const listThemesOperationDefinition = listThemesOperation();
    return {
      /** Creates a new component for an Amplify app. */
      createComponent: bindOperation(createComponentOperation()),
      /** Creates a new form for an Amplify app. */
      createForm: bindOperation(createFormOperation()),
      /** Creates a theme to apply to the components in an Amplify app. */
      createTheme: bindOperation(createThemeOperation()),
      /** Deletes a component from an Amplify app. Success means AWS accepted the request. */
      deleteComponent: bindOperation(deleteComponentOperation()),
      /** Deletes a form from an Amplify app. Success means AWS accepted the request. */
      deleteForm: bindOperation(deleteFormOperation()),
      /** Deletes a theme from an Amplify app. Success means AWS accepted the request. */
      deleteTheme: bindOperation(deleteThemeOperation()),
      /** This is for internal use. */
      exchangeCodeForToken: bindOperation(exchangeCodeForTokenOperation()),
      /** Exports component configurations to code that is ready to integrate into an Amplify app. This call returns one page. Use exportComponentsPages to read subsequent pages. */
      exportComponents: bindOperation(exportComponentsOperationDefinition),
      /** Exports form configurations to code that is ready to integrate into an Amplify app. This call returns one page. Use exportFormsPages to read subsequent pages. */
      exportForms: bindOperation(exportFormsOperationDefinition),
      /** Exports theme configurations to code that is ready to integrate into an Amplify app. This call returns one page. Use exportThemesPages to read subsequent pages. */
      exportThemes: bindOperation(exportThemesOperationDefinition),
      /** Returns an existing code generation job. */
      getCodegenJob: bindOperation(getCodegenJobOperation()),
      /** Returns an existing component for an Amplify app. */
      getComponent: bindOperation(getComponentOperation()),
      /** Returns an existing form for an Amplify app. */
      getForm: bindOperation(getFormOperation()),
      /** Returns existing metadata for an Amplify app. */
      getMetadata: bindOperation(getMetadataOperation()),
      /** Returns an existing theme for an Amplify app. */
      getTheme: bindOperation(getThemeOperation()),
      /** Retrieves a list of code generation jobs for a specified Amplify app and backend environment. This call returns one page. Use listCodegenJobsPages to read subsequent pages. */
      listCodegenJobs: bindOperation(listCodegenJobsOperationDefinition),
      /** Retrieves a list of components for a specified Amplify app and backend environment. This call returns one page. Use listComponentsPages to read subsequent pages. */
      listComponents: bindOperation(listComponentsOperationDefinition),
      /** Retrieves a list of forms for a specified Amplify app and backend environment. This call returns one page. Use listFormsPages to read subsequent pages. */
      listForms: bindOperation(listFormsOperationDefinition),
      /** Returns a list of tags for a specified Amazon Resource Name (ARN). */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Retrieves a list of themes for a specified Amplify app and backend environment. This call returns one page. Use listThemesPages to read subsequent pages. */
      listThemes: bindOperation(listThemesOperationDefinition),
      /** Stores the metadata information about a feature on a form. Success means AWS accepted the request. */
      putMetadataFlag: bindOperation(putMetadataFlagOperation()),
      /** This is for internal use. */
      refreshToken: bindOperation(refreshTokenOperation()),
      /** Starts a code generation job for a specified Amplify app and backend environment. */
      startCodegenJob: bindOperation(startCodegenJobOperation()),
      /** Tags the resource with a tag key and value. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Untags a resource with a specified Amazon Resource Name (ARN). Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing component. */
      updateComponent: bindOperation(updateComponentOperation()),
      /** Updates an existing form. */
      updateForm: bindOperation(updateFormOperation()),
      /** Updates an existing theme. */
      updateTheme: bindOperation(updateThemeOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      exportComponentsPages: bindOperationPages(
        exportComponentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      exportFormsPages: bindOperationPages(exportFormsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      exportThemesPages: bindOperationPages(exportThemesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCodegenJobsPages: bindOperationPages(
        listCodegenJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listComponentsPages: bindOperationPages(
        listComponentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFormsPages: bindOperationPages(listFormsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listThemesPages: bindOperationPages(listThemesOperationDefinition),
    };
  },
);

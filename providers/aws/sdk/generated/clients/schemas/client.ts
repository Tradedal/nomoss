import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsHttpBlobBody } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as FxSchema from "effect/Schema";
import * as FxStruct from "effect/Struct";
import * as Schemas from "./schemas.js";

export const schemasService: AwsServiceDefinition = {
  service: "com.amazonaws.schemas#schemas",
  version: "2019-12-02",
  protocol: "restJson1",
  signingName: "schemas",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://schemas.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://schemas.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://schemas.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://schemas.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://schemas.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://schemas.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://schemas-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://schemas-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://schemas-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://schemas-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://schemas-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://schemas-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://schemas.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://schemas.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://schemas.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://schemas.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://schemas.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://schemas.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://schemas-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://schemas-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://schemas-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://schemas-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://schemas-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://schemas-fips.{region}.api.amazonwebservices.eu",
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

const schemasErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas.BadRequestException,
};

const schemasErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas.ConflictException,
};

const schemasErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas.ForbiddenException,
};

const schemasErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: Schemas.InternalServerErrorException,
};

const schemasErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas.ServiceUnavailableException,
};

const schemasErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas.UnauthorizedException,
};

const schemasErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas.NotFoundException,
};

const schemasErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas.TooManyRequestsException,
};

const schemasErrorGoneException = {
  name: "GoneException",
  retryable: null,
  schema: Schemas.GoneException,
};

const schemasErrorPreconditionFailedException = {
  name: "PreconditionFailedException",
  retryable: null,
  schema: Schemas.PreconditionFailedException,
};

const createDiscovererOperation = () =>
  ({
    name: "CreateDiscoverer",
    method: "POST",
    path: "/v1/discoverers",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas.CreateDiscovererRequest.mapFields(
        FxStruct.pick(["CrossAccount", "Description", "SourceArn", "tags"]),
      ),
    },
    input: Schemas.CreateDiscovererRequest,
    output: Schemas.CreateDiscovererResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorConflictException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const createRegistryOperation = () =>
  ({
    name: "CreateRegistry",
    method: "POST",
    path: "/v1/registries/name/:RegistryName",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.CreateRegistryRequest.mapFields(
        FxStruct.pick(["RegistryName"]),
      ),
      payload: Schemas.CreateRegistryRequest.mapFields(
        FxStruct.pick(["Description", "tags"]),
      ),
    },
    input: Schemas.CreateRegistryRequest,
    output: Schemas.CreateRegistryResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorConflictException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const createSchemaOperation = () =>
  ({
    name: "CreateSchema",
    method: "POST",
    path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.CreateSchemaRequest.mapFields(
        FxStruct.pick(["RegistryName", "SchemaName"]),
      ),
      payload: Schemas.CreateSchemaRequest.mapFields(
        FxStruct.pick(["Type", "Description", "Content", "tags"]),
      ),
    },
    input: Schemas.CreateSchemaRequest,
    output: Schemas.CreateSchemaResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorServiceUnavailableException,
    ],
  }) as const;

const deleteDiscovererOperation = () =>
  ({
    name: "DeleteDiscoverer",
    method: "DELETE",
    path: "/v1/discoverers/id/:DiscovererId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteDiscovererRequest.mapFields(
        FxStruct.pick(["DiscovererId"]),
      ),
    },
    input: Schemas.DeleteDiscovererRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const deleteRegistryOperation = () =>
  ({
    name: "DeleteRegistry",
    method: "DELETE",
    path: "/v1/registries/name/:RegistryName",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteRegistryRequest.mapFields(
        FxStruct.pick(["RegistryName"]),
      ),
    },
    input: Schemas.DeleteRegistryRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "DELETE",
    path: "/v1/policy",
    rest: {
      status: 204,
    },
    requestFields: {
      query: Schemas.DeleteResourcePolicyRequest.mapFields(
        FxStruct.pick(["RegistryName"]),
      ).pipe(
        FxSchema.encodeKeys({
          RegistryName: "registryName",
        }),
      ),
    },
    input: Schemas.DeleteResourcePolicyRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const deleteSchemaOperation = () =>
  ({
    name: "DeleteSchema",
    method: "DELETE",
    path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteSchemaRequest.mapFields(
        FxStruct.pick(["RegistryName", "SchemaName"]),
      ),
    },
    input: Schemas.DeleteSchemaRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const deleteSchemaVersionOperation = () =>
  ({
    name: "DeleteSchemaVersion",
    method: "DELETE",
    path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName/version/:SchemaVersion",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteSchemaVersionRequest.mapFields(
        FxStruct.pick(["SchemaVersion", "RegistryName", "SchemaName"]),
      ),
    },
    input: Schemas.DeleteSchemaVersionRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const describeCodeBindingOperation = () =>
  ({
    name: "DescribeCodeBinding",
    method: "GET",
    path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName/language/:Language",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DescribeCodeBindingRequest.mapFields(
        FxStruct.pick(["Language", "RegistryName", "SchemaName"]),
      ),
      query: Schemas.DescribeCodeBindingRequest.mapFields(
        FxStruct.pick(["SchemaVersion"]),
      ).pipe(
        FxSchema.encodeKeys({
          SchemaVersion: "schemaVersion",
        }),
      ),
    },
    input: Schemas.DescribeCodeBindingRequest,
    output: Schemas.DescribeCodeBindingResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorTooManyRequestsException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const describeDiscovererOperation = () =>
  ({
    name: "DescribeDiscoverer",
    method: "GET",
    path: "/v1/discoverers/id/:DiscovererId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DescribeDiscovererRequest.mapFields(
        FxStruct.pick(["DiscovererId"]),
      ),
    },
    input: Schemas.DescribeDiscovererRequest,
    output: Schemas.DescribeDiscovererResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const describeRegistryOperation = () =>
  ({
    name: "DescribeRegistry",
    method: "GET",
    path: "/v1/registries/name/:RegistryName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DescribeRegistryRequest.mapFields(
        FxStruct.pick(["RegistryName"]),
      ),
    },
    input: Schemas.DescribeRegistryRequest,
    output: Schemas.DescribeRegistryResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const describeSchemaOperation = () =>
  ({
    name: "DescribeSchema",
    method: "GET",
    path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DescribeSchemaRequest.mapFields(
        FxStruct.pick(["RegistryName", "SchemaName"]),
      ),
      query: Schemas.DescribeSchemaRequest.mapFields(
        FxStruct.pick(["SchemaVersion"]),
      ).pipe(
        FxSchema.encodeKeys({
          SchemaVersion: "schemaVersion",
        }),
      ),
    },
    input: Schemas.DescribeSchemaRequest,
    output: Schemas.DescribeSchemaResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const exportSchemaOperation = () =>
  ({
    name: "ExportSchema",
    method: "GET",
    path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName/export",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ExportSchemaRequest.mapFields(
        FxStruct.pick(["RegistryName", "SchemaName"]),
      ),
      query: Schemas.ExportSchemaRequest.mapFields(
        FxStruct.pick(["Type", "SchemaVersion"]),
      ).pipe(
        FxSchema.encodeKeys({
          Type: "type",
          SchemaVersion: "schemaVersion",
        }),
      ),
    },
    input: Schemas.ExportSchemaRequest,
    output: Schemas.ExportSchemaResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorServiceUnavailableException,
      schemasErrorTooManyRequestsException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const getCodeBindingSourceOperation = () =>
  ({
    name: "GetCodeBindingSource",
    method: "GET",
    path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName/language/:Language/source",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetCodeBindingSourceRequest.mapFields(
        FxStruct.pick(["Language", "RegistryName", "SchemaName"]),
      ),
      query: Schemas.GetCodeBindingSourceRequest.mapFields(
        FxStruct.pick(["SchemaVersion"]),
      ).pipe(
        FxSchema.encodeKeys({
          SchemaVersion: "schemaVersion",
        }),
      ),
    },
    input: Schemas.GetCodeBindingSourceRequest,
    output: Schemas.GetCodeBindingSourceResponse.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: awsHttpBlobBody("Body", "application/octet-stream"),
          headers: {},
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {}),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["Body"]),
            headers: FxStruct.renameKeys(value, {}),
          }),
        },
      ),
    ),
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorTooManyRequestsException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const getDiscoveredSchemaOperation = () =>
  ({
    name: "GetDiscoveredSchema",
    method: "POST",
    path: "/v1/discover",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.GetDiscoveredSchemaRequest.mapFields(
        FxStruct.pick(["Type", "Events"]),
      ),
    },
    input: Schemas.GetDiscoveredSchemaRequest,
    output: Schemas.GetDiscoveredSchemaResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "GET",
    path: "/v1/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.GetResourcePolicyRequest.mapFields(
        FxStruct.pick(["RegistryName"]),
      ).pipe(
        FxSchema.encodeKeys({
          RegistryName: "registryName",
        }),
      ),
    },
    input: Schemas.GetResourcePolicyRequest,
    output: Schemas.GetResourcePolicyResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const listDiscoverersOperation = () =>
  ({
    name: "ListDiscoverers",
    method: "GET",
    path: "/v1/discoverers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListDiscoverersRequest.mapFields(
        FxStruct.pick([
          "NextToken",
          "SourceArnPrefix",
          "DiscovererIdPrefix",
          "Limit",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          SourceArnPrefix: "sourceArnPrefix",
          DiscovererIdPrefix: "discovererIdPrefix",
          Limit: "limit",
        }),
      ),
    },
    input: Schemas.ListDiscoverersRequest,
    output: Schemas.ListDiscoverersResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const listRegistriesOperation = () =>
  ({
    name: "ListRegistries",
    method: "GET",
    path: "/v1/registries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListRegistriesRequest.mapFields(
        FxStruct.pick(["NextToken", "Scope", "RegistryNamePrefix", "Limit"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          Scope: "scope",
          RegistryNamePrefix: "registryNamePrefix",
          Limit: "limit",
        }),
      ),
    },
    input: Schemas.ListRegistriesRequest,
    output: Schemas.ListRegistriesResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const listSchemaVersionsOperation = () =>
  ({
    name: "ListSchemaVersions",
    method: "GET",
    path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName/versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListSchemaVersionsRequest.mapFields(
        FxStruct.pick(["RegistryName", "SchemaName"]),
      ),
      query: Schemas.ListSchemaVersionsRequest.mapFields(
        FxStruct.pick(["NextToken", "Limit"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          Limit: "limit",
        }),
      ),
    },
    input: Schemas.ListSchemaVersionsRequest,
    output: Schemas.ListSchemaVersionsResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const listSchemasOperation = () =>
  ({
    name: "ListSchemas",
    method: "GET",
    path: "/v1/registries/name/:RegistryName/schemas",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListSchemasRequest.mapFields(
        FxStruct.pick(["RegistryName"]),
      ),
      query: Schemas.ListSchemasRequest.mapFields(
        FxStruct.pick(["NextToken", "SchemaNamePrefix", "Limit"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          SchemaNamePrefix: "schemaNamePrefix",
          Limit: "limit",
        }),
      ),
    },
    input: Schemas.ListSchemasRequest,
    output: Schemas.ListSchemasResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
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
      params: Schemas.ListTagsForResourceRequest.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
    },
    input: Schemas.ListTagsForResourceRequest,
    output: Schemas.ListTagsForResourceResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
    ],
  }) as const;

const putCodeBindingOperation = () =>
  ({
    name: "PutCodeBinding",
    method: "POST",
    path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName/language/:Language",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas.PutCodeBindingRequest.mapFields(
        FxStruct.pick(["Language", "RegistryName", "SchemaName"]),
      ),
      query: Schemas.PutCodeBindingRequest.mapFields(
        FxStruct.pick(["SchemaVersion"]),
      ).pipe(
        FxSchema.encodeKeys({
          SchemaVersion: "schemaVersion",
        }),
      ),
    },
    input: Schemas.PutCodeBindingRequest,
    output: Schemas.PutCodeBindingResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorGoneException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorTooManyRequestsException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "PUT",
    path: "/v1/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.PutResourcePolicyRequest.mapFields(
        FxStruct.pick(["RegistryName"]),
      ).pipe(
        FxSchema.encodeKeys({
          RegistryName: "registryName",
        }),
      ),
      payload: Schemas.PutResourcePolicyRequest.mapFields(
        FxStruct.pick(["Policy", "RevisionId"]),
      ),
    },
    input: Schemas.PutResourcePolicyRequest,
    output: Schemas.PutResourcePolicyResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorPreconditionFailedException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const searchSchemasOperation = () =>
  ({
    name: "SearchSchemas",
    method: "GET",
    path: "/v1/registries/name/:RegistryName/schemas/search",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.SearchSchemasRequest.mapFields(
        FxStruct.pick(["RegistryName"]),
      ),
      query: Schemas.SearchSchemasRequest.mapFields(
        FxStruct.pick(["Keywords", "NextToken", "Limit"]),
      ).pipe(
        FxSchema.encodeKeys({
          Keywords: "keywords",
          NextToken: "nextToken",
          Limit: "limit",
        }),
      ),
    },
    input: Schemas.SearchSchemasRequest,
    output: Schemas.SearchSchemasResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const startDiscovererOperation = () =>
  ({
    name: "StartDiscoverer",
    method: "POST",
    path: "/v1/discoverers/id/:DiscovererId/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.StartDiscovererRequest.mapFields(
        FxStruct.pick(["DiscovererId"]),
      ),
    },
    input: Schemas.StartDiscovererRequest,
    output: Schemas.StartDiscovererResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const stopDiscovererOperation = () =>
  ({
    name: "StopDiscoverer",
    method: "POST",
    path: "/v1/discoverers/id/:DiscovererId/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.StopDiscovererRequest.mapFields(
        FxStruct.pick(["DiscovererId"]),
      ),
    },
    input: Schemas.StopDiscovererRequest,
    output: Schemas.StopDiscovererResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.TagResourceRequest.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
      payload: Schemas.TagResourceRequest.mapFields(FxStruct.pick(["tags"])),
    },
    input: Schemas.TagResourceRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.UntagResourceRequest.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
      query: Schemas.UntagResourceRequest.mapFields(
        FxStruct.pick(["TagKeys"]),
      ).pipe(
        FxSchema.encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas.UntagResourceRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
    ],
  }) as const;

const updateDiscovererOperation = () =>
  ({
    name: "UpdateDiscoverer",
    method: "PUT",
    path: "/v1/discoverers/id/:DiscovererId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateDiscovererRequest.mapFields(
        FxStruct.pick(["DiscovererId"]),
      ),
      payload: Schemas.UpdateDiscovererRequest.mapFields(
        FxStruct.pick(["CrossAccount", "Description"]),
      ),
    },
    input: Schemas.UpdateDiscovererRequest,
    output: Schemas.UpdateDiscovererResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const updateRegistryOperation = () =>
  ({
    name: "UpdateRegistry",
    method: "PUT",
    path: "/v1/registries/name/:RegistryName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateRegistryRequest.mapFields(
        FxStruct.pick(["RegistryName"]),
      ),
      payload: Schemas.UpdateRegistryRequest.mapFields(
        FxStruct.pick(["Description"]),
      ),
    },
    input: Schemas.UpdateRegistryRequest,
    output: Schemas.UpdateRegistryResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorServiceUnavailableException,
      schemasErrorUnauthorizedException,
    ],
  }) as const;

const updateSchemaOperation = () =>
  ({
    name: "UpdateSchema",
    method: "PUT",
    path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName",
    idempotencyTokens: ["ClientTokenId"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateSchemaRequest.mapFields(
        FxStruct.pick(["RegistryName", "SchemaName"]),
      ),
      payload: Schemas.UpdateSchemaRequest.mapFields(
        FxStruct.pick(["Type", "Description", "ClientTokenId", "Content"]),
      ),
    },
    input: Schemas.UpdateSchemaRequest,
    output: Schemas.UpdateSchemaResponseContent,
    errors: [
      schemasErrorBadRequestException,
      schemasErrorForbiddenException,
      schemasErrorInternalServerErrorException,
      schemasErrorNotFoundException,
      schemasErrorServiceUnavailableException,
    ],
  }) as const;

/** Creates a discoverer. */
export const makeCreateDiscoverer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(createDiscovererOperation()),
  );

/** Creates a registry. */
export const makeCreateRegistry = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(createRegistryOperation()),
  );

/** Creates a schema definition. */
export const makeCreateSchema = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(createSchemaOperation()),
  );

/** Deletes a discoverer. Success means AWS accepted the request. */
export const makeDeleteDiscoverer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(deleteDiscovererOperation()),
  );

/** Deletes a Registry. Success means AWS accepted the request. */
export const makeDeleteRegistry = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(deleteRegistryOperation()),
  );

/** Delete the resource-based policy attached to the specified registry. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(deleteResourcePolicyOperation()),
  );

/** Delete a schema definition. Success means AWS accepted the request. */
export const makeDeleteSchema = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(deleteSchemaOperation()),
  );

/** Delete the schema version definition Success means AWS accepted the request. */
export const makeDeleteSchemaVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(deleteSchemaVersionOperation()),
  );

/** Describe the code binding URI. */
export const makeDescribeCodeBinding = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(describeCodeBindingOperation()),
  );

/** Describes the discoverer. */
export const makeDescribeDiscoverer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(describeDiscovererOperation()),
  );

/** Describes the registry. */
export const makeDescribeRegistry = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(describeRegistryOperation()),
  );

/** Retrieve the schema definition. */
export const makeDescribeSchema = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(describeSchemaOperation()),
  );

/** The exportSchema function calls AWS ExportSchema. */
export const makeExportSchema = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(exportSchemaOperation()),
  );

/** Get the code binding source URI. */
export const makeGetCodeBindingSource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(getCodeBindingSourceOperation()),
  );

/** Get the discovered schema that was generated based on sampled events. */
export const makeGetDiscoveredSchema = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(getDiscoveredSchemaOperation()),
  );

/** Retrieves the resource-based policy attached to a given registry. */
export const makeGetResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(getResourcePolicyOperation()),
  );

/** List the discoverers. This call returns one page. Use listDiscoverersPages to read subsequent pages. */
export const makeListDiscoverers = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(listDiscoverersOperation()),
  );

/** List the registries. This call returns one page. Use listRegistriesPages to read subsequent pages. */
export const makeListRegistries = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(listRegistriesOperation()),
  );

/** Provides a list of the schema versions and related information. This call returns one page. Use listSchemaVersionsPages to read subsequent pages. */
export const makeListSchemaVersions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(listSchemaVersionsOperation()),
  );

/** List the schemas. This call returns one page. Use listSchemasPages to read subsequent pages. */
export const makeListSchemas = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(listSchemasOperation()),
  );

/** Get tags for resource. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(listTagsForResourceOperation()),
  );

/** Put code binding URI */
export const makePutCodeBinding = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(putCodeBindingOperation()),
  );

/** The name of the policy. */
export const makePutResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(putResourcePolicyOperation()),
  );

/** Search the schemas This call returns one page. Use searchSchemasPages to read subsequent pages. */
export const makeSearchSchemas = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(searchSchemasOperation()),
  );

/** Starts the discoverer */
export const makeStartDiscoverer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(startDiscovererOperation()),
  );

/** Stops the discoverer */
export const makeStopDiscoverer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(stopDiscovererOperation()),
  );

/** Add tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(tagResourceOperation()),
  );

/** Removes tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(untagResourceOperation()),
  );

/** Updates the discoverer */
export const makeUpdateDiscoverer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(updateDiscovererOperation()),
  );

/** Updates a registry. */
export const makeUpdateRegistry = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(updateRegistryOperation()),
  );

/** Updates the schema definition */
export const makeUpdateSchema = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(schemasService)(updateSchemaOperation()),
  );

/** The makeSchemasClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSchemasClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(schemasService);
    const bindOperationPages = aws.bindOperationPages(schemasService);
    const listDiscoverersOperationDefinition = listDiscoverersOperation();
    const listRegistriesOperationDefinition = listRegistriesOperation();
    const listSchemaVersionsOperationDefinition = listSchemaVersionsOperation();
    const listSchemasOperationDefinition = listSchemasOperation();
    const searchSchemasOperationDefinition = searchSchemasOperation();
    return {
      /** Creates a discoverer. */
      createDiscoverer: bindOperation(createDiscovererOperation()),
      /** Creates a registry. */
      createRegistry: bindOperation(createRegistryOperation()),
      /** Creates a schema definition. */
      createSchema: bindOperation(createSchemaOperation()),
      /** Deletes a discoverer. Success means AWS accepted the request. */
      deleteDiscoverer: bindOperation(deleteDiscovererOperation()),
      /** Deletes a Registry. Success means AWS accepted the request. */
      deleteRegistry: bindOperation(deleteRegistryOperation()),
      /** Delete the resource-based policy attached to the specified registry. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Delete a schema definition. Success means AWS accepted the request. */
      deleteSchema: bindOperation(deleteSchemaOperation()),
      /** Delete the schema version definition Success means AWS accepted the request. */
      deleteSchemaVersion: bindOperation(deleteSchemaVersionOperation()),
      /** Describe the code binding URI. */
      describeCodeBinding: bindOperation(describeCodeBindingOperation()),
      /** Describes the discoverer. */
      describeDiscoverer: bindOperation(describeDiscovererOperation()),
      /** Describes the registry. */
      describeRegistry: bindOperation(describeRegistryOperation()),
      /** Retrieve the schema definition. */
      describeSchema: bindOperation(describeSchemaOperation()),
      /** The exportSchema function calls AWS ExportSchema. */
      exportSchema: bindOperation(exportSchemaOperation()),
      /** Get the code binding source URI. */
      getCodeBindingSource: bindOperation(getCodeBindingSourceOperation()),
      /** Get the discovered schema that was generated based on sampled events. */
      getDiscoveredSchema: bindOperation(getDiscoveredSchemaOperation()),
      /** Retrieves the resource-based policy attached to a given registry. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** List the discoverers. This call returns one page. Use listDiscoverersPages to read subsequent pages. */
      listDiscoverers: bindOperation(listDiscoverersOperationDefinition),
      /** List the registries. This call returns one page. Use listRegistriesPages to read subsequent pages. */
      listRegistries: bindOperation(listRegistriesOperationDefinition),
      /** Provides a list of the schema versions and related information. This call returns one page. Use listSchemaVersionsPages to read subsequent pages. */
      listSchemaVersions: bindOperation(listSchemaVersionsOperationDefinition),
      /** List the schemas. This call returns one page. Use listSchemasPages to read subsequent pages. */
      listSchemas: bindOperation(listSchemasOperationDefinition),
      /** Get tags for resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Put code binding URI */
      putCodeBinding: bindOperation(putCodeBindingOperation()),
      /** The name of the policy. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Search the schemas This call returns one page. Use searchSchemasPages to read subsequent pages. */
      searchSchemas: bindOperation(searchSchemasOperationDefinition),
      /** Starts the discoverer */
      startDiscoverer: bindOperation(startDiscovererOperation()),
      /** Stops the discoverer */
      stopDiscoverer: bindOperation(stopDiscovererOperation()),
      /** Add tags to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the discoverer */
      updateDiscoverer: bindOperation(updateDiscovererOperation()),
      /** Updates a registry. */
      updateRegistry: bindOperation(updateRegistryOperation()),
      /** Updates the schema definition */
      updateSchema: bindOperation(updateSchemaOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDiscoverersPages: bindOperationPages(
        listDiscoverersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRegistriesPages: bindOperationPages(
        listRegistriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSchemaVersionsPages: bindOperationPages(
        listSchemaVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSchemasPages: bindOperationPages(listSchemasOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchSchemasPages: bindOperationPages(searchSchemasOperationDefinition),
    };
  },
);

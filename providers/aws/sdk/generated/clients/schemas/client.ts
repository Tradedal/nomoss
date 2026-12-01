import { AwsClient } from "@nomoss/aws";
import { awsHttpBlobBody } from "@nomoss/aws/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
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

const schemasErrors = {
  BadRequestException: {
    name: "BadRequestException",
    retryable: null,
    schema: Schemas.BadRequestException,
  },
  ConflictException: {
    name: "ConflictException",
    retryable: null,
    schema: Schemas.ConflictException,
  },
  ForbiddenException: {
    name: "ForbiddenException",
    retryable: null,
    schema: Schemas.ForbiddenException,
  },
  InternalServerErrorException: {
    name: "InternalServerErrorException",
    retryable: null,
    schema: Schemas.InternalServerErrorException,
  },
  ServiceUnavailableException: {
    name: "ServiceUnavailableException",
    retryable: null,
    schema: Schemas.ServiceUnavailableException,
  },
  UnauthorizedException: {
    name: "UnauthorizedException",
    retryable: null,
    schema: Schemas.UnauthorizedException,
  },
  NotFoundException: {
    name: "NotFoundException",
    retryable: null,
    schema: Schemas.NotFoundException,
  },
  TooManyRequestsException: {
    name: "TooManyRequestsException",
    retryable: null,
    schema: Schemas.TooManyRequestsException,
  },
  GoneException: {
    name: "GoneException",
    retryable: null,
    schema: Schemas.GoneException,
  },
  PreconditionFailedException: {
    name: "PreconditionFailedException",
    retryable: null,
    schema: Schemas.PreconditionFailedException,
  },
};

const createDiscovererOperation = {
  name: "CreateDiscoverer",
  method: "POST",
  path: "/v1/discoverers",
  rest: {
    status: 201,
  },
  requestFields: {
    payload: Schemas.CreateDiscovererRequest.mapFields(
      Fx.Struct.pick(["CrossAccount", "Description", "SourceArn", "tags"]),
    ),
  },
  input: Schemas.CreateDiscovererRequest,
  output: Schemas.CreateDiscovererResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ConflictException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const createRegistryOperation = {
  name: "CreateRegistry",
  method: "POST",
  path: "/v1/registries/name/:RegistryName",
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.CreateRegistryRequest.mapFields(
      Fx.Struct.pick(["RegistryName"]),
    ),
    payload: Schemas.CreateRegistryRequest.mapFields(
      Fx.Struct.pick(["Description", "tags"]),
    ),
  },
  input: Schemas.CreateRegistryRequest,
  output: Schemas.CreateRegistryResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ConflictException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const createSchemaOperation = {
  name: "CreateSchema",
  method: "POST",
  path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName",
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.CreateSchemaRequest.mapFields(
      Fx.Struct.pick(["RegistryName", "SchemaName"]),
    ),
    payload: Schemas.CreateSchemaRequest.mapFields(
      Fx.Struct.pick(["Type", "Description", "Content", "tags"]),
    ),
  },
  input: Schemas.CreateSchemaRequest,
  output: Schemas.CreateSchemaResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.ServiceUnavailableException,
  ],
} as const;

const deleteDiscovererOperation = {
  name: "DeleteDiscoverer",
  method: "DELETE",
  path: "/v1/discoverers/id/:DiscovererId",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteDiscovererRequest.mapFields(
      Fx.Struct.pick(["DiscovererId"]),
    ),
  },
  input: Schemas.DeleteDiscovererRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const deleteRegistryOperation = {
  name: "DeleteRegistry",
  method: "DELETE",
  path: "/v1/registries/name/:RegistryName",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteRegistryRequest.mapFields(
      Fx.Struct.pick(["RegistryName"]),
    ),
  },
  input: Schemas.DeleteRegistryRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const deleteResourcePolicyOperation = {
  name: "DeleteResourcePolicy",
  method: "DELETE",
  path: "/v1/policy",
  rest: {
    status: 204,
  },
  requestFields: {
    query: Schemas.DeleteResourcePolicyRequest.mapFields(
      Fx.Struct.pick(["RegistryName"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        RegistryName: "registryName",
      }),
    ),
  },
  input: Schemas.DeleteResourcePolicyRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const deleteSchemaOperation = {
  name: "DeleteSchema",
  method: "DELETE",
  path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteSchemaRequest.mapFields(
      Fx.Struct.pick(["RegistryName", "SchemaName"]),
    ),
  },
  input: Schemas.DeleteSchemaRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const deleteSchemaVersionOperation = {
  name: "DeleteSchemaVersion",
  method: "DELETE",
  path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName/version/:SchemaVersion",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteSchemaVersionRequest.mapFields(
      Fx.Struct.pick(["SchemaVersion", "RegistryName", "SchemaName"]),
    ),
  },
  input: Schemas.DeleteSchemaVersionRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const describeCodeBindingOperation = {
  name: "DescribeCodeBinding",
  method: "GET",
  path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName/language/:Language",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.DescribeCodeBindingRequest.mapFields(
      Fx.Struct.pick(["Language", "RegistryName", "SchemaName"]),
    ),
    query: Schemas.DescribeCodeBindingRequest.mapFields(
      Fx.Struct.pick(["SchemaVersion"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        SchemaVersion: "schemaVersion",
      }),
    ),
  },
  input: Schemas.DescribeCodeBindingRequest,
  output: Schemas.DescribeCodeBindingResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.TooManyRequestsException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const describeDiscovererOperation = {
  name: "DescribeDiscoverer",
  method: "GET",
  path: "/v1/discoverers/id/:DiscovererId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.DescribeDiscovererRequest.mapFields(
      Fx.Struct.pick(["DiscovererId"]),
    ),
  },
  input: Schemas.DescribeDiscovererRequest,
  output: Schemas.DescribeDiscovererResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const describeRegistryOperation = {
  name: "DescribeRegistry",
  method: "GET",
  path: "/v1/registries/name/:RegistryName",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.DescribeRegistryRequest.mapFields(
      Fx.Struct.pick(["RegistryName"]),
    ),
  },
  input: Schemas.DescribeRegistryRequest,
  output: Schemas.DescribeRegistryResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const describeSchemaOperation = {
  name: "DescribeSchema",
  method: "GET",
  path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.DescribeSchemaRequest.mapFields(
      Fx.Struct.pick(["RegistryName", "SchemaName"]),
    ),
    query: Schemas.DescribeSchemaRequest.mapFields(
      Fx.Struct.pick(["SchemaVersion"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        SchemaVersion: "schemaVersion",
      }),
    ),
  },
  input: Schemas.DescribeSchemaRequest,
  output: Schemas.DescribeSchemaResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const exportSchemaOperation = {
  name: "ExportSchema",
  method: "GET",
  path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName/export",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.ExportSchemaRequest.mapFields(
      Fx.Struct.pick(["RegistryName", "SchemaName"]),
    ),
    query: Schemas.ExportSchemaRequest.mapFields(
      Fx.Struct.pick(["Type", "SchemaVersion"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        Type: "type",
        SchemaVersion: "schemaVersion",
      }),
    ),
  },
  input: Schemas.ExportSchemaRequest,
  output: Schemas.ExportSchemaResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.TooManyRequestsException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const getCodeBindingSourceOperation = {
  name: "GetCodeBindingSource",
  method: "GET",
  path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName/language/:Language/source",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetCodeBindingSourceRequest.mapFields(
      Fx.Struct.pick(["Language", "RegistryName", "SchemaName"]),
    ),
    query: Schemas.GetCodeBindingSourceRequest.mapFields(
      Fx.Struct.pick(["SchemaVersion"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {}),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Body"]),
          headers: Fx.Struct.renameKeys(value, {}),
        }),
      },
    ),
  ),
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.TooManyRequestsException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const getDiscoveredSchemaOperation = {
  name: "GetDiscoveredSchema",
  method: "POST",
  path: "/v1/discover",
  rest: {
    status: 200,
  },
  requestFields: {
    payload: Schemas.GetDiscoveredSchemaRequest.mapFields(
      Fx.Struct.pick(["Type", "Events"]),
    ),
  },
  input: Schemas.GetDiscoveredSchemaRequest,
  output: Schemas.GetDiscoveredSchemaResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const getResourcePolicyOperation = {
  name: "GetResourcePolicy",
  method: "GET",
  path: "/v1/policy",
  rest: {
    status: 200,
  },
  requestFields: {
    query: Schemas.GetResourcePolicyRequest.mapFields(
      Fx.Struct.pick(["RegistryName"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        RegistryName: "registryName",
      }),
    ),
  },
  input: Schemas.GetResourcePolicyRequest,
  output: Schemas.GetResourcePolicyResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const listDiscoverersOperation = {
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
      Fx.Struct.pick([
        "NextToken",
        "SourceArnPrefix",
        "DiscovererIdPrefix",
        "Limit",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const listRegistriesOperation = {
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
      Fx.Struct.pick(["NextToken", "Scope", "RegistryNamePrefix", "Limit"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const listSchemaVersionsOperation = {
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
      Fx.Struct.pick(["RegistryName", "SchemaName"]),
    ),
    query: Schemas.ListSchemaVersionsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "Limit"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        Limit: "limit",
      }),
    ),
  },
  input: Schemas.ListSchemaVersionsRequest,
  output: Schemas.ListSchemaVersionsResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const listSchemasOperation = {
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
      Fx.Struct.pick(["RegistryName"]),
    ),
    query: Schemas.ListSchemasRequest.mapFields(
      Fx.Struct.pick(["NextToken", "SchemaNamePrefix", "Limit"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        SchemaNamePrefix: "schemaNamePrefix",
        Limit: "limit",
      }),
    ),
  },
  input: Schemas.ListSchemasRequest,
  output: Schemas.ListSchemasResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "GET",
  path: "/tags/:ResourceArn",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.ListTagsForResourceRequest.mapFields(
      Fx.Struct.pick(["ResourceArn"]),
    ),
  },
  input: Schemas.ListTagsForResourceRequest,
  output: Schemas.ListTagsForResourceResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
  ],
} as const;

const putCodeBindingOperation = {
  name: "PutCodeBinding",
  method: "POST",
  path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName/language/:Language",
  rest: {
    status: 202,
  },
  requestFields: {
    params: Schemas.PutCodeBindingRequest.mapFields(
      Fx.Struct.pick(["Language", "RegistryName", "SchemaName"]),
    ),
    query: Schemas.PutCodeBindingRequest.mapFields(
      Fx.Struct.pick(["SchemaVersion"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        SchemaVersion: "schemaVersion",
      }),
    ),
  },
  input: Schemas.PutCodeBindingRequest,
  output: Schemas.PutCodeBindingResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.GoneException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.TooManyRequestsException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const putResourcePolicyOperation = {
  name: "PutResourcePolicy",
  method: "PUT",
  path: "/v1/policy",
  rest: {
    status: 200,
  },
  requestFields: {
    query: Schemas.PutResourcePolicyRequest.mapFields(
      Fx.Struct.pick(["RegistryName"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        RegistryName: "registryName",
      }),
    ),
    payload: Schemas.PutResourcePolicyRequest.mapFields(
      Fx.Struct.pick(["Policy", "RevisionId"]),
    ),
  },
  input: Schemas.PutResourcePolicyRequest,
  output: Schemas.PutResourcePolicyResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.PreconditionFailedException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const searchSchemasOperation = {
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
      Fx.Struct.pick(["RegistryName"]),
    ),
    query: Schemas.SearchSchemasRequest.mapFields(
      Fx.Struct.pick(["Keywords", "NextToken", "Limit"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        Keywords: "keywords",
        NextToken: "nextToken",
        Limit: "limit",
      }),
    ),
  },
  input: Schemas.SearchSchemasRequest,
  output: Schemas.SearchSchemasResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const startDiscovererOperation = {
  name: "StartDiscoverer",
  method: "POST",
  path: "/v1/discoverers/id/:DiscovererId/start",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.StartDiscovererRequest.mapFields(
      Fx.Struct.pick(["DiscovererId"]),
    ),
  },
  input: Schemas.StartDiscovererRequest,
  output: Schemas.StartDiscovererResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const stopDiscovererOperation = {
  name: "StopDiscoverer",
  method: "POST",
  path: "/v1/discoverers/id/:DiscovererId/stop",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.StopDiscovererRequest.mapFields(
      Fx.Struct.pick(["DiscovererId"]),
    ),
  },
  input: Schemas.StopDiscovererRequest,
  output: Schemas.StopDiscovererResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/tags/:ResourceArn",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.TagResourceRequest.mapFields(
      Fx.Struct.pick(["ResourceArn"]),
    ),
    payload: Schemas.TagResourceRequest.mapFields(Fx.Struct.pick(["tags"])),
  },
  input: Schemas.TagResourceRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "DELETE",
  path: "/tags/:ResourceArn",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.UntagResourceRequest.mapFields(
      Fx.Struct.pick(["ResourceArn"]),
    ),
    query: Schemas.UntagResourceRequest.mapFields(
      Fx.Struct.pick(["TagKeys"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        TagKeys: "tagKeys",
      }),
    ),
  },
  input: Schemas.UntagResourceRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
  ],
} as const;

const updateDiscovererOperation = {
  name: "UpdateDiscoverer",
  method: "PUT",
  path: "/v1/discoverers/id/:DiscovererId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateDiscovererRequest.mapFields(
      Fx.Struct.pick(["DiscovererId"]),
    ),
    payload: Schemas.UpdateDiscovererRequest.mapFields(
      Fx.Struct.pick(["CrossAccount", "Description"]),
    ),
  },
  input: Schemas.UpdateDiscovererRequest,
  output: Schemas.UpdateDiscovererResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const updateRegistryOperation = {
  name: "UpdateRegistry",
  method: "PUT",
  path: "/v1/registries/name/:RegistryName",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateRegistryRequest.mapFields(
      Fx.Struct.pick(["RegistryName"]),
    ),
    payload: Schemas.UpdateRegistryRequest.mapFields(
      Fx.Struct.pick(["Description"]),
    ),
  },
  input: Schemas.UpdateRegistryRequest,
  output: Schemas.UpdateRegistryResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.ServiceUnavailableException,
    schemasErrors.UnauthorizedException,
  ],
} as const;

const updateSchemaOperation = {
  name: "UpdateSchema",
  method: "PUT",
  path: "/v1/registries/name/:RegistryName/schemas/name/:SchemaName",
  idempotencyTokens: ["ClientTokenId"],
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateSchemaRequest.mapFields(
      Fx.Struct.pick(["RegistryName", "SchemaName"]),
    ),
    payload: Schemas.UpdateSchemaRequest.mapFields(
      Fx.Struct.pick(["Type", "Description", "ClientTokenId", "Content"]),
    ),
  },
  input: Schemas.UpdateSchemaRequest,
  output: Schemas.UpdateSchemaResponseContent,
  errors: [
    schemasErrors.BadRequestException,
    schemasErrors.ForbiddenException,
    schemasErrors.InternalServerErrorException,
    schemasErrors.NotFoundException,
    schemasErrors.ServiceUnavailableException,
  ],
} as const;

/** The makeSchemasClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSchemasClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(schemasService);
  const bindOperationPages = aws.bindOperationPages(schemasService);
  return {
    /** Creates a discoverer. */
    createDiscoverer: bindOperation(createDiscovererOperation),
    /** Creates a registry. */
    createRegistry: bindOperation(createRegistryOperation),
    /** Creates a schema definition. */
    createSchema: bindOperation(createSchemaOperation),
    /** Deletes a discoverer. Success means AWS accepted the request. */
    deleteDiscoverer: bindOperation(deleteDiscovererOperation),
    /** Deletes a Registry. Success means AWS accepted the request. */
    deleteRegistry: bindOperation(deleteRegistryOperation),
    /** Delete the resource-based policy attached to the specified registry. Success means AWS accepted the request. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation),
    /** Delete a schema definition. Success means AWS accepted the request. */
    deleteSchema: bindOperation(deleteSchemaOperation),
    /** Delete the schema version definition Success means AWS accepted the request. */
    deleteSchemaVersion: bindOperation(deleteSchemaVersionOperation),
    /** Describe the code binding URI. */
    describeCodeBinding: bindOperation(describeCodeBindingOperation),
    /** Describes the discoverer. */
    describeDiscoverer: bindOperation(describeDiscovererOperation),
    /** Describes the registry. */
    describeRegistry: bindOperation(describeRegistryOperation),
    /** Retrieve the schema definition. */
    describeSchema: bindOperation(describeSchemaOperation),
    /** The exportSchema function calls AWS ExportSchema. */
    exportSchema: bindOperation(exportSchemaOperation),
    /** Get the code binding source URI. */
    getCodeBindingSource: bindOperation(getCodeBindingSourceOperation),
    /** Get the discovered schema that was generated based on sampled events. */
    getDiscoveredSchema: bindOperation(getDiscoveredSchemaOperation),
    /** Retrieves the resource-based policy attached to a given registry. */
    getResourcePolicy: bindOperation(getResourcePolicyOperation),
    /** List the discoverers. This call returns one page. Use listDiscoverersPages to read subsequent pages. */
    listDiscoverers: bindOperation(listDiscoverersOperation),
    /** List the registries. This call returns one page. Use listRegistriesPages to read subsequent pages. */
    listRegistries: bindOperation(listRegistriesOperation),
    /** Provides a list of the schema versions and related information. This call returns one page. Use listSchemaVersionsPages to read subsequent pages. */
    listSchemaVersions: bindOperation(listSchemaVersionsOperation),
    /** List the schemas. This call returns one page. Use listSchemasPages to read subsequent pages. */
    listSchemas: bindOperation(listSchemasOperation),
    /** Get tags for resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Put code binding URI */
    putCodeBinding: bindOperation(putCodeBindingOperation),
    /** The name of the policy. */
    putResourcePolicy: bindOperation(putResourcePolicyOperation),
    /** Search the schemas This call returns one page. Use searchSchemasPages to read subsequent pages. */
    searchSchemas: bindOperation(searchSchemasOperation),
    /** Starts the discoverer */
    startDiscoverer: bindOperation(startDiscovererOperation),
    /** Stops the discoverer */
    stopDiscoverer: bindOperation(stopDiscovererOperation),
    /** Add tags to a resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Removes tags from a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates the discoverer */
    updateDiscoverer: bindOperation(updateDiscovererOperation),
    /** Updates a registry. */
    updateRegistry: bindOperation(updateRegistryOperation),
    /** Updates the schema definition */
    updateSchema: bindOperation(updateSchemaOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDiscoverersPages: bindOperationPages(listDiscoverersOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRegistriesPages: bindOperationPages(listRegistriesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSchemaVersionsPages: bindOperationPages(listSchemaVersionsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSchemasPages: bindOperationPages(listSchemasOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchSchemasPages: bindOperationPages(searchSchemasOperation),
  };
});

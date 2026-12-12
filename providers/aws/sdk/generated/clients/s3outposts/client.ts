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
  ConflictException as Schemas_ConflictException,
  CreateEndpointRequest as Schemas_CreateEndpointRequest,
  CreateEndpointResponseContent as Schemas_CreateEndpointResponseContent,
  DeleteEndpointRequest as Schemas_DeleteEndpointRequest,
  InternalServerException as Schemas_InternalServerException,
  ListEndpointsRequest as Schemas_ListEndpointsRequest,
  ListEndpointsResponseContent as Schemas_ListEndpointsResponseContent,
  ListOutpostsWithS3Request as Schemas_ListOutpostsWithS3Request,
  ListOutpostsWithS3ResponseContent as Schemas_ListOutpostsWithS3ResponseContent,
  ListSharedEndpointsRequest as Schemas_ListSharedEndpointsRequest,
  ListSharedEndpointsResponseContent as Schemas_ListSharedEndpointsResponseContent,
  OutpostOfflineException as Schemas_OutpostOfflineException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ThrottlingException as Schemas_ThrottlingException,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const s3OutpostsService: AwsServiceDefinition = {
  service: "com.amazonaws.s3outposts#S3Outposts",
  version: "2017-07-25",
  protocol: "restJson1",
  signingName: "s3-outposts",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://s3-outposts.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://s3-outposts.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://s3-outposts.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://s3-outposts.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://s3-outposts.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://s3-outposts.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://s3-outposts-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://s3-outposts-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://s3-outposts-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://s3-outposts-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://s3-outposts-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://s3-outposts-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://s3-outposts.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://s3-outposts.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://s3-outposts.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://s3-outposts.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://s3-outposts.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://s3-outposts.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://s3-outposts-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://s3-outposts-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://s3-outposts-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://s3-outposts-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://s3-outposts-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://s3-outposts-fips.{region}.api.amazonwebservices.eu",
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

const s3OutpostsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const s3OutpostsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const s3OutpostsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const s3OutpostsErrorOutpostOfflineException = {
  name: "OutpostOfflineException",
  retryable: null,
  schema: Schemas_OutpostOfflineException,
};

const s3OutpostsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const s3OutpostsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const s3OutpostsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const createEndpointOperation = () =>
  ({
    name: "CreateEndpoint",
    method: "POST",
    path: "/S3Outposts/CreateEndpoint",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateEndpointRequest.mapFields(
        FxStruct_pick([
          "OutpostId",
          "SecurityGroupId",
          "SubnetId",
          "AccessType",
          "CustomerOwnedIpv4Pool",
        ]),
      ),
    },
    input: Schemas_CreateEndpointRequest,
    output: Schemas_CreateEndpointResponseContent,
    errors: [
      s3OutpostsErrorAccessDeniedException,
      s3OutpostsErrorConflictException,
      s3OutpostsErrorInternalServerException,
      s3OutpostsErrorOutpostOfflineException,
      s3OutpostsErrorResourceNotFoundException,
      s3OutpostsErrorThrottlingException,
      s3OutpostsErrorValidationException,
    ],
  }) as const;

const deleteEndpointOperation = () =>
  ({
    name: "DeleteEndpoint",
    method: "DELETE",
    path: "/S3Outposts/DeleteEndpoint",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DeleteEndpointRequest.mapFields(
        FxStruct_pick(["OutpostId", "EndpointId"]),
      ).pipe(
        FxSchema_encodeKeys({
          OutpostId: "outpostId",
          EndpointId: "endpointId",
        }),
      ),
    },
    input: Schemas_DeleteEndpointRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      s3OutpostsErrorAccessDeniedException,
      s3OutpostsErrorInternalServerException,
      s3OutpostsErrorOutpostOfflineException,
      s3OutpostsErrorResourceNotFoundException,
      s3OutpostsErrorThrottlingException,
      s3OutpostsErrorValidationException,
    ],
  }) as const;

const listEndpointsOperation = () =>
  ({
    name: "ListEndpoints",
    method: "GET",
    path: "/S3Outposts/ListEndpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEndpointsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListEndpointsRequest,
    output: Schemas_ListEndpointsResponseContent,
    errors: [
      s3OutpostsErrorAccessDeniedException,
      s3OutpostsErrorInternalServerException,
      s3OutpostsErrorResourceNotFoundException,
      s3OutpostsErrorThrottlingException,
      s3OutpostsErrorValidationException,
    ],
  }) as const;

const listOutpostsWithS3Operation = () =>
  ({
    name: "ListOutpostsWithS3",
    method: "GET",
    path: "/S3Outposts/ListOutpostsWithS3",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListOutpostsWithS3Request.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListOutpostsWithS3Request,
    output: Schemas_ListOutpostsWithS3ResponseContent,
    errors: [
      s3OutpostsErrorAccessDeniedException,
      s3OutpostsErrorInternalServerException,
      s3OutpostsErrorThrottlingException,
      s3OutpostsErrorValidationException,
    ],
  }) as const;

const listSharedEndpointsOperation = () =>
  ({
    name: "ListSharedEndpoints",
    method: "GET",
    path: "/S3Outposts/ListSharedEndpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSharedEndpointsRequest.mapFields(
        FxStruct_pick(["OutpostId", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          OutpostId: "outpostId",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListSharedEndpointsRequest,
    output: Schemas_ListSharedEndpointsResponseContent,
    errors: [
      s3OutpostsErrorAccessDeniedException,
      s3OutpostsErrorInternalServerException,
      s3OutpostsErrorResourceNotFoundException,
      s3OutpostsErrorThrottlingException,
      s3OutpostsErrorValidationException,
    ],
  }) as const;

/** Creates an endpoint and associates it with the specified Outpost. */
export const makeCreateEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3OutpostsService)(createEndpointOperation()),
  );

/** Deletes an endpoint. Success means AWS accepted the request. */
export const makeDeleteEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3OutpostsService)(deleteEndpointOperation()),
  );

/** Lists endpoints associated with the specified Outpost. This call returns one page. Use listEndpointsPages to read subsequent pages. */
export const makeListEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3OutpostsService)(listEndpointsOperation()),
  );

/** Lists the Outposts with S3 on Outposts capacity for your Amazon Web Services account. Includes S3 on Outposts that you have access to as the Outposts owner, or as a shared user from Resource Access Manager (RAM). This call returns one page. Use listOutpostsWithS3Pages to read subsequent pages. */
export const makeListOutpostsWithS3 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3OutpostsService)(listOutpostsWithS3Operation()),
  );

/** Lists all endpoints associated with an Outpost that has been shared by Amazon Web Services Resource Access Manager (RAM). This call returns one page. Use listSharedEndpointsPages to read subsequent pages. */
export const makeListSharedEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3OutpostsService)(listSharedEndpointsOperation()),
  );

/** The makeS3OutpostsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeS3OutpostsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(s3OutpostsService);
    const bindOperationPages = aws.bindOperationPages(s3OutpostsService);
    const listEndpointsOperationDefinition = listEndpointsOperation();
    const listOutpostsWithS3OperationDefinition = listOutpostsWithS3Operation();
    const listSharedEndpointsOperationDefinition =
      listSharedEndpointsOperation();
    return {
      /** Creates an endpoint and associates it with the specified Outpost. */
      createEndpoint: bindOperation(createEndpointOperation()),
      /** Deletes an endpoint. Success means AWS accepted the request. */
      deleteEndpoint: bindOperation(deleteEndpointOperation()),
      /** Lists endpoints associated with the specified Outpost. This call returns one page. Use listEndpointsPages to read subsequent pages. */
      listEndpoints: bindOperation(listEndpointsOperationDefinition),
      /** Lists the Outposts with S3 on Outposts capacity for your Amazon Web Services account. Includes S3 on Outposts that you have access to as the Outposts owner, or as a shared user from Resource Access Manager (RAM). This call returns one page. Use listOutpostsWithS3Pages to read subsequent pages. */
      listOutpostsWithS3: bindOperation(listOutpostsWithS3OperationDefinition),
      /** Lists all endpoints associated with an Outpost that has been shared by Amazon Web Services Resource Access Manager (RAM). This call returns one page. Use listSharedEndpointsPages to read subsequent pages. */
      listSharedEndpoints: bindOperation(
        listSharedEndpointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEndpointsPages: bindOperationPages(listEndpointsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOutpostsWithS3Pages: bindOperationPages(
        listOutpostsWithS3OperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSharedEndpointsPages: bindOperationPages(
        listSharedEndpointsOperationDefinition,
      ),
    };
  },
);

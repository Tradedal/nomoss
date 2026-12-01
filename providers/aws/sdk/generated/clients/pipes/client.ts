import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  ConflictException,
  CreatePipeRequest,
  CreatePipeResponseContent,
  DeletePipeRequest,
  DeletePipeResponseContent,
  DescribePipeRequest,
  DescribePipeResponseContent,
  InternalException,
  ListPipesRequest,
  ListPipesResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  NotFoundException,
  ServiceQuotaExceededException,
  StartPipeRequest,
  StartPipeResponseContent,
  StopPipeRequest,
  StopPipeResponseContent,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdatePipeRequest,
  UpdatePipeResponseContent,
  ValidationException,
} from "./schemas.js";

export const pipesService: AwsServiceDefinition = {
  service: "com.amazonaws.pipes#Pipes",
  version: "2015-10-07",
  protocol: "restJson1",
  signingName: "pipes",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pipes.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://pipes.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pipes.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pipes.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pipes.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pipes.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pipes-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://pipes-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pipes-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pipes-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pipes-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pipes-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pipes.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://pipes.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pipes.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pipes.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pipes.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pipes.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pipes-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://pipes-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pipes-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pipes-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pipes-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pipes-fips.{region}.api.amazonwebservices.eu",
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

const pipesErrors = {
  ConflictException: {
    name: "ConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConflictException,
  },
  InternalException: {
    name: "InternalException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: InternalException,
  },
  NotFoundException: {
    name: "NotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NotFoundException,
  },
  ServiceQuotaExceededException: {
    name: "ServiceQuotaExceededException",
    fault: "client",
    httpStatus: 402,
    retryable: null,
    schema: ServiceQuotaExceededException,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: ThrottlingException,
  },
  ValidationException: {
    name: "ValidationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ValidationException,
  },
};

const createPipeOperation = {
  name: "CreatePipe",
  method: "POST",
  path: "/v1/pipes/:Name",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: CreatePipeRequest.mapFields(Fx.Struct.pick(["Name"])),
    payload: CreatePipeRequest.mapFields(
      Fx.Struct.pick([
        "Enrichment",
        "KmsKeyIdentifier",
        "Description",
        "TargetParameters",
        "LogConfiguration",
        "Source",
        "EnrichmentParameters",
        "RoleArn",
        "Target",
        "DesiredState",
        "SourceParameters",
        "Tags",
      ]),
    ),
  },
  input: CreatePipeRequest,
  output: CreatePipeResponseContent,
  errors: [
    pipesErrors.ConflictException,
    pipesErrors.InternalException,
    pipesErrors.NotFoundException,
    pipesErrors.ServiceQuotaExceededException,
    pipesErrors.ThrottlingException,
    pipesErrors.ValidationException,
  ],
} as const;

const deletePipeOperation = {
  name: "DeletePipe",
  method: "DELETE",
  path: "/v1/pipes/:Name",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeletePipeRequest.mapFields(Fx.Struct.pick(["Name"])),
  },
  input: DeletePipeRequest,
  output: DeletePipeResponseContent,
  errors: [
    pipesErrors.ConflictException,
    pipesErrors.InternalException,
    pipesErrors.NotFoundException,
    pipesErrors.ThrottlingException,
    pipesErrors.ValidationException,
  ],
} as const;

const describePipeOperation = {
  name: "DescribePipe",
  method: "GET",
  path: "/v1/pipes/:Name",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribePipeRequest.mapFields(Fx.Struct.pick(["Name"])),
  },
  input: DescribePipeRequest,
  output: DescribePipeResponseContent,
  errors: [
    pipesErrors.InternalException,
    pipesErrors.NotFoundException,
    pipesErrors.ThrottlingException,
    pipesErrors.ValidationException,
  ],
} as const;

const listPipesOperation = {
  name: "ListPipes",
  method: "GET",
  path: "/v1/pipes",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    pageSize: "Limit",
    outputToken: "NextToken",
    items: "Pipes",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListPipesRequest.mapFields(
      Fx.Struct.pick([
        "NamePrefix",
        "TargetPrefix",
        "SourcePrefix",
        "NextToken",
        "DesiredState",
        "CurrentState",
        "Limit",
      ]),
    ),
  },
  input: ListPipesRequest,
  output: ListPipesResponseContent,
  errors: [
    pipesErrors.InternalException,
    pipesErrors.ThrottlingException,
    pipesErrors.ValidationException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "GET",
  path: "/tags/:resourceArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListTagsForResourceRequest.mapFields(
      Fx.Struct.pick(["resourceArn"]),
    ),
  },
  input: ListTagsForResourceRequest,
  output: ListTagsForResourceResponseContent,
  errors: [
    pipesErrors.InternalException,
    pipesErrors.NotFoundException,
    pipesErrors.ValidationException,
  ],
} as const;

const startPipeOperation = {
  name: "StartPipe",
  method: "POST",
  path: "/v1/pipes/:Name/start",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: StartPipeRequest.mapFields(Fx.Struct.pick(["Name"])),
  },
  input: StartPipeRequest,
  output: StartPipeResponseContent,
  errors: [
    pipesErrors.ConflictException,
    pipesErrors.InternalException,
    pipesErrors.NotFoundException,
    pipesErrors.ThrottlingException,
    pipesErrors.ValidationException,
  ],
} as const;

const stopPipeOperation = {
  name: "StopPipe",
  method: "POST",
  path: "/v1/pipes/:Name/stop",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: StopPipeRequest.mapFields(Fx.Struct.pick(["Name"])),
  },
  input: StopPipeRequest,
  output: StopPipeResponseContent,
  errors: [
    pipesErrors.ConflictException,
    pipesErrors.InternalException,
    pipesErrors.NotFoundException,
    pipesErrors.ThrottlingException,
    pipesErrors.ValidationException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/tags/:resourceArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: TagResourceRequest.mapFields(Fx.Struct.pick(["resourceArn"])),
    payload: TagResourceRequest.mapFields(Fx.Struct.pick(["tags"])),
  },
  input: TagResourceRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    pipesErrors.InternalException,
    pipesErrors.NotFoundException,
    pipesErrors.ValidationException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "DELETE",
  path: "/tags/:resourceArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: UntagResourceRequest.mapFields(Fx.Struct.pick(["resourceArn"])),
    query: UntagResourceRequest.mapFields(Fx.Struct.pick(["tagKeys"])),
  },
  input: UntagResourceRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    pipesErrors.InternalException,
    pipesErrors.NotFoundException,
    pipesErrors.ValidationException,
  ],
} as const;

const updatePipeOperation = {
  name: "UpdatePipe",
  method: "PUT",
  path: "/v1/pipes/:Name",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdatePipeRequest.mapFields(Fx.Struct.pick(["Name"])),
    payload: UpdatePipeRequest.mapFields(
      Fx.Struct.pick([
        "Enrichment",
        "Target",
        "KmsKeyIdentifier",
        "Description",
        "DesiredState",
        "TargetParameters",
        "LogConfiguration",
        "SourceParameters",
        "EnrichmentParameters",
        "RoleArn",
      ]),
    ),
  },
  input: UpdatePipeRequest,
  output: UpdatePipeResponseContent,
  errors: [
    pipesErrors.ConflictException,
    pipesErrors.InternalException,
    pipesErrors.NotFoundException,
    pipesErrors.ThrottlingException,
    pipesErrors.ValidationException,
  ],
} as const;

/** The makePipesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePipesClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(pipesService);
  const bindOperationPages = aws.bindOperationPages(pipesService);
  return {
    /** Create a pipe. Amazon EventBridge Pipes connect event sources to targets and reduces the need for specialized knowledge and integration code. */
    createPipe: bindOperation(createPipeOperation),
    /** Delete an existing pipe. For more information about pipes, see Amazon EventBridge Pipes in the Amazon EventBridge User Guide. */
    deletePipe: bindOperation(deletePipeOperation),
    /** Get the information about an existing pipe. For more information about pipes, see Amazon EventBridge Pipes in the Amazon EventBridge User Guide. */
    describePipe: bindOperation(describePipeOperation),
    /** Get the pipes associated with this account. For more information about pipes, see Amazon EventBridge Pipes in the Amazon EventBridge User Guide. This call returns one page. Use listPipesPages to read subsequent pages. */
    listPipes: bindOperation(listPipesOperation),
    /** Displays the tags associated with a pipe. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Start an existing pipe. */
    startPipe: bindOperation(startPipeOperation),
    /** Stop an existing pipe. */
    stopPipe: bindOperation(stopPipeOperation),
    /** Assigns one or more tags (key-value pairs) to the specified pipe. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Removes one or more tags from the specified pipes. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Update an existing pipe. When you call UpdatePipe, EventBridge only the updates fields you have specified in the request; the rest remain unchanged. The exception to this is if you modify any Amazon Web Services-service specific fields in the SourceParameters, EnrichmentParameters, or TargetParameters objects. For example, DynamoDBStreamParameters or EventBridgeEventBusParameters. EventBridge updates the fields in these objects atomically as one and overrides existing values. This is by design, and means that if you don't specify an optional field in one of these Parameters objects, EventBridge sets that field to its system-default value during the update. */
    updatePipe: bindOperation(updatePipeOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPipesPages: bindOperationPages(listPipesOperation),
  };
});

import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as FxStruct from "effect/Struct";
import * as Schemas from "./schemas.js";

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

const pipesErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas.ConflictException,
};

const pipesErrorInternalException = {
  name: "InternalException",
  retryable: null,
  schema: Schemas.InternalException,
};

const pipesErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas.NotFoundException,
};

const pipesErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas.ServiceQuotaExceededException,
};

const pipesErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas.ThrottlingException,
};

const pipesErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas.ValidationException,
};

const createPipeOperation = () =>
  ({
    name: "CreatePipe",
    method: "POST",
    path: "/v1/pipes/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.CreatePipeRequest.mapFields(FxStruct.pick(["Name"])),
      payload: Schemas.CreatePipeRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.CreatePipeRequest,
    output: Schemas.CreatePipeResponseContent,
    errors: [
      pipesErrorConflictException,
      pipesErrorInternalException,
      pipesErrorNotFoundException,
      pipesErrorServiceQuotaExceededException,
      pipesErrorThrottlingException,
      pipesErrorValidationException,
    ],
  }) as const;

const deletePipeOperation = () =>
  ({
    name: "DeletePipe",
    method: "DELETE",
    path: "/v1/pipes/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeletePipeRequest.mapFields(FxStruct.pick(["Name"])),
    },
    input: Schemas.DeletePipeRequest,
    output: Schemas.DeletePipeResponseContent,
    errors: [
      pipesErrorConflictException,
      pipesErrorInternalException,
      pipesErrorNotFoundException,
      pipesErrorThrottlingException,
      pipesErrorValidationException,
    ],
  }) as const;

const describePipeOperation = () =>
  ({
    name: "DescribePipe",
    method: "GET",
    path: "/v1/pipes/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DescribePipeRequest.mapFields(FxStruct.pick(["Name"])),
    },
    input: Schemas.DescribePipeRequest,
    output: Schemas.DescribePipeResponseContent,
    errors: [
      pipesErrorInternalException,
      pipesErrorNotFoundException,
      pipesErrorThrottlingException,
      pipesErrorValidationException,
    ],
  }) as const;

const listPipesOperation = () =>
  ({
    name: "ListPipes",
    method: "GET",
    path: "/v1/pipes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListPipesRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.ListPipesRequest,
    output: Schemas.ListPipesResponseContent,
    errors: [
      pipesErrorInternalException,
      pipesErrorThrottlingException,
      pipesErrorValidationException,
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
      params: Schemas.ListTagsForResourceRequest.mapFields(
        FxStruct.pick(["resourceArn"]),
      ),
    },
    input: Schemas.ListTagsForResourceRequest,
    output: Schemas.ListTagsForResourceResponseContent,
    errors: [
      pipesErrorInternalException,
      pipesErrorNotFoundException,
      pipesErrorValidationException,
    ],
  }) as const;

const startPipeOperation = () =>
  ({
    name: "StartPipe",
    method: "POST",
    path: "/v1/pipes/:Name/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.StartPipeRequest.mapFields(FxStruct.pick(["Name"])),
    },
    input: Schemas.StartPipeRequest,
    output: Schemas.StartPipeResponseContent,
    errors: [
      pipesErrorConflictException,
      pipesErrorInternalException,
      pipesErrorNotFoundException,
      pipesErrorThrottlingException,
      pipesErrorValidationException,
    ],
  }) as const;

const stopPipeOperation = () =>
  ({
    name: "StopPipe",
    method: "POST",
    path: "/v1/pipes/:Name/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.StopPipeRequest.mapFields(FxStruct.pick(["Name"])),
    },
    input: Schemas.StopPipeRequest,
    output: Schemas.StopPipeResponseContent,
    errors: [
      pipesErrorConflictException,
      pipesErrorInternalException,
      pipesErrorNotFoundException,
      pipesErrorThrottlingException,
      pipesErrorValidationException,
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
      params: Schemas.TagResourceRequest.mapFields(
        FxStruct.pick(["resourceArn"]),
      ),
      payload: Schemas.TagResourceRequest.mapFields(FxStruct.pick(["tags"])),
    },
    input: Schemas.TagResourceRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      pipesErrorInternalException,
      pipesErrorNotFoundException,
      pipesErrorValidationException,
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
      params: Schemas.UntagResourceRequest.mapFields(
        FxStruct.pick(["resourceArn"]),
      ),
      query: Schemas.UntagResourceRequest.mapFields(FxStruct.pick(["tagKeys"])),
    },
    input: Schemas.UntagResourceRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      pipesErrorInternalException,
      pipesErrorNotFoundException,
      pipesErrorValidationException,
    ],
  }) as const;

const updatePipeOperation = () =>
  ({
    name: "UpdatePipe",
    method: "PUT",
    path: "/v1/pipes/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdatePipeRequest.mapFields(FxStruct.pick(["Name"])),
      payload: Schemas.UpdatePipeRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.UpdatePipeRequest,
    output: Schemas.UpdatePipeResponseContent,
    errors: [
      pipesErrorConflictException,
      pipesErrorInternalException,
      pipesErrorNotFoundException,
      pipesErrorThrottlingException,
      pipesErrorValidationException,
    ],
  }) as const;

/** Create a pipe. Amazon EventBridge Pipes connect event sources to targets and reduces the need for specialized knowledge and integration code. */
export const makeCreatePipe = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(pipesService)(createPipeOperation()),
  );

/** Delete an existing pipe. For more information about pipes, see Amazon EventBridge Pipes in the Amazon EventBridge User Guide. */
export const makeDeletePipe = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(pipesService)(deletePipeOperation()),
  );

/** Get the information about an existing pipe. For more information about pipes, see Amazon EventBridge Pipes in the Amazon EventBridge User Guide. */
export const makeDescribePipe = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(pipesService)(describePipeOperation()),
  );

/** Get the pipes associated with this account. For more information about pipes, see Amazon EventBridge Pipes in the Amazon EventBridge User Guide. This call returns one page. Use listPipesPages to read subsequent pages. */
export const makeListPipes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(pipesService)(listPipesOperation()),
  );

/** Displays the tags associated with a pipe. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(pipesService)(listTagsForResourceOperation()),
  );

/** Start an existing pipe. */
export const makeStartPipe = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(pipesService)(startPipeOperation()),
  );

/** Stop an existing pipe. */
export const makeStopPipe = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(pipesService)(stopPipeOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified pipe. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(pipesService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified pipes. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(pipesService)(untagResourceOperation()),
  );

/** Update an existing pipe. When you call UpdatePipe, EventBridge only the updates fields you have specified in the request; the rest remain unchanged. The exception to this is if you modify any Amazon Web Services-service specific fields in the SourceParameters, EnrichmentParameters, or TargetParameters objects. For example, DynamoDBStreamParameters or EventBridgeEventBusParameters. EventBridge updates the fields in these objects atomically as one and overrides existing values. This is by design, and means that if you don't specify an optional field in one of these Parameters objects, EventBridge sets that field to its system-default value during the update. */
export const makeUpdatePipe = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(pipesService)(updatePipeOperation()),
  );

/** The makePipesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePipesClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(pipesService);
    const bindOperationPages = aws.bindOperationPages(pipesService);
    const listPipesOperationDefinition = listPipesOperation();
    return {
      /** Create a pipe. Amazon EventBridge Pipes connect event sources to targets and reduces the need for specialized knowledge and integration code. */
      createPipe: bindOperation(createPipeOperation()),
      /** Delete an existing pipe. For more information about pipes, see Amazon EventBridge Pipes in the Amazon EventBridge User Guide. */
      deletePipe: bindOperation(deletePipeOperation()),
      /** Get the information about an existing pipe. For more information about pipes, see Amazon EventBridge Pipes in the Amazon EventBridge User Guide. */
      describePipe: bindOperation(describePipeOperation()),
      /** Get the pipes associated with this account. For more information about pipes, see Amazon EventBridge Pipes in the Amazon EventBridge User Guide. This call returns one page. Use listPipesPages to read subsequent pages. */
      listPipes: bindOperation(listPipesOperationDefinition),
      /** Displays the tags associated with a pipe. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Start an existing pipe. */
      startPipe: bindOperation(startPipeOperation()),
      /** Stop an existing pipe. */
      stopPipe: bindOperation(stopPipeOperation()),
      /** Assigns one or more tags (key-value pairs) to the specified pipe. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from the specified pipes. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Update an existing pipe. When you call UpdatePipe, EventBridge only the updates fields you have specified in the request; the rest remain unchanged. The exception to this is if you modify any Amazon Web Services-service specific fields in the SourceParameters, EnrichmentParameters, or TargetParameters objects. For example, DynamoDBStreamParameters or EventBridgeEventBusParameters. EventBridge updates the fields in these objects atomically as one and overrides existing values. This is by design, and means that if you don't specify an optional field in one of these Parameters objects, EventBridge sets that field to its system-default value during the update. */
      updatePipe: bindOperation(updatePipeOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPipesPages: bindOperationPages(listPipesOperationDefinition),
    };
  },
);

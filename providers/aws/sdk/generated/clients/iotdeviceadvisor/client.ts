import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  ConflictException as Schemas_ConflictException,
  CreateSuiteDefinitionRequest as Schemas_CreateSuiteDefinitionRequest,
  CreateSuiteDefinitionResponseContent as Schemas_CreateSuiteDefinitionResponseContent,
  DeleteSuiteDefinitionRequest as Schemas_DeleteSuiteDefinitionRequest,
  GetEndpointRequest as Schemas_GetEndpointRequest,
  GetEndpointResponseContent as Schemas_GetEndpointResponseContent,
  GetSuiteDefinitionRequest as Schemas_GetSuiteDefinitionRequest,
  GetSuiteDefinitionResponseContent as Schemas_GetSuiteDefinitionResponseContent,
  GetSuiteRunReportRequest as Schemas_GetSuiteRunReportRequest,
  GetSuiteRunReportResponseContent as Schemas_GetSuiteRunReportResponseContent,
  GetSuiteRunRequest as Schemas_GetSuiteRunRequest,
  GetSuiteRunResponseContent as Schemas_GetSuiteRunResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListSuiteDefinitionsRequest as Schemas_ListSuiteDefinitionsRequest,
  ListSuiteDefinitionsResponseContent as Schemas_ListSuiteDefinitionsResponseContent,
  ListSuiteRunsRequest as Schemas_ListSuiteRunsRequest,
  ListSuiteRunsResponseContent as Schemas_ListSuiteRunsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  StartSuiteRunRequest as Schemas_StartSuiteRunRequest,
  StartSuiteRunResponseContent as Schemas_StartSuiteRunResponseContent,
  StopSuiteRunRequest as Schemas_StopSuiteRunRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateSuiteDefinitionRequest as Schemas_UpdateSuiteDefinitionRequest,
  UpdateSuiteDefinitionResponseContent as Schemas_UpdateSuiteDefinitionResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const iotDeviceAdvisorService: AwsServiceDefinition = {
  service: "com.amazonaws.iotdeviceadvisor#IotSenateService",
  version: "2020-09-18",
  protocol: "restJson1",
  signingName: "iotdeviceadvisor",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.iotdeviceadvisor.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.iotdeviceadvisor.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.iotdeviceadvisor.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.iotdeviceadvisor.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.iotdeviceadvisor.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.iotdeviceadvisor.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.iotdeviceadvisor-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.iotdeviceadvisor-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.iotdeviceadvisor-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.iotdeviceadvisor-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.iotdeviceadvisor-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.iotdeviceadvisor-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.iotdeviceadvisor.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.iotdeviceadvisor.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.iotdeviceadvisor.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.iotdeviceadvisor.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.iotdeviceadvisor.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.iotdeviceadvisor.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.iotdeviceadvisor-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.iotdeviceadvisor-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.iotdeviceadvisor-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.iotdeviceadvisor-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.iotdeviceadvisor-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.iotdeviceadvisor-fips.{region}.api.amazonwebservices.eu",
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

const iotDeviceAdvisorErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const iotDeviceAdvisorErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const iotDeviceAdvisorErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const iotDeviceAdvisorErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const createSuiteDefinitionOperation = () =>
  ({
    name: "CreateSuiteDefinition",
    method: "POST",
    path: "/suiteDefinitions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSuiteDefinitionRequest.mapFields(
        FxStruct_pick(["clientToken", "suiteDefinitionConfiguration", "tags"]),
      ),
    },
    input: Schemas_CreateSuiteDefinitionRequest,
    output: Schemas_CreateSuiteDefinitionResponseContent,
    errors: [
      iotDeviceAdvisorErrorInternalServerException,
      iotDeviceAdvisorErrorValidationException,
    ],
  }) as const;

const deleteSuiteDefinitionOperation = () =>
  ({
    name: "DeleteSuiteDefinition",
    method: "DELETE",
    path: "/suiteDefinitions/:suiteDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSuiteDefinitionRequest.mapFields(
        FxStruct_pick(["suiteDefinitionId"]),
      ),
    },
    input: Schemas_DeleteSuiteDefinitionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      iotDeviceAdvisorErrorInternalServerException,
      iotDeviceAdvisorErrorValidationException,
    ],
  }) as const;

const getEndpointOperation = () =>
  ({
    name: "GetEndpoint",
    method: "GET",
    path: "/endpoint",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetEndpointRequest.mapFields(
        FxStruct_pick([
          "thingArn",
          "certificateArn",
          "deviceRoleArn",
          "authenticationMethod",
        ]),
      ),
    },
    input: Schemas_GetEndpointRequest,
    output: Schemas_GetEndpointResponseContent,
    errors: [
      iotDeviceAdvisorErrorInternalServerException,
      iotDeviceAdvisorErrorResourceNotFoundException,
      iotDeviceAdvisorErrorValidationException,
    ],
  }) as const;

const getSuiteDefinitionOperation = () =>
  ({
    name: "GetSuiteDefinition",
    method: "GET",
    path: "/suiteDefinitions/:suiteDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSuiteDefinitionRequest.mapFields(
        FxStruct_pick(["suiteDefinitionId"]),
      ),
      query: Schemas_GetSuiteDefinitionRequest.mapFields(
        FxStruct_pick(["suiteDefinitionVersion"]),
      ),
    },
    input: Schemas_GetSuiteDefinitionRequest,
    output: Schemas_GetSuiteDefinitionResponseContent,
    errors: [
      iotDeviceAdvisorErrorInternalServerException,
      iotDeviceAdvisorErrorResourceNotFoundException,
      iotDeviceAdvisorErrorValidationException,
    ],
  }) as const;

const getSuiteRunOperation = () =>
  ({
    name: "GetSuiteRun",
    method: "GET",
    path: "/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSuiteRunRequest.mapFields(
        FxStruct_pick(["suiteDefinitionId", "suiteRunId"]),
      ),
    },
    input: Schemas_GetSuiteRunRequest,
    output: Schemas_GetSuiteRunResponseContent,
    errors: [
      iotDeviceAdvisorErrorInternalServerException,
      iotDeviceAdvisorErrorResourceNotFoundException,
      iotDeviceAdvisorErrorValidationException,
    ],
  }) as const;

const getSuiteRunReportOperation = () =>
  ({
    name: "GetSuiteRunReport",
    method: "GET",
    path: "/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId/report",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSuiteRunReportRequest.mapFields(
        FxStruct_pick(["suiteDefinitionId", "suiteRunId"]),
      ),
    },
    input: Schemas_GetSuiteRunReportRequest,
    output: Schemas_GetSuiteRunReportResponseContent,
    errors: [
      iotDeviceAdvisorErrorInternalServerException,
      iotDeviceAdvisorErrorResourceNotFoundException,
      iotDeviceAdvisorErrorValidationException,
    ],
  }) as const;

const listSuiteDefinitionsOperation = () =>
  ({
    name: "ListSuiteDefinitions",
    method: "GET",
    path: "/suiteDefinitions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSuiteDefinitionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListSuiteDefinitionsRequest,
    output: Schemas_ListSuiteDefinitionsResponseContent,
    errors: [
      iotDeviceAdvisorErrorInternalServerException,
      iotDeviceAdvisorErrorValidationException,
    ],
  }) as const;

const listSuiteRunsOperation = () =>
  ({
    name: "ListSuiteRuns",
    method: "GET",
    path: "/suiteRuns",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSuiteRunsRequest.mapFields(
        FxStruct_pick([
          "suiteDefinitionId",
          "maxResults",
          "nextToken",
          "suiteDefinitionVersion",
        ]),
      ),
    },
    input: Schemas_ListSuiteRunsRequest,
    output: Schemas_ListSuiteRunsResponseContent,
    errors: [
      iotDeviceAdvisorErrorInternalServerException,
      iotDeviceAdvisorErrorValidationException,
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
      iotDeviceAdvisorErrorInternalServerException,
      iotDeviceAdvisorErrorResourceNotFoundException,
      iotDeviceAdvisorErrorValidationException,
    ],
  }) as const;

const startSuiteRunOperation = () =>
  ({
    name: "StartSuiteRun",
    method: "POST",
    path: "/suiteDefinitions/:suiteDefinitionId/suiteRuns",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartSuiteRunRequest.mapFields(
        FxStruct_pick(["suiteDefinitionId"]),
      ),
      payload: Schemas_StartSuiteRunRequest.mapFields(
        FxStruct_pick([
          "suiteRunConfiguration",
          "suiteDefinitionVersion",
          "tags",
        ]),
      ),
    },
    input: Schemas_StartSuiteRunRequest,
    output: Schemas_StartSuiteRunResponseContent,
    errors: [
      iotDeviceAdvisorErrorConflictException,
      iotDeviceAdvisorErrorInternalServerException,
      iotDeviceAdvisorErrorValidationException,
    ],
  }) as const;

const stopSuiteRunOperation = () =>
  ({
    name: "StopSuiteRun",
    method: "POST",
    path: "/suiteDefinitions/:suiteDefinitionId/suiteRuns/:suiteRunId/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopSuiteRunRequest.mapFields(
        FxStruct_pick(["suiteDefinitionId", "suiteRunId"]),
      ),
    },
    input: Schemas_StopSuiteRunRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      iotDeviceAdvisorErrorInternalServerException,
      iotDeviceAdvisorErrorResourceNotFoundException,
      iotDeviceAdvisorErrorValidationException,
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
      iotDeviceAdvisorErrorInternalServerException,
      iotDeviceAdvisorErrorResourceNotFoundException,
      iotDeviceAdvisorErrorValidationException,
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
      iotDeviceAdvisorErrorInternalServerException,
      iotDeviceAdvisorErrorResourceNotFoundException,
      iotDeviceAdvisorErrorValidationException,
    ],
  }) as const;

const updateSuiteDefinitionOperation = () =>
  ({
    name: "UpdateSuiteDefinition",
    method: "PATCH",
    path: "/suiteDefinitions/:suiteDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSuiteDefinitionRequest.mapFields(
        FxStruct_pick(["suiteDefinitionId"]),
      ),
      payload: Schemas_UpdateSuiteDefinitionRequest.mapFields(
        FxStruct_pick(["suiteDefinitionConfiguration"]),
      ),
    },
    input: Schemas_UpdateSuiteDefinitionRequest,
    output: Schemas_UpdateSuiteDefinitionResponseContent,
    errors: [
      iotDeviceAdvisorErrorInternalServerException,
      iotDeviceAdvisorErrorValidationException,
    ],
  }) as const;

/** Creates a Device Advisor test suite. */
export const makeCreateSuiteDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(iotDeviceAdvisorService)(
      createSuiteDefinitionOperation(),
    ),
  );

/** Deletes a Device Advisor test suite. Success means AWS accepted the request. */
export const makeDeleteSuiteDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(iotDeviceAdvisorService)(
      deleteSuiteDefinitionOperation(),
    ),
  );

/** Gets information about an Device Advisor endpoint. */
export const makeGetEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(iotDeviceAdvisorService)(getEndpointOperation()),
  );

/** Gets information about a Device Advisor test suite. */
export const makeGetSuiteDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(iotDeviceAdvisorService)(getSuiteDefinitionOperation()),
  );

/** Gets information about a Device Advisor test suite run. */
export const makeGetSuiteRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(iotDeviceAdvisorService)(getSuiteRunOperation()),
  );

/** Gets a report download link for a successful Device Advisor qualifying test suite run. */
export const makeGetSuiteRunReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(iotDeviceAdvisorService)(getSuiteRunReportOperation()),
  );

/** Lists the Device Advisor test suites you have created. This call returns one page. Use listSuiteDefinitionsPages to read subsequent pages. */
export const makeListSuiteDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(iotDeviceAdvisorService)(listSuiteDefinitionsOperation()),
  );

/** Lists runs of the specified Device Advisor test suite. You can list all runs of the test suite, or the runs of a specific version of the test suite. This call returns one page. Use listSuiteRunsPages to read subsequent pages. */
export const makeListSuiteRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(iotDeviceAdvisorService)(listSuiteRunsOperation()),
  );

/** Lists the tags attached to an IoT Device Advisor resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(iotDeviceAdvisorService)(listTagsForResourceOperation()),
  );

/** Starts a Device Advisor test suite run. */
export const makeStartSuiteRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(iotDeviceAdvisorService)(startSuiteRunOperation()),
  );

/** Stops a Device Advisor test suite run that is currently running. Success means AWS accepted the request. */
export const makeStopSuiteRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(iotDeviceAdvisorService)(stopSuiteRunOperation()),
  );

/** Adds to and modifies existing tags of an IoT Device Advisor resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(iotDeviceAdvisorService)(tagResourceOperation()),
  );

/** Removes tags from an IoT Device Advisor resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(iotDeviceAdvisorService)(untagResourceOperation()),
  );

/** Updates a Device Advisor test suite. */
export const makeUpdateSuiteDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(iotDeviceAdvisorService)(
      updateSuiteDefinitionOperation(),
    ),
  );

/** The makeIotDeviceAdvisorClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIotDeviceAdvisorClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(iotDeviceAdvisorService);
    const bindOperationPages = aws.bindOperationPages(iotDeviceAdvisorService);
    const listSuiteDefinitionsOperationDefinition =
      listSuiteDefinitionsOperation();
    const listSuiteRunsOperationDefinition = listSuiteRunsOperation();
    return {
      /** Creates a Device Advisor test suite. */
      createSuiteDefinition: bindOperation(createSuiteDefinitionOperation()),
      /** Deletes a Device Advisor test suite. Success means AWS accepted the request. */
      deleteSuiteDefinition: bindOperation(deleteSuiteDefinitionOperation()),
      /** Gets information about an Device Advisor endpoint. */
      getEndpoint: bindOperation(getEndpointOperation()),
      /** Gets information about a Device Advisor test suite. */
      getSuiteDefinition: bindOperation(getSuiteDefinitionOperation()),
      /** Gets information about a Device Advisor test suite run. */
      getSuiteRun: bindOperation(getSuiteRunOperation()),
      /** Gets a report download link for a successful Device Advisor qualifying test suite run. */
      getSuiteRunReport: bindOperation(getSuiteRunReportOperation()),
      /** Lists the Device Advisor test suites you have created. This call returns one page. Use listSuiteDefinitionsPages to read subsequent pages. */
      listSuiteDefinitions: bindOperation(
        listSuiteDefinitionsOperationDefinition,
      ),
      /** Lists runs of the specified Device Advisor test suite. You can list all runs of the test suite, or the runs of a specific version of the test suite. This call returns one page. Use listSuiteRunsPages to read subsequent pages. */
      listSuiteRuns: bindOperation(listSuiteRunsOperationDefinition),
      /** Lists the tags attached to an IoT Device Advisor resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Starts a Device Advisor test suite run. */
      startSuiteRun: bindOperation(startSuiteRunOperation()),
      /** Stops a Device Advisor test suite run that is currently running. Success means AWS accepted the request. */
      stopSuiteRun: bindOperation(stopSuiteRunOperation()),
      /** Adds to and modifies existing tags of an IoT Device Advisor resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from an IoT Device Advisor resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a Device Advisor test suite. */
      updateSuiteDefinition: bindOperation(updateSuiteDefinitionOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSuiteDefinitionsPages: bindOperationPages(
        listSuiteDefinitionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSuiteRunsPages: bindOperationPages(listSuiteRunsOperationDefinition),
    };
  },
);

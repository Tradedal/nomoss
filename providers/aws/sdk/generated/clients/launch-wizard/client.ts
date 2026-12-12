import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  CreateDeploymentInput as Schemas_CreateDeploymentInput,
  CreateDeploymentResponseContent as Schemas_CreateDeploymentResponseContent,
  DeleteDeploymentInput as Schemas_DeleteDeploymentInput,
  DeleteDeploymentResponseContent as Schemas_DeleteDeploymentResponseContent,
  GetDeploymentInput as Schemas_GetDeploymentInput,
  GetDeploymentPatternVersionInput as Schemas_GetDeploymentPatternVersionInput,
  GetDeploymentPatternVersionResponseContent as Schemas_GetDeploymentPatternVersionResponseContent,
  GetDeploymentResponseContent as Schemas_GetDeploymentResponseContent,
  GetWorkloadDeploymentPatternInput as Schemas_GetWorkloadDeploymentPatternInput,
  GetWorkloadDeploymentPatternResponseContent as Schemas_GetWorkloadDeploymentPatternResponseContent,
  GetWorkloadInput as Schemas_GetWorkloadInput,
  GetWorkloadResponseContent as Schemas_GetWorkloadResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListDeploymentEventsInput as Schemas_ListDeploymentEventsInput,
  ListDeploymentEventsResponseContent as Schemas_ListDeploymentEventsResponseContent,
  ListDeploymentPatternVersionsInput as Schemas_ListDeploymentPatternVersionsInput,
  ListDeploymentPatternVersionsResponseContent as Schemas_ListDeploymentPatternVersionsResponseContent,
  ListDeploymentsInput as Schemas_ListDeploymentsInput,
  ListDeploymentsResponseContent as Schemas_ListDeploymentsResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListWorkloadDeploymentPatternsInput as Schemas_ListWorkloadDeploymentPatternsInput,
  ListWorkloadDeploymentPatternsResponseContent as Schemas_ListWorkloadDeploymentPatternsResponseContent,
  ListWorkloadsInput as Schemas_ListWorkloadsInput,
  ListWorkloadsResponseContent as Schemas_ListWorkloadsResponseContent,
  ResourceLimitException as Schemas_ResourceLimitException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  TagResourceInput as Schemas_TagResourceInput,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateDeploymentInput as Schemas_UpdateDeploymentInput,
  UpdateDeploymentResponseContent as Schemas_UpdateDeploymentResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const launchWizardService: AwsServiceDefinition = {
  service: "com.amazonaws.launchwizard#LaunchWizard",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "launchwizard",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://launchwizard.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://launchwizard.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://launchwizard.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://launchwizard.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://launchwizard.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://launchwizard.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://launchwizard-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://launchwizard-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://launchwizard-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://launchwizard-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://launchwizard-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://launchwizard-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://launchwizard.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://launchwizard.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://launchwizard.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://launchwizard.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://launchwizard.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://launchwizard.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://launchwizard-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://launchwizard-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://launchwizard-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://launchwizard-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://launchwizard-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://launchwizard-fips.{region}.api.amazonwebservices.eu",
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

const launchWizardErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const launchWizardErrorResourceLimitException = {
  name: "ResourceLimitException",
  retryable: null,
  schema: Schemas_ResourceLimitException,
};

const launchWizardErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const launchWizardErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const createDeploymentOperation = () =>
  ({
    name: "CreateDeployment",
    method: "POST",
    path: "/createDeployment",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateDeploymentInput.mapFields(
        FxStruct_pick([
          "dryRun",
          "workloadName",
          "name",
          "specifications",
          "deploymentPatternName",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateDeploymentInput,
    output: Schemas_CreateDeploymentResponseContent,
    errors: [
      launchWizardErrorInternalServerException,
      launchWizardErrorResourceLimitException,
      launchWizardErrorResourceNotFoundException,
      launchWizardErrorValidationException,
    ],
  }) as const;

const deleteDeploymentOperation = () =>
  ({
    name: "DeleteDeployment",
    method: "POST",
    path: "/deleteDeployment",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteDeploymentInput.mapFields(
        FxStruct_pick(["deploymentId"]),
      ),
    },
    input: Schemas_DeleteDeploymentInput,
    output: Schemas_DeleteDeploymentResponseContent,
    errors: [
      launchWizardErrorInternalServerException,
      launchWizardErrorResourceLimitException,
      launchWizardErrorResourceNotFoundException,
      launchWizardErrorValidationException,
    ],
  }) as const;

const getDeploymentOperation = () =>
  ({
    name: "GetDeployment",
    method: "POST",
    path: "/getDeployment",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetDeploymentInput.mapFields(
        FxStruct_pick(["deploymentId"]),
      ),
    },
    input: Schemas_GetDeploymentInput,
    output: Schemas_GetDeploymentResponseContent,
    errors: [
      launchWizardErrorInternalServerException,
      launchWizardErrorResourceNotFoundException,
      launchWizardErrorValidationException,
    ],
  }) as const;

const getDeploymentPatternVersionOperation = () =>
  ({
    name: "GetDeploymentPatternVersion",
    method: "POST",
    path: "/getDeploymentPatternVersion",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetDeploymentPatternVersionInput.mapFields(
        FxStruct_pick([
          "deploymentPatternVersionName",
          "workloadName",
          "deploymentPatternName",
        ]),
      ),
    },
    input: Schemas_GetDeploymentPatternVersionInput,
    output: Schemas_GetDeploymentPatternVersionResponseContent,
    errors: [
      launchWizardErrorInternalServerException,
      launchWizardErrorResourceNotFoundException,
    ],
  }) as const;

const getWorkloadOperation = () =>
  ({
    name: "GetWorkload",
    method: "POST",
    path: "/getWorkload",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetWorkloadInput.mapFields(
        FxStruct_pick(["workloadName"]),
      ),
    },
    input: Schemas_GetWorkloadInput,
    output: Schemas_GetWorkloadResponseContent,
    errors: [
      launchWizardErrorInternalServerException,
      launchWizardErrorResourceNotFoundException,
      launchWizardErrorValidationException,
    ],
  }) as const;

const getWorkloadDeploymentPatternOperation = () =>
  ({
    name: "GetWorkloadDeploymentPattern",
    method: "POST",
    path: "/getWorkloadDeploymentPattern",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetWorkloadDeploymentPatternInput.mapFields(
        FxStruct_pick(["workloadName", "deploymentPatternName"]),
      ),
    },
    input: Schemas_GetWorkloadDeploymentPatternInput,
    output: Schemas_GetWorkloadDeploymentPatternResponseContent,
    errors: [
      launchWizardErrorInternalServerException,
      launchWizardErrorResourceNotFoundException,
      launchWizardErrorValidationException,
    ],
  }) as const;

const listDeploymentEventsOperation = () =>
  ({
    name: "ListDeploymentEvents",
    method: "POST",
    path: "/listDeploymentEvents",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListDeploymentEventsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "deploymentId"]),
      ),
    },
    input: Schemas_ListDeploymentEventsInput,
    output: Schemas_ListDeploymentEventsResponseContent,
    errors: [
      launchWizardErrorInternalServerException,
      launchWizardErrorResourceNotFoundException,
      launchWizardErrorValidationException,
    ],
  }) as const;

const listDeploymentPatternVersionsOperation = () =>
  ({
    name: "ListDeploymentPatternVersions",
    method: "POST",
    path: "/listDeploymentPatternVersions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListDeploymentPatternVersionsInput.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "workloadName",
          "filters",
          "deploymentPatternName",
        ]),
      ),
    },
    input: Schemas_ListDeploymentPatternVersionsInput,
    output: Schemas_ListDeploymentPatternVersionsResponseContent,
    errors: [
      launchWizardErrorInternalServerException,
      launchWizardErrorResourceNotFoundException,
      launchWizardErrorValidationException,
    ],
  }) as const;

const listDeploymentsOperation = () =>
  ({
    name: "ListDeployments",
    method: "POST",
    path: "/listDeployments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListDeploymentsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_ListDeploymentsInput,
    output: Schemas_ListDeploymentsResponseContent,
    errors: [
      launchWizardErrorInternalServerException,
      launchWizardErrorValidationException,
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
      params: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      launchWizardErrorInternalServerException,
      launchWizardErrorResourceNotFoundException,
      launchWizardErrorValidationException,
    ],
  }) as const;

const listWorkloadDeploymentPatternsOperation = () =>
  ({
    name: "ListWorkloadDeploymentPatterns",
    method: "POST",
    path: "/listWorkloadDeploymentPatterns",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListWorkloadDeploymentPatternsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "workloadName"]),
      ),
    },
    input: Schemas_ListWorkloadDeploymentPatternsInput,
    output: Schemas_ListWorkloadDeploymentPatternsResponseContent,
    errors: [
      launchWizardErrorInternalServerException,
      launchWizardErrorResourceNotFoundException,
      launchWizardErrorValidationException,
    ],
  }) as const;

const listWorkloadsOperation = () =>
  ({
    name: "ListWorkloads",
    method: "POST",
    path: "/listWorkloads",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListWorkloadsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListWorkloadsInput,
    output: Schemas_ListWorkloadsResponseContent,
    errors: [
      launchWizardErrorInternalServerException,
      launchWizardErrorValidationException,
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
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      launchWizardErrorInternalServerException,
      launchWizardErrorResourceNotFoundException,
      launchWizardErrorValidationException,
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
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      launchWizardErrorInternalServerException,
      launchWizardErrorResourceNotFoundException,
      launchWizardErrorValidationException,
    ],
  }) as const;

const updateDeploymentOperation = () =>
  ({
    name: "UpdateDeployment",
    method: "POST",
    path: "/updateDeployment",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateDeploymentInput.mapFields(
        FxStruct_pick([
          "workloadVersionName",
          "dryRun",
          "deploymentPatternVersionName",
          "deploymentId",
          "force",
          "specifications",
        ]),
      ),
    },
    input: Schemas_UpdateDeploymentInput,
    output: Schemas_UpdateDeploymentResponseContent,
    errors: [
      launchWizardErrorInternalServerException,
      launchWizardErrorResourceLimitException,
      launchWizardErrorResourceNotFoundException,
      launchWizardErrorValidationException,
    ],
  }) as const;

/** Creates a deployment for the given workload. Deployments created by this operation are not available in the Launch Wizard console to use the Clone deployment action on. */
export const makeCreateDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(launchWizardService)(createDeploymentOperation()),
  );

/** Deletes a deployment. */
export const makeDeleteDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(launchWizardService)(deleteDeploymentOperation()),
  );

/** Returns information about the deployment. */
export const makeGetDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(launchWizardService)(getDeploymentOperation()),
  );

/** Returns information about a deployment pattern version. */
export const makeGetDeploymentPatternVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(launchWizardService)(
      getDeploymentPatternVersionOperation(),
    ),
  );

/** Returns information about a workload. */
export const makeGetWorkload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(launchWizardService)(getWorkloadOperation()),
  );

/** Returns details for a given workload and deployment pattern, including the available specifications. You can use the ListWorkloads operation to discover the available workload names and the ListWorkloadDeploymentPatterns operation to discover the available deployment pattern names of a given workload. */
export const makeGetWorkloadDeploymentPattern = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(launchWizardService)(
      getWorkloadDeploymentPatternOperation(),
    ),
  );

/** Lists the events of a deployment. This call returns one page. Use listDeploymentEventsPages to read subsequent pages. */
export const makeListDeploymentEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(launchWizardService)(listDeploymentEventsOperation()),
  );

/** Lists the deployment pattern versions. This call returns one page. Use listDeploymentPatternVersionsPages to read subsequent pages. */
export const makeListDeploymentPatternVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(launchWizardService)(
      listDeploymentPatternVersionsOperation(),
    ),
  );

/** Lists the deployments that have been created. This call returns one page. Use listDeploymentsPages to read subsequent pages. */
export const makeListDeployments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(launchWizardService)(listDeploymentsOperation()),
  );

/** Lists the tags associated with a specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(launchWizardService)(listTagsForResourceOperation()),
  );

/** Lists the workload deployment patterns for a given workload name. You can use the ListWorkloads operation to discover the available workload names. This call returns one page. Use listWorkloadDeploymentPatternsPages to read subsequent pages. */
export const makeListWorkloadDeploymentPatterns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(launchWizardService)(
      listWorkloadDeploymentPatternsOperation(),
    ),
  );

/** Lists the available workload names. You can use the ListWorkloadDeploymentPatterns operation to discover the available deployment patterns for a given workload. This call returns one page. Use listWorkloadsPages to read subsequent pages. */
export const makeListWorkloads = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(launchWizardService)(listWorkloadsOperation()),
  );

/** Adds the specified tags to the given resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(launchWizardService)(tagResourceOperation()),
  );

/** Removes the specified tags from the given resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(launchWizardService)(untagResourceOperation()),
  );

/** Updates a deployment. */
export const makeUpdateDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(launchWizardService)(updateDeploymentOperation()),
  );

/** The makeLaunchWizardClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLaunchWizardClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(launchWizardService);
    const bindOperationPages = aws.bindOperationPages(launchWizardService);
    const listDeploymentEventsOperationDefinition =
      listDeploymentEventsOperation();
    const listDeploymentPatternVersionsOperationDefinition =
      listDeploymentPatternVersionsOperation();
    const listDeploymentsOperationDefinition = listDeploymentsOperation();
    const listWorkloadDeploymentPatternsOperationDefinition =
      listWorkloadDeploymentPatternsOperation();
    const listWorkloadsOperationDefinition = listWorkloadsOperation();
    return {
      /** Creates a deployment for the given workload. Deployments created by this operation are not available in the Launch Wizard console to use the Clone deployment action on. */
      createDeployment: bindOperation(createDeploymentOperation()),
      /** Deletes a deployment. */
      deleteDeployment: bindOperation(deleteDeploymentOperation()),
      /** Returns information about the deployment. */
      getDeployment: bindOperation(getDeploymentOperation()),
      /** Returns information about a deployment pattern version. */
      getDeploymentPatternVersion: bindOperation(
        getDeploymentPatternVersionOperation(),
      ),
      /** Returns information about a workload. */
      getWorkload: bindOperation(getWorkloadOperation()),
      /** Returns details for a given workload and deployment pattern, including the available specifications. You can use the ListWorkloads operation to discover the available workload names and the ListWorkloadDeploymentPatterns operation to discover the available deployment pattern names of a given workload. */
      getWorkloadDeploymentPattern: bindOperation(
        getWorkloadDeploymentPatternOperation(),
      ),
      /** Lists the events of a deployment. This call returns one page. Use listDeploymentEventsPages to read subsequent pages. */
      listDeploymentEvents: bindOperation(
        listDeploymentEventsOperationDefinition,
      ),
      /** Lists the deployment pattern versions. This call returns one page. Use listDeploymentPatternVersionsPages to read subsequent pages. */
      listDeploymentPatternVersions: bindOperation(
        listDeploymentPatternVersionsOperationDefinition,
      ),
      /** Lists the deployments that have been created. This call returns one page. Use listDeploymentsPages to read subsequent pages. */
      listDeployments: bindOperation(listDeploymentsOperationDefinition),
      /** Lists the tags associated with a specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists the workload deployment patterns for a given workload name. You can use the ListWorkloads operation to discover the available workload names. This call returns one page. Use listWorkloadDeploymentPatternsPages to read subsequent pages. */
      listWorkloadDeploymentPatterns: bindOperation(
        listWorkloadDeploymentPatternsOperationDefinition,
      ),
      /** Lists the available workload names. You can use the ListWorkloadDeploymentPatterns operation to discover the available deployment patterns for a given workload. This call returns one page. Use listWorkloadsPages to read subsequent pages. */
      listWorkloads: bindOperation(listWorkloadsOperationDefinition),
      /** Adds the specified tags to the given resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from the given resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a deployment. */
      updateDeployment: bindOperation(updateDeploymentOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDeploymentEventsPages: bindOperationPages(
        listDeploymentEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDeploymentPatternVersionsPages: bindOperationPages(
        listDeploymentPatternVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDeploymentsPages: bindOperationPages(
        listDeploymentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkloadDeploymentPatternsPages: bindOperationPages(
        listWorkloadDeploymentPatternsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkloadsPages: bindOperationPages(listWorkloadsOperationDefinition),
    };
  },
);

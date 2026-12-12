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
  BadRequestException as Schemas_BadRequestException,
  ConflictException as Schemas_ConflictException,
  CreateApplicationRequest as Schemas_CreateApplicationRequest,
  CreateApplicationResponseContent as Schemas_CreateApplicationResponseContent,
  CreateApplicationVersionRequest as Schemas_CreateApplicationVersionRequest,
  CreateApplicationVersionResponseContent as Schemas_CreateApplicationVersionResponseContent,
  CreateCloudFormationChangeSetRequest as Schemas_CreateCloudFormationChangeSetRequest,
  CreateCloudFormationChangeSetResponseContent as Schemas_CreateCloudFormationChangeSetResponseContent,
  CreateCloudFormationTemplateRequest as Schemas_CreateCloudFormationTemplateRequest,
  CreateCloudFormationTemplateResponseContent as Schemas_CreateCloudFormationTemplateResponseContent,
  DeleteApplicationRequest as Schemas_DeleteApplicationRequest,
  ForbiddenException as Schemas_ForbiddenException,
  GetApplicationPolicyRequest as Schemas_GetApplicationPolicyRequest,
  GetApplicationPolicyResponseContent as Schemas_GetApplicationPolicyResponseContent,
  GetApplicationRequest as Schemas_GetApplicationRequest,
  GetApplicationResponseContent as Schemas_GetApplicationResponseContent,
  GetCloudFormationTemplateRequest as Schemas_GetCloudFormationTemplateRequest,
  GetCloudFormationTemplateResponseContent as Schemas_GetCloudFormationTemplateResponseContent,
  InternalServerErrorException as Schemas_InternalServerErrorException,
  ListApplicationDependenciesRequest as Schemas_ListApplicationDependenciesRequest,
  ListApplicationDependenciesResponseContent as Schemas_ListApplicationDependenciesResponseContent,
  ListApplicationsRequest as Schemas_ListApplicationsRequest,
  ListApplicationsResponseContent as Schemas_ListApplicationsResponseContent,
  ListApplicationVersionsRequest as Schemas_ListApplicationVersionsRequest,
  ListApplicationVersionsResponseContent as Schemas_ListApplicationVersionsResponseContent,
  NotFoundException as Schemas_NotFoundException,
  PutApplicationPolicyRequest as Schemas_PutApplicationPolicyRequest,
  PutApplicationPolicyResponseContent as Schemas_PutApplicationPolicyResponseContent,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UnshareApplicationRequest as Schemas_UnshareApplicationRequest,
  UpdateApplicationRequest as Schemas_UpdateApplicationRequest,
  UpdateApplicationResponseContent as Schemas_UpdateApplicationResponseContent,
} from "./schemas.js";

export const serverlessApplicationRepositoryService: AwsServiceDefinition = {
  service:
    "com.amazonaws.serverlessapplicationrepository#ServerlessApplicationRepository",
  version: "2017-09-08",
  protocol: "restJson1",
  signingName: "serverlessrepo",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://serverlessrepo.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://serverlessrepo.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://serverlessrepo.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://serverlessrepo.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://serverlessrepo.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://serverlessrepo.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://serverlessrepo-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://serverlessrepo.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://serverlessrepo-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://serverlessrepo-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://serverlessrepo-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://serverlessrepo-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://serverlessrepo-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://serverlessrepo.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://serverlessrepo.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://serverlessrepo.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://serverlessrepo.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://serverlessrepo.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://serverlessrepo.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://serverlessrepo-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://serverlessrepo-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://serverlessrepo-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://serverlessrepo-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://serverlessrepo-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://serverlessrepo-fips.{region}.api.amazonwebservices.eu",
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

const serverlessApplicationRepositoryErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const serverlessApplicationRepositoryErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const serverlessApplicationRepositoryErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const serverlessApplicationRepositoryErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: Schemas_InternalServerErrorException,
};

const serverlessApplicationRepositoryErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const serverlessApplicationRepositoryErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/applications",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateApplicationRequest.mapFields(
        FxStruct_pick([
          "sourceCodeArchiveUrl",
          "sourceCodeUrl",
          "description",
          "spdxLicenseId",
          "readmeBody",
          "licenseBody",
          "labels",
          "templateBody",
          "licenseUrl",
          "name",
          "semanticVersion",
          "templateUrl",
          "readmeUrl",
          "homePageUrl",
          "author",
        ]),
      ),
    },
    input: Schemas_CreateApplicationRequest,
    output: Schemas_CreateApplicationResponseContent,
    errors: [
      serverlessApplicationRepositoryErrorBadRequestException,
      serverlessApplicationRepositoryErrorConflictException,
      serverlessApplicationRepositoryErrorForbiddenException,
      serverlessApplicationRepositoryErrorInternalServerErrorException,
      serverlessApplicationRepositoryErrorTooManyRequestsException,
    ],
  }) as const;

const createApplicationVersionOperation = () =>
  ({
    name: "CreateApplicationVersion",
    method: "PUT",
    path: "/applications/:ApplicationId/versions/:SemanticVersion",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateApplicationVersionRequest.mapFields(
        FxStruct_pick(["ApplicationId", "SemanticVersion"]),
      ),
      payload: Schemas_CreateApplicationVersionRequest.mapFields(
        FxStruct_pick([
          "sourceCodeArchiveUrl",
          "templateUrl",
          "sourceCodeUrl",
          "templateBody",
        ]),
      ),
    },
    input: Schemas_CreateApplicationVersionRequest,
    output: Schemas_CreateApplicationVersionResponseContent,
    errors: [
      serverlessApplicationRepositoryErrorBadRequestException,
      serverlessApplicationRepositoryErrorConflictException,
      serverlessApplicationRepositoryErrorForbiddenException,
      serverlessApplicationRepositoryErrorInternalServerErrorException,
      serverlessApplicationRepositoryErrorTooManyRequestsException,
    ],
  }) as const;

const createCloudFormationChangeSetOperation = () =>
  ({
    name: "CreateCloudFormationChangeSet",
    method: "POST",
    path: "/applications/:ApplicationId/changesets",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateCloudFormationChangeSetRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_CreateCloudFormationChangeSetRequest.mapFields(
        FxStruct_pick([
          "resourceTypes",
          "description",
          "parameterOverrides",
          "notificationArns",
          "changeSetName",
          "semanticVersion",
          "rollbackConfiguration",
          "capabilities",
          "clientToken",
          "stackName",
          "tags",
          "templateId",
        ]),
      ),
    },
    input: Schemas_CreateCloudFormationChangeSetRequest,
    output: Schemas_CreateCloudFormationChangeSetResponseContent,
    errors: [
      serverlessApplicationRepositoryErrorBadRequestException,
      serverlessApplicationRepositoryErrorForbiddenException,
      serverlessApplicationRepositoryErrorInternalServerErrorException,
      serverlessApplicationRepositoryErrorTooManyRequestsException,
    ],
  }) as const;

const createCloudFormationTemplateOperation = () =>
  ({
    name: "CreateCloudFormationTemplate",
    method: "POST",
    path: "/applications/:ApplicationId/templates",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateCloudFormationTemplateRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_CreateCloudFormationTemplateRequest.mapFields(
        FxStruct_pick(["semanticVersion"]),
      ),
    },
    input: Schemas_CreateCloudFormationTemplateRequest,
    output: Schemas_CreateCloudFormationTemplateResponseContent,
    errors: [
      serverlessApplicationRepositoryErrorBadRequestException,
      serverlessApplicationRepositoryErrorForbiddenException,
      serverlessApplicationRepositoryErrorInternalServerErrorException,
      serverlessApplicationRepositoryErrorNotFoundException,
      serverlessApplicationRepositoryErrorTooManyRequestsException,
    ],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    name: "DeleteApplication",
    method: "DELETE",
    path: "/applications/:ApplicationId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteApplicationRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_DeleteApplicationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      serverlessApplicationRepositoryErrorBadRequestException,
      serverlessApplicationRepositoryErrorConflictException,
      serverlessApplicationRepositoryErrorForbiddenException,
      serverlessApplicationRepositoryErrorInternalServerErrorException,
      serverlessApplicationRepositoryErrorNotFoundException,
      serverlessApplicationRepositoryErrorTooManyRequestsException,
    ],
  }) as const;

const getApplicationOperation = () =>
  ({
    name: "GetApplication",
    method: "GET",
    path: "/applications/:ApplicationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApplicationRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      query: Schemas_GetApplicationRequest.mapFields(
        FxStruct_pick(["SemanticVersion"]),
      ).pipe(
        FxSchema_encodeKeys({
          SemanticVersion: "semanticVersion",
        }),
      ),
    },
    input: Schemas_GetApplicationRequest,
    output: Schemas_GetApplicationResponseContent,
    errors: [
      serverlessApplicationRepositoryErrorBadRequestException,
      serverlessApplicationRepositoryErrorForbiddenException,
      serverlessApplicationRepositoryErrorInternalServerErrorException,
      serverlessApplicationRepositoryErrorNotFoundException,
      serverlessApplicationRepositoryErrorTooManyRequestsException,
    ],
  }) as const;

const getApplicationPolicyOperation = () =>
  ({
    name: "GetApplicationPolicy",
    method: "GET",
    path: "/applications/:ApplicationId/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApplicationPolicyRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_GetApplicationPolicyRequest,
    output: Schemas_GetApplicationPolicyResponseContent,
    errors: [
      serverlessApplicationRepositoryErrorBadRequestException,
      serverlessApplicationRepositoryErrorForbiddenException,
      serverlessApplicationRepositoryErrorInternalServerErrorException,
      serverlessApplicationRepositoryErrorNotFoundException,
      serverlessApplicationRepositoryErrorTooManyRequestsException,
    ],
  }) as const;

const getCloudFormationTemplateOperation = () =>
  ({
    name: "GetCloudFormationTemplate",
    method: "GET",
    path: "/applications/:ApplicationId/templates/:TemplateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCloudFormationTemplateRequest.mapFields(
        FxStruct_pick(["ApplicationId", "TemplateId"]),
      ),
    },
    input: Schemas_GetCloudFormationTemplateRequest,
    output: Schemas_GetCloudFormationTemplateResponseContent,
    errors: [
      serverlessApplicationRepositoryErrorBadRequestException,
      serverlessApplicationRepositoryErrorForbiddenException,
      serverlessApplicationRepositoryErrorInternalServerErrorException,
      serverlessApplicationRepositoryErrorNotFoundException,
      serverlessApplicationRepositoryErrorTooManyRequestsException,
    ],
  }) as const;

const listApplicationDependenciesOperation = () =>
  ({
    name: "ListApplicationDependencies",
    method: "GET",
    path: "/applications/:ApplicationId/dependencies",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListApplicationDependenciesRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      query: Schemas_ListApplicationDependenciesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxItems", "SemanticVersion"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxItems: "maxItems",
          SemanticVersion: "semanticVersion",
        }),
      ),
    },
    input: Schemas_ListApplicationDependenciesRequest,
    output: Schemas_ListApplicationDependenciesResponseContent,
    errors: [
      serverlessApplicationRepositoryErrorBadRequestException,
      serverlessApplicationRepositoryErrorForbiddenException,
      serverlessApplicationRepositoryErrorInternalServerErrorException,
      serverlessApplicationRepositoryErrorNotFoundException,
      serverlessApplicationRepositoryErrorTooManyRequestsException,
    ],
  }) as const;

const listApplicationVersionsOperation = () =>
  ({
    name: "ListApplicationVersions",
    method: "GET",
    path: "/applications/:ApplicationId/versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListApplicationVersionsRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      query: Schemas_ListApplicationVersionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxItems"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxItems: "maxItems",
        }),
      ),
    },
    input: Schemas_ListApplicationVersionsRequest,
    output: Schemas_ListApplicationVersionsResponseContent,
    errors: [
      serverlessApplicationRepositoryErrorBadRequestException,
      serverlessApplicationRepositoryErrorForbiddenException,
      serverlessApplicationRepositoryErrorInternalServerErrorException,
      serverlessApplicationRepositoryErrorNotFoundException,
      serverlessApplicationRepositoryErrorTooManyRequestsException,
    ],
  }) as const;

const listApplicationsOperation = () =>
  ({
    name: "ListApplications",
    method: "GET",
    path: "/applications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListApplicationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxItems"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxItems: "maxItems",
        }),
      ),
    },
    input: Schemas_ListApplicationsRequest,
    output: Schemas_ListApplicationsResponseContent,
    errors: [
      serverlessApplicationRepositoryErrorBadRequestException,
      serverlessApplicationRepositoryErrorForbiddenException,
      serverlessApplicationRepositoryErrorInternalServerErrorException,
      serverlessApplicationRepositoryErrorNotFoundException,
    ],
  }) as const;

const putApplicationPolicyOperation = () =>
  ({
    name: "PutApplicationPolicy",
    method: "PUT",
    path: "/applications/:ApplicationId/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutApplicationPolicyRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_PutApplicationPolicyRequest.mapFields(
        FxStruct_pick(["statements"]),
      ),
    },
    input: Schemas_PutApplicationPolicyRequest,
    output: Schemas_PutApplicationPolicyResponseContent,
    errors: [
      serverlessApplicationRepositoryErrorBadRequestException,
      serverlessApplicationRepositoryErrorForbiddenException,
      serverlessApplicationRepositoryErrorInternalServerErrorException,
      serverlessApplicationRepositoryErrorNotFoundException,
      serverlessApplicationRepositoryErrorTooManyRequestsException,
    ],
  }) as const;

const unshareApplicationOperation = () =>
  ({
    name: "UnshareApplication",
    method: "POST",
    path: "/applications/:ApplicationId/unshare",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UnshareApplicationRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_UnshareApplicationRequest.mapFields(
        FxStruct_pick(["organizationId"]),
      ),
    },
    input: Schemas_UnshareApplicationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      serverlessApplicationRepositoryErrorBadRequestException,
      serverlessApplicationRepositoryErrorForbiddenException,
      serverlessApplicationRepositoryErrorInternalServerErrorException,
      serverlessApplicationRepositoryErrorNotFoundException,
      serverlessApplicationRepositoryErrorTooManyRequestsException,
    ],
  }) as const;

const updateApplicationOperation = () =>
  ({
    name: "UpdateApplication",
    method: "PATCH",
    path: "/applications/:ApplicationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateApplicationRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_UpdateApplicationRequest.mapFields(
        FxStruct_pick([
          "description",
          "readmeUrl",
          "homePageUrl",
          "readmeBody",
          "author",
          "labels",
        ]),
      ),
    },
    input: Schemas_UpdateApplicationRequest,
    output: Schemas_UpdateApplicationResponseContent,
    errors: [
      serverlessApplicationRepositoryErrorBadRequestException,
      serverlessApplicationRepositoryErrorConflictException,
      serverlessApplicationRepositoryErrorForbiddenException,
      serverlessApplicationRepositoryErrorInternalServerErrorException,
      serverlessApplicationRepositoryErrorNotFoundException,
      serverlessApplicationRepositoryErrorTooManyRequestsException,
    ],
  }) as const;

/** Creates an application, optionally including an AWS SAM file to create the first application version in the same call. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serverlessApplicationRepositoryService)(
      createApplicationOperation(),
    ),
  );

/** Creates an application version. */
export const makeCreateApplicationVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serverlessApplicationRepositoryService)(
      createApplicationVersionOperation(),
    ),
  );

/** Creates an AWS CloudFormation change set for the given application. */
export const makeCreateCloudFormationChangeSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serverlessApplicationRepositoryService)(
      createCloudFormationChangeSetOperation(),
    ),
  );

/** Creates an AWS CloudFormation template. */
export const makeCreateCloudFormationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serverlessApplicationRepositoryService)(
      createCloudFormationTemplateOperation(),
    ),
  );

/** Deletes the specified application. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serverlessApplicationRepositoryService)(
      deleteApplicationOperation(),
    ),
  );

/** Gets the specified application. */
export const makeGetApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serverlessApplicationRepositoryService)(
      getApplicationOperation(),
    ),
  );

/** Retrieves the policy for the application. */
export const makeGetApplicationPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serverlessApplicationRepositoryService)(
      getApplicationPolicyOperation(),
    ),
  );

/** Gets the specified AWS CloudFormation template. */
export const makeGetCloudFormationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serverlessApplicationRepositoryService)(
      getCloudFormationTemplateOperation(),
    ),
  );

/** Retrieves the list of applications nested in the containing application. This call returns one page. Use listApplicationDependenciesPages to read subsequent pages. */
export const makeListApplicationDependencies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serverlessApplicationRepositoryService)(
      listApplicationDependenciesOperation(),
    ),
  );

/** Lists versions for the specified application. This call returns one page. Use listApplicationVersionsPages to read subsequent pages. */
export const makeListApplicationVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serverlessApplicationRepositoryService)(
      listApplicationVersionsOperation(),
    ),
  );

/** Lists applications owned by the requester. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serverlessApplicationRepositoryService)(
      listApplicationsOperation(),
    ),
  );

/** Sets the permission policy for an application. For the list of actions supported for this operation, see Application Permissions . */
export const makePutApplicationPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serverlessApplicationRepositoryService)(
      putApplicationPolicyOperation(),
    ),
  );

/** Unshares an application from an AWS Organization. Success means AWS accepted the request. */
export const makeUnshareApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serverlessApplicationRepositoryService)(
      unshareApplicationOperation(),
    ),
  );

/** Updates the specified application. */
export const makeUpdateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serverlessApplicationRepositoryService)(
      updateApplicationOperation(),
    ),
  );

/** The makeServerlessApplicationRepositoryClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeServerlessApplicationRepositoryClient =
  /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
    const bindOperation = aws.bindOperation(
      serverlessApplicationRepositoryService,
    );
    const bindOperationPages = aws.bindOperationPages(
      serverlessApplicationRepositoryService,
    );
    const listApplicationDependenciesOperationDefinition =
      listApplicationDependenciesOperation();
    const listApplicationVersionsOperationDefinition =
      listApplicationVersionsOperation();
    const listApplicationsOperationDefinition = listApplicationsOperation();
    return {
      /** Creates an application, optionally including an AWS SAM file to create the first application version in the same call. */
      createApplication: bindOperation(createApplicationOperation()),
      /** Creates an application version. */
      createApplicationVersion: bindOperation(
        createApplicationVersionOperation(),
      ),
      /** Creates an AWS CloudFormation change set for the given application. */
      createCloudFormationChangeSet: bindOperation(
        createCloudFormationChangeSetOperation(),
      ),
      /** Creates an AWS CloudFormation template. */
      createCloudFormationTemplate: bindOperation(
        createCloudFormationTemplateOperation(),
      ),
      /** Deletes the specified application. Success means AWS accepted the request. */
      deleteApplication: bindOperation(deleteApplicationOperation()),
      /** Gets the specified application. */
      getApplication: bindOperation(getApplicationOperation()),
      /** Retrieves the policy for the application. */
      getApplicationPolicy: bindOperation(getApplicationPolicyOperation()),
      /** Gets the specified AWS CloudFormation template. */
      getCloudFormationTemplate: bindOperation(
        getCloudFormationTemplateOperation(),
      ),
      /** Retrieves the list of applications nested in the containing application. This call returns one page. Use listApplicationDependenciesPages to read subsequent pages. */
      listApplicationDependencies: bindOperation(
        listApplicationDependenciesOperationDefinition,
      ),
      /** Lists versions for the specified application. This call returns one page. Use listApplicationVersionsPages to read subsequent pages. */
      listApplicationVersions: bindOperation(
        listApplicationVersionsOperationDefinition,
      ),
      /** Lists applications owned by the requester. This call returns one page. Use listApplicationsPages to read subsequent pages. */
      listApplications: bindOperation(listApplicationsOperationDefinition),
      /** Sets the permission policy for an application. For the list of actions supported for this operation, see Application Permissions . */
      putApplicationPolicy: bindOperation(putApplicationPolicyOperation()),
      /** Unshares an application from an AWS Organization. Success means AWS accepted the request. */
      unshareApplication: bindOperation(unshareApplicationOperation()),
      /** Updates the specified application. */
      updateApplication: bindOperation(updateApplicationOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationDependenciesPages: bindOperationPages(
        listApplicationDependenciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationVersionsPages: bindOperationPages(
        listApplicationVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationsPages: bindOperationPages(
        listApplicationsOperationDefinition,
      ),
    };
  });

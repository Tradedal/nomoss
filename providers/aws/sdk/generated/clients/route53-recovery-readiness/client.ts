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
  CreateCellRequest as Schemas_CreateCellRequest,
  CreateCellResponseContent as Schemas_CreateCellResponseContent,
  CreateCrossAccountAuthorizationRequest as Schemas_CreateCrossAccountAuthorizationRequest,
  CreateCrossAccountAuthorizationResponseContent as Schemas_CreateCrossAccountAuthorizationResponseContent,
  CreateReadinessCheckRequest as Schemas_CreateReadinessCheckRequest,
  CreateReadinessCheckResponseContent as Schemas_CreateReadinessCheckResponseContent,
  CreateRecoveryGroupRequest as Schemas_CreateRecoveryGroupRequest,
  CreateRecoveryGroupResponseContent as Schemas_CreateRecoveryGroupResponseContent,
  CreateResourceSetRequest as Schemas_CreateResourceSetRequest,
  CreateResourceSetResponseContent as Schemas_CreateResourceSetResponseContent,
  DeleteCellRequest as Schemas_DeleteCellRequest,
  DeleteCrossAccountAuthorizationRequest as Schemas_DeleteCrossAccountAuthorizationRequest,
  DeleteReadinessCheckRequest as Schemas_DeleteReadinessCheckRequest,
  DeleteRecoveryGroupRequest as Schemas_DeleteRecoveryGroupRequest,
  DeleteResourceSetRequest as Schemas_DeleteResourceSetRequest,
  GetArchitectureRecommendationsRequest as Schemas_GetArchitectureRecommendationsRequest,
  GetArchitectureRecommendationsResponseContent as Schemas_GetArchitectureRecommendationsResponseContent,
  GetCellReadinessSummaryRequest as Schemas_GetCellReadinessSummaryRequest,
  GetCellReadinessSummaryResponseContent as Schemas_GetCellReadinessSummaryResponseContent,
  GetCellRequest as Schemas_GetCellRequest,
  GetCellResponseContent as Schemas_GetCellResponseContent,
  GetReadinessCheckRequest as Schemas_GetReadinessCheckRequest,
  GetReadinessCheckResourceStatusRequest as Schemas_GetReadinessCheckResourceStatusRequest,
  GetReadinessCheckResourceStatusResponseContent as Schemas_GetReadinessCheckResourceStatusResponseContent,
  GetReadinessCheckResponseContent as Schemas_GetReadinessCheckResponseContent,
  GetReadinessCheckStatusRequest as Schemas_GetReadinessCheckStatusRequest,
  GetReadinessCheckStatusResponseContent as Schemas_GetReadinessCheckStatusResponseContent,
  GetRecoveryGroupReadinessSummaryRequest as Schemas_GetRecoveryGroupReadinessSummaryRequest,
  GetRecoveryGroupReadinessSummaryResponseContent as Schemas_GetRecoveryGroupReadinessSummaryResponseContent,
  GetRecoveryGroupRequest as Schemas_GetRecoveryGroupRequest,
  GetRecoveryGroupResponseContent as Schemas_GetRecoveryGroupResponseContent,
  GetResourceSetRequest as Schemas_GetResourceSetRequest,
  GetResourceSetResponseContent as Schemas_GetResourceSetResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListCellsRequest as Schemas_ListCellsRequest,
  ListCellsResponseContent as Schemas_ListCellsResponseContent,
  ListCrossAccountAuthorizationsRequest as Schemas_ListCrossAccountAuthorizationsRequest,
  ListCrossAccountAuthorizationsResponseContent as Schemas_ListCrossAccountAuthorizationsResponseContent,
  ListReadinessChecksRequest as Schemas_ListReadinessChecksRequest,
  ListReadinessChecksResponseContent as Schemas_ListReadinessChecksResponseContent,
  ListRecoveryGroupsRequest as Schemas_ListRecoveryGroupsRequest,
  ListRecoveryGroupsResponseContent as Schemas_ListRecoveryGroupsResponseContent,
  ListResourceSetsRequest as Schemas_ListResourceSetsRequest,
  ListResourceSetsResponseContent as Schemas_ListResourceSetsResponseContent,
  ListRulesRequest as Schemas_ListRulesRequest,
  ListRulesResponseContent as Schemas_ListRulesResponseContent,
  ListTagsForResourcesRequest as Schemas_ListTagsForResourcesRequest,
  ListTagsForResourcesResponseContent as Schemas_ListTagsForResourcesResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateCellRequest as Schemas_UpdateCellRequest,
  UpdateCellResponseContent as Schemas_UpdateCellResponseContent,
  UpdateReadinessCheckRequest as Schemas_UpdateReadinessCheckRequest,
  UpdateReadinessCheckResponseContent as Schemas_UpdateReadinessCheckResponseContent,
  UpdateRecoveryGroupRequest as Schemas_UpdateRecoveryGroupRequest,
  UpdateRecoveryGroupResponseContent as Schemas_UpdateRecoveryGroupResponseContent,
  UpdateResourceSetRequest as Schemas_UpdateResourceSetRequest,
  UpdateResourceSetResponseContent as Schemas_UpdateResourceSetResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const route53RecoveryReadinessService: AwsServiceDefinition = {
  service: "com.amazonaws.route53recoveryreadiness#Route53RecoveryReadiness",
  version: "2019-12-02",
  protocol: "restJson1",
  signingName: "route53-recovery-readiness",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53-recovery-readiness.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53-recovery-readiness.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53-recovery-readiness.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53-recovery-readiness.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53-recovery-readiness.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53-recovery-readiness.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53-recovery-readiness-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53-recovery-readiness-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53-recovery-readiness-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53-recovery-readiness-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53-recovery-readiness-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53-recovery-readiness-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53-recovery-readiness.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53-recovery-readiness.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53-recovery-readiness.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53-recovery-readiness.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53-recovery-readiness.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53-recovery-readiness.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53-recovery-readiness-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53-recovery-readiness-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53-recovery-readiness-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53-recovery-readiness-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53-recovery-readiness-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53-recovery-readiness-fips.{region}.api.amazonwebservices.eu",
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

const route53RecoveryReadinessErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const route53RecoveryReadinessErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const route53RecoveryReadinessErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const route53RecoveryReadinessErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const route53RecoveryReadinessErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const route53RecoveryReadinessErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createCellOperation = () =>
  ({
    name: "CreateCell",
    method: "POST",
    path: "/cells",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateCellRequest.mapFields(
        FxStruct_pick(["cellName", "cells", "tags"]),
      ),
    },
    input: Schemas_CreateCellRequest,
    output: Schemas_CreateCellResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorConflictException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const createCrossAccountAuthorizationOperation = () =>
  ({
    name: "CreateCrossAccountAuthorization",
    method: "POST",
    path: "/crossaccountauthorizations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateCrossAccountAuthorizationRequest.mapFields(
        FxStruct_pick(["crossAccountAuthorization"]),
      ),
    },
    input: Schemas_CreateCrossAccountAuthorizationRequest,
    output: Schemas_CreateCrossAccountAuthorizationResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorConflictException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const createReadinessCheckOperation = () =>
  ({
    name: "CreateReadinessCheck",
    method: "POST",
    path: "/readinesschecks",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateReadinessCheckRequest.mapFields(
        FxStruct_pick(["readinessCheckName", "resourceSetName", "tags"]),
      ),
    },
    input: Schemas_CreateReadinessCheckRequest,
    output: Schemas_CreateReadinessCheckResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorConflictException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const createRecoveryGroupOperation = () =>
  ({
    name: "CreateRecoveryGroup",
    method: "POST",
    path: "/recoverygroups",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateRecoveryGroupRequest.mapFields(
        FxStruct_pick(["recoveryGroupName", "cells", "tags"]),
      ),
    },
    input: Schemas_CreateRecoveryGroupRequest,
    output: Schemas_CreateRecoveryGroupResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorConflictException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const createResourceSetOperation = () =>
  ({
    name: "CreateResourceSet",
    method: "POST",
    path: "/resourcesets",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateResourceSetRequest.mapFields(
        FxStruct_pick([
          "resourceSetType",
          "resourceSetName",
          "resources",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateResourceSetRequest,
    output: Schemas_CreateResourceSetResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorConflictException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const deleteCellOperation = () =>
  ({
    name: "DeleteCell",
    method: "DELETE",
    path: "/cells/:CellName",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteCellRequest.mapFields(FxStruct_pick(["CellName"])),
    },
    input: Schemas_DeleteCellRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const deleteCrossAccountAuthorizationOperation = () =>
  ({
    name: "DeleteCrossAccountAuthorization",
    method: "DELETE",
    path: "/crossaccountauthorizations/:CrossAccountAuthorization",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCrossAccountAuthorizationRequest.mapFields(
        FxStruct_pick(["CrossAccountAuthorization"]),
      ),
    },
    input: Schemas_DeleteCrossAccountAuthorizationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const deleteReadinessCheckOperation = () =>
  ({
    name: "DeleteReadinessCheck",
    method: "DELETE",
    path: "/readinesschecks/:ReadinessCheckName",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteReadinessCheckRequest.mapFields(
        FxStruct_pick(["ReadinessCheckName"]),
      ),
    },
    input: Schemas_DeleteReadinessCheckRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const deleteRecoveryGroupOperation = () =>
  ({
    name: "DeleteRecoveryGroup",
    method: "DELETE",
    path: "/recoverygroups/:RecoveryGroupName",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteRecoveryGroupRequest.mapFields(
        FxStruct_pick(["RecoveryGroupName"]),
      ),
    },
    input: Schemas_DeleteRecoveryGroupRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const deleteResourceSetOperation = () =>
  ({
    name: "DeleteResourceSet",
    method: "DELETE",
    path: "/resourcesets/:ResourceSetName",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteResourceSetRequest.mapFields(
        FxStruct_pick(["ResourceSetName"]),
      ),
    },
    input: Schemas_DeleteResourceSetRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const getArchitectureRecommendationsOperation = () =>
  ({
    name: "GetArchitectureRecommendations",
    method: "GET",
    path: "/recoverygroups/:RecoveryGroupName/architectureRecommendations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetArchitectureRecommendationsRequest.mapFields(
        FxStruct_pick(["RecoveryGroupName"]),
      ),
      query: Schemas_GetArchitectureRecommendationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_GetArchitectureRecommendationsRequest,
    output: Schemas_GetArchitectureRecommendationsResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const getCellOperation = () =>
  ({
    name: "GetCell",
    method: "GET",
    path: "/cells/:CellName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCellRequest.mapFields(FxStruct_pick(["CellName"])),
    },
    input: Schemas_GetCellRequest,
    output: Schemas_GetCellResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const getCellReadinessSummaryOperation = () =>
  ({
    name: "GetCellReadinessSummary",
    method: "GET",
    path: "/cellreadiness/:CellName",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCellReadinessSummaryRequest.mapFields(
        FxStruct_pick(["CellName"]),
      ),
      query: Schemas_GetCellReadinessSummaryRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_GetCellReadinessSummaryRequest,
    output: Schemas_GetCellReadinessSummaryResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const getReadinessCheckOperation = () =>
  ({
    name: "GetReadinessCheck",
    method: "GET",
    path: "/readinesschecks/:ReadinessCheckName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetReadinessCheckRequest.mapFields(
        FxStruct_pick(["ReadinessCheckName"]),
      ),
    },
    input: Schemas_GetReadinessCheckRequest,
    output: Schemas_GetReadinessCheckResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const getReadinessCheckResourceStatusOperation = () =>
  ({
    name: "GetReadinessCheckResourceStatus",
    method: "GET",
    path: "/readinesschecks/:ReadinessCheckName/resource/:ResourceIdentifier/status",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetReadinessCheckResourceStatusRequest.mapFields(
        FxStruct_pick(["ResourceIdentifier", "ReadinessCheckName"]),
      ),
      query: Schemas_GetReadinessCheckResourceStatusRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_GetReadinessCheckResourceStatusRequest,
    output: Schemas_GetReadinessCheckResourceStatusResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const getReadinessCheckStatusOperation = () =>
  ({
    name: "GetReadinessCheckStatus",
    method: "GET",
    path: "/readinesschecks/:ReadinessCheckName/status",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetReadinessCheckStatusRequest.mapFields(
        FxStruct_pick(["ReadinessCheckName"]),
      ),
      query: Schemas_GetReadinessCheckStatusRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_GetReadinessCheckStatusRequest,
    output: Schemas_GetReadinessCheckStatusResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const getRecoveryGroupOperation = () =>
  ({
    name: "GetRecoveryGroup",
    method: "GET",
    path: "/recoverygroups/:RecoveryGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRecoveryGroupRequest.mapFields(
        FxStruct_pick(["RecoveryGroupName"]),
      ),
    },
    input: Schemas_GetRecoveryGroupRequest,
    output: Schemas_GetRecoveryGroupResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const getRecoveryGroupReadinessSummaryOperation = () =>
  ({
    name: "GetRecoveryGroupReadinessSummary",
    method: "GET",
    path: "/recoverygroupreadiness/:RecoveryGroupName",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRecoveryGroupReadinessSummaryRequest.mapFields(
        FxStruct_pick(["RecoveryGroupName"]),
      ),
      query: Schemas_GetRecoveryGroupReadinessSummaryRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_GetRecoveryGroupReadinessSummaryRequest,
    output: Schemas_GetRecoveryGroupReadinessSummaryResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const getResourceSetOperation = () =>
  ({
    name: "GetResourceSet",
    method: "GET",
    path: "/resourcesets/:ResourceSetName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourceSetRequest.mapFields(
        FxStruct_pick(["ResourceSetName"]),
      ),
    },
    input: Schemas_GetResourceSetRequest,
    output: Schemas_GetResourceSetResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const listCellsOperation = () =>
  ({
    name: "ListCells",
    method: "GET",
    path: "/cells",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCellsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListCellsRequest,
    output: Schemas_ListCellsResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const listCrossAccountAuthorizationsOperation = () =>
  ({
    name: "ListCrossAccountAuthorizations",
    method: "GET",
    path: "/crossaccountauthorizations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCrossAccountAuthorizationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListCrossAccountAuthorizationsRequest,
    output: Schemas_ListCrossAccountAuthorizationsResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const listReadinessChecksOperation = () =>
  ({
    name: "ListReadinessChecks",
    method: "GET",
    path: "/readinesschecks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListReadinessChecksRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListReadinessChecksRequest,
    output: Schemas_ListReadinessChecksResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const listRecoveryGroupsOperation = () =>
  ({
    name: "ListRecoveryGroups",
    method: "GET",
    path: "/recoverygroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRecoveryGroupsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListRecoveryGroupsRequest,
    output: Schemas_ListRecoveryGroupsResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const listResourceSetsOperation = () =>
  ({
    name: "ListResourceSets",
    method: "GET",
    path: "/resourcesets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListResourceSetsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListResourceSetsRequest,
    output: Schemas_ListResourceSetsResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const listRulesOperation = () =>
  ({
    name: "ListRules",
    method: "GET",
    path: "/rules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRulesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "ResourceType"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ResourceType: "resourceType",
        }),
      ),
    },
    input: Schemas_ListRulesRequest,
    output: Schemas_ListRulesResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const listTagsForResourcesOperation = () =>
  ({
    name: "ListTagsForResources",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourcesRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourcesRequest,
    output: Schemas_ListTagsForResourcesResponseContent,
    errors: [
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorValidationException,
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
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const updateCellOperation = () =>
  ({
    name: "UpdateCell",
    method: "PUT",
    path: "/cells/:CellName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCellRequest.mapFields(FxStruct_pick(["CellName"])),
      payload: Schemas_UpdateCellRequest.mapFields(FxStruct_pick(["cells"])),
    },
    input: Schemas_UpdateCellRequest,
    output: Schemas_UpdateCellResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const updateReadinessCheckOperation = () =>
  ({
    name: "UpdateReadinessCheck",
    method: "PUT",
    path: "/readinesschecks/:ReadinessCheckName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateReadinessCheckRequest.mapFields(
        FxStruct_pick(["ReadinessCheckName"]),
      ),
      payload: Schemas_UpdateReadinessCheckRequest.mapFields(
        FxStruct_pick(["resourceSetName"]),
      ),
    },
    input: Schemas_UpdateReadinessCheckRequest,
    output: Schemas_UpdateReadinessCheckResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const updateRecoveryGroupOperation = () =>
  ({
    name: "UpdateRecoveryGroup",
    method: "PUT",
    path: "/recoverygroups/:RecoveryGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRecoveryGroupRequest.mapFields(
        FxStruct_pick(["RecoveryGroupName"]),
      ),
      payload: Schemas_UpdateRecoveryGroupRequest.mapFields(
        FxStruct_pick(["cells"]),
      ),
    },
    input: Schemas_UpdateRecoveryGroupRequest,
    output: Schemas_UpdateRecoveryGroupResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

const updateResourceSetOperation = () =>
  ({
    name: "UpdateResourceSet",
    method: "PUT",
    path: "/resourcesets/:ResourceSetName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateResourceSetRequest.mapFields(
        FxStruct_pick(["ResourceSetName"]),
      ),
      payload: Schemas_UpdateResourceSetRequest.mapFields(
        FxStruct_pick(["resourceSetType", "resources"]),
      ),
    },
    input: Schemas_UpdateResourceSetRequest,
    output: Schemas_UpdateResourceSetResponseContent,
    errors: [
      route53RecoveryReadinessErrorAccessDeniedException,
      route53RecoveryReadinessErrorInternalServerException,
      route53RecoveryReadinessErrorResourceNotFoundException,
      route53RecoveryReadinessErrorThrottlingException,
      route53RecoveryReadinessErrorValidationException,
    ],
  }) as const;

/** Creates a cell in an account. */
export const makeCreateCell = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(createCellOperation()),
  );

/** Creates a cross-account readiness authorization. This lets you authorize another account to work with Route 53 Application Recovery Controller, for example, to check the readiness status of resources in a separate account. */
export const makeCreateCrossAccountAuthorization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      createCrossAccountAuthorizationOperation(),
    ),
  );

/** Creates a readiness check in an account. A readiness check monitors a resource set in your application, such as a set of Amazon Aurora instances, that Application Recovery Controller is auditing recovery readiness for. The audits run once every minute on every resource that's associated with a readiness check. */
export const makeCreateReadinessCheck = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      createReadinessCheckOperation(),
    ),
  );

/** Creates a recovery group in an account. A recovery group corresponds to an application and includes a list of the cells that make up the application. */
export const makeCreateRecoveryGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      createRecoveryGroupOperation(),
    ),
  );

/** Creates a resource set. A resource set is a set of resources of one type that span multiple cells. You can associate a resource set with a readiness check to monitor the resources for failover readiness. */
export const makeCreateResourceSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      createResourceSetOperation(),
    ),
  );

/** Delete a cell. When successful, the response code is 204, with no response body. Success means AWS accepted the request. */
export const makeDeleteCell = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(deleteCellOperation()),
  );

/** Deletes cross account readiness authorization. Success means AWS accepted the request. */
export const makeDeleteCrossAccountAuthorization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      deleteCrossAccountAuthorizationOperation(),
    ),
  );

/** Deletes a readiness check. Success means AWS accepted the request. */
export const makeDeleteReadinessCheck = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      deleteReadinessCheckOperation(),
    ),
  );

/** Deletes a recovery group. Success means AWS accepted the request. */
export const makeDeleteRecoveryGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      deleteRecoveryGroupOperation(),
    ),
  );

/** Deletes a resource set. Success means AWS accepted the request. */
export const makeDeleteResourceSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      deleteResourceSetOperation(),
    ),
  );

/** Gets recommendations about architecture designs for improving resiliency for an application, based on a recovery group. */
export const makeGetArchitectureRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      getArchitectureRecommendationsOperation(),
    ),
  );

/** Gets information about a cell including cell name, cell Amazon Resource Name (ARN), ARNs of nested cells for this cell, and a list of those cell ARNs with their associated recovery group ARNs. */
export const makeGetCell = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(getCellOperation()),
  );

/** Gets readiness for a cell. Aggregates the readiness of all the resources that are associated with the cell into a single value. This call returns one page. Use getCellReadinessSummaryPages to read subsequent pages. */
export const makeGetCellReadinessSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      getCellReadinessSummaryOperation(),
    ),
  );

/** Gets details about a readiness check. */
export const makeGetReadinessCheck = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      getReadinessCheckOperation(),
    ),
  );

/** Gets individual readiness status for a readiness check. To see the overall readiness status for a recovery group, that considers the readiness status for all the readiness checks in the recovery group, use GetRecoveryGroupReadinessSummary. This call returns one page. Use getReadinessCheckResourceStatusPages to read subsequent pages. */
export const makeGetReadinessCheckResourceStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      getReadinessCheckResourceStatusOperation(),
    ),
  );

/** Gets the readiness status for an individual readiness check. To see the overall readiness status for a recovery group, that considers the readiness status for all the readiness checks in a recovery group, use GetRecoveryGroupReadinessSummary. This call returns one page. Use getReadinessCheckStatusPages to read subsequent pages. */
export const makeGetReadinessCheckStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      getReadinessCheckStatusOperation(),
    ),
  );

/** Gets details about a recovery group, including a list of the cells that are included in it. */
export const makeGetRecoveryGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      getRecoveryGroupOperation(),
    ),
  );

/** Displays a summary of information about a recovery group's readiness status. Includes the readiness checks for resources in the recovery group and the readiness status of each one. This call returns one page. Use getRecoveryGroupReadinessSummaryPages to read subsequent pages. */
export const makeGetRecoveryGroupReadinessSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      getRecoveryGroupReadinessSummaryOperation(),
    ),
  );

/** Displays the details about a resource set, including a list of the resources in the set. */
export const makeGetResourceSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      getResourceSetOperation(),
    ),
  );

/** Lists the cells for an account. This call returns one page. Use listCellsPages to read subsequent pages. */
export const makeListCells = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(listCellsOperation()),
  );

/** Lists the cross-account readiness authorizations that are in place for an account. This call returns one page. Use listCrossAccountAuthorizationsPages to read subsequent pages. */
export const makeListCrossAccountAuthorizations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      listCrossAccountAuthorizationsOperation(),
    ),
  );

/** Lists the readiness checks for an account. This call returns one page. Use listReadinessChecksPages to read subsequent pages. */
export const makeListReadinessChecks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      listReadinessChecksOperation(),
    ),
  );

/** Lists the recovery groups in an account. This call returns one page. Use listRecoveryGroupsPages to read subsequent pages. */
export const makeListRecoveryGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      listRecoveryGroupsOperation(),
    ),
  );

/** Lists the resource sets in an account. This call returns one page. Use listResourceSetsPages to read subsequent pages. */
export const makeListResourceSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      listResourceSetsOperation(),
    ),
  );

/** Lists all readiness rules, or lists the readiness rules for a specific resource type. This call returns one page. Use listRulesPages to read subsequent pages. */
export const makeListRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(listRulesOperation()),
  );

/** Lists the tags for a resource. */
export const makeListTagsForResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      listTagsForResourcesOperation(),
    ),
  );

/** Adds a tag to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(tagResourceOperation()),
  );

/** Removes a tag from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      untagResourceOperation(),
    ),
  );

/** Updates a cell to replace the list of nested cells with a new list of nested cells. */
export const makeUpdateCell = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(updateCellOperation()),
  );

/** Updates a readiness check. */
export const makeUpdateReadinessCheck = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      updateReadinessCheckOperation(),
    ),
  );

/** Updates a recovery group. */
export const makeUpdateRecoveryGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      updateRecoveryGroupOperation(),
    ),
  );

/** Updates a resource set. */
export const makeUpdateResourceSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53RecoveryReadinessService)(
      updateResourceSetOperation(),
    ),
  );

/** The makeRoute53RecoveryReadinessClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRoute53RecoveryReadinessClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(route53RecoveryReadinessService);
    const bindOperationPages = aws.bindOperationPages(
      route53RecoveryReadinessService,
    );
    const getCellReadinessSummaryOperationDefinition =
      getCellReadinessSummaryOperation();
    const getReadinessCheckResourceStatusOperationDefinition =
      getReadinessCheckResourceStatusOperation();
    const getReadinessCheckStatusOperationDefinition =
      getReadinessCheckStatusOperation();
    const getRecoveryGroupReadinessSummaryOperationDefinition =
      getRecoveryGroupReadinessSummaryOperation();
    const listCellsOperationDefinition = listCellsOperation();
    const listCrossAccountAuthorizationsOperationDefinition =
      listCrossAccountAuthorizationsOperation();
    const listReadinessChecksOperationDefinition =
      listReadinessChecksOperation();
    const listRecoveryGroupsOperationDefinition = listRecoveryGroupsOperation();
    const listResourceSetsOperationDefinition = listResourceSetsOperation();
    const listRulesOperationDefinition = listRulesOperation();
    return {
      /** Creates a cell in an account. */
      createCell: bindOperation(createCellOperation()),
      /** Creates a cross-account readiness authorization. This lets you authorize another account to work with Route 53 Application Recovery Controller, for example, to check the readiness status of resources in a separate account. */
      createCrossAccountAuthorization: bindOperation(
        createCrossAccountAuthorizationOperation(),
      ),
      /** Creates a readiness check in an account. A readiness check monitors a resource set in your application, such as a set of Amazon Aurora instances, that Application Recovery Controller is auditing recovery readiness for. The audits run once every minute on every resource that's associated with a readiness check. */
      createReadinessCheck: bindOperation(createReadinessCheckOperation()),
      /** Creates a recovery group in an account. A recovery group corresponds to an application and includes a list of the cells that make up the application. */
      createRecoveryGroup: bindOperation(createRecoveryGroupOperation()),
      /** Creates a resource set. A resource set is a set of resources of one type that span multiple cells. You can associate a resource set with a readiness check to monitor the resources for failover readiness. */
      createResourceSet: bindOperation(createResourceSetOperation()),
      /** Delete a cell. When successful, the response code is 204, with no response body. Success means AWS accepted the request. */
      deleteCell: bindOperation(deleteCellOperation()),
      /** Deletes cross account readiness authorization. Success means AWS accepted the request. */
      deleteCrossAccountAuthorization: bindOperation(
        deleteCrossAccountAuthorizationOperation(),
      ),
      /** Deletes a readiness check. Success means AWS accepted the request. */
      deleteReadinessCheck: bindOperation(deleteReadinessCheckOperation()),
      /** Deletes a recovery group. Success means AWS accepted the request. */
      deleteRecoveryGroup: bindOperation(deleteRecoveryGroupOperation()),
      /** Deletes a resource set. Success means AWS accepted the request. */
      deleteResourceSet: bindOperation(deleteResourceSetOperation()),
      /** Gets recommendations about architecture designs for improving resiliency for an application, based on a recovery group. */
      getArchitectureRecommendations: bindOperation(
        getArchitectureRecommendationsOperation(),
      ),
      /** Gets information about a cell including cell name, cell Amazon Resource Name (ARN), ARNs of nested cells for this cell, and a list of those cell ARNs with their associated recovery group ARNs. */
      getCell: bindOperation(getCellOperation()),
      /** Gets readiness for a cell. Aggregates the readiness of all the resources that are associated with the cell into a single value. This call returns one page. Use getCellReadinessSummaryPages to read subsequent pages. */
      getCellReadinessSummary: bindOperation(
        getCellReadinessSummaryOperationDefinition,
      ),
      /** Gets details about a readiness check. */
      getReadinessCheck: bindOperation(getReadinessCheckOperation()),
      /** Gets individual readiness status for a readiness check. To see the overall readiness status for a recovery group, that considers the readiness status for all the readiness checks in the recovery group, use GetRecoveryGroupReadinessSummary. This call returns one page. Use getReadinessCheckResourceStatusPages to read subsequent pages. */
      getReadinessCheckResourceStatus: bindOperation(
        getReadinessCheckResourceStatusOperationDefinition,
      ),
      /** Gets the readiness status for an individual readiness check. To see the overall readiness status for a recovery group, that considers the readiness status for all the readiness checks in a recovery group, use GetRecoveryGroupReadinessSummary. This call returns one page. Use getReadinessCheckStatusPages to read subsequent pages. */
      getReadinessCheckStatus: bindOperation(
        getReadinessCheckStatusOperationDefinition,
      ),
      /** Gets details about a recovery group, including a list of the cells that are included in it. */
      getRecoveryGroup: bindOperation(getRecoveryGroupOperation()),
      /** Displays a summary of information about a recovery group's readiness status. Includes the readiness checks for resources in the recovery group and the readiness status of each one. This call returns one page. Use getRecoveryGroupReadinessSummaryPages to read subsequent pages. */
      getRecoveryGroupReadinessSummary: bindOperation(
        getRecoveryGroupReadinessSummaryOperationDefinition,
      ),
      /** Displays the details about a resource set, including a list of the resources in the set. */
      getResourceSet: bindOperation(getResourceSetOperation()),
      /** Lists the cells for an account. This call returns one page. Use listCellsPages to read subsequent pages. */
      listCells: bindOperation(listCellsOperationDefinition),
      /** Lists the cross-account readiness authorizations that are in place for an account. This call returns one page. Use listCrossAccountAuthorizationsPages to read subsequent pages. */
      listCrossAccountAuthorizations: bindOperation(
        listCrossAccountAuthorizationsOperationDefinition,
      ),
      /** Lists the readiness checks for an account. This call returns one page. Use listReadinessChecksPages to read subsequent pages. */
      listReadinessChecks: bindOperation(
        listReadinessChecksOperationDefinition,
      ),
      /** Lists the recovery groups in an account. This call returns one page. Use listRecoveryGroupsPages to read subsequent pages. */
      listRecoveryGroups: bindOperation(listRecoveryGroupsOperationDefinition),
      /** Lists the resource sets in an account. This call returns one page. Use listResourceSetsPages to read subsequent pages. */
      listResourceSets: bindOperation(listResourceSetsOperationDefinition),
      /** Lists all readiness rules, or lists the readiness rules for a specific resource type. This call returns one page. Use listRulesPages to read subsequent pages. */
      listRules: bindOperation(listRulesOperationDefinition),
      /** Lists the tags for a resource. */
      listTagsForResources: bindOperation(listTagsForResourcesOperation()),
      /** Adds a tag to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a cell to replace the list of nested cells with a new list of nested cells. */
      updateCell: bindOperation(updateCellOperation()),
      /** Updates a readiness check. */
      updateReadinessCheck: bindOperation(updateReadinessCheckOperation()),
      /** Updates a recovery group. */
      updateRecoveryGroup: bindOperation(updateRecoveryGroupOperation()),
      /** Updates a resource set. */
      updateResourceSet: bindOperation(updateResourceSetOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getCellReadinessSummaryPages: bindOperationPages(
        getCellReadinessSummaryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getReadinessCheckResourceStatusPages: bindOperationPages(
        getReadinessCheckResourceStatusOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getReadinessCheckStatusPages: bindOperationPages(
        getReadinessCheckStatusOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getRecoveryGroupReadinessSummaryPages: bindOperationPages(
        getRecoveryGroupReadinessSummaryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCellsPages: bindOperationPages(listCellsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCrossAccountAuthorizationsPages: bindOperationPages(
        listCrossAccountAuthorizationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReadinessChecksPages: bindOperationPages(
        listReadinessChecksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecoveryGroupsPages: bindOperationPages(
        listRecoveryGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceSetsPages: bindOperationPages(
        listResourceSetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRulesPages: bindOperationPages(listRulesOperationDefinition),
    };
  },
);

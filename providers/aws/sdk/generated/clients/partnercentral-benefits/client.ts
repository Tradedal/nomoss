import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AmendBenefitApplicationInput as Schemas_AmendBenefitApplicationInput,
  AssociateBenefitApplicationResourceInput as Schemas_AssociateBenefitApplicationResourceInput,
  AssociateBenefitApplicationResourceOutput as Schemas_AssociateBenefitApplicationResourceOutput,
  CancelBenefitApplicationInput as Schemas_CancelBenefitApplicationInput,
  ConflictException as Schemas_ConflictException,
  CreateBenefitApplicationInput as Schemas_CreateBenefitApplicationInput,
  CreateBenefitApplicationOutput as Schemas_CreateBenefitApplicationOutput,
  DisassociateBenefitApplicationResourceInput as Schemas_DisassociateBenefitApplicationResourceInput,
  DisassociateBenefitApplicationResourceOutput as Schemas_DisassociateBenefitApplicationResourceOutput,
  GetBenefitAllocationInput as Schemas_GetBenefitAllocationInput,
  GetBenefitAllocationOutput as Schemas_GetBenefitAllocationOutput,
  GetBenefitApplicationInput as Schemas_GetBenefitApplicationInput,
  GetBenefitApplicationOutput as Schemas_GetBenefitApplicationOutput,
  GetBenefitInput as Schemas_GetBenefitInput,
  GetBenefitOutput as Schemas_GetBenefitOutput,
  InternalServerException as Schemas_InternalServerException,
  ListBenefitAllocationsInput as Schemas_ListBenefitAllocationsInput,
  ListBenefitAllocationsOutput as Schemas_ListBenefitAllocationsOutput,
  ListBenefitApplicationsInput as Schemas_ListBenefitApplicationsInput,
  ListBenefitApplicationsOutput as Schemas_ListBenefitApplicationsOutput,
  ListBenefitsInput as Schemas_ListBenefitsInput,
  ListBenefitsOutput as Schemas_ListBenefitsOutput,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  RecallBenefitApplicationInput as Schemas_RecallBenefitApplicationInput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  SubmitBenefitApplicationInput as Schemas_SubmitBenefitApplicationInput,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateBenefitApplicationInput as Schemas_UpdateBenefitApplicationInput,
  UpdateBenefitApplicationOutput as Schemas_UpdateBenefitApplicationOutput,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const partnerCentralBenefitsService: AwsServiceDefinition = {
  service: "com.amazonaws.partnercentralbenefits#PartnerCentralBenefitsService",
  version: "2018-05-10",
  protocol: "awsJson1_0",
  signingName: "partnercentral-benefits",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://partnercentral-benefits.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://partnercentral-benefits.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://partnercentral-benefits.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://partnercentral-benefits.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://partnercentral-benefits.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://partnercentral-benefits.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://partnercentral-benefits-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://partnercentral-benefits-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://partnercentral-benefits-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://partnercentral-benefits-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://partnercentral-benefits-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://partnercentral-benefits-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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

const partnerCentralBenefitsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const partnerCentralBenefitsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const partnerCentralBenefitsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const partnerCentralBenefitsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const partnerCentralBenefitsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const partnerCentralBenefitsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const partnerCentralBenefitsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: {},
  schema: Schemas_ServiceQuotaExceededException,
};

const amendBenefitApplicationOperation = () =>
  ({
    name: "AmendBenefitApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralBenefitsService.AmendBenefitApplication",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AmendBenefitApplicationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AmendBenefitApplicationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralBenefitsErrorValidationException,
      partnerCentralBenefitsErrorAccessDeniedException,
      partnerCentralBenefitsErrorResourceNotFoundException,
      partnerCentralBenefitsErrorConflictException,
      partnerCentralBenefitsErrorThrottlingException,
      partnerCentralBenefitsErrorInternalServerException,
    ],
  }) as const;

const associateBenefitApplicationResourceOperation = () =>
  ({
    name: "AssociateBenefitApplicationResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PartnerCentralBenefitsService.AssociateBenefitApplicationResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AssociateBenefitApplicationResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateBenefitApplicationResourceInput,
    output: Schemas_AssociateBenefitApplicationResourceOutput,
    errors: [
      partnerCentralBenefitsErrorValidationException,
      partnerCentralBenefitsErrorAccessDeniedException,
      partnerCentralBenefitsErrorResourceNotFoundException,
      partnerCentralBenefitsErrorConflictException,
      partnerCentralBenefitsErrorThrottlingException,
      partnerCentralBenefitsErrorInternalServerException,
    ],
  }) as const;

const cancelBenefitApplicationOperation = () =>
  ({
    name: "CancelBenefitApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralBenefitsService.CancelBenefitApplication",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CancelBenefitApplicationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CancelBenefitApplicationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralBenefitsErrorValidationException,
      partnerCentralBenefitsErrorAccessDeniedException,
      partnerCentralBenefitsErrorResourceNotFoundException,
      partnerCentralBenefitsErrorConflictException,
      partnerCentralBenefitsErrorThrottlingException,
      partnerCentralBenefitsErrorInternalServerException,
    ],
  }) as const;

const createBenefitApplicationOperation = () =>
  ({
    name: "CreateBenefitApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralBenefitsService.CreateBenefitApplication",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateBenefitApplicationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateBenefitApplicationInput,
    output: Schemas_CreateBenefitApplicationOutput,
    errors: [
      partnerCentralBenefitsErrorValidationException,
      partnerCentralBenefitsErrorAccessDeniedException,
      partnerCentralBenefitsErrorResourceNotFoundException,
      partnerCentralBenefitsErrorConflictException,
      partnerCentralBenefitsErrorThrottlingException,
      partnerCentralBenefitsErrorInternalServerException,
    ],
  }) as const;

const disassociateBenefitApplicationResourceOperation = () =>
  ({
    name: "DisassociateBenefitApplicationResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PartnerCentralBenefitsService.DisassociateBenefitApplicationResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DisassociateBenefitApplicationResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisassociateBenefitApplicationResourceInput,
    output: Schemas_DisassociateBenefitApplicationResourceOutput,
    errors: [
      partnerCentralBenefitsErrorValidationException,
      partnerCentralBenefitsErrorAccessDeniedException,
      partnerCentralBenefitsErrorResourceNotFoundException,
      partnerCentralBenefitsErrorConflictException,
      partnerCentralBenefitsErrorThrottlingException,
      partnerCentralBenefitsErrorInternalServerException,
    ],
  }) as const;

const getBenefitOperation = () =>
  ({
    name: "GetBenefit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralBenefitsService.GetBenefit",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetBenefitInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetBenefitInput,
    output: Schemas_GetBenefitOutput,
    errors: [
      partnerCentralBenefitsErrorValidationException,
      partnerCentralBenefitsErrorAccessDeniedException,
      partnerCentralBenefitsErrorResourceNotFoundException,
      partnerCentralBenefitsErrorThrottlingException,
      partnerCentralBenefitsErrorInternalServerException,
    ],
  }) as const;

const getBenefitAllocationOperation = () =>
  ({
    name: "GetBenefitAllocation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralBenefitsService.GetBenefitAllocation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetBenefitAllocationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetBenefitAllocationInput,
    output: Schemas_GetBenefitAllocationOutput,
    errors: [
      partnerCentralBenefitsErrorValidationException,
      partnerCentralBenefitsErrorAccessDeniedException,
      partnerCentralBenefitsErrorResourceNotFoundException,
      partnerCentralBenefitsErrorThrottlingException,
      partnerCentralBenefitsErrorInternalServerException,
    ],
  }) as const;

const getBenefitApplicationOperation = () =>
  ({
    name: "GetBenefitApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralBenefitsService.GetBenefitApplication",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetBenefitApplicationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetBenefitApplicationInput,
    output: Schemas_GetBenefitApplicationOutput,
    errors: [
      partnerCentralBenefitsErrorValidationException,
      partnerCentralBenefitsErrorAccessDeniedException,
      partnerCentralBenefitsErrorResourceNotFoundException,
      partnerCentralBenefitsErrorConflictException,
      partnerCentralBenefitsErrorThrottlingException,
      partnerCentralBenefitsErrorInternalServerException,
    ],
  }) as const;

const listBenefitAllocationsOperation = () =>
  ({
    name: "ListBenefitAllocations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralBenefitsService.ListBenefitAllocations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListBenefitAllocationsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListBenefitAllocationsInput,
    output: Schemas_ListBenefitAllocationsOutput,
    errors: [
      partnerCentralBenefitsErrorValidationException,
      partnerCentralBenefitsErrorAccessDeniedException,
      partnerCentralBenefitsErrorResourceNotFoundException,
      partnerCentralBenefitsErrorThrottlingException,
      partnerCentralBenefitsErrorInternalServerException,
    ],
  }) as const;

const listBenefitApplicationsOperation = () =>
  ({
    name: "ListBenefitApplications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralBenefitsService.ListBenefitApplications",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListBenefitApplicationsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListBenefitApplicationsInput,
    output: Schemas_ListBenefitApplicationsOutput,
    errors: [
      partnerCentralBenefitsErrorValidationException,
      partnerCentralBenefitsErrorAccessDeniedException,
      partnerCentralBenefitsErrorResourceNotFoundException,
      partnerCentralBenefitsErrorThrottlingException,
      partnerCentralBenefitsErrorInternalServerException,
    ],
  }) as const;

const listBenefitsOperation = () =>
  ({
    name: "ListBenefits",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralBenefitsService.ListBenefits",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListBenefitsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListBenefitsInput,
    output: Schemas_ListBenefitsOutput,
    errors: [
      partnerCentralBenefitsErrorValidationException,
      partnerCentralBenefitsErrorAccessDeniedException,
      partnerCentralBenefitsErrorResourceNotFoundException,
      partnerCentralBenefitsErrorThrottlingException,
      partnerCentralBenefitsErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralBenefitsService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      partnerCentralBenefitsErrorValidationException,
      partnerCentralBenefitsErrorAccessDeniedException,
      partnerCentralBenefitsErrorResourceNotFoundException,
      partnerCentralBenefitsErrorThrottlingException,
      partnerCentralBenefitsErrorInternalServerException,
    ],
  }) as const;

const recallBenefitApplicationOperation = () =>
  ({
    name: "RecallBenefitApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralBenefitsService.RecallBenefitApplication",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RecallBenefitApplicationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RecallBenefitApplicationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralBenefitsErrorValidationException,
      partnerCentralBenefitsErrorAccessDeniedException,
      partnerCentralBenefitsErrorResourceNotFoundException,
      partnerCentralBenefitsErrorConflictException,
      partnerCentralBenefitsErrorThrottlingException,
      partnerCentralBenefitsErrorInternalServerException,
    ],
  }) as const;

const submitBenefitApplicationOperation = () =>
  ({
    name: "SubmitBenefitApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralBenefitsService.SubmitBenefitApplication",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SubmitBenefitApplicationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SubmitBenefitApplicationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralBenefitsErrorValidationException,
      partnerCentralBenefitsErrorAccessDeniedException,
      partnerCentralBenefitsErrorResourceNotFoundException,
      partnerCentralBenefitsErrorConflictException,
      partnerCentralBenefitsErrorThrottlingException,
      partnerCentralBenefitsErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralBenefitsService.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralBenefitsErrorValidationException,
      partnerCentralBenefitsErrorServiceQuotaExceededException,
      partnerCentralBenefitsErrorAccessDeniedException,
      partnerCentralBenefitsErrorResourceNotFoundException,
      partnerCentralBenefitsErrorConflictException,
      partnerCentralBenefitsErrorThrottlingException,
      partnerCentralBenefitsErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralBenefitsService.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralBenefitsErrorValidationException,
      partnerCentralBenefitsErrorServiceQuotaExceededException,
      partnerCentralBenefitsErrorAccessDeniedException,
      partnerCentralBenefitsErrorResourceNotFoundException,
      partnerCentralBenefitsErrorConflictException,
      partnerCentralBenefitsErrorThrottlingException,
      partnerCentralBenefitsErrorInternalServerException,
    ],
  }) as const;

const updateBenefitApplicationOperation = () =>
  ({
    name: "UpdateBenefitApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralBenefitsService.UpdateBenefitApplication",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateBenefitApplicationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateBenefitApplicationInput,
    output: Schemas_UpdateBenefitApplicationOutput,
    errors: [
      partnerCentralBenefitsErrorValidationException,
      partnerCentralBenefitsErrorAccessDeniedException,
      partnerCentralBenefitsErrorResourceNotFoundException,
      partnerCentralBenefitsErrorConflictException,
      partnerCentralBenefitsErrorThrottlingException,
      partnerCentralBenefitsErrorInternalServerException,
    ],
  }) as const;

/** Modifies an existing benefit application by applying amendments to specific fields while maintaining revision control. Success means AWS accepted the request. */
export const makeAmendBenefitApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralBenefitsService)(
      amendBenefitApplicationOperation(),
    ),
  );

/** Links an AWS resource to an existing benefit application for tracking and management purposes. */
export const makeAssociateBenefitApplicationResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralBenefitsService)(
      associateBenefitApplicationResourceOperation(),
    ),
  );

/** Cancels a benefit application that is currently in progress, preventing further processing. Success means AWS accepted the request. */
export const makeCancelBenefitApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralBenefitsService)(
      cancelBenefitApplicationOperation(),
    ),
  );

/** Creates a new benefit application for a partner to request access to AWS benefits and programs. */
export const makeCreateBenefitApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralBenefitsService)(
      createBenefitApplicationOperation(),
    ),
  );

/** Removes the association between an AWS resource and a benefit application. */
export const makeDisassociateBenefitApplicationResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralBenefitsService)(
      disassociateBenefitApplicationResourceOperation(),
    ),
  );

/** Retrieves detailed information about a specific benefit available in the partner catalog. */
export const makeGetBenefit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralBenefitsService)(getBenefitOperation()),
  );

/** Retrieves detailed information about a specific benefit allocation that has been granted to a partner. */
export const makeGetBenefitAllocation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralBenefitsService)(
      getBenefitAllocationOperation(),
    ),
  );

/** Retrieves detailed information about a specific benefit application. */
export const makeGetBenefitApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralBenefitsService)(
      getBenefitApplicationOperation(),
    ),
  );

/** Retrieves a paginated list of benefit allocations based on specified filter criteria. This call returns one page. Use listBenefitAllocationsPages to read subsequent pages. */
export const makeListBenefitAllocations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralBenefitsService)(
      listBenefitAllocationsOperation(),
    ),
  );

/** Retrieves a paginated list of benefit applications based on specified filter criteria. This call returns one page. Use listBenefitApplicationsPages to read subsequent pages. */
export const makeListBenefitApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralBenefitsService)(
      listBenefitApplicationsOperation(),
    ),
  );

/** Retrieves a paginated list of available benefits based on specified filter criteria. This call returns one page. Use listBenefitsPages to read subsequent pages. */
export const makeListBenefits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralBenefitsService)(listBenefitsOperation()),
  );

/** Retrieves all tags associated with a specific resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralBenefitsService)(
      listTagsForResourceOperation(),
    ),
  );

/** Recalls a submitted benefit application, returning it to draft status for further modifications. Success means AWS accepted the request. */
export const makeRecallBenefitApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralBenefitsService)(
      recallBenefitApplicationOperation(),
    ),
  );

/** Submits a benefit application for review and processing by AWS. Success means AWS accepted the request. */
export const makeSubmitBenefitApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralBenefitsService)(
      submitBenefitApplicationOperation(),
    ),
  );

/** Adds or updates tags for a specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralBenefitsService)(tagResourceOperation()),
  );

/** Removes specified tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralBenefitsService)(untagResourceOperation()),
  );

/** Updates an existing benefit application with new information while maintaining revision control. */
export const makeUpdateBenefitApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralBenefitsService)(
      updateBenefitApplicationOperation(),
    ),
  );

/** The makePartnerCentralBenefitsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePartnerCentralBenefitsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(partnerCentralBenefitsService);
    const bindOperationPages = aws.bindOperationPages(
      partnerCentralBenefitsService,
    );
    const listBenefitAllocationsOperationDefinition =
      listBenefitAllocationsOperation();
    const listBenefitApplicationsOperationDefinition =
      listBenefitApplicationsOperation();
    const listBenefitsOperationDefinition = listBenefitsOperation();
    return {
      /** Modifies an existing benefit application by applying amendments to specific fields while maintaining revision control. Success means AWS accepted the request. */
      amendBenefitApplication: bindOperation(
        amendBenefitApplicationOperation(),
      ),
      /** Links an AWS resource to an existing benefit application for tracking and management purposes. */
      associateBenefitApplicationResource: bindOperation(
        associateBenefitApplicationResourceOperation(),
      ),
      /** Cancels a benefit application that is currently in progress, preventing further processing. Success means AWS accepted the request. */
      cancelBenefitApplication: bindOperation(
        cancelBenefitApplicationOperation(),
      ),
      /** Creates a new benefit application for a partner to request access to AWS benefits and programs. */
      createBenefitApplication: bindOperation(
        createBenefitApplicationOperation(),
      ),
      /** Removes the association between an AWS resource and a benefit application. */
      disassociateBenefitApplicationResource: bindOperation(
        disassociateBenefitApplicationResourceOperation(),
      ),
      /** Retrieves detailed information about a specific benefit available in the partner catalog. */
      getBenefit: bindOperation(getBenefitOperation()),
      /** Retrieves detailed information about a specific benefit allocation that has been granted to a partner. */
      getBenefitAllocation: bindOperation(getBenefitAllocationOperation()),
      /** Retrieves detailed information about a specific benefit application. */
      getBenefitApplication: bindOperation(getBenefitApplicationOperation()),
      /** Retrieves a paginated list of benefit allocations based on specified filter criteria. This call returns one page. Use listBenefitAllocationsPages to read subsequent pages. */
      listBenefitAllocations: bindOperation(
        listBenefitAllocationsOperationDefinition,
      ),
      /** Retrieves a paginated list of benefit applications based on specified filter criteria. This call returns one page. Use listBenefitApplicationsPages to read subsequent pages. */
      listBenefitApplications: bindOperation(
        listBenefitApplicationsOperationDefinition,
      ),
      /** Retrieves a paginated list of available benefits based on specified filter criteria. This call returns one page. Use listBenefitsPages to read subsequent pages. */
      listBenefits: bindOperation(listBenefitsOperationDefinition),
      /** Retrieves all tags associated with a specific resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Recalls a submitted benefit application, returning it to draft status for further modifications. Success means AWS accepted the request. */
      recallBenefitApplication: bindOperation(
        recallBenefitApplicationOperation(),
      ),
      /** Submits a benefit application for review and processing by AWS. Success means AWS accepted the request. */
      submitBenefitApplication: bindOperation(
        submitBenefitApplicationOperation(),
      ),
      /** Adds or updates tags for a specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes specified tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing benefit application with new information while maintaining revision control. */
      updateBenefitApplication: bindOperation(
        updateBenefitApplicationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBenefitAllocationsPages: bindOperationPages(
        listBenefitAllocationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBenefitApplicationsPages: bindOperationPages(
        listBenefitApplicationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBenefitsPages: bindOperationPages(listBenefitsOperationDefinition),
    };
  },
);

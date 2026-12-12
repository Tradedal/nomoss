import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  InternalServerException as Schemas_InternalServerException,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PutDeploymentParameterRequest as Schemas_PutDeploymentParameterRequest,
  PutDeploymentParameterResponseContent as Schemas_PutDeploymentParameterResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const marketplaceDeploymentService: AwsServiceDefinition = {
  service:
    "com.amazonaws.marketplacedeployment#AWSMPDeploymentParametersService",
  version: "2023-01-25",
  protocol: "restJson1",
  signingName: "aws-marketplace",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://deployment-marketplace.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://deployment-marketplace.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://deployment-marketplace.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://deployment-marketplace.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://deployment-marketplace.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://deployment-marketplace.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://deployment-marketplace-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://deployment-marketplace-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://deployment-marketplace-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://deployment-marketplace-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://deployment-marketplace-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://deployment-marketplace-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://deployment-marketplace.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://deployment-marketplace.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://deployment-marketplace.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://deployment-marketplace.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://deployment-marketplace.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://deployment-marketplace.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://deployment-marketplace-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://deployment-marketplace-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://deployment-marketplace-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://deployment-marketplace-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://deployment-marketplace-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://deployment-marketplace-fips.{region}.api.amazonwebservices.eu",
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

const marketplaceDeploymentErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const marketplaceDeploymentErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const marketplaceDeploymentErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const marketplaceDeploymentErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const marketplaceDeploymentErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const marketplaceDeploymentErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const marketplaceDeploymentErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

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
      marketplaceDeploymentErrorAccessDeniedException,
      marketplaceDeploymentErrorInternalServerException,
      marketplaceDeploymentErrorResourceNotFoundException,
      marketplaceDeploymentErrorThrottlingException,
      marketplaceDeploymentErrorValidationException,
    ],
  }) as const;

const putDeploymentParameterOperation = () =>
  ({
    name: "PutDeploymentParameter",
    method: "POST",
    path: "/catalogs/:catalog/products/:productId/deployment-parameters",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutDeploymentParameterRequest.mapFields(
        FxStruct_pick(["productId", "catalog"]),
      ),
      payload: Schemas_PutDeploymentParameterRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "agreementId",
          "deploymentParameter",
          "tags",
          "expirationDate",
        ]),
      ),
    },
    input: Schemas_PutDeploymentParameterRequest,
    output: Schemas_PutDeploymentParameterResponseContent,
    errors: [
      marketplaceDeploymentErrorAccessDeniedException,
      marketplaceDeploymentErrorConflictException,
      marketplaceDeploymentErrorInternalServerException,
      marketplaceDeploymentErrorResourceNotFoundException,
      marketplaceDeploymentErrorServiceQuotaExceededException,
      marketplaceDeploymentErrorThrottlingException,
      marketplaceDeploymentErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      marketplaceDeploymentErrorAccessDeniedException,
      marketplaceDeploymentErrorConflictException,
      marketplaceDeploymentErrorInternalServerException,
      marketplaceDeploymentErrorResourceNotFoundException,
      marketplaceDeploymentErrorThrottlingException,
      marketplaceDeploymentErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      marketplaceDeploymentErrorAccessDeniedException,
      marketplaceDeploymentErrorConflictException,
      marketplaceDeploymentErrorInternalServerException,
      marketplaceDeploymentErrorResourceNotFoundException,
      marketplaceDeploymentErrorThrottlingException,
      marketplaceDeploymentErrorValidationException,
    ],
  }) as const;

/** Lists all tags that have been added to a deployment parameter resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(marketplaceDeploymentService)(
      listTagsForResourceOperation(),
    ),
  );

/** Creates or updates a deployment parameter and is targeted by catalog and agreementId. */
export const makePutDeploymentParameter = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(marketplaceDeploymentService)(
      putDeploymentParameterOperation(),
    ),
  );

/** Tags a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(marketplaceDeploymentService)(tagResourceOperation()),
  );

/** Removes a tag or list of tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(marketplaceDeploymentService)(untagResourceOperation()),
  );

/** The makeMarketplaceDeploymentClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMarketplaceDeploymentClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(marketplaceDeploymentService);
    return {
      /** Lists all tags that have been added to a deployment parameter resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Creates or updates a deployment parameter and is targeted by catalog and agreementId. */
      putDeploymentParameter: bindOperation(putDeploymentParameterOperation()),
      /** Tags a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag or list of tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
    };
  },
);

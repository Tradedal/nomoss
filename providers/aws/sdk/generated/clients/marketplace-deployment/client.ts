import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  ConflictException,
  GetDeploymentConfigurationJobRequest,
  GetDeploymentConfigurationJobResponseContent,
  GetDeploymentConfigurationRequest,
  GetDeploymentConfigurationResponseContent,
  InternalServerException,
  ListDeploymentConfigurationJobsRequest,
  ListDeploymentConfigurationJobsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  PutDeploymentParameterRequest,
  PutDeploymentParameterResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartDeploymentConfigurationJobRequest,
  StartDeploymentConfigurationJobResponseContent,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  ValidationException,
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
  schema: AccessDeniedException,
};

const marketplaceDeploymentErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const marketplaceDeploymentErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const marketplaceDeploymentErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const marketplaceDeploymentErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const marketplaceDeploymentErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const marketplaceDeploymentErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const getDeploymentConfigurationOperation = () =>
  ({
    name: "GetDeploymentConfiguration",
    method: "GET",
    path: "/catalogs/:catalog/products/:productId/delivery-options/:deliveryOptionType/deployment-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDeploymentConfigurationRequest.mapFields(
        pick(["productId", "catalog", "deliveryOptionType"]),
      ),
    },
    input: GetDeploymentConfigurationRequest,
    output: GetDeploymentConfigurationResponseContent,
    errors: [
      marketplaceDeploymentErrorAccessDeniedException,
      marketplaceDeploymentErrorInternalServerException,
      marketplaceDeploymentErrorResourceNotFoundException,
      marketplaceDeploymentErrorThrottlingException,
      marketplaceDeploymentErrorValidationException,
    ],
  }) as const;

const getDeploymentConfigurationJobOperation = () =>
  ({
    name: "GetDeploymentConfigurationJob",
    method: "GET",
    path: "/catalogs/:catalog/products/:productId/delivery-options/:deliveryOptionType/deployment-configuration/jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDeploymentConfigurationJobRequest.mapFields(
        pick(["jobId", "productId", "catalog", "deliveryOptionType"]),
      ),
    },
    input: GetDeploymentConfigurationJobRequest,
    output: GetDeploymentConfigurationJobResponseContent,
    errors: [
      marketplaceDeploymentErrorAccessDeniedException,
      marketplaceDeploymentErrorInternalServerException,
      marketplaceDeploymentErrorResourceNotFoundException,
      marketplaceDeploymentErrorThrottlingException,
      marketplaceDeploymentErrorValidationException,
    ],
  }) as const;

const listDeploymentConfigurationJobsOperation = () =>
  ({
    name: "ListDeploymentConfigurationJobs",
    method: "GET",
    path: "/catalogs/:catalog/products/:productId/delivery-options/:deliveryOptionType/deployment-configuration/jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDeploymentConfigurationJobsRequest.mapFields(
        pick(["productId", "catalog", "deliveryOptionType"]),
      ),
      query: ListDeploymentConfigurationJobsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListDeploymentConfigurationJobsRequest,
    output: ListDeploymentConfigurationJobsResponseContent,
    errors: [
      marketplaceDeploymentErrorAccessDeniedException,
      marketplaceDeploymentErrorInternalServerException,
      marketplaceDeploymentErrorThrottlingException,
      marketplaceDeploymentErrorValidationException,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: PutDeploymentParameterRequest.mapFields(
        pick(["productId", "catalog"]),
      ),
      payload: PutDeploymentParameterRequest.mapFields(
        pick([
          "clientToken",
          "agreementId",
          "deploymentParameter",
          "tags",
          "expirationDate",
        ]),
      ),
    },
    input: PutDeploymentParameterRequest,
    output: PutDeploymentParameterResponseContent,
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

const startDeploymentConfigurationJobOperation = () =>
  ({
    name: "StartDeploymentConfigurationJob",
    method: "POST",
    path: "/catalogs/:catalog/products/:productId/delivery-options/:deliveryOptionType/deployment-configuration/jobs",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartDeploymentConfigurationJobRequest.mapFields(
        pick(["productId", "catalog", "deliveryOptionType"]),
      ),
      payload: StartDeploymentConfigurationJobRequest.mapFields(
        pick(["configuration", "clientToken", "tags"]),
      ),
    },
    input: StartDeploymentConfigurationJobRequest,
    output: StartDeploymentConfigurationJobResponseContent,
    errors: [
      marketplaceDeploymentErrorAccessDeniedException,
      marketplaceDeploymentErrorConflictException,
      marketplaceDeploymentErrorInternalServerException,
      marketplaceDeploymentErrorResourceNotFoundException,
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(204),
    errors: [
      marketplaceDeploymentErrorAccessDeniedException,
      marketplaceDeploymentErrorConflictException,
      marketplaceDeploymentErrorInternalServerException,
      marketplaceDeploymentErrorResourceNotFoundException,
      marketplaceDeploymentErrorThrottlingException,
      marketplaceDeploymentErrorValidationException,
    ],
  }) as const;

/** Returns the active deployment configuration for a product and delivery option. The active deployment configuration is the configuration from the most recent successful deployment configuration job. The seller that owns the product and buyers entitled to the product can call this operation. */
export const makeGetDeploymentConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDeploymentService)(
      getDeploymentConfigurationOperation(),
    ),
  );

/** Returns the details of a deployment configuration job. Only the seller that started the job can call this operation. */
export const makeGetDeploymentConfigurationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDeploymentService)(
      getDeploymentConfigurationJobOperation(),
    ),
  );

/** Lists the deployment configuration jobs that you started for a product and delivery option, ordered from newest to oldest. Results are paginated. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listDeploymentConfigurationJobsPages to read subsequent pages. */
export const makeListDeploymentConfigurationJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDeploymentService)(
      listDeploymentConfigurationJobsOperation(),
    ),
  );

/** Lists all tags that have been added to a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDeploymentService)(
      listTagsForResourceOperation(),
    ),
  );

/** Creates or updates a deployment parameter and is targeted by catalog and agreementId. */
export const makePutDeploymentParameter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDeploymentService)(
      putDeploymentParameterOperation(),
    ),
  );

/** Starts a job that publishes a deployment configuration for a product and delivery option. The job runs asynchronously. Use GetDeploymentConfigurationJob to track its status. When the job reaches the SUCCEEDED status, its configuration becomes the active deployment configuration for the product and delivery option. */
export const makeStartDeploymentConfigurationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDeploymentService)(
      startDeploymentConfigurationJobOperation(),
    ),
  );

/** Tags a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDeploymentService)(tagResourceOperation()),
  );

/** Removes a tag or list of tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceDeploymentService)(untagResourceOperation()),
  );

/** The makeMarketplaceDeploymentClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMarketplaceDeploymentClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(marketplaceDeploymentService);
    const bindOperationPages = aws.bindOperationPages(
      marketplaceDeploymentService,
    );
    const listDeploymentConfigurationJobsOperationDefinition =
      listDeploymentConfigurationJobsOperation();
    return {
      /** Returns the active deployment configuration for a product and delivery option. The active deployment configuration is the configuration from the most recent successful deployment configuration job. The seller that owns the product and buyers entitled to the product can call this operation. */
      getDeploymentConfiguration: bindOperation(
        getDeploymentConfigurationOperation(),
      ),
      /** Returns the details of a deployment configuration job. Only the seller that started the job can call this operation. */
      getDeploymentConfigurationJob: bindOperation(
        getDeploymentConfigurationJobOperation(),
      ),
      /** Lists the deployment configuration jobs that you started for a product and delivery option, ordered from newest to oldest. Results are paginated. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listDeploymentConfigurationJobsPages to read subsequent pages. */
      listDeploymentConfigurationJobs: bindOperation(
        listDeploymentConfigurationJobsOperationDefinition,
      ),
      /** Lists all tags that have been added to a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Creates or updates a deployment parameter and is targeted by catalog and agreementId. */
      putDeploymentParameter: bindOperation(putDeploymentParameterOperation()),
      /** Starts a job that publishes a deployment configuration for a product and delivery option. The job runs asynchronously. Use GetDeploymentConfigurationJob to track its status. When the job reaches the SUCCEEDED status, its configuration becomes the active deployment configuration for the product and delivery option. */
      startDeploymentConfigurationJob: bindOperation(
        startDeploymentConfigurationJobOperation(),
      ),
      /** Tags a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag or list of tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDeploymentConfigurationJobsPages: bindOperationPages(
        listDeploymentConfigurationJobsOperationDefinition,
      ),
    };
  },
);

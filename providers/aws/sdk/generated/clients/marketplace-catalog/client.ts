import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  BatchDescribeEntitiesRequest,
  BatchDescribeEntitiesResponseContent,
  CancelChangeSetRequest,
  CancelChangeSetResponseContent,
  DeleteResourcePolicyRequest,
  DescribeAssessmentRequest,
  DescribeAssessmentResponseContent,
  DescribeChangeSetRequest,
  DescribeChangeSetResponseContent,
  DescribeEntityRequest,
  DescribeEntityResponseContent,
  GetResourcePolicyRequest,
  GetResourcePolicyResponseContent,
  InternalServiceException,
  ListAssessmentsRequest,
  ListAssessmentsResponseContent,
  ListChangeSetsRequest,
  ListChangeSetsResponseContent,
  ListEntitiesRequest,
  ListEntitiesResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  PutResourcePolicyRequest,
  ResourceInUseException,
  ResourceNotFoundException,
  ResourceNotSupportedException,
  ServiceQuotaExceededException,
  StartAssessmentRequest,
  StartAssessmentResponseContent,
  StartChangeSetRequest,
  StartChangeSetResponseContent,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  ValidationException,
} from "./schemas.js";

export const marketplaceCatalogService: AwsServiceDefinition = {
  service: "com.amazonaws.marketplacecatalog#AWSMPSeymour",
  version: "2018-09-17",
  protocol: "restJson1",
  signingName: "aws-marketplace",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://catalog.marketplace.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://catalog.marketplace.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://catalog.marketplace.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://catalog.marketplace.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://catalog.marketplace.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://catalog.marketplace.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://catalog.marketplace-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://catalog.marketplace-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://catalog.marketplace-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://catalog.marketplace-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://catalog.marketplace-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://catalog.marketplace-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://catalog.marketplace.{region}.api.aws",
      },
      {
        locations: ["us-east-1"],
        url: "https://catalog-marketplace.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://catalog.marketplace.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://catalog.marketplace.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://catalog.marketplace.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://catalog.marketplace.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://catalog.marketplace.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://catalog.marketplace-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://catalog.marketplace-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://catalog.marketplace-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://catalog.marketplace-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://catalog.marketplace-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://catalog.marketplace-fips.{region}.api.amazonwebservices.eu",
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

const marketplaceCatalogErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const marketplaceCatalogErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: null,
  schema: InternalServiceException,
};

const marketplaceCatalogErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const marketplaceCatalogErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const marketplaceCatalogErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
};

const marketplaceCatalogErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const marketplaceCatalogErrorResourceNotSupportedException = {
  name: "ResourceNotSupportedException",
  retryable: null,
  schema: ResourceNotSupportedException,
};

const marketplaceCatalogErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const batchDescribeEntitiesOperation = () =>
  ({
    name: "BatchDescribeEntities",
    method: "POST",
    path: "/BatchDescribeEntities",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchDescribeEntitiesRequest.mapFields(
        pick(["EntityRequestList"]),
      ),
    },
    input: BatchDescribeEntitiesRequest,
    output: BatchDescribeEntitiesResponseContent,
    errors: [
      marketplaceCatalogErrorAccessDeniedException,
      marketplaceCatalogErrorInternalServiceException,
      marketplaceCatalogErrorThrottlingException,
      marketplaceCatalogErrorValidationException,
    ],
  }) as const;

const cancelChangeSetOperation = () =>
  ({
    name: "CancelChangeSet",
    method: "PATCH",
    path: "/CancelChangeSet",
    rest: {
      status: 200,
    },
    requestFields: {
      query: CancelChangeSetRequest.mapFields(
        pick(["ChangeSetId", "Catalog"]),
      ).pipe(
        encodeKeys({
          ChangeSetId: "changeSetId",
          Catalog: "catalog",
        }),
      ),
    },
    input: CancelChangeSetRequest,
    output: CancelChangeSetResponseContent,
    errors: [
      marketplaceCatalogErrorAccessDeniedException,
      marketplaceCatalogErrorInternalServiceException,
      marketplaceCatalogErrorResourceInUseException,
      marketplaceCatalogErrorResourceNotFoundException,
      marketplaceCatalogErrorThrottlingException,
      marketplaceCatalogErrorValidationException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "DELETE",
    path: "/DeleteResourcePolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DeleteResourcePolicyRequest.mapFields(pick(["ResourceArn"])).pipe(
        encodeKeys({
          ResourceArn: "resourceArn",
        }),
      ),
    },
    input: DeleteResourcePolicyRequest,
    output: Empty(200),
    errors: [
      marketplaceCatalogErrorAccessDeniedException,
      marketplaceCatalogErrorInternalServiceException,
      marketplaceCatalogErrorResourceNotFoundException,
      marketplaceCatalogErrorThrottlingException,
      marketplaceCatalogErrorValidationException,
    ],
  }) as const;

const describeAssessmentOperation = () =>
  ({
    name: "DescribeAssessment",
    method: "POST",
    path: "/DescribeAssessment",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeAssessmentRequest.mapFields(
        pick(["NextToken", "MaxResults", "AssessmentIdentifier", "Catalog"]),
      ),
    },
    input: DescribeAssessmentRequest,
    output: DescribeAssessmentResponseContent,
    errors: [
      marketplaceCatalogErrorAccessDeniedException,
      marketplaceCatalogErrorInternalServiceException,
      marketplaceCatalogErrorResourceNotFoundException,
      marketplaceCatalogErrorThrottlingException,
      marketplaceCatalogErrorValidationException,
    ],
  }) as const;

const describeChangeSetOperation = () =>
  ({
    name: "DescribeChangeSet",
    method: "GET",
    path: "/DescribeChangeSet",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DescribeChangeSetRequest.mapFields(
        pick(["ChangeSetId", "Catalog"]),
      ).pipe(
        encodeKeys({
          ChangeSetId: "changeSetId",
          Catalog: "catalog",
        }),
      ),
    },
    input: DescribeChangeSetRequest,
    output: DescribeChangeSetResponseContent,
    errors: [
      marketplaceCatalogErrorAccessDeniedException,
      marketplaceCatalogErrorInternalServiceException,
      marketplaceCatalogErrorResourceNotFoundException,
      marketplaceCatalogErrorThrottlingException,
      marketplaceCatalogErrorValidationException,
    ],
  }) as const;

const describeEntityOperation = () =>
  ({
    name: "DescribeEntity",
    method: "GET",
    path: "/DescribeEntity",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DescribeEntityRequest.mapFields(
        pick(["EntityId", "Catalog"]),
      ).pipe(
        encodeKeys({
          EntityId: "entityId",
          Catalog: "catalog",
        }),
      ),
    },
    input: DescribeEntityRequest,
    output: DescribeEntityResponseContent,
    errors: [
      marketplaceCatalogErrorAccessDeniedException,
      marketplaceCatalogErrorInternalServiceException,
      marketplaceCatalogErrorResourceNotFoundException,
      marketplaceCatalogErrorResourceNotSupportedException,
      marketplaceCatalogErrorThrottlingException,
      marketplaceCatalogErrorValidationException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "GET",
    path: "/GetResourcePolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetResourcePolicyRequest.mapFields(pick(["ResourceArn"])).pipe(
        encodeKeys({
          ResourceArn: "resourceArn",
        }),
      ),
    },
    input: GetResourcePolicyRequest,
    output: GetResourcePolicyResponseContent,
    errors: [
      marketplaceCatalogErrorAccessDeniedException,
      marketplaceCatalogErrorInternalServiceException,
      marketplaceCatalogErrorResourceNotFoundException,
      marketplaceCatalogErrorThrottlingException,
      marketplaceCatalogErrorValidationException,
    ],
  }) as const;

const listAssessmentsOperation = () =>
  ({
    name: "ListAssessments",
    method: "POST",
    path: "/ListAssessments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListAssessmentsRequest.mapFields(
        pick([
          "NextToken",
          "FrameworkFilters",
          "AssessmentTargetFilter",
          "MaxResults",
          "FrameworkId",
          "Catalog",
        ]),
      ),
    },
    input: ListAssessmentsRequest,
    output: ListAssessmentsResponseContent,
    errors: [
      marketplaceCatalogErrorAccessDeniedException,
      marketplaceCatalogErrorInternalServiceException,
      marketplaceCatalogErrorThrottlingException,
      marketplaceCatalogErrorValidationException,
    ],
  }) as const;

const listChangeSetsOperation = () =>
  ({
    name: "ListChangeSets",
    method: "POST",
    path: "/ListChangeSets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListChangeSetsRequest.mapFields(
        pick(["NextToken", "MaxResults", "Sort", "FilterList", "Catalog"]),
      ),
    },
    input: ListChangeSetsRequest,
    output: ListChangeSetsResponseContent,
    errors: [
      marketplaceCatalogErrorAccessDeniedException,
      marketplaceCatalogErrorInternalServiceException,
      marketplaceCatalogErrorThrottlingException,
      marketplaceCatalogErrorValidationException,
    ],
  }) as const;

const listEntitiesOperation = () =>
  ({
    name: "ListEntities",
    method: "POST",
    path: "/ListEntities",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListEntitiesRequest.mapFields(
        pick([
          "EntityType",
          "OwnershipType",
          "EntityTypeSort",
          "NextToken",
          "MaxResults",
          "Sort",
          "FilterList",
          "Catalog",
          "EntityTypeFilters",
        ]),
      ),
    },
    input: ListEntitiesRequest,
    output: ListEntitiesResponseContent,
    errors: [
      marketplaceCatalogErrorAccessDeniedException,
      marketplaceCatalogErrorInternalServiceException,
      marketplaceCatalogErrorResourceNotFoundException,
      marketplaceCatalogErrorThrottlingException,
      marketplaceCatalogErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/ListTagsForResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListTagsForResourceRequest.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      marketplaceCatalogErrorAccessDeniedException,
      marketplaceCatalogErrorInternalServiceException,
      marketplaceCatalogErrorResourceNotFoundException,
      marketplaceCatalogErrorThrottlingException,
      marketplaceCatalogErrorValidationException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/PutResourcePolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutResourcePolicyRequest.mapFields(
        pick(["Policy", "ResourceArn"]),
      ),
    },
    input: PutResourcePolicyRequest,
    output: Empty(200),
    errors: [
      marketplaceCatalogErrorAccessDeniedException,
      marketplaceCatalogErrorInternalServiceException,
      marketplaceCatalogErrorResourceNotFoundException,
      marketplaceCatalogErrorThrottlingException,
      marketplaceCatalogErrorValidationException,
    ],
  }) as const;

const startAssessmentOperation = () =>
  ({
    name: "StartAssessment",
    method: "POST",
    path: "/StartAssessment",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartAssessmentRequest.mapFields(
        pick([
          "EntityId",
          "Controls",
          "FrameworkId",
          "ClientToken",
          "Catalog",
          "Tags",
        ]),
      ),
    },
    input: StartAssessmentRequest,
    output: StartAssessmentResponseContent,
    errors: [
      marketplaceCatalogErrorAccessDeniedException,
      marketplaceCatalogErrorInternalServiceException,
      marketplaceCatalogErrorResourceInUseException,
      marketplaceCatalogErrorResourceNotFoundException,
      marketplaceCatalogErrorServiceQuotaExceededException,
      marketplaceCatalogErrorThrottlingException,
      marketplaceCatalogErrorValidationException,
    ],
  }) as const;

const startChangeSetOperation = () =>
  ({
    name: "StartChangeSet",
    method: "POST",
    path: "/StartChangeSet",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartChangeSetRequest.mapFields(
        pick([
          "ClientRequestToken",
          "Intent",
          "ChangeSetName",
          "ChangeSet",
          "Catalog",
          "ChangeSetTags",
        ]),
      ),
    },
    input: StartChangeSetRequest,
    output: StartChangeSetResponseContent,
    errors: [
      marketplaceCatalogErrorAccessDeniedException,
      marketplaceCatalogErrorInternalServiceException,
      marketplaceCatalogErrorResourceInUseException,
      marketplaceCatalogErrorResourceNotFoundException,
      marketplaceCatalogErrorServiceQuotaExceededException,
      marketplaceCatalogErrorThrottlingException,
      marketplaceCatalogErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/TagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: TagResourceRequest.mapFields(pick(["ResourceArn", "Tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
    errors: [
      marketplaceCatalogErrorAccessDeniedException,
      marketplaceCatalogErrorInternalServiceException,
      marketplaceCatalogErrorResourceNotFoundException,
      marketplaceCatalogErrorThrottlingException,
      marketplaceCatalogErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/UntagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UntagResourceRequest.mapFields(pick(["ResourceArn", "TagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
    errors: [
      marketplaceCatalogErrorAccessDeniedException,
      marketplaceCatalogErrorInternalServiceException,
      marketplaceCatalogErrorResourceNotFoundException,
      marketplaceCatalogErrorThrottlingException,
      marketplaceCatalogErrorValidationException,
    ],
  }) as const;

/** Returns metadata and content for multiple entities. This is the Batch version of the DescribeEntity API and uses the same IAM permission action as DescribeEntity API. */
export const makeBatchDescribeEntities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceCatalogService)(
      batchDescribeEntitiesOperation(),
    ),
  );

/** Used to cancel an open change request. Must be sent before the status of the request changes to APPLYING, the final stage of completing your change request. You can describe a change during the 60-day request history retention period for API calls. */
export const makeCancelChangeSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceCatalogService)(cancelChangeSetOperation()),
  );

/** Deletes a resource-based policy on an entity that is identified by its resource ARN. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceCatalogService)(
      deleteResourcePolicyOperation(),
    ),
  );

/** Returns the metadata and detailed results of a single assessment, including the framework that was evaluated, the overall assessment result, and a paginated list of individual control evaluation results. This call returns one page. Use describeAssessmentPages to read subsequent pages. */
export const makeDescribeAssessment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceCatalogService)(describeAssessmentOperation()),
  );

/** Provides information about a given change set. */
export const makeDescribeChangeSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceCatalogService)(describeChangeSetOperation()),
  );

/** Returns the metadata and content of the entity. */
export const makeDescribeEntity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceCatalogService)(describeEntityOperation()),
  );

/** Gets a resource-based policy of an entity that is identified by its resource ARN. */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceCatalogService)(getResourcePolicyOperation()),
  );

/** Returns a paginated list of assessments associated with an entity or change set in AWS Marketplace. An assessment is the result of evaluating a product or change set against a framework, such as AMI Security or Container Security. This call returns one page. Use listAssessmentsPages to read subsequent pages. */
export const makeListAssessments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceCatalogService)(listAssessmentsOperation()),
  );

/** Returns the list of change sets owned by the account being used to make the call. You can filter this list by providing any combination of entityId, ChangeSetName, and status. If you provide more than one filter, the API operation applies a logical AND between the filters. This call returns one page. Use listChangeSetsPages to read subsequent pages. */
export const makeListChangeSets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceCatalogService)(listChangeSetsOperation()),
  );

/** Provides the list of entities of a given type. This call returns one page. Use listEntitiesPages to read subsequent pages. */
export const makeListEntities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceCatalogService)(listEntitiesOperation()),
  );

/** Lists all tags that have been added to a resource (either an entity or change set). */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceCatalogService)(
      listTagsForResourceOperation(),
    ),
  );

/** Attaches a resource-based policy to an entity. Examples of an entity include: AmiProduct and ContainerProduct. Success means AWS accepted the request. */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceCatalogService)(putResourcePolicyOperation()),
  );

/** Starts an assessment of a product entity against a framework. An assessment is the result of evaluating an entity against the controls of a framework. You choose the controls to run and provide the input that each control needs. */
export const makeStartAssessment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceCatalogService)(startAssessmentOperation()),
  );

/** Allows you to request changes for your entities. Within a single ChangeSet, you can't start the same change type against the same entity multiple times. Additionally, when a ChangeSet is running, all the entities targeted by the different changes are locked until the change set has completed (either succeeded, cancelled, or failed). If you try to start a change set containing a change against an entity that is already locked, you will receive a ResourceInUseException error. */
export const makeStartChangeSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceCatalogService)(startChangeSetOperation()),
  );

/** Tags a resource (either an entity or change set). Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceCatalogService)(tagResourceOperation()),
  );

/** Removes a tag or list of tags from a resource (either an entity or change set). Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceCatalogService)(untagResourceOperation()),
  );

/** The makeMarketplaceCatalogClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMarketplaceCatalogClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(marketplaceCatalogService);
    const bindOperationPages = aws.bindOperationPages(
      marketplaceCatalogService,
    );
    const describeAssessmentOperationDefinition = describeAssessmentOperation();
    const listAssessmentsOperationDefinition = listAssessmentsOperation();
    const listChangeSetsOperationDefinition = listChangeSetsOperation();
    const listEntitiesOperationDefinition = listEntitiesOperation();
    return {
      /** Returns metadata and content for multiple entities. This is the Batch version of the DescribeEntity API and uses the same IAM permission action as DescribeEntity API. */
      batchDescribeEntities: bindOperation(batchDescribeEntitiesOperation()),
      /** Used to cancel an open change request. Must be sent before the status of the request changes to APPLYING, the final stage of completing your change request. You can describe a change during the 60-day request history retention period for API calls. */
      cancelChangeSet: bindOperation(cancelChangeSetOperation()),
      /** Deletes a resource-based policy on an entity that is identified by its resource ARN. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Returns the metadata and detailed results of a single assessment, including the framework that was evaluated, the overall assessment result, and a paginated list of individual control evaluation results. This call returns one page. Use describeAssessmentPages to read subsequent pages. */
      describeAssessment: bindOperation(describeAssessmentOperationDefinition),
      /** Provides information about a given change set. */
      describeChangeSet: bindOperation(describeChangeSetOperation()),
      /** Returns the metadata and content of the entity. */
      describeEntity: bindOperation(describeEntityOperation()),
      /** Gets a resource-based policy of an entity that is identified by its resource ARN. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Returns a paginated list of assessments associated with an entity or change set in AWS Marketplace. An assessment is the result of evaluating a product or change set against a framework, such as AMI Security or Container Security. This call returns one page. Use listAssessmentsPages to read subsequent pages. */
      listAssessments: bindOperation(listAssessmentsOperationDefinition),
      /** Returns the list of change sets owned by the account being used to make the call. You can filter this list by providing any combination of entityId, ChangeSetName, and status. If you provide more than one filter, the API operation applies a logical AND between the filters. This call returns one page. Use listChangeSetsPages to read subsequent pages. */
      listChangeSets: bindOperation(listChangeSetsOperationDefinition),
      /** Provides the list of entities of a given type. This call returns one page. Use listEntitiesPages to read subsequent pages. */
      listEntities: bindOperation(listEntitiesOperationDefinition),
      /** Lists all tags that have been added to a resource (either an entity or change set). */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Attaches a resource-based policy to an entity. Examples of an entity include: AmiProduct and ContainerProduct. Success means AWS accepted the request. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Starts an assessment of a product entity against a framework. An assessment is the result of evaluating an entity against the controls of a framework. You choose the controls to run and provide the input that each control needs. */
      startAssessment: bindOperation(startAssessmentOperation()),
      /** Allows you to request changes for your entities. Within a single ChangeSet, you can't start the same change type against the same entity multiple times. Additionally, when a ChangeSet is running, all the entities targeted by the different changes are locked until the change set has completed (either succeeded, cancelled, or failed). If you try to start a change set containing a change against an entity that is already locked, you will receive a ResourceInUseException error. */
      startChangeSet: bindOperation(startChangeSetOperation()),
      /** Tags a resource (either an entity or change set). Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag or list of tags from a resource (either an entity or change set). Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeAssessmentPages: bindOperationPages(
        describeAssessmentOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssessmentsPages: bindOperationPages(
        listAssessmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChangeSetsPages: bindOperationPages(
        listChangeSetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEntitiesPages: bindOperationPages(listEntitiesOperationDefinition),
    };
  },
);

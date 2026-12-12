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
  AssociateRepositoryRequest as Schemas_AssociateRepositoryRequest,
  AssociateRepositoryResponseContent as Schemas_AssociateRepositoryResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateCodeReviewRequest as Schemas_CreateCodeReviewRequest,
  CreateCodeReviewResponseContent as Schemas_CreateCodeReviewResponseContent,
  DescribeCodeReviewRequest as Schemas_DescribeCodeReviewRequest,
  DescribeCodeReviewResponseContent as Schemas_DescribeCodeReviewResponseContent,
  DescribeRecommendationFeedbackRequest as Schemas_DescribeRecommendationFeedbackRequest,
  DescribeRecommendationFeedbackResponseContent as Schemas_DescribeRecommendationFeedbackResponseContent,
  DescribeRepositoryAssociationRequest as Schemas_DescribeRepositoryAssociationRequest,
  DescribeRepositoryAssociationResponseContent as Schemas_DescribeRepositoryAssociationResponseContent,
  DisassociateRepositoryRequest as Schemas_DisassociateRepositoryRequest,
  DisassociateRepositoryResponseContent as Schemas_DisassociateRepositoryResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListCodeReviewsRequest as Schemas_ListCodeReviewsRequest,
  ListCodeReviewsResponseContent as Schemas_ListCodeReviewsResponseContent,
  ListRecommendationFeedbackRequest as Schemas_ListRecommendationFeedbackRequest,
  ListRecommendationFeedbackResponseContent as Schemas_ListRecommendationFeedbackResponseContent,
  ListRecommendationsRequest as Schemas_ListRecommendationsRequest,
  ListRecommendationsResponseContent as Schemas_ListRecommendationsResponseContent,
  ListRepositoryAssociationsRequest as Schemas_ListRepositoryAssociationsRequest,
  ListRepositoryAssociationsResponseContent as Schemas_ListRepositoryAssociationsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  NotFoundException as Schemas_NotFoundException,
  PutRecommendationFeedbackRequest as Schemas_PutRecommendationFeedbackRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const codeGuruReviewerService: AwsServiceDefinition = {
  service: "com.amazonaws.codegurureviewer#AWSGuruFrontendService",
  version: "2019-09-19",
  protocol: "restJson1",
  signingName: "codeguru-reviewer",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeguru-reviewer.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeguru-reviewer.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeguru-reviewer.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeguru-reviewer.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeguru-reviewer.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeguru-reviewer.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeguru-reviewer-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeguru-reviewer-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeguru-reviewer-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeguru-reviewer-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeguru-reviewer-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeguru-reviewer-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeguru-reviewer.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeguru-reviewer.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeguru-reviewer.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeguru-reviewer.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeguru-reviewer.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeguru-reviewer.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeguru-reviewer-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeguru-reviewer-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeguru-reviewer-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeguru-reviewer-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeguru-reviewer-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeguru-reviewer-fips.{region}.api.amazonwebservices.eu",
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

const codeGuruReviewerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const codeGuruReviewerErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const codeGuruReviewerErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const codeGuruReviewerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const codeGuruReviewerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const codeGuruReviewerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const codeGuruReviewerErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const associateRepositoryOperation = () =>
  ({
    name: "AssociateRepository",
    method: "POST",
    path: "/associations",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AssociateRepositoryRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "Repository",
          "Tags",
          "KMSKeyDetails",
        ]),
      ),
    },
    input: Schemas_AssociateRepositoryRequest,
    output: Schemas_AssociateRepositoryResponseContent,
    errors: [
      codeGuruReviewerErrorAccessDeniedException,
      codeGuruReviewerErrorConflictException,
      codeGuruReviewerErrorInternalServerException,
      codeGuruReviewerErrorThrottlingException,
      codeGuruReviewerErrorValidationException,
    ],
  }) as const;

const createCodeReviewOperation = () =>
  ({
    name: "CreateCodeReview",
    method: "POST",
    path: "/codereviews",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateCodeReviewRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "Type",
          "RepositoryAssociationArn",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateCodeReviewRequest,
    output: Schemas_CreateCodeReviewResponseContent,
    errors: [
      codeGuruReviewerErrorAccessDeniedException,
      codeGuruReviewerErrorConflictException,
      codeGuruReviewerErrorInternalServerException,
      codeGuruReviewerErrorResourceNotFoundException,
      codeGuruReviewerErrorThrottlingException,
      codeGuruReviewerErrorValidationException,
    ],
  }) as const;

const describeCodeReviewOperation = () =>
  ({
    name: "DescribeCodeReview",
    method: "GET",
    path: "/codereviews/:CodeReviewArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeCodeReviewRequest.mapFields(
        FxStruct_pick(["CodeReviewArn"]),
      ),
    },
    input: Schemas_DescribeCodeReviewRequest,
    output: Schemas_DescribeCodeReviewResponseContent,
    errors: [
      codeGuruReviewerErrorAccessDeniedException,
      codeGuruReviewerErrorInternalServerException,
      codeGuruReviewerErrorResourceNotFoundException,
      codeGuruReviewerErrorThrottlingException,
      codeGuruReviewerErrorValidationException,
    ],
  }) as const;

const describeRecommendationFeedbackOperation = () =>
  ({
    name: "DescribeRecommendationFeedback",
    method: "GET",
    path: "/feedback/:CodeReviewArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeRecommendationFeedbackRequest.mapFields(
        FxStruct_pick(["CodeReviewArn"]),
      ),
      query: Schemas_DescribeRecommendationFeedbackRequest.mapFields(
        FxStruct_pick(["UserId", "RecommendationId"]),
      ),
    },
    input: Schemas_DescribeRecommendationFeedbackRequest,
    output: Schemas_DescribeRecommendationFeedbackResponseContent,
    errors: [
      codeGuruReviewerErrorAccessDeniedException,
      codeGuruReviewerErrorInternalServerException,
      codeGuruReviewerErrorResourceNotFoundException,
      codeGuruReviewerErrorThrottlingException,
      codeGuruReviewerErrorValidationException,
    ],
  }) as const;

const describeRepositoryAssociationOperation = () =>
  ({
    name: "DescribeRepositoryAssociation",
    method: "GET",
    path: "/associations/:AssociationArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeRepositoryAssociationRequest.mapFields(
        FxStruct_pick(["AssociationArn"]),
      ),
    },
    input: Schemas_DescribeRepositoryAssociationRequest,
    output: Schemas_DescribeRepositoryAssociationResponseContent,
    errors: [
      codeGuruReviewerErrorAccessDeniedException,
      codeGuruReviewerErrorInternalServerException,
      codeGuruReviewerErrorNotFoundException,
      codeGuruReviewerErrorThrottlingException,
      codeGuruReviewerErrorValidationException,
    ],
  }) as const;

const disassociateRepositoryOperation = () =>
  ({
    name: "DisassociateRepository",
    method: "DELETE",
    path: "/associations/:AssociationArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateRepositoryRequest.mapFields(
        FxStruct_pick(["AssociationArn"]),
      ),
    },
    input: Schemas_DisassociateRepositoryRequest,
    output: Schemas_DisassociateRepositoryResponseContent,
    errors: [
      codeGuruReviewerErrorAccessDeniedException,
      codeGuruReviewerErrorConflictException,
      codeGuruReviewerErrorInternalServerException,
      codeGuruReviewerErrorNotFoundException,
      codeGuruReviewerErrorThrottlingException,
      codeGuruReviewerErrorValidationException,
    ],
  }) as const;

const listCodeReviewsOperation = () =>
  ({
    name: "ListCodeReviews",
    method: "GET",
    path: "/codereviews",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCodeReviewsRequest.mapFields(
        FxStruct_pick([
          "States",
          "RepositoryNames",
          "Type",
          "NextToken",
          "ProviderTypes",
          "MaxResults",
        ]),
      ),
    },
    input: Schemas_ListCodeReviewsRequest,
    output: Schemas_ListCodeReviewsResponseContent,
    errors: [
      codeGuruReviewerErrorAccessDeniedException,
      codeGuruReviewerErrorInternalServerException,
      codeGuruReviewerErrorThrottlingException,
      codeGuruReviewerErrorValidationException,
    ],
  }) as const;

const listRecommendationFeedbackOperation = () =>
  ({
    name: "ListRecommendationFeedback",
    method: "GET",
    path: "/feedback/:CodeReviewArn/RecommendationFeedback",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRecommendationFeedbackRequest.mapFields(
        FxStruct_pick(["CodeReviewArn"]),
      ),
      query: Schemas_ListRecommendationFeedbackRequest.mapFields(
        FxStruct_pick([
          "RecommendationIds",
          "NextToken",
          "MaxResults",
          "UserIds",
        ]),
      ),
    },
    input: Schemas_ListRecommendationFeedbackRequest,
    output: Schemas_ListRecommendationFeedbackResponseContent,
    errors: [
      codeGuruReviewerErrorAccessDeniedException,
      codeGuruReviewerErrorInternalServerException,
      codeGuruReviewerErrorResourceNotFoundException,
      codeGuruReviewerErrorThrottlingException,
      codeGuruReviewerErrorValidationException,
    ],
  }) as const;

const listRecommendationsOperation = () =>
  ({
    name: "ListRecommendations",
    method: "GET",
    path: "/codereviews/:CodeReviewArn/Recommendations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRecommendationsRequest.mapFields(
        FxStruct_pick(["CodeReviewArn"]),
      ),
      query: Schemas_ListRecommendationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListRecommendationsRequest,
    output: Schemas_ListRecommendationsResponseContent,
    errors: [
      codeGuruReviewerErrorAccessDeniedException,
      codeGuruReviewerErrorInternalServerException,
      codeGuruReviewerErrorResourceNotFoundException,
      codeGuruReviewerErrorThrottlingException,
      codeGuruReviewerErrorValidationException,
    ],
  }) as const;

const listRepositoryAssociationsOperation = () =>
  ({
    name: "ListRepositoryAssociations",
    method: "GET",
    path: "/associations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRepositoryAssociationsRequest.mapFields(
        FxStruct_pick([
          "States",
          "Names",
          "NextToken",
          "ProviderTypes",
          "MaxResults",
          "Owners",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          States: "State",
          Names: "Name",
          ProviderTypes: "ProviderType",
          Owners: "Owner",
        }),
      ),
    },
    input: Schemas_ListRepositoryAssociationsRequest,
    output: Schemas_ListRepositoryAssociationsResponseContent,
    errors: [
      codeGuruReviewerErrorInternalServerException,
      codeGuruReviewerErrorThrottlingException,
      codeGuruReviewerErrorValidationException,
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
      codeGuruReviewerErrorInternalServerException,
      codeGuruReviewerErrorResourceNotFoundException,
      codeGuruReviewerErrorValidationException,
    ],
  }) as const;

const putRecommendationFeedbackOperation = () =>
  ({
    name: "PutRecommendationFeedback",
    method: "PUT",
    path: "/feedback",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutRecommendationFeedbackRequest.mapFields(
        FxStruct_pick(["RecommendationId", "Reactions", "CodeReviewArn"]),
      ),
    },
    input: Schemas_PutRecommendationFeedbackRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      codeGuruReviewerErrorAccessDeniedException,
      codeGuruReviewerErrorInternalServerException,
      codeGuruReviewerErrorResourceNotFoundException,
      codeGuruReviewerErrorThrottlingException,
      codeGuruReviewerErrorValidationException,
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
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      codeGuruReviewerErrorInternalServerException,
      codeGuruReviewerErrorResourceNotFoundException,
      codeGuruReviewerErrorValidationException,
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
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      codeGuruReviewerErrorInternalServerException,
      codeGuruReviewerErrorResourceNotFoundException,
      codeGuruReviewerErrorValidationException,
    ],
  }) as const;

/** Use to associate an Amazon Web Services CodeCommit repository or a repository managed by Amazon Web Services CodeStar Connections with Amazon CodeGuru Reviewer. When you associate a repository, CodeGuru Reviewer reviews source code changes in the repository's pull requests and provides automatic recommendations. You can view recommendations using the CodeGuru Reviewer console. For more information, see Recommendations in Amazon CodeGuru Reviewer in the Amazon CodeGuru Reviewer User Guide. */
export const makeAssociateRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruReviewerService)(associateRepositoryOperation()),
  );

/** Use to create a code review with a CodeReviewType of RepositoryAnalysis. This type of code review analyzes all code under a specified branch in an associated repository. PullRequest code reviews are automatically triggered by a pull request. */
export const makeCreateCodeReview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruReviewerService)(createCodeReviewOperation()),
  );

/** Returns the metadata associated with the code review along with its status. */
export const makeDescribeCodeReview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruReviewerService)(describeCodeReviewOperation()),
  );

/** Describes the customer feedback for a CodeGuru Reviewer recommendation. */
export const makeDescribeRecommendationFeedback = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruReviewerService)(
      describeRecommendationFeedbackOperation(),
    ),
  );

/** Returns a RepositoryAssociation object that contains information about the requested repository association. */
export const makeDescribeRepositoryAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruReviewerService)(
      describeRepositoryAssociationOperation(),
    ),
  );

/** Removes the association between Amazon CodeGuru Reviewer and a repository. */
export const makeDisassociateRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruReviewerService)(
      disassociateRepositoryOperation(),
    ),
  );

/** Lists all the code reviews that the customer has created in the past 90 days. This call returns one page. Use listCodeReviewsPages to read subsequent pages. */
export const makeListCodeReviews = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruReviewerService)(listCodeReviewsOperation()),
  );

/** Returns a list of RecommendationFeedbackSummary objects that contain customer recommendation feedback for all CodeGuru Reviewer users. This call returns one page. Use listRecommendationFeedbackPages to read subsequent pages. */
export const makeListRecommendationFeedback = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruReviewerService)(
      listRecommendationFeedbackOperation(),
    ),
  );

/** Returns the list of all recommendations for a completed code review. This call returns one page. Use listRecommendationsPages to read subsequent pages. */
export const makeListRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruReviewerService)(listRecommendationsOperation()),
  );

/** Returns a list of RepositoryAssociationSummary objects that contain summary information about a repository association. You can filter the returned list by ProviderType, Name, State, and Owner. This call returns one page. Use listRepositoryAssociationsPages to read subsequent pages. */
export const makeListRepositoryAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruReviewerService)(
      listRepositoryAssociationsOperation(),
    ),
  );

/** Returns the list of tags associated with an associated repository resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruReviewerService)(listTagsForResourceOperation()),
  );

/** Stores customer feedback for a CodeGuru Reviewer recommendation. When this API is called again with different reactions the previous feedback is overwritten. Success means AWS accepted the request. */
export const makePutRecommendationFeedback = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruReviewerService)(
      putRecommendationFeedbackOperation(),
    ),
  );

/** Adds one or more tags to an associated repository. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruReviewerService)(tagResourceOperation()),
  );

/** Removes a tag from an associated repository. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruReviewerService)(untagResourceOperation()),
  );

/** The makeCodeGuruReviewerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCodeGuruReviewerClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(codeGuruReviewerService);
    const bindOperationPages = aws.bindOperationPages(codeGuruReviewerService);
    const listCodeReviewsOperationDefinition = listCodeReviewsOperation();
    const listRecommendationFeedbackOperationDefinition =
      listRecommendationFeedbackOperation();
    const listRecommendationsOperationDefinition =
      listRecommendationsOperation();
    const listRepositoryAssociationsOperationDefinition =
      listRepositoryAssociationsOperation();
    return {
      /** Use to associate an Amazon Web Services CodeCommit repository or a repository managed by Amazon Web Services CodeStar Connections with Amazon CodeGuru Reviewer. When you associate a repository, CodeGuru Reviewer reviews source code changes in the repository's pull requests and provides automatic recommendations. You can view recommendations using the CodeGuru Reviewer console. For more information, see Recommendations in Amazon CodeGuru Reviewer in the Amazon CodeGuru Reviewer User Guide. */
      associateRepository: bindOperation(associateRepositoryOperation()),
      /** Use to create a code review with a CodeReviewType of RepositoryAnalysis. This type of code review analyzes all code under a specified branch in an associated repository. PullRequest code reviews are automatically triggered by a pull request. */
      createCodeReview: bindOperation(createCodeReviewOperation()),
      /** Returns the metadata associated with the code review along with its status. */
      describeCodeReview: bindOperation(describeCodeReviewOperation()),
      /** Describes the customer feedback for a CodeGuru Reviewer recommendation. */
      describeRecommendationFeedback: bindOperation(
        describeRecommendationFeedbackOperation(),
      ),
      /** Returns a RepositoryAssociation object that contains information about the requested repository association. */
      describeRepositoryAssociation: bindOperation(
        describeRepositoryAssociationOperation(),
      ),
      /** Removes the association between Amazon CodeGuru Reviewer and a repository. */
      disassociateRepository: bindOperation(disassociateRepositoryOperation()),
      /** Lists all the code reviews that the customer has created in the past 90 days. This call returns one page. Use listCodeReviewsPages to read subsequent pages. */
      listCodeReviews: bindOperation(listCodeReviewsOperationDefinition),
      /** Returns a list of RecommendationFeedbackSummary objects that contain customer recommendation feedback for all CodeGuru Reviewer users. This call returns one page. Use listRecommendationFeedbackPages to read subsequent pages. */
      listRecommendationFeedback: bindOperation(
        listRecommendationFeedbackOperationDefinition,
      ),
      /** Returns the list of all recommendations for a completed code review. This call returns one page. Use listRecommendationsPages to read subsequent pages. */
      listRecommendations: bindOperation(
        listRecommendationsOperationDefinition,
      ),
      /** Returns a list of RepositoryAssociationSummary objects that contain summary information about a repository association. You can filter the returned list by ProviderType, Name, State, and Owner. This call returns one page. Use listRepositoryAssociationsPages to read subsequent pages. */
      listRepositoryAssociations: bindOperation(
        listRepositoryAssociationsOperationDefinition,
      ),
      /** Returns the list of tags associated with an associated repository resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Stores customer feedback for a CodeGuru Reviewer recommendation. When this API is called again with different reactions the previous feedback is overwritten. Success means AWS accepted the request. */
      putRecommendationFeedback: bindOperation(
        putRecommendationFeedbackOperation(),
      ),
      /** Adds one or more tags to an associated repository. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag from an associated repository. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCodeReviewsPages: bindOperationPages(
        listCodeReviewsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommendationFeedbackPages: bindOperationPages(
        listRecommendationFeedbackOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommendationsPages: bindOperationPages(
        listRecommendationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRepositoryAssociationsPages: bindOperationPages(
        listRepositoryAssociationsOperationDefinition,
      ),
    };
  },
);

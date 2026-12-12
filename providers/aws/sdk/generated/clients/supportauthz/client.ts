import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateSupportPermitInput as Schemas_CreateSupportPermitInput,
  CreateSupportPermitResponseContent as Schemas_CreateSupportPermitResponseContent,
  DeleteSupportPermitInput as Schemas_DeleteSupportPermitInput,
  DeleteSupportPermitResponseContent as Schemas_DeleteSupportPermitResponseContent,
  GetActionInput as Schemas_GetActionInput,
  GetActionResponseContent as Schemas_GetActionResponseContent,
  GetSupportPermitInput as Schemas_GetSupportPermitInput,
  GetSupportPermitResponseContent as Schemas_GetSupportPermitResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListActionsInput as Schemas_ListActionsInput,
  ListActionsResponseContent as Schemas_ListActionsResponseContent,
  ListSupportPermitRequestsInput as Schemas_ListSupportPermitRequestsInput,
  ListSupportPermitRequestsResponseContent as Schemas_ListSupportPermitRequestsResponseContent,
  ListSupportPermitsInput as Schemas_ListSupportPermitsInput,
  ListSupportPermitsResponseContent as Schemas_ListSupportPermitsResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  RejectSupportPermitRequestInput as Schemas_RejectSupportPermitRequestInput,
  RejectSupportPermitRequestResponseContent as Schemas_RejectSupportPermitRequestResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceInput as Schemas_UntagResourceInput,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const supportAuthZService: AwsServiceDefinition = {
  service: "com.amazonaws.supportauthz#SupportAuthZ",
  version: "2026-06-30",
  protocol: "restJson1",
  signingName: "supportauthz",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://supportauthz.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://supportauthz.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://supportauthz.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://supportauthz.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://supportauthz.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://supportauthz.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://supportauthz-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://supportauthz-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://supportauthz-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://supportauthz-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://supportauthz-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://supportauthz-fips.{region}.api.amazonwebservices.eu",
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

const supportAuthZErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const supportAuthZErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const supportAuthZErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const supportAuthZErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const supportAuthZErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const supportAuthZErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const supportAuthZErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createSupportPermitOperation = () =>
  ({
    name: "CreateSupportPermit",
    method: "POST",
    path: "/support-permits",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSupportPermitInput.mapFields(
        FxStruct_pick([
          "supportCaseDisplayId",
          "clientToken",
          "permit",
          "name",
          "description",
          "signingKeyInfo",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateSupportPermitInput,
    output: Schemas_CreateSupportPermitResponseContent,
    errors: [
      supportAuthZErrorAccessDeniedException,
      supportAuthZErrorConflictException,
      supportAuthZErrorInternalServerException,
      supportAuthZErrorServiceQuotaExceededException,
      supportAuthZErrorThrottlingException,
      supportAuthZErrorValidationException,
    ],
  }) as const;

const deleteSupportPermitOperation = () =>
  ({
    name: "DeleteSupportPermit",
    method: "DELETE",
    path: "/support-permits/:supportPermitIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSupportPermitInput.mapFields(
        FxStruct_pick(["supportPermitIdentifier"]),
      ),
    },
    input: Schemas_DeleteSupportPermitInput,
    output: Schemas_DeleteSupportPermitResponseContent,
    errors: [
      supportAuthZErrorAccessDeniedException,
      supportAuthZErrorInternalServerException,
      supportAuthZErrorResourceNotFoundException,
      supportAuthZErrorThrottlingException,
      supportAuthZErrorValidationException,
    ],
  }) as const;

const getActionOperation = () =>
  ({
    name: "GetAction",
    method: "GET",
    path: "/actions/:action",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetActionInput.mapFields(FxStruct_pick(["action"])),
    },
    input: Schemas_GetActionInput,
    output: Schemas_GetActionResponseContent,
    errors: [
      supportAuthZErrorAccessDeniedException,
      supportAuthZErrorInternalServerException,
      supportAuthZErrorResourceNotFoundException,
      supportAuthZErrorThrottlingException,
      supportAuthZErrorValidationException,
    ],
  }) as const;

const getSupportPermitOperation = () =>
  ({
    name: "GetSupportPermit",
    method: "GET",
    path: "/support-permits/:supportPermitIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSupportPermitInput.mapFields(
        FxStruct_pick(["supportPermitIdentifier"]),
      ),
    },
    input: Schemas_GetSupportPermitInput,
    output: Schemas_GetSupportPermitResponseContent,
    errors: [
      supportAuthZErrorAccessDeniedException,
      supportAuthZErrorInternalServerException,
      supportAuthZErrorResourceNotFoundException,
      supportAuthZErrorThrottlingException,
      supportAuthZErrorValidationException,
    ],
  }) as const;

const listActionsOperation = () =>
  ({
    name: "ListActions",
    method: "GET",
    path: "/actions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListActionsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "service"]),
      ),
    },
    input: Schemas_ListActionsInput,
    output: Schemas_ListActionsResponseContent,
    errors: [
      supportAuthZErrorAccessDeniedException,
      supportAuthZErrorInternalServerException,
      supportAuthZErrorThrottlingException,
      supportAuthZErrorValidationException,
    ],
  }) as const;

const listSupportPermitRequestsOperation = () =>
  ({
    name: "ListSupportPermitRequests",
    method: "GET",
    path: "/support-permit-requests",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSupportPermitRequestsInput.mapFields(
        FxStruct_pick(["supportCaseDisplayId", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListSupportPermitRequestsInput,
    output: Schemas_ListSupportPermitRequestsResponseContent,
    errors: [
      supportAuthZErrorAccessDeniedException,
      supportAuthZErrorInternalServerException,
      supportAuthZErrorThrottlingException,
      supportAuthZErrorValidationException,
    ],
  }) as const;

const listSupportPermitsOperation = () =>
  ({
    name: "ListSupportPermits",
    method: "GET",
    path: "/support-permits",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSupportPermitsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "supportPermitStatuses"]),
      ),
    },
    input: Schemas_ListSupportPermitsInput,
    output: Schemas_ListSupportPermitsResponseContent,
    errors: [
      supportAuthZErrorAccessDeniedException,
      supportAuthZErrorInternalServerException,
      supportAuthZErrorThrottlingException,
      supportAuthZErrorValidationException,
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
      supportAuthZErrorAccessDeniedException,
      supportAuthZErrorInternalServerException,
      supportAuthZErrorResourceNotFoundException,
      supportAuthZErrorThrottlingException,
      supportAuthZErrorValidationException,
    ],
  }) as const;

const rejectSupportPermitRequestOperation = () =>
  ({
    name: "RejectSupportPermitRequest",
    method: "PUT",
    path: "/support-permit-requests/:requestArn/reject",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RejectSupportPermitRequestInput.mapFields(
        FxStruct_pick(["requestArn"]),
      ),
    },
    input: Schemas_RejectSupportPermitRequestInput,
    output: Schemas_RejectSupportPermitRequestResponseContent,
    errors: [
      supportAuthZErrorAccessDeniedException,
      supportAuthZErrorConflictException,
      supportAuthZErrorInternalServerException,
      supportAuthZErrorResourceNotFoundException,
      supportAuthZErrorThrottlingException,
      supportAuthZErrorValidationException,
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
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      supportAuthZErrorAccessDeniedException,
      supportAuthZErrorInternalServerException,
      supportAuthZErrorResourceNotFoundException,
      supportAuthZErrorThrottlingException,
      supportAuthZErrorValidationException,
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
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      supportAuthZErrorAccessDeniedException,
      supportAuthZErrorInternalServerException,
      supportAuthZErrorResourceNotFoundException,
      supportAuthZErrorThrottlingException,
      supportAuthZErrorValidationException,
    ],
  }) as const;

/** Creates a support permit that authorizes an AWS support operator to perform specified actions on specified resources. The permit is cryptographically signed using a customer-managed AWS KMS key (ECC_NIST_P384, SIGN_VERIFY) to ensure non-repudiation. */
export const makeCreateSupportPermit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAuthZService)(createSupportPermitOperation()),
  );

/** Deletes a support permit, revoking the authorization previously granted to the AWS support operator. */
export const makeDeleteSupportPermit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAuthZService)(deleteSupportPermitOperation()),
  );

/** Retrieves the description of a specific support action. */
export const makeGetAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAuthZService)(getActionOperation()),
  );

/** Retrieves the details of a support permit by its ARN or name. */
export const makeGetSupportPermit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAuthZService)(getSupportPermitOperation()),
  );

/** Lists available support actions for a specified AWS service. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listActionsPages to read subsequent pages. */
export const makeListActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAuthZService)(listActionsOperation()),
  );

/** Lists permit requests from AWS support operators. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listSupportPermitRequestsPages to read subsequent pages. */
export const makeListSupportPermitRequests = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAuthZService)(
      listSupportPermitRequestsOperation(),
    ),
  );

/** Lists all support permits in the caller's account. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listSupportPermitsPages to read subsequent pages. */
export const makeListSupportPermits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAuthZService)(listSupportPermitsOperation()),
  );

/** Lists the tags associated with a support permit resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAuthZService)(listTagsForResourceOperation()),
  );

/** Rejects a permit request from an AWS support operator. The operator cannot proceed with the requested action. */
export const makeRejectSupportPermitRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAuthZService)(
      rejectSupportPermitRequestOperation(),
    ),
  );

/** Adds or overwrites one or more tags for a support permit resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAuthZService)(tagResourceOperation()),
  );

/** Removes one or more tags from a support permit resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportAuthZService)(untagResourceOperation()),
  );

/** The makeSupportAuthZClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSupportAuthZClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(supportAuthZService);
    const bindOperationPages = aws.bindOperationPages(supportAuthZService);
    const listActionsOperationDefinition = listActionsOperation();
    const listSupportPermitRequestsOperationDefinition =
      listSupportPermitRequestsOperation();
    const listSupportPermitsOperationDefinition = listSupportPermitsOperation();
    return {
      /** Creates a support permit that authorizes an AWS support operator to perform specified actions on specified resources. The permit is cryptographically signed using a customer-managed AWS KMS key (ECC_NIST_P384, SIGN_VERIFY) to ensure non-repudiation. */
      createSupportPermit: bindOperation(createSupportPermitOperation()),
      /** Deletes a support permit, revoking the authorization previously granted to the AWS support operator. */
      deleteSupportPermit: bindOperation(deleteSupportPermitOperation()),
      /** Retrieves the description of a specific support action. */
      getAction: bindOperation(getActionOperation()),
      /** Retrieves the details of a support permit by its ARN or name. */
      getSupportPermit: bindOperation(getSupportPermitOperation()),
      /** Lists available support actions for a specified AWS service. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listActionsPages to read subsequent pages. */
      listActions: bindOperation(listActionsOperationDefinition),
      /** Lists permit requests from AWS support operators. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listSupportPermitRequestsPages to read subsequent pages. */
      listSupportPermitRequests: bindOperation(
        listSupportPermitRequestsOperationDefinition,
      ),
      /** Lists all support permits in the caller's account. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listSupportPermitsPages to read subsequent pages. */
      listSupportPermits: bindOperation(listSupportPermitsOperationDefinition),
      /** Lists the tags associated with a support permit resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Rejects a permit request from an AWS support operator. The operator cannot proceed with the requested action. */
      rejectSupportPermitRequest: bindOperation(
        rejectSupportPermitRequestOperation(),
      ),
      /** Adds or overwrites one or more tags for a support permit resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from a support permit resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listActionsPages: bindOperationPages(listActionsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSupportPermitRequestsPages: bindOperationPages(
        listSupportPermitRequestsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSupportPermitsPages: bindOperationPages(
        listSupportPermitsOperationDefinition,
      ),
    };
  },
);

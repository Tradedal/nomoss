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
  ConflictException as Schemas_ConflictException,
  CreateLinkInput as Schemas_CreateLinkInput,
  CreateLinkResponseContent as Schemas_CreateLinkResponseContent,
  CreateSinkInput as Schemas_CreateSinkInput,
  CreateSinkResponseContent as Schemas_CreateSinkResponseContent,
  DeleteLinkInput as Schemas_DeleteLinkInput,
  DeleteSinkInput as Schemas_DeleteSinkInput,
  GetLinkInput as Schemas_GetLinkInput,
  GetLinkResponseContent as Schemas_GetLinkResponseContent,
  GetSinkInput as Schemas_GetSinkInput,
  GetSinkPolicyInput as Schemas_GetSinkPolicyInput,
  GetSinkPolicyResponseContent as Schemas_GetSinkPolicyResponseContent,
  GetSinkResponseContent as Schemas_GetSinkResponseContent,
  InternalServiceFault as Schemas_InternalServiceFault,
  InvalidParameterException as Schemas_InvalidParameterException,
  ListAttachedLinksInput as Schemas_ListAttachedLinksInput,
  ListAttachedLinksResponseContent as Schemas_ListAttachedLinksResponseContent,
  ListLinksInput as Schemas_ListLinksInput,
  ListLinksResponseContent as Schemas_ListLinksResponseContent,
  ListSinksInput as Schemas_ListSinksInput,
  ListSinksResponseContent as Schemas_ListSinksResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  MissingRequiredParameterException as Schemas_MissingRequiredParameterException,
  PutSinkPolicyInput as Schemas_PutSinkPolicyInput,
  PutSinkPolicyResponseContent as Schemas_PutSinkPolicyResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceInput as Schemas_TagResourceInput,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateLinkInput as Schemas_UpdateLinkInput,
  UpdateLinkResponseContent as Schemas_UpdateLinkResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const oamService: AwsServiceDefinition = {
  service: "com.amazonaws.oam#oamservice",
  version: "2022-06-10",
  protocol: "restJson1",
  signingName: "oam",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://oam.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://oam.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://oam.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://oam.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://oam.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://oam.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://oam-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://oam-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://oam-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://oam-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://oam-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://oam-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://oam.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://oam.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://oam.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://oam.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://oam.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://oam.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://oam-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://oam-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://oam-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://oam-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://oam-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://oam-fips.{region}.api.amazonwebservices.eu",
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

const oamErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const oamErrorInternalServiceFault = {
  name: "InternalServiceFault",
  retryable: null,
  schema: Schemas_InternalServiceFault,
};

const oamErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const oamErrorMissingRequiredParameterException = {
  name: "MissingRequiredParameterException",
  retryable: null,
  schema: Schemas_MissingRequiredParameterException,
};

const oamErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const oamErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const oamErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const oamErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const createLinkOperation = () =>
  ({
    name: "CreateLink",
    method: "POST",
    path: "/CreateLink",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateLinkInput.mapFields(
        FxStruct_pick([
          "SinkIdentifier",
          "LabelTemplate",
          "ResourceTypes",
          "LinkConfiguration",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateLinkInput,
    output: Schemas_CreateLinkResponseContent,
    errors: [
      oamErrorConflictException,
      oamErrorInternalServiceFault,
      oamErrorInvalidParameterException,
      oamErrorMissingRequiredParameterException,
      oamErrorServiceQuotaExceededException,
    ],
  }) as const;

const createSinkOperation = () =>
  ({
    name: "CreateSink",
    method: "POST",
    path: "/CreateSink",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSinkInput.mapFields(
        FxStruct_pick(["Tags", "Name"]),
      ),
    },
    input: Schemas_CreateSinkInput,
    output: Schemas_CreateSinkResponseContent,
    errors: [
      oamErrorConflictException,
      oamErrorInternalServiceFault,
      oamErrorInvalidParameterException,
      oamErrorMissingRequiredParameterException,
      oamErrorServiceQuotaExceededException,
    ],
  }) as const;

const deleteLinkOperation = () =>
  ({
    name: "DeleteLink",
    method: "POST",
    path: "/DeleteLink",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteLinkInput.mapFields(FxStruct_pick(["Identifier"])),
    },
    input: Schemas_DeleteLinkInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      oamErrorInternalServiceFault,
      oamErrorInvalidParameterException,
      oamErrorMissingRequiredParameterException,
      oamErrorResourceNotFoundException,
    ],
  }) as const;

const deleteSinkOperation = () =>
  ({
    name: "DeleteSink",
    method: "POST",
    path: "/DeleteSink",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteSinkInput.mapFields(FxStruct_pick(["Identifier"])),
    },
    input: Schemas_DeleteSinkInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      oamErrorConflictException,
      oamErrorInternalServiceFault,
      oamErrorInvalidParameterException,
      oamErrorMissingRequiredParameterException,
      oamErrorResourceNotFoundException,
    ],
  }) as const;

const getLinkOperation = () =>
  ({
    name: "GetLink",
    method: "POST",
    path: "/GetLink",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetLinkInput.mapFields(
        FxStruct_pick(["IncludeTags", "Identifier"]),
      ),
    },
    input: Schemas_GetLinkInput,
    output: Schemas_GetLinkResponseContent,
    errors: [
      oamErrorInternalServiceFault,
      oamErrorInvalidParameterException,
      oamErrorMissingRequiredParameterException,
      oamErrorResourceNotFoundException,
    ],
  }) as const;

const getSinkOperation = () =>
  ({
    name: "GetSink",
    method: "POST",
    path: "/GetSink",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetSinkInput.mapFields(
        FxStruct_pick(["IncludeTags", "Identifier"]),
      ),
    },
    input: Schemas_GetSinkInput,
    output: Schemas_GetSinkResponseContent,
    errors: [
      oamErrorInternalServiceFault,
      oamErrorInvalidParameterException,
      oamErrorMissingRequiredParameterException,
      oamErrorResourceNotFoundException,
    ],
  }) as const;

const getSinkPolicyOperation = () =>
  ({
    name: "GetSinkPolicy",
    method: "POST",
    path: "/GetSinkPolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetSinkPolicyInput.mapFields(
        FxStruct_pick(["SinkIdentifier"]),
      ),
    },
    input: Schemas_GetSinkPolicyInput,
    output: Schemas_GetSinkPolicyResponseContent,
    errors: [
      oamErrorInternalServiceFault,
      oamErrorInvalidParameterException,
      oamErrorMissingRequiredParameterException,
      oamErrorResourceNotFoundException,
    ],
  }) as const;

const listAttachedLinksOperation = () =>
  ({
    name: "ListAttachedLinks",
    method: "POST",
    path: "/ListAttachedLinks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAttachedLinksInput.mapFields(
        FxStruct_pick(["SinkIdentifier", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListAttachedLinksInput,
    output: Schemas_ListAttachedLinksResponseContent,
    errors: [
      oamErrorInternalServiceFault,
      oamErrorInvalidParameterException,
      oamErrorMissingRequiredParameterException,
      oamErrorResourceNotFoundException,
    ],
  }) as const;

const listLinksOperation = () =>
  ({
    name: "ListLinks",
    method: "POST",
    path: "/ListLinks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListLinksInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListLinksInput,
    output: Schemas_ListLinksResponseContent,
    errors: [
      oamErrorInternalServiceFault,
      oamErrorInvalidParameterException,
      oamErrorResourceNotFoundException,
    ],
  }) as const;

const listSinksOperation = () =>
  ({
    name: "ListSinks",
    method: "POST",
    path: "/ListSinks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListSinksInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListSinksInput,
    output: Schemas_ListSinksResponseContent,
    errors: [
      oamErrorInternalServiceFault,
      oamErrorInvalidParameterException,
      oamErrorResourceNotFoundException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [oamErrorResourceNotFoundException, oamErrorValidationException],
  }) as const;

const putSinkPolicyOperation = () =>
  ({
    name: "PutSinkPolicy",
    method: "POST",
    path: "/PutSinkPolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutSinkPolicyInput.mapFields(
        FxStruct_pick(["SinkIdentifier", "Policy"]),
      ),
    },
    input: Schemas_PutSinkPolicyInput,
    output: Schemas_PutSinkPolicyResponseContent,
    errors: [
      oamErrorInternalServiceFault,
      oamErrorInvalidParameterException,
      oamErrorMissingRequiredParameterException,
      oamErrorResourceNotFoundException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "PUT",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      oamErrorResourceNotFoundException,
      oamErrorTooManyTagsException,
      oamErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [oamErrorResourceNotFoundException, oamErrorValidationException],
  }) as const;

const updateLinkOperation = () =>
  ({
    name: "UpdateLink",
    method: "POST",
    path: "/UpdateLink",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateLinkInput.mapFields(
        FxStruct_pick([
          "ResourceTypes",
          "IncludeTags",
          "Identifier",
          "LinkConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateLinkInput,
    output: Schemas_UpdateLinkResponseContent,
    errors: [
      oamErrorInternalServiceFault,
      oamErrorInvalidParameterException,
      oamErrorMissingRequiredParameterException,
      oamErrorResourceNotFoundException,
    ],
  }) as const;

/** Creates a link between a source account and a sink that you have created in a monitoring account. After the link is created, data is sent from the source account to the monitoring account. When you create a link, you can optionally specify filters that specify which metric namespaces and which log groups are shared from the source account to the monitoring account. */
export const makeCreateLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(oamService)(createLinkOperation()),
  );

/** Use this to create a sink in the current account, so that it can be used as a monitoring account in CloudWatch cross-account observability. A sink is a resource that represents an attachment point in a monitoring account. Source accounts can link to the sink to send observability data. */
export const makeCreateSink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(oamService)(createSinkOperation()),
  );

/** Deletes a link between a monitoring account sink and a source account. You must run this operation in the source account. Success means AWS accepted the request. */
export const makeDeleteLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(oamService)(deleteLinkOperation()),
  );

/** Deletes a sink. You must delete all links to a sink before you can delete that sink. Success means AWS accepted the request. */
export const makeDeleteSink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(oamService)(deleteSinkOperation()),
  );

/** Returns complete information about one link. */
export const makeGetLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(oamService)(getLinkOperation()),
  );

/** Returns complete information about one monitoring account sink. */
export const makeGetSink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(oamService)(getSinkOperation()),
  );

/** Returns the current sink policy attached to this sink. The sink policy specifies what accounts can attach to this sink as source accounts, and what types of data they can share. */
export const makeGetSinkPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(oamService)(getSinkPolicyOperation()),
  );

/** Returns a list of source account links that are linked to this monitoring account sink. This call returns one page. Use listAttachedLinksPages to read subsequent pages. */
export const makeListAttachedLinks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(oamService)(listAttachedLinksOperation()),
  );

/** Use this operation in a source account to return a list of links to monitoring account sinks that this source account has. This call returns one page. Use listLinksPages to read subsequent pages. */
export const makeListLinks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(oamService)(listLinksOperation()),
  );

/** Use this operation in a monitoring account to return the list of sinks created in that account. This call returns one page. Use listSinksPages to read subsequent pages. */
export const makeListSinks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(oamService)(listSinksOperation()),
  );

/** Displays the tags associated with a resource. Both sinks and links support tagging. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(oamService)(listTagsForResourceOperation()),
  );

/** Creates or updates the resource policy that grants permissions to source accounts to link to the monitoring account sink. When you create a sink policy, you can grant permissions to all accounts in an organization or to individual accounts. */
export const makePutSinkPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(oamService)(putSinkPolicyOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified resource. Both sinks and links can be tagged. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(oamService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(oamService)(untagResourceOperation()),
  );

/** Use this operation to change what types of data are shared from a source account to its linked monitoring account sink. You can't change the sink or change the monitoring account with this operation. */
export const makeUpdateLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(oamService)(updateLinkOperation()),
  );

/** The makeOAMClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeOAMClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(oamService);
  const bindOperationPages = aws.bindOperationPages(oamService);
  const listAttachedLinksOperationDefinition = listAttachedLinksOperation();
  const listLinksOperationDefinition = listLinksOperation();
  const listSinksOperationDefinition = listSinksOperation();
  return {
    /** Creates a link between a source account and a sink that you have created in a monitoring account. After the link is created, data is sent from the source account to the monitoring account. When you create a link, you can optionally specify filters that specify which metric namespaces and which log groups are shared from the source account to the monitoring account. */
    createLink: bindOperation(createLinkOperation()),
    /** Use this to create a sink in the current account, so that it can be used as a monitoring account in CloudWatch cross-account observability. A sink is a resource that represents an attachment point in a monitoring account. Source accounts can link to the sink to send observability data. */
    createSink: bindOperation(createSinkOperation()),
    /** Deletes a link between a monitoring account sink and a source account. You must run this operation in the source account. Success means AWS accepted the request. */
    deleteLink: bindOperation(deleteLinkOperation()),
    /** Deletes a sink. You must delete all links to a sink before you can delete that sink. Success means AWS accepted the request. */
    deleteSink: bindOperation(deleteSinkOperation()),
    /** Returns complete information about one link. */
    getLink: bindOperation(getLinkOperation()),
    /** Returns complete information about one monitoring account sink. */
    getSink: bindOperation(getSinkOperation()),
    /** Returns the current sink policy attached to this sink. The sink policy specifies what accounts can attach to this sink as source accounts, and what types of data they can share. */
    getSinkPolicy: bindOperation(getSinkPolicyOperation()),
    /** Returns a list of source account links that are linked to this monitoring account sink. This call returns one page. Use listAttachedLinksPages to read subsequent pages. */
    listAttachedLinks: bindOperation(listAttachedLinksOperationDefinition),
    /** Use this operation in a source account to return a list of links to monitoring account sinks that this source account has. This call returns one page. Use listLinksPages to read subsequent pages. */
    listLinks: bindOperation(listLinksOperationDefinition),
    /** Use this operation in a monitoring account to return the list of sinks created in that account. This call returns one page. Use listSinksPages to read subsequent pages. */
    listSinks: bindOperation(listSinksOperationDefinition),
    /** Displays the tags associated with a resource. Both sinks and links support tagging. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Creates or updates the resource policy that grants permissions to source accounts to link to the monitoring account sink. When you create a sink policy, you can grant permissions to all accounts in an organization or to individual accounts. */
    putSinkPolicy: bindOperation(putSinkPolicyOperation()),
    /** Assigns one or more tags (key-value pairs) to the specified resource. Both sinks and links can be tagged. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Use this operation to change what types of data are shared from a source account to its linked monitoring account sink. You can't change the sink or change the monitoring account with this operation. */
    updateLink: bindOperation(updateLinkOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAttachedLinksPages: bindOperationPages(
      listAttachedLinksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLinksPages: bindOperationPages(listLinksOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSinksPages: bindOperationPages(listSinksOperationDefinition),
  };
});

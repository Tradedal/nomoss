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
  ActivateEmailContactRequest as Schemas_ActivateEmailContactRequest,
  ConflictException as Schemas_ConflictException,
  CreateEmailContactRequest as Schemas_CreateEmailContactRequest,
  CreateEmailContactResponseContent as Schemas_CreateEmailContactResponseContent,
  DeleteEmailContactRequest as Schemas_DeleteEmailContactRequest,
  GetEmailContactRequest as Schemas_GetEmailContactRequest,
  GetEmailContactResponseContent as Schemas_GetEmailContactResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListEmailContactsRequest as Schemas_ListEmailContactsRequest,
  ListEmailContactsResponseContent as Schemas_ListEmailContactsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SendActivationCodeRequest as Schemas_SendActivationCodeRequest,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const notificationsContactsService: AwsServiceDefinition = {
  service: "com.amazonaws.notificationscontacts#NotificationsContacts",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "notifications-contacts",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://notifications-contacts.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://notifications-contacts.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://notifications-contacts.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://notifications-contacts.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://notifications-contacts.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://notifications-contacts.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://notifications-contacts.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://notifications-contacts.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://notifications-contacts.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://notifications-contacts.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://notifications-contacts.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://notifications-contacts.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://notifications-contacts-fips.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://notifications-contacts-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://notifications-contacts-fips.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://notifications-contacts-fips.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://notifications-contacts-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://notifications-contacts-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://notifications-contacts-fips.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://notifications-contacts-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://notifications-contacts-fips.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://notifications-contacts-fips.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://notifications-contacts-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://notifications-contacts-fips.{region}.api.amazonwebservices.eu",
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

const notificationsContactsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const notificationsContactsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const notificationsContactsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const notificationsContactsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const notificationsContactsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const notificationsContactsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const notificationsContactsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const activateEmailContactOperation = () =>
  ({
    name: "ActivateEmailContact",
    method: "PUT",
    path: "/emailcontacts/:arn/activate/:code",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ActivateEmailContactRequest.mapFields(
        FxStruct_pick(["code", "arn"]),
      ),
    },
    input: Schemas_ActivateEmailContactRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      notificationsContactsErrorAccessDeniedException,
      notificationsContactsErrorConflictException,
      notificationsContactsErrorInternalServerException,
      notificationsContactsErrorResourceNotFoundException,
      notificationsContactsErrorThrottlingException,
      notificationsContactsErrorValidationException,
    ],
  }) as const;

const createEmailContactOperation = () =>
  ({
    name: "CreateEmailContact",
    method: "POST",
    path: "/2022-09-19/emailcontacts",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateEmailContactRequest.mapFields(
        FxStruct_pick(["emailAddress", "name", "tags"]),
      ),
    },
    input: Schemas_CreateEmailContactRequest,
    output: Schemas_CreateEmailContactResponseContent,
    errors: [
      notificationsContactsErrorAccessDeniedException,
      notificationsContactsErrorConflictException,
      notificationsContactsErrorInternalServerException,
      notificationsContactsErrorServiceQuotaExceededException,
      notificationsContactsErrorThrottlingException,
      notificationsContactsErrorValidationException,
    ],
  }) as const;

const deleteEmailContactOperation = () =>
  ({
    name: "DeleteEmailContact",
    method: "DELETE",
    path: "/emailcontacts/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteEmailContactRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_DeleteEmailContactRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      notificationsContactsErrorAccessDeniedException,
      notificationsContactsErrorConflictException,
      notificationsContactsErrorInternalServerException,
      notificationsContactsErrorResourceNotFoundException,
      notificationsContactsErrorThrottlingException,
      notificationsContactsErrorValidationException,
    ],
  }) as const;

const getEmailContactOperation = () =>
  ({
    name: "GetEmailContact",
    method: "GET",
    path: "/emailcontacts/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEmailContactRequest.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_GetEmailContactRequest,
    output: Schemas_GetEmailContactResponseContent,
    errors: [
      notificationsContactsErrorAccessDeniedException,
      notificationsContactsErrorInternalServerException,
      notificationsContactsErrorResourceNotFoundException,
      notificationsContactsErrorThrottlingException,
      notificationsContactsErrorValidationException,
    ],
  }) as const;

const listEmailContactsOperation = () =>
  ({
    name: "ListEmailContacts",
    method: "GET",
    path: "/emailcontacts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEmailContactsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListEmailContactsRequest,
    output: Schemas_ListEmailContactsResponseContent,
    errors: [
      notificationsContactsErrorAccessDeniedException,
      notificationsContactsErrorInternalServerException,
      notificationsContactsErrorThrottlingException,
      notificationsContactsErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      notificationsContactsErrorAccessDeniedException,
      notificationsContactsErrorInternalServerException,
      notificationsContactsErrorResourceNotFoundException,
      notificationsContactsErrorThrottlingException,
      notificationsContactsErrorValidationException,
    ],
  }) as const;

const sendActivationCodeOperation = () =>
  ({
    name: "SendActivationCode",
    method: "POST",
    path: "/2022-10-31/emailcontacts/:arn/activate/send",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SendActivationCodeRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_SendActivationCodeRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      notificationsContactsErrorAccessDeniedException,
      notificationsContactsErrorConflictException,
      notificationsContactsErrorInternalServerException,
      notificationsContactsErrorResourceNotFoundException,
      notificationsContactsErrorThrottlingException,
      notificationsContactsErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["arn"])),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      notificationsContactsErrorAccessDeniedException,
      notificationsContactsErrorInternalServerException,
      notificationsContactsErrorResourceNotFoundException,
      notificationsContactsErrorThrottlingException,
      notificationsContactsErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["arn"])),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      notificationsContactsErrorAccessDeniedException,
      notificationsContactsErrorInternalServerException,
      notificationsContactsErrorResourceNotFoundException,
      notificationsContactsErrorThrottlingException,
      notificationsContactsErrorValidationException,
    ],
  }) as const;

/** Activates an email contact using an activation code. This code is in the activation email sent to the email address associated with this email contact. Success means AWS accepted the request. */
export const makeActivateEmailContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsContactsService)(
      activateEmailContactOperation(),
    ),
  );

/** Creates an email contact for the provided email address. */
export const makeCreateEmailContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsContactsService)(
      createEmailContactOperation(),
    ),
  );

/** Deletes an email contact. Success means AWS accepted the request. */
export const makeDeleteEmailContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsContactsService)(
      deleteEmailContactOperation(),
    ),
  );

/** Returns an email contact. */
export const makeGetEmailContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsContactsService)(getEmailContactOperation()),
  );

/** Lists all email contacts created under the Account. This call returns one page. Use listEmailContactsPages to read subsequent pages. */
export const makeListEmailContacts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsContactsService)(
      listEmailContactsOperation(),
    ),
  );

/** Lists all of the tags associated with the Amazon Resource Name (ARN) that you specify. The resource can be a user, server, or role. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsContactsService)(
      listTagsForResourceOperation(),
    ),
  );

/** Sends an activation email to the email address associated with the specified email contact. Success means AWS accepted the request. */
export const makeSendActivationCode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsContactsService)(
      sendActivationCodeOperation(),
    ),
  );

/** Attaches a key-value pair to a resource, as identified by its Amazon Resource Name (ARN). Taggable resources in AWS User Notifications Contacts include email contacts. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsContactsService)(tagResourceOperation()),
  );

/** Detaches a key-value pair from a resource, as identified by its Amazon Resource Name (ARN). Taggable resources in AWS User Notifications Contacts include email contacts.. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsContactsService)(untagResourceOperation()),
  );

/** The makeNotificationsContactsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeNotificationsContactsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(notificationsContactsService);
    const bindOperationPages = aws.bindOperationPages(
      notificationsContactsService,
    );
    const listEmailContactsOperationDefinition = listEmailContactsOperation();
    return {
      /** Activates an email contact using an activation code. This code is in the activation email sent to the email address associated with this email contact. Success means AWS accepted the request. */
      activateEmailContact: bindOperation(activateEmailContactOperation()),
      /** Creates an email contact for the provided email address. */
      createEmailContact: bindOperation(createEmailContactOperation()),
      /** Deletes an email contact. Success means AWS accepted the request. */
      deleteEmailContact: bindOperation(deleteEmailContactOperation()),
      /** Returns an email contact. */
      getEmailContact: bindOperation(getEmailContactOperation()),
      /** Lists all email contacts created under the Account. This call returns one page. Use listEmailContactsPages to read subsequent pages. */
      listEmailContacts: bindOperation(listEmailContactsOperationDefinition),
      /** Lists all of the tags associated with the Amazon Resource Name (ARN) that you specify. The resource can be a user, server, or role. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Sends an activation email to the email address associated with the specified email contact. Success means AWS accepted the request. */
      sendActivationCode: bindOperation(sendActivationCodeOperation()),
      /** Attaches a key-value pair to a resource, as identified by its Amazon Resource Name (ARN). Taggable resources in AWS User Notifications Contacts include email contacts. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Detaches a key-value pair from a resource, as identified by its Amazon Resource Name (ARN). Taggable resources in AWS User Notifications Contacts include email contacts.. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEmailContactsPages: bindOperationPages(
        listEmailContactsOperationDefinition,
      ),
    };
  },
);

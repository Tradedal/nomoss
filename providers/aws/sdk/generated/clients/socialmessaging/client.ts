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
  AccessDeniedByMetaException,
  AccessDeniedException,
  AssociateWhatsAppBusinessAccountInput,
  AssociateWhatsAppBusinessAccountResponseContent,
  ConflictException,
  CreateWhatsAppDatasetInput,
  CreateWhatsAppDatasetResponseContent,
  CreateWhatsAppFlowInput,
  CreateWhatsAppFlowResponseContent,
  CreateWhatsAppMessageTemplateFromLibraryInput,
  CreateWhatsAppMessageTemplateFromLibraryResponseContent,
  CreateWhatsAppMessageTemplateInput,
  CreateWhatsAppMessageTemplateMediaInput,
  CreateWhatsAppMessageTemplateMediaResponseContent,
  CreateWhatsAppMessageTemplateResponseContent,
  DeleteWhatsAppFlowInput,
  DeleteWhatsAppMessageMediaInput,
  DeleteWhatsAppMessageMediaResponseContent,
  DeleteWhatsAppMessageTemplateInput,
  DeleteWhatsAppUsernameInput,
  DependencyException,
  DeprecateWhatsAppFlowInput,
  DisassociateWhatsAppBusinessAccountInput,
  GetLinkedWhatsAppBusinessAccountInput,
  GetLinkedWhatsAppBusinessAccountPhoneNumberInput,
  GetLinkedWhatsAppBusinessAccountPhoneNumberResponseContent,
  GetLinkedWhatsAppBusinessAccountResponseContent,
  GetWhatsAppBusinessPublicKeyInput,
  GetWhatsAppBusinessPublicKeyResponseContent,
  GetWhatsAppCallPermissionInput,
  GetWhatsAppCallPermissionResponseContent,
  GetWhatsAppFlowInput,
  GetWhatsAppFlowPreviewInput,
  GetWhatsAppFlowPreviewResponseContent,
  GetWhatsAppFlowResponseContent,
  GetWhatsAppMessageMediaInput,
  GetWhatsAppMessageMediaResponseContent,
  GetWhatsAppMessageTemplateInput,
  GetWhatsAppMessageTemplateResponseContent,
  InternalServiceException,
  InvalidParametersException,
  LimitExceededException,
  ListLinkedWhatsAppBusinessAccountsInput,
  ListLinkedWhatsAppBusinessAccountsResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  ListWhatsAppFlowAssetsInput,
  ListWhatsAppFlowAssetsResponseContent,
  ListWhatsAppFlowsInput,
  ListWhatsAppFlowsResponseContent,
  ListWhatsAppMessageTemplatesInput,
  ListWhatsAppMessageTemplatesResponseContent,
  ListWhatsAppTemplateLibraryInput,
  ListWhatsAppTemplateLibraryResponseContent,
  ListWhatsAppUsernameSuggestionsInput,
  ListWhatsAppUsernameSuggestionsResponseContent,
  PostWhatsAppMessageMediaInput,
  PostWhatsAppMessageMediaResponseContent,
  PublishWhatsAppFlowInput,
  PutWhatsAppBusinessAccountEventDestinationsInput,
  PutWhatsAppBusinessPublicKeyInput,
  ResourceNotFoundException,
  SendWhatsAppCallEventInput,
  SendWhatsAppCallEventResponseContent,
  SendWhatsAppConversionEventInput,
  SendWhatsAppConversionEventResponseContent,
  SendWhatsAppMessageInput,
  SendWhatsAppMessageResponseContent,
  TagResourceInput,
  TagResourceResponseContent,
  ThrottledRequestException,
  UntagResourceInput,
  UntagResourceResponseContent,
  UpdateLinkedWhatsAppBusinessAccountPhoneNumberInput,
  UpdateLinkedWhatsAppBusinessAccountPhoneNumberResponseContent,
  UpdateWhatsAppFlowAssetsInput,
  UpdateWhatsAppFlowAssetsResponseContent,
  UpdateWhatsAppFlowInput,
  UpdateWhatsAppMessageTemplateInput,
  UpdateWhatsAppUsernameInput,
  UpdateWhatsAppUsernameResponseContent,
  ValidationException,
} from "./schemas.js";

export const socialMessagingService: AwsServiceDefinition = {
  service: "com.amazonaws.socialmessaging#SocialMessaging",
  version: "2024-01-01",
  protocol: "restJson1",
  signingName: "social-messaging",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://social-messaging.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://social-messaging.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://social-messaging.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://social-messaging.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://social-messaging.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://social-messaging.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://social-messaging-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://social-messaging-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://social-messaging-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://social-messaging-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://social-messaging-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://social-messaging-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://social-messaging.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://social-messaging.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://social-messaging.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://social-messaging.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://social-messaging.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://social-messaging.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://social-messaging-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://social-messaging-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://social-messaging-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://social-messaging-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://social-messaging-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://social-messaging-fips.{region}.api.amazonwebservices.eu",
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

const socialMessagingErrorDependencyException = {
  name: "DependencyException",
  retryable: {},
  schema: DependencyException,
};

const socialMessagingErrorInvalidParametersException = {
  name: "InvalidParametersException",
  retryable: null,
  schema: InvalidParametersException,
};

const socialMessagingErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const socialMessagingErrorThrottledRequestException = {
  name: "ThrottledRequestException",
  retryable: {},
  schema: ThrottledRequestException,
};

const socialMessagingErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const socialMessagingErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const socialMessagingErrorAccessDeniedByMetaException = {
  name: "AccessDeniedByMetaException",
  retryable: null,
  schema: AccessDeniedByMetaException,
};

const socialMessagingErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: {},
  schema: InternalServiceException,
};

const socialMessagingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const socialMessagingErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const associateWhatsAppBusinessAccountOperation = () =>
  ({
    name: "AssociateWhatsAppBusinessAccount",
    method: "POST",
    path: "/v1/whatsapp/signup",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: AssociateWhatsAppBusinessAccountInput.mapFields(
        pick(["setupFinalization", "signupCallback"]),
      ),
    },
    input: AssociateWhatsAppBusinessAccountInput,
    output: AssociateWhatsAppBusinessAccountResponseContent,
    errors: [
      socialMessagingErrorDependencyException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorLimitExceededException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const createWhatsAppDatasetOperation = () =>
  ({
    name: "CreateWhatsAppDataset",
    method: "POST",
    path: "/v1/whatsapp/waba/dataset",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateWhatsAppDatasetInput.mapFields(pick(["id"])),
    },
    input: CreateWhatsAppDatasetInput,
    output: CreateWhatsAppDatasetResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const createWhatsAppFlowOperation = () =>
  ({
    name: "CreateWhatsAppFlow",
    method: "POST",
    path: "/v1/whatsapp/flow/create",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateWhatsAppFlowInput.mapFields(
        pick([
          "flowJson",
          "publish",
          "id",
          "categories",
          "endpointUri",
          "flowName",
          "cloneFlowId",
        ]),
      ),
    },
    input: CreateWhatsAppFlowInput,
    output: CreateWhatsAppFlowResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const createWhatsAppMessageTemplateOperation = () =>
  ({
    name: "CreateWhatsAppMessageTemplate",
    method: "POST",
    path: "/v1/whatsapp/template/put",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateWhatsAppMessageTemplateInput.mapFields(
        pick(["templateDefinition", "id"]),
      ),
    },
    input: CreateWhatsAppMessageTemplateInput,
    output: CreateWhatsAppMessageTemplateResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const createWhatsAppMessageTemplateFromLibraryOperation = () =>
  ({
    name: "CreateWhatsAppMessageTemplateFromLibrary",
    method: "POST",
    path: "/v1/whatsapp/template/create",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateWhatsAppMessageTemplateFromLibraryInput.mapFields(
        pick(["metaLibraryTemplate", "id"]),
      ),
    },
    input: CreateWhatsAppMessageTemplateFromLibraryInput,
    output: CreateWhatsAppMessageTemplateFromLibraryResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const createWhatsAppMessageTemplateMediaOperation = () =>
  ({
    name: "CreateWhatsAppMessageTemplateMedia",
    method: "POST",
    path: "/v1/whatsapp/template/media",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateWhatsAppMessageTemplateMediaInput.mapFields(
        pick(["id", "sourceS3File"]),
      ),
    },
    input: CreateWhatsAppMessageTemplateMediaInput,
    output: CreateWhatsAppMessageTemplateMediaResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const deleteWhatsAppFlowOperation = () =>
  ({
    name: "DeleteWhatsAppFlow",
    method: "DELETE",
    path: "/v1/whatsapp/flow",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DeleteWhatsAppFlowInput.mapFields(pick(["id", "flowId"])),
    },
    input: DeleteWhatsAppFlowInput,
    output: Empty(200),
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const deleteWhatsAppMessageMediaOperation = () =>
  ({
    name: "DeleteWhatsAppMessageMedia",
    method: "DELETE",
    path: "/v1/whatsapp/media",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DeleteWhatsAppMessageMediaInput.mapFields(
        pick(["originationPhoneNumberId", "mediaId"]),
      ),
    },
    input: DeleteWhatsAppMessageMediaInput,
    output: DeleteWhatsAppMessageMediaResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const deleteWhatsAppMessageTemplateOperation = () =>
  ({
    name: "DeleteWhatsAppMessageTemplate",
    method: "DELETE",
    path: "/v1/whatsapp/template",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DeleteWhatsAppMessageTemplateInput.mapFields(
        pick(["deleteAllLanguages", "templateName", "metaTemplateId", "id"]),
      ).pipe(
        encodeKeys({
          deleteAllLanguages: "deleteAllTemplates",
        }),
      ),
    },
    input: DeleteWhatsAppMessageTemplateInput,
    output: Empty(200),
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const deleteWhatsAppUsernameOperation = () =>
  ({
    name: "DeleteWhatsAppUsername",
    method: "DELETE",
    path: "/v1/whatsapp/username",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DeleteWhatsAppUsernameInput.mapFields(
        pick(["originationPhoneNumberId"]),
      ),
    },
    input: DeleteWhatsAppUsernameInput,
    output: Empty(200),
    errors: [
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const deprecateWhatsAppFlowOperation = () =>
  ({
    name: "DeprecateWhatsAppFlow",
    method: "POST",
    path: "/v1/whatsapp/flow/deprecate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeprecateWhatsAppFlowInput.mapFields(pick(["id", "flowId"])),
    },
    input: DeprecateWhatsAppFlowInput,
    output: Empty(200),
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const disassociateWhatsAppBusinessAccountOperation = () =>
  ({
    name: "DisassociateWhatsAppBusinessAccount",
    method: "DELETE",
    path: "/v1/whatsapp/waba/disassociate",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DisassociateWhatsAppBusinessAccountInput.mapFields(pick(["id"])),
    },
    input: DisassociateWhatsAppBusinessAccountInput,
    output: Empty(200),
    errors: [
      socialMessagingErrorDependencyException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const getLinkedWhatsAppBusinessAccountOperation = () =>
  ({
    name: "GetLinkedWhatsAppBusinessAccount",
    method: "GET",
    path: "/v1/whatsapp/waba/details",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetLinkedWhatsAppBusinessAccountInput.mapFields(pick(["id"])),
    },
    input: GetLinkedWhatsAppBusinessAccountInput,
    output: GetLinkedWhatsAppBusinessAccountResponseContent,
    errors: [
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const getLinkedWhatsAppBusinessAccountPhoneNumberOperation = () =>
  ({
    name: "GetLinkedWhatsAppBusinessAccountPhoneNumber",
    method: "GET",
    path: "/v1/whatsapp/waba/phone/details",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetLinkedWhatsAppBusinessAccountPhoneNumberInput.mapFields(
        pick(["id"]),
      ),
    },
    input: GetLinkedWhatsAppBusinessAccountPhoneNumberInput,
    output: GetLinkedWhatsAppBusinessAccountPhoneNumberResponseContent,
    errors: [
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const getWhatsAppBusinessPublicKeyOperation = () =>
  ({
    name: "GetWhatsAppBusinessPublicKey",
    method: "GET",
    path: "/v1/whatsapp/business-public-key",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetWhatsAppBusinessPublicKeyInput.mapFields(
        pick(["originationPhoneNumberId"]),
      ),
    },
    input: GetWhatsAppBusinessPublicKeyInput,
    output: GetWhatsAppBusinessPublicKeyResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const getWhatsAppCallPermissionOperation = () =>
  ({
    name: "GetWhatsAppCallPermission",
    method: "POST",
    path: "/v1/whatsapp/call/permission/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetWhatsAppCallPermissionInput.mapFields(
        pick([
          "originationPhoneNumberId",
          "destinationPhoneNumber",
          "endUserBsuid",
        ]),
      ),
    },
    input: GetWhatsAppCallPermissionInput,
    output: GetWhatsAppCallPermissionResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const getWhatsAppFlowOperation = () =>
  ({
    name: "GetWhatsAppFlow",
    method: "GET",
    path: "/v1/whatsapp/flow",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetWhatsAppFlowInput.mapFields(pick(["id", "flowId"])),
    },
    input: GetWhatsAppFlowInput,
    output: GetWhatsAppFlowResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const getWhatsAppFlowPreviewOperation = () =>
  ({
    name: "GetWhatsAppFlowPreview",
    method: "GET",
    path: "/v1/whatsapp/flow/preview",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetWhatsAppFlowPreviewInput.mapFields(
        pick(["id", "invalidate", "flowId"]),
      ),
    },
    input: GetWhatsAppFlowPreviewInput,
    output: GetWhatsAppFlowPreviewResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const getWhatsAppMessageMediaOperation = () =>
  ({
    name: "GetWhatsAppMessageMedia",
    method: "POST",
    path: "/v1/whatsapp/media/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetWhatsAppMessageMediaInput.mapFields(
        pick([
          "originationPhoneNumberId",
          "destinationS3File",
          "metadataOnly",
          "destinationS3PresignedUrl",
          "mediaId",
        ]),
      ),
    },
    input: GetWhatsAppMessageMediaInput,
    output: GetWhatsAppMessageMediaResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const getWhatsAppMessageTemplateOperation = () =>
  ({
    name: "GetWhatsAppMessageTemplate",
    method: "GET",
    path: "/v1/whatsapp/template",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetWhatsAppMessageTemplateInput.mapFields(
        pick(["templateLanguageCode", "templateName", "metaTemplateId", "id"]),
      ),
    },
    input: GetWhatsAppMessageTemplateInput,
    output: GetWhatsAppMessageTemplateResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const listLinkedWhatsAppBusinessAccountsOperation = () =>
  ({
    name: "ListLinkedWhatsAppBusinessAccounts",
    method: "GET",
    path: "/v1/whatsapp/waba/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListLinkedWhatsAppBusinessAccountsInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListLinkedWhatsAppBusinessAccountsInput,
    output: ListLinkedWhatsAppBusinessAccountsResponseContent,
    errors: [
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/v1/tags/list",
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListTagsForResourceInput.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
    errors: [
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const listWhatsAppFlowAssetsOperation = () =>
  ({
    name: "ListWhatsAppFlowAssets",
    method: "GET",
    path: "/v1/whatsapp/flow/assets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListWhatsAppFlowAssetsInput.mapFields(
        pick(["nextToken", "maxResults", "id", "flowId"]),
      ),
    },
    input: ListWhatsAppFlowAssetsInput,
    output: ListWhatsAppFlowAssetsResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const listWhatsAppFlowsOperation = () =>
  ({
    name: "ListWhatsAppFlows",
    method: "GET",
    path: "/v1/whatsapp/flow/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListWhatsAppFlowsInput.mapFields(
        pick(["nextToken", "maxResults", "id"]),
      ),
    },
    input: ListWhatsAppFlowsInput,
    output: ListWhatsAppFlowsResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const listWhatsAppMessageTemplatesOperation = () =>
  ({
    name: "ListWhatsAppMessageTemplates",
    method: "GET",
    path: "/v1/whatsapp/template/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListWhatsAppMessageTemplatesInput.mapFields(
        pick(["nextToken", "maxResults", "id"]),
      ),
    },
    input: ListWhatsAppMessageTemplatesInput,
    output: ListWhatsAppMessageTemplatesResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const listWhatsAppTemplateLibraryOperation = () =>
  ({
    name: "ListWhatsAppTemplateLibrary",
    method: "POST",
    path: "/v1/whatsapp/template/library",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListWhatsAppTemplateLibraryInput.mapFields(pick(["id"])),
      payload: ListWhatsAppTemplateLibraryInput.mapFields(
        pick(["nextToken", "maxResults", "filters"]),
      ),
    },
    input: ListWhatsAppTemplateLibraryInput,
    output: ListWhatsAppTemplateLibraryResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const listWhatsAppUsernameSuggestionsOperation = () =>
  ({
    name: "ListWhatsAppUsernameSuggestions",
    method: "GET",
    path: "/v1/whatsapp/username/suggestions",
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListWhatsAppUsernameSuggestionsInput.mapFields(
        pick(["originationPhoneNumberId"]),
      ),
    },
    input: ListWhatsAppUsernameSuggestionsInput,
    output: ListWhatsAppUsernameSuggestionsResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const postWhatsAppMessageMediaOperation = () =>
  ({
    name: "PostWhatsAppMessageMedia",
    method: "POST",
    path: "/v1/whatsapp/media",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PostWhatsAppMessageMediaInput.mapFields(
        pick([
          "originationPhoneNumberId",
          "sourceS3File",
          "sourceS3PresignedUrl",
        ]),
      ),
    },
    input: PostWhatsAppMessageMediaInput,
    output: PostWhatsAppMessageMediaResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const publishWhatsAppFlowOperation = () =>
  ({
    name: "PublishWhatsAppFlow",
    method: "POST",
    path: "/v1/whatsapp/flow/publish",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PublishWhatsAppFlowInput.mapFields(pick(["id", "flowId"])),
    },
    input: PublishWhatsAppFlowInput,
    output: Empty(200),
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const putWhatsAppBusinessAccountEventDestinationsOperation = () =>
  ({
    name: "PutWhatsAppBusinessAccountEventDestinations",
    method: "PUT",
    path: "/v1/whatsapp/waba/eventdestinations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutWhatsAppBusinessAccountEventDestinationsInput.mapFields(
        pick(["eventDestinations", "id"]),
      ),
    },
    input: PutWhatsAppBusinessAccountEventDestinationsInput,
    output: Empty(200),
    errors: [
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const putWhatsAppBusinessPublicKeyOperation = () =>
  ({
    name: "PutWhatsAppBusinessPublicKey",
    method: "PUT",
    path: "/v1/whatsapp/business-public-key",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutWhatsAppBusinessPublicKeyInput.mapFields(
        pick(["businessPublicKey", "originationPhoneNumberId", "kmsKeyArn"]),
      ),
    },
    input: PutWhatsAppBusinessPublicKeyInput,
    output: Empty(200),
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const sendWhatsAppCallEventOperation = () =>
  ({
    name: "SendWhatsAppCallEvent",
    method: "POST",
    path: "/v1/whatsapp/call/event",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SendWhatsAppCallEventInput.mapFields(
        pick(["originationPhoneNumberId", "callEvent", "metaApiVersion"]),
      ),
    },
    input: SendWhatsAppCallEventInput,
    output: SendWhatsAppCallEventResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorConflictException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const sendWhatsAppConversionEventOperation = () =>
  ({
    name: "SendWhatsAppConversionEvent",
    method: "POST",
    path: "/v1/whatsapp/waba/dataset/events",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SendWhatsAppConversionEventInput.mapFields(
        pick(["eventData", "datasetId", "id"]),
      ),
    },
    input: SendWhatsAppConversionEventInput,
    output: SendWhatsAppConversionEventResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const sendWhatsAppMessageOperation = () =>
  ({
    name: "SendWhatsAppMessage",
    method: "POST",
    path: "/v1/whatsapp/send",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SendWhatsAppMessageInput.mapFields(
        pick(["originationPhoneNumberId", "metaApiVersion", "message"]),
      ),
    },
    input: SendWhatsAppMessageInput,
    output: SendWhatsAppMessageResponseContent,
    errors: [
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/v1/tags/tag-resource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: TagResourceInput.mapFields(pick(["resourceArn", "tags"])),
    },
    input: TagResourceInput,
    output: TagResourceResponseContent,
    errors: [
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/v1/tags/untag-resource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UntagResourceInput.mapFields(pick(["tagKeys", "resourceArn"])),
    },
    input: UntagResourceInput,
    output: UntagResourceResponseContent,
    errors: [
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const updateLinkedWhatsAppBusinessAccountPhoneNumberOperation = () =>
  ({
    name: "UpdateLinkedWhatsAppBusinessAccountPhoneNumber",
    method: "PUT",
    path: "/v1/whatsapp/waba/phone",
    rest: {
      status: 200,
    },
    requestFields: {
      query: UpdateLinkedWhatsAppBusinessAccountPhoneNumberInput.mapFields(
        pick(["id"]),
      ),
      payload: UpdateLinkedWhatsAppBusinessAccountPhoneNumberInput.mapFields(
        pick(["callSettings"]),
      ),
    },
    input: UpdateLinkedWhatsAppBusinessAccountPhoneNumberInput,
    output: UpdateLinkedWhatsAppBusinessAccountPhoneNumberResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const updateWhatsAppFlowOperation = () =>
  ({
    name: "UpdateWhatsAppFlow",
    method: "POST",
    path: "/v1/whatsapp/flow/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateWhatsAppFlowInput.mapFields(
        pick([
          "id",
          "categories",
          "endpointUri",
          "metaAppId",
          "flowId",
          "flowName",
        ]),
      ),
    },
    input: UpdateWhatsAppFlowInput,
    output: Empty(200),
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const updateWhatsAppFlowAssetsOperation = () =>
  ({
    name: "UpdateWhatsAppFlowAssets",
    method: "POST",
    path: "/v1/whatsapp/flow/assets/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateWhatsAppFlowAssetsInput.mapFields(
        pick(["flowJson", "id", "flowId"]),
      ),
    },
    input: UpdateWhatsAppFlowAssetsInput,
    output: UpdateWhatsAppFlowAssetsResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const updateWhatsAppMessageTemplateOperation = () =>
  ({
    name: "UpdateWhatsAppMessageTemplate",
    method: "POST",
    path: "/v1/whatsapp/template",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateWhatsAppMessageTemplateInput.mapFields(
        pick([
          "templateCategory",
          "templateLanguageCode",
          "templateName",
          "metaTemplateId",
          "id",
          "ctaUrlLinkTrackingOptedOut",
          "parameterFormat",
          "templateComponents",
        ]),
      ),
    },
    input: UpdateWhatsAppMessageTemplateInput,
    output: Empty(200),
    errors: [
      socialMessagingErrorAccessDeniedByMetaException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

const updateWhatsAppUsernameOperation = () =>
  ({
    name: "UpdateWhatsAppUsername",
    method: "POST",
    path: "/v1/whatsapp/username",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateWhatsAppUsernameInput.mapFields(
        pick(["transferAction", "originationPhoneNumberId", "username"]),
      ),
    },
    input: UpdateWhatsAppUsernameInput,
    output: UpdateWhatsAppUsernameResponseContent,
    errors: [
      socialMessagingErrorAccessDeniedException,
      socialMessagingErrorDependencyException,
      socialMessagingErrorInternalServiceException,
      socialMessagingErrorInvalidParametersException,
      socialMessagingErrorResourceNotFoundException,
      socialMessagingErrorThrottledRequestException,
      socialMessagingErrorValidationException,
    ],
  }) as const;

/** This is only used through the Amazon Web Services console during sign-up to associate your WhatsApp Business Account to your Amazon Web Services account. */
export const makeAssociateWhatsAppBusinessAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      associateWhatsAppBusinessAccountOperation(),
    ),
  );

/** Creates a Meta Conversions API dataset for a WhatsApp Business Account. */
export const makeCreateWhatsAppDataset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(createWhatsAppDatasetOperation()),
  );

/** Creates a new WhatsApp Flow. Flows enable businesses to create rich, interactive forms and experiences that users can complete without leaving WhatsApp. The Flow is created in DRAFT status. If publish is set to true and a valid flowJson is provided, the Flow is published immediately. */
export const makeCreateWhatsAppFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(createWhatsAppFlowOperation()),
  );

/** Creates a new WhatsApp message template from a custom definition. */
export const makeCreateWhatsAppMessageTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      createWhatsAppMessageTemplateOperation(),
    ),
  );

/** Creates a new WhatsApp message template using a template from Meta's template library. */
export const makeCreateWhatsAppMessageTemplateFromLibrary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      createWhatsAppMessageTemplateFromLibraryOperation(),
    ),
  );

/** Uploads media for use in a WhatsApp message template. */
export const makeCreateWhatsAppMessageTemplateMedia = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      createWhatsAppMessageTemplateMediaOperation(),
    ),
  );

/** Deletes a WhatsApp Flow permanently. Only Flows in DRAFT status can be deleted. Published or deprecated Flows cannot be deleted. Success means AWS accepted the request. */
export const makeDeleteWhatsAppFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(deleteWhatsAppFlowOperation()),
  );

/** Delete a media object from the WhatsApp service. If the object is still in an Amazon S3 bucket you should delete it from there too. */
export const makeDeleteWhatsAppMessageMedia = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      deleteWhatsAppMessageMediaOperation(),
    ),
  );

/** Deletes a WhatsApp message template. Success means AWS accepted the request. */
export const makeDeleteWhatsAppMessageTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      deleteWhatsAppMessageTemplateOperation(),
    ),
  );

/** Deletes the business username of a WhatsApp business phone number. Other businesses can then claim the username. Success means AWS accepted the request. */
export const makeDeleteWhatsAppUsername = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      deleteWhatsAppUsernameOperation(),
    ),
  );

/** Deprecates a published WhatsApp Flow, marking it as no longer recommended for use. The Flow must be in PUBLISHED status. This is an irreversible operation. Success means AWS accepted the request. */
export const makeDeprecateWhatsAppFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(deprecateWhatsAppFlowOperation()),
  );

/** Disassociate a WhatsApp Business Account (WABA) from your Amazon Web Services account. Success means AWS accepted the request. */
export const makeDisassociateWhatsAppBusinessAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      disassociateWhatsAppBusinessAccountOperation(),
    ),
  );

/** Get the details of your linked WhatsApp Business Account. */
export const makeGetLinkedWhatsAppBusinessAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      getLinkedWhatsAppBusinessAccountOperation(),
    ),
  );

/** Retrieve the WABA account id and phone number details of a WhatsApp business account phone number. */
export const makeGetLinkedWhatsAppBusinessAccountPhoneNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      getLinkedWhatsAppBusinessAccountPhoneNumberOperation(),
    ),
  );

/** Retrieves the business public key for a phone number and its signature status. */
export const makeGetWhatsAppBusinessPublicKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      getWhatsAppBusinessPublicKeyOperation(),
    ),
  );

/** Retrieves the current calling permission for a WhatsApp end user, along with the calling actions the business is allowed to take with that user. Provide the destination phone number or the business-scoped user ID to identify the end user. */
export const makeGetWhatsAppCallPermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      getWhatsAppCallPermissionOperation(),
    ),
  );

/** Retrieves the metadata and status of a WhatsApp Flow, including validation errors, preview information, and health status. */
export const makeGetWhatsAppFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(getWhatsAppFlowOperation()),
  );

/** Generates a web preview URL for testing a WhatsApp Flow before publishing. Preview URLs expire in 30 days and can be shared with stakeholders for review. */
export const makeGetWhatsAppFlowPreview = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      getWhatsAppFlowPreviewOperation(),
    ),
  );

/** Get a media file from the WhatsApp service. On successful completion the media file is retrieved from Meta and stored in the specified Amazon S3 bucket. Use either destinationS3File or destinationS3PresignedUrl for the destination. If both are used then an InvalidParameterException is returned. */
export const makeGetWhatsAppMessageMedia = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      getWhatsAppMessageMediaOperation(),
    ),
  );

/** Retrieves a specific WhatsApp message template. */
export const makeGetWhatsAppMessageTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      getWhatsAppMessageTemplateOperation(),
    ),
  );

/** List all WhatsApp Business Accounts linked to your Amazon Web Services account. This call returns one page. Use listLinkedWhatsAppBusinessAccountsPages to read subsequent pages. */
export const makeListLinkedWhatsAppBusinessAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      listLinkedWhatsAppBusinessAccountsOperation(),
    ),
  );

/** List all tags associated with a resource, such as a phone number or WABA. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(listTagsForResourceOperation()),
  );

/** Lists the assets (Flow JSON definition) of a WhatsApp Flow with presigned download URLs. Download URLs are generated by Meta and expire after a short period. This call returns one page. Use listWhatsAppFlowAssetsPages to read subsequent pages. */
export const makeListWhatsAppFlowAssets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      listWhatsAppFlowAssetsOperation(),
    ),
  );

/** Lists all WhatsApp Flows for a WhatsApp Business Account. Returns summary information including Flow ID, name, status, and categories. This call returns one page. Use listWhatsAppFlowsPages to read subsequent pages. */
export const makeListWhatsAppFlows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(listWhatsAppFlowsOperation()),
  );

/** Lists WhatsApp message templates for a specific WhatsApp Business Account. This call returns one page. Use listWhatsAppMessageTemplatesPages to read subsequent pages. */
export const makeListWhatsAppMessageTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      listWhatsAppMessageTemplatesOperation(),
    ),
  );

/** Lists templates available in Meta's template library for WhatsApp messaging. This call returns one page. Use listWhatsAppTemplateLibraryPages to read subsequent pages. */
export const makeListWhatsAppTemplateLibrary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      listWhatsAppTemplateLibraryOperation(),
    ),
  );

/** Lists the usernames that Meta has reserved for the business portfolio of a WhatsApp business phone number. A reserved username is more likely to be approved. To adopt one, call UpdateWhatsAppUsername. If a Facebook Page or Instagram account already uses a suggested username, you must link your phone number to that account first. */
export const makeListWhatsAppUsernameSuggestions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      listWhatsAppUsernameSuggestionsOperation(),
    ),
  );

/** Upload a media file to the WhatsApp service. Only the specified originationPhoneNumberId has the permissions to send the media file when using SendWhatsAppMessage. You must use either sourceS3File or sourceS3PresignedUrl for the source. If both or neither are specified then an InvalidParameterException is returned. */
export const makePostWhatsAppMessageMedia = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      postWhatsAppMessageMediaOperation(),
    ),
  );

/** Publishes a WhatsApp Flow, making it available for use in template messages. The Flow must be in DRAFT status with valid Flow JSON that passes Meta's validation. This is an irreversible operation. Success means AWS accepted the request. */
export const makePublishWhatsAppFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(publishWhatsAppFlowOperation()),
  );

/** Add an event destination to log event data from WhatsApp for a WhatsApp Business Account (WABA). A WABA can only have one event destination at a time. All resources associated with the WABA use the same event destination. Success means AWS accepted the request. */
export const makePutWhatsAppBusinessAccountEventDestinations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      putWhatsAppBusinessAccountEventDestinationsOperation(),
    ),
  );

/** Sets the business public key used to encrypt the data exchanged with the endpoint of a data exchange Flow. Success means AWS accepted the request. */
export const makePutWhatsAppBusinessPublicKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      putWhatsAppBusinessPublicKeyOperation(),
    ),
  );

/** Sends a WhatsApp calling event, such as connecting or terminating a call, for a business phone number. This operation passes the event through to Meta. To use this operation, the origination phone number must belong to a WhatsApp Business Account that is linked to your Amazon Web Services account. */
export const makeSendWhatsAppCallEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(sendWhatsAppCallEventOperation()),
  );

/** Sends a conversion event to Meta's Conversions API for the specified WhatsApp Business Account dataset. */
export const makeSendWhatsAppConversionEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      sendWhatsAppConversionEventOperation(),
    ),
  );

/** Send a WhatsApp message. For examples of sending a message using the Amazon Web Services CLI, see Sending messages in the Amazon Web Services End User Messaging Social User Guide . */
export const makeSendWhatsAppMessage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(sendWhatsAppMessageOperation()),
  );

/** Adds or overwrites only the specified tags for the specified resource. When you specify an existing tag key, the value is overwritten with the new value. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(tagResourceOperation()),
  );

/** Removes the specified tags from a resource. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(untagResourceOperation()),
  );

/** Updates the calling settings for a linked WhatsApp business phone number, such as whether calling is enabled and the hours during which the business accepts calls. */
export const makeUpdateLinkedWhatsAppBusinessAccountPhoneNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      updateLinkedWhatsAppBusinessAccountPhoneNumberOperation(),
    ),
  );

/** Updates the metadata of a WhatsApp Flow, such as its name or categories. This does not update the Flow JSON definition. Use UpdateWhatsAppFlowAssets to update the Flow JSON. Success means AWS accepted the request. */
export const makeUpdateWhatsAppFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(updateWhatsAppFlowOperation()),
  );

/** Updates the Flow JSON definition (assets) of a WhatsApp Flow. Updating a published Flow's assets reverts it to DRAFT status, requiring re-publishing. */
export const makeUpdateWhatsAppFlowAssets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      updateWhatsAppFlowAssetsOperation(),
    ),
  );

/** Updates an existing WhatsApp message template. Success means AWS accepted the request. */
export const makeUpdateWhatsAppMessageTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      updateWhatsAppMessageTemplateOperation(),
    ),
  );

/** Adopts or changes the business username of a WhatsApp business phone number. A phone number can have only one username, and usernames are unique across WhatsApp. */
export const makeUpdateWhatsAppUsername = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      updateWhatsAppUsernameOperation(),
    ),
  );

/** The makeSocialMessagingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSocialMessagingClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(socialMessagingService);
    const bindOperationPages = aws.bindOperationPages(socialMessagingService);
    const listLinkedWhatsAppBusinessAccountsOperationDefinition =
      listLinkedWhatsAppBusinessAccountsOperation();
    const listWhatsAppFlowAssetsOperationDefinition =
      listWhatsAppFlowAssetsOperation();
    const listWhatsAppFlowsOperationDefinition = listWhatsAppFlowsOperation();
    const listWhatsAppMessageTemplatesOperationDefinition =
      listWhatsAppMessageTemplatesOperation();
    const listWhatsAppTemplateLibraryOperationDefinition =
      listWhatsAppTemplateLibraryOperation();
    return {
      /** This is only used through the Amazon Web Services console during sign-up to associate your WhatsApp Business Account to your Amazon Web Services account. */
      associateWhatsAppBusinessAccount: bindOperation(
        associateWhatsAppBusinessAccountOperation(),
      ),
      /** Creates a Meta Conversions API dataset for a WhatsApp Business Account. */
      createWhatsAppDataset: bindOperation(createWhatsAppDatasetOperation()),
      /** Creates a new WhatsApp Flow. Flows enable businesses to create rich, interactive forms and experiences that users can complete without leaving WhatsApp. The Flow is created in DRAFT status. If publish is set to true and a valid flowJson is provided, the Flow is published immediately. */
      createWhatsAppFlow: bindOperation(createWhatsAppFlowOperation()),
      /** Creates a new WhatsApp message template from a custom definition. */
      createWhatsAppMessageTemplate: bindOperation(
        createWhatsAppMessageTemplateOperation(),
      ),
      /** Creates a new WhatsApp message template using a template from Meta's template library. */
      createWhatsAppMessageTemplateFromLibrary: bindOperation(
        createWhatsAppMessageTemplateFromLibraryOperation(),
      ),
      /** Uploads media for use in a WhatsApp message template. */
      createWhatsAppMessageTemplateMedia: bindOperation(
        createWhatsAppMessageTemplateMediaOperation(),
      ),
      /** Deletes a WhatsApp Flow permanently. Only Flows in DRAFT status can be deleted. Published or deprecated Flows cannot be deleted. Success means AWS accepted the request. */
      deleteWhatsAppFlow: bindOperation(deleteWhatsAppFlowOperation()),
      /** Delete a media object from the WhatsApp service. If the object is still in an Amazon S3 bucket you should delete it from there too. */
      deleteWhatsAppMessageMedia: bindOperation(
        deleteWhatsAppMessageMediaOperation(),
      ),
      /** Deletes a WhatsApp message template. Success means AWS accepted the request. */
      deleteWhatsAppMessageTemplate: bindOperation(
        deleteWhatsAppMessageTemplateOperation(),
      ),
      /** Deletes the business username of a WhatsApp business phone number. Other businesses can then claim the username. Success means AWS accepted the request. */
      deleteWhatsAppUsername: bindOperation(deleteWhatsAppUsernameOperation()),
      /** Deprecates a published WhatsApp Flow, marking it as no longer recommended for use. The Flow must be in PUBLISHED status. This is an irreversible operation. Success means AWS accepted the request. */
      deprecateWhatsAppFlow: bindOperation(deprecateWhatsAppFlowOperation()),
      /** Disassociate a WhatsApp Business Account (WABA) from your Amazon Web Services account. Success means AWS accepted the request. */
      disassociateWhatsAppBusinessAccount: bindOperation(
        disassociateWhatsAppBusinessAccountOperation(),
      ),
      /** Get the details of your linked WhatsApp Business Account. */
      getLinkedWhatsAppBusinessAccount: bindOperation(
        getLinkedWhatsAppBusinessAccountOperation(),
      ),
      /** Retrieve the WABA account id and phone number details of a WhatsApp business account phone number. */
      getLinkedWhatsAppBusinessAccountPhoneNumber: bindOperation(
        getLinkedWhatsAppBusinessAccountPhoneNumberOperation(),
      ),
      /** Retrieves the business public key for a phone number and its signature status. */
      getWhatsAppBusinessPublicKey: bindOperation(
        getWhatsAppBusinessPublicKeyOperation(),
      ),
      /** Retrieves the current calling permission for a WhatsApp end user, along with the calling actions the business is allowed to take with that user. Provide the destination phone number or the business-scoped user ID to identify the end user. */
      getWhatsAppCallPermission: bindOperation(
        getWhatsAppCallPermissionOperation(),
      ),
      /** Retrieves the metadata and status of a WhatsApp Flow, including validation errors, preview information, and health status. */
      getWhatsAppFlow: bindOperation(getWhatsAppFlowOperation()),
      /** Generates a web preview URL for testing a WhatsApp Flow before publishing. Preview URLs expire in 30 days and can be shared with stakeholders for review. */
      getWhatsAppFlowPreview: bindOperation(getWhatsAppFlowPreviewOperation()),
      /** Get a media file from the WhatsApp service. On successful completion the media file is retrieved from Meta and stored in the specified Amazon S3 bucket. Use either destinationS3File or destinationS3PresignedUrl for the destination. If both are used then an InvalidParameterException is returned. */
      getWhatsAppMessageMedia: bindOperation(
        getWhatsAppMessageMediaOperation(),
      ),
      /** Retrieves a specific WhatsApp message template. */
      getWhatsAppMessageTemplate: bindOperation(
        getWhatsAppMessageTemplateOperation(),
      ),
      /** List all WhatsApp Business Accounts linked to your Amazon Web Services account. This call returns one page. Use listLinkedWhatsAppBusinessAccountsPages to read subsequent pages. */
      listLinkedWhatsAppBusinessAccounts: bindOperation(
        listLinkedWhatsAppBusinessAccountsOperationDefinition,
      ),
      /** List all tags associated with a resource, such as a phone number or WABA. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists the assets (Flow JSON definition) of a WhatsApp Flow with presigned download URLs. Download URLs are generated by Meta and expire after a short period. This call returns one page. Use listWhatsAppFlowAssetsPages to read subsequent pages. */
      listWhatsAppFlowAssets: bindOperation(
        listWhatsAppFlowAssetsOperationDefinition,
      ),
      /** Lists all WhatsApp Flows for a WhatsApp Business Account. Returns summary information including Flow ID, name, status, and categories. This call returns one page. Use listWhatsAppFlowsPages to read subsequent pages. */
      listWhatsAppFlows: bindOperation(listWhatsAppFlowsOperationDefinition),
      /** Lists WhatsApp message templates for a specific WhatsApp Business Account. This call returns one page. Use listWhatsAppMessageTemplatesPages to read subsequent pages. */
      listWhatsAppMessageTemplates: bindOperation(
        listWhatsAppMessageTemplatesOperationDefinition,
      ),
      /** Lists templates available in Meta's template library for WhatsApp messaging. This call returns one page. Use listWhatsAppTemplateLibraryPages to read subsequent pages. */
      listWhatsAppTemplateLibrary: bindOperation(
        listWhatsAppTemplateLibraryOperationDefinition,
      ),
      /** Lists the usernames that Meta has reserved for the business portfolio of a WhatsApp business phone number. A reserved username is more likely to be approved. To adopt one, call UpdateWhatsAppUsername. If a Facebook Page or Instagram account already uses a suggested username, you must link your phone number to that account first. */
      listWhatsAppUsernameSuggestions: bindOperation(
        listWhatsAppUsernameSuggestionsOperation(),
      ),
      /** Upload a media file to the WhatsApp service. Only the specified originationPhoneNumberId has the permissions to send the media file when using SendWhatsAppMessage. You must use either sourceS3File or sourceS3PresignedUrl for the source. If both or neither are specified then an InvalidParameterException is returned. */
      postWhatsAppMessageMedia: bindOperation(
        postWhatsAppMessageMediaOperation(),
      ),
      /** Publishes a WhatsApp Flow, making it available for use in template messages. The Flow must be in DRAFT status with valid Flow JSON that passes Meta's validation. This is an irreversible operation. Success means AWS accepted the request. */
      publishWhatsAppFlow: bindOperation(publishWhatsAppFlowOperation()),
      /** Add an event destination to log event data from WhatsApp for a WhatsApp Business Account (WABA). A WABA can only have one event destination at a time. All resources associated with the WABA use the same event destination. Success means AWS accepted the request. */
      putWhatsAppBusinessAccountEventDestinations: bindOperation(
        putWhatsAppBusinessAccountEventDestinationsOperation(),
      ),
      /** Sets the business public key used to encrypt the data exchanged with the endpoint of a data exchange Flow. Success means AWS accepted the request. */
      putWhatsAppBusinessPublicKey: bindOperation(
        putWhatsAppBusinessPublicKeyOperation(),
      ),
      /** Sends a WhatsApp calling event, such as connecting or terminating a call, for a business phone number. This operation passes the event through to Meta. To use this operation, the origination phone number must belong to a WhatsApp Business Account that is linked to your Amazon Web Services account. */
      sendWhatsAppCallEvent: bindOperation(sendWhatsAppCallEventOperation()),
      /** Sends a conversion event to Meta's Conversions API for the specified WhatsApp Business Account dataset. */
      sendWhatsAppConversionEvent: bindOperation(
        sendWhatsAppConversionEventOperation(),
      ),
      /** Send a WhatsApp message. For examples of sending a message using the Amazon Web Services CLI, see Sending messages in the Amazon Web Services End User Messaging Social User Guide . */
      sendWhatsAppMessage: bindOperation(sendWhatsAppMessageOperation()),
      /** Adds or overwrites only the specified tags for the specified resource. When you specify an existing tag key, the value is overwritten with the new value. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from a resource. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the calling settings for a linked WhatsApp business phone number, such as whether calling is enabled and the hours during which the business accepts calls. */
      updateLinkedWhatsAppBusinessAccountPhoneNumber: bindOperation(
        updateLinkedWhatsAppBusinessAccountPhoneNumberOperation(),
      ),
      /** Updates the metadata of a WhatsApp Flow, such as its name or categories. This does not update the Flow JSON definition. Use UpdateWhatsAppFlowAssets to update the Flow JSON. Success means AWS accepted the request. */
      updateWhatsAppFlow: bindOperation(updateWhatsAppFlowOperation()),
      /** Updates the Flow JSON definition (assets) of a WhatsApp Flow. Updating a published Flow's assets reverts it to DRAFT status, requiring re-publishing. */
      updateWhatsAppFlowAssets: bindOperation(
        updateWhatsAppFlowAssetsOperation(),
      ),
      /** Updates an existing WhatsApp message template. Success means AWS accepted the request. */
      updateWhatsAppMessageTemplate: bindOperation(
        updateWhatsAppMessageTemplateOperation(),
      ),
      /** Adopts or changes the business username of a WhatsApp business phone number. A phone number can have only one username, and usernames are unique across WhatsApp. */
      updateWhatsAppUsername: bindOperation(updateWhatsAppUsernameOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLinkedWhatsAppBusinessAccountsPages: bindOperationPages(
        listLinkedWhatsAppBusinessAccountsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWhatsAppFlowAssetsPages: bindOperationPages(
        listWhatsAppFlowAssetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWhatsAppFlowsPages: bindOperationPages(
        listWhatsAppFlowsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWhatsAppMessageTemplatesPages: bindOperationPages(
        listWhatsAppMessageTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWhatsAppTemplateLibraryPages: bindOperationPages(
        listWhatsAppTemplateLibraryOperationDefinition,
      ),
    };
  },
);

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
  AccessDeniedByMetaException as Schemas_AccessDeniedByMetaException,
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateWhatsAppBusinessAccountInput as Schemas_AssociateWhatsAppBusinessAccountInput,
  AssociateWhatsAppBusinessAccountResponseContent as Schemas_AssociateWhatsAppBusinessAccountResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateWhatsAppDatasetInput as Schemas_CreateWhatsAppDatasetInput,
  CreateWhatsAppDatasetResponseContent as Schemas_CreateWhatsAppDatasetResponseContent,
  CreateWhatsAppFlowInput as Schemas_CreateWhatsAppFlowInput,
  CreateWhatsAppFlowResponseContent as Schemas_CreateWhatsAppFlowResponseContent,
  CreateWhatsAppMessageTemplateFromLibraryInput as Schemas_CreateWhatsAppMessageTemplateFromLibraryInput,
  CreateWhatsAppMessageTemplateFromLibraryResponseContent as Schemas_CreateWhatsAppMessageTemplateFromLibraryResponseContent,
  CreateWhatsAppMessageTemplateInput as Schemas_CreateWhatsAppMessageTemplateInput,
  CreateWhatsAppMessageTemplateMediaInput as Schemas_CreateWhatsAppMessageTemplateMediaInput,
  CreateWhatsAppMessageTemplateMediaResponseContent as Schemas_CreateWhatsAppMessageTemplateMediaResponseContent,
  CreateWhatsAppMessageTemplateResponseContent as Schemas_CreateWhatsAppMessageTemplateResponseContent,
  DeleteWhatsAppFlowInput as Schemas_DeleteWhatsAppFlowInput,
  DeleteWhatsAppMessageMediaInput as Schemas_DeleteWhatsAppMessageMediaInput,
  DeleteWhatsAppMessageMediaResponseContent as Schemas_DeleteWhatsAppMessageMediaResponseContent,
  DeleteWhatsAppMessageTemplateInput as Schemas_DeleteWhatsAppMessageTemplateInput,
  DependencyException as Schemas_DependencyException,
  DeprecateWhatsAppFlowInput as Schemas_DeprecateWhatsAppFlowInput,
  DisassociateWhatsAppBusinessAccountInput as Schemas_DisassociateWhatsAppBusinessAccountInput,
  GetLinkedWhatsAppBusinessAccountInput as Schemas_GetLinkedWhatsAppBusinessAccountInput,
  GetLinkedWhatsAppBusinessAccountPhoneNumberInput as Schemas_GetLinkedWhatsAppBusinessAccountPhoneNumberInput,
  GetLinkedWhatsAppBusinessAccountPhoneNumberResponseContent as Schemas_GetLinkedWhatsAppBusinessAccountPhoneNumberResponseContent,
  GetLinkedWhatsAppBusinessAccountResponseContent as Schemas_GetLinkedWhatsAppBusinessAccountResponseContent,
  GetWhatsAppBusinessPublicKeyInput as Schemas_GetWhatsAppBusinessPublicKeyInput,
  GetWhatsAppBusinessPublicKeyResponseContent as Schemas_GetWhatsAppBusinessPublicKeyResponseContent,
  GetWhatsAppCallPermissionInput as Schemas_GetWhatsAppCallPermissionInput,
  GetWhatsAppCallPermissionResponseContent as Schemas_GetWhatsAppCallPermissionResponseContent,
  GetWhatsAppFlowInput as Schemas_GetWhatsAppFlowInput,
  GetWhatsAppFlowPreviewInput as Schemas_GetWhatsAppFlowPreviewInput,
  GetWhatsAppFlowPreviewResponseContent as Schemas_GetWhatsAppFlowPreviewResponseContent,
  GetWhatsAppFlowResponseContent as Schemas_GetWhatsAppFlowResponseContent,
  GetWhatsAppMessageMediaInput as Schemas_GetWhatsAppMessageMediaInput,
  GetWhatsAppMessageMediaResponseContent as Schemas_GetWhatsAppMessageMediaResponseContent,
  GetWhatsAppMessageTemplateInput as Schemas_GetWhatsAppMessageTemplateInput,
  GetWhatsAppMessageTemplateResponseContent as Schemas_GetWhatsAppMessageTemplateResponseContent,
  InternalServiceException as Schemas_InternalServiceException,
  InvalidParametersException as Schemas_InvalidParametersException,
  LimitExceededException as Schemas_LimitExceededException,
  ListLinkedWhatsAppBusinessAccountsInput as Schemas_ListLinkedWhatsAppBusinessAccountsInput,
  ListLinkedWhatsAppBusinessAccountsResponseContent as Schemas_ListLinkedWhatsAppBusinessAccountsResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListWhatsAppFlowAssetsInput as Schemas_ListWhatsAppFlowAssetsInput,
  ListWhatsAppFlowAssetsResponseContent as Schemas_ListWhatsAppFlowAssetsResponseContent,
  ListWhatsAppFlowsInput as Schemas_ListWhatsAppFlowsInput,
  ListWhatsAppFlowsResponseContent as Schemas_ListWhatsAppFlowsResponseContent,
  ListWhatsAppMessageTemplatesInput as Schemas_ListWhatsAppMessageTemplatesInput,
  ListWhatsAppMessageTemplatesResponseContent as Schemas_ListWhatsAppMessageTemplatesResponseContent,
  ListWhatsAppTemplateLibraryInput as Schemas_ListWhatsAppTemplateLibraryInput,
  ListWhatsAppTemplateLibraryResponseContent as Schemas_ListWhatsAppTemplateLibraryResponseContent,
  PostWhatsAppMessageMediaInput as Schemas_PostWhatsAppMessageMediaInput,
  PostWhatsAppMessageMediaResponseContent as Schemas_PostWhatsAppMessageMediaResponseContent,
  PublishWhatsAppFlowInput as Schemas_PublishWhatsAppFlowInput,
  PutWhatsAppBusinessAccountEventDestinationsInput as Schemas_PutWhatsAppBusinessAccountEventDestinationsInput,
  PutWhatsAppBusinessPublicKeyInput as Schemas_PutWhatsAppBusinessPublicKeyInput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SendWhatsAppCallEventInput as Schemas_SendWhatsAppCallEventInput,
  SendWhatsAppCallEventResponseContent as Schemas_SendWhatsAppCallEventResponseContent,
  SendWhatsAppConversionEventInput as Schemas_SendWhatsAppConversionEventInput,
  SendWhatsAppConversionEventResponseContent as Schemas_SendWhatsAppConversionEventResponseContent,
  SendWhatsAppMessageInput as Schemas_SendWhatsAppMessageInput,
  SendWhatsAppMessageResponseContent as Schemas_SendWhatsAppMessageResponseContent,
  TagResourceInput as Schemas_TagResourceInput,
  TagResourceResponseContent as Schemas_TagResourceResponseContent,
  ThrottledRequestException as Schemas_ThrottledRequestException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UntagResourceResponseContent as Schemas_UntagResourceResponseContent,
  UpdateLinkedWhatsAppBusinessAccountPhoneNumberInput as Schemas_UpdateLinkedWhatsAppBusinessAccountPhoneNumberInput,
  UpdateLinkedWhatsAppBusinessAccountPhoneNumberResponseContent as Schemas_UpdateLinkedWhatsAppBusinessAccountPhoneNumberResponseContent,
  UpdateWhatsAppFlowAssetsInput as Schemas_UpdateWhatsAppFlowAssetsInput,
  UpdateWhatsAppFlowAssetsResponseContent as Schemas_UpdateWhatsAppFlowAssetsResponseContent,
  UpdateWhatsAppFlowInput as Schemas_UpdateWhatsAppFlowInput,
  UpdateWhatsAppMessageTemplateInput as Schemas_UpdateWhatsAppMessageTemplateInput,
  ValidationException as Schemas_ValidationException,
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
  schema: Schemas_DependencyException,
};

const socialMessagingErrorInvalidParametersException = {
  name: "InvalidParametersException",
  retryable: null,
  schema: Schemas_InvalidParametersException,
};

const socialMessagingErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const socialMessagingErrorThrottledRequestException = {
  name: "ThrottledRequestException",
  retryable: {},
  schema: Schemas_ThrottledRequestException,
};

const socialMessagingErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const socialMessagingErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const socialMessagingErrorAccessDeniedByMetaException = {
  name: "AccessDeniedByMetaException",
  retryable: null,
  schema: Schemas_AccessDeniedByMetaException,
};

const socialMessagingErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: {},
  schema: Schemas_InternalServiceException,
};

const socialMessagingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const socialMessagingErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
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
      payload: Schemas_AssociateWhatsAppBusinessAccountInput.mapFields(
        FxStruct_pick(["setupFinalization", "signupCallback"]),
      ),
    },
    input: Schemas_AssociateWhatsAppBusinessAccountInput,
    output: Schemas_AssociateWhatsAppBusinessAccountResponseContent,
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
      payload: Schemas_CreateWhatsAppDatasetInput.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_CreateWhatsAppDatasetInput,
    output: Schemas_CreateWhatsAppDatasetResponseContent,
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
      payload: Schemas_CreateWhatsAppFlowInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateWhatsAppFlowInput,
    output: Schemas_CreateWhatsAppFlowResponseContent,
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
      payload: Schemas_CreateWhatsAppMessageTemplateInput.mapFields(
        FxStruct_pick(["templateDefinition", "id"]),
      ),
    },
    input: Schemas_CreateWhatsAppMessageTemplateInput,
    output: Schemas_CreateWhatsAppMessageTemplateResponseContent,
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
      payload: Schemas_CreateWhatsAppMessageTemplateFromLibraryInput.mapFields(
        FxStruct_pick(["metaLibraryTemplate", "id"]),
      ),
    },
    input: Schemas_CreateWhatsAppMessageTemplateFromLibraryInput,
    output: Schemas_CreateWhatsAppMessageTemplateFromLibraryResponseContent,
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
      payload: Schemas_CreateWhatsAppMessageTemplateMediaInput.mapFields(
        FxStruct_pick(["id", "sourceS3File"]),
      ),
    },
    input: Schemas_CreateWhatsAppMessageTemplateMediaInput,
    output: Schemas_CreateWhatsAppMessageTemplateMediaResponseContent,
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
      query: Schemas_DeleteWhatsAppFlowInput.mapFields(
        FxStruct_pick(["id", "flowId"]),
      ),
    },
    input: Schemas_DeleteWhatsAppFlowInput,
    output: HttpApiSchema_Empty(200),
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
      query: Schemas_DeleteWhatsAppMessageMediaInput.mapFields(
        FxStruct_pick(["originationPhoneNumberId", "mediaId"]),
      ),
    },
    input: Schemas_DeleteWhatsAppMessageMediaInput,
    output: Schemas_DeleteWhatsAppMessageMediaResponseContent,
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
      query: Schemas_DeleteWhatsAppMessageTemplateInput.mapFields(
        FxStruct_pick([
          "deleteAllLanguages",
          "templateName",
          "metaTemplateId",
          "id",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          deleteAllLanguages: "deleteAllTemplates",
        }),
      ),
    },
    input: Schemas_DeleteWhatsAppMessageTemplateInput,
    output: HttpApiSchema_Empty(200),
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

const deprecateWhatsAppFlowOperation = () =>
  ({
    name: "DeprecateWhatsAppFlow",
    method: "POST",
    path: "/v1/whatsapp/flow/deprecate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeprecateWhatsAppFlowInput.mapFields(
        FxStruct_pick(["id", "flowId"]),
      ),
    },
    input: Schemas_DeprecateWhatsAppFlowInput,
    output: HttpApiSchema_Empty(200),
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
      query: Schemas_DisassociateWhatsAppBusinessAccountInput.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_DisassociateWhatsAppBusinessAccountInput,
    output: HttpApiSchema_Empty(200),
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
      query: Schemas_GetLinkedWhatsAppBusinessAccountInput.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_GetLinkedWhatsAppBusinessAccountInput,
    output: Schemas_GetLinkedWhatsAppBusinessAccountResponseContent,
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
      query: Schemas_GetLinkedWhatsAppBusinessAccountPhoneNumberInput.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_GetLinkedWhatsAppBusinessAccountPhoneNumberInput,
    output: Schemas_GetLinkedWhatsAppBusinessAccountPhoneNumberResponseContent,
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
      query: Schemas_GetWhatsAppBusinessPublicKeyInput.mapFields(
        FxStruct_pick(["originationPhoneNumberId"]),
      ),
    },
    input: Schemas_GetWhatsAppBusinessPublicKeyInput,
    output: Schemas_GetWhatsAppBusinessPublicKeyResponseContent,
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
      payload: Schemas_GetWhatsAppCallPermissionInput.mapFields(
        FxStruct_pick([
          "originationPhoneNumberId",
          "destinationPhoneNumber",
          "endUserBsuid",
        ]),
      ),
    },
    input: Schemas_GetWhatsAppCallPermissionInput,
    output: Schemas_GetWhatsAppCallPermissionResponseContent,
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
      query: Schemas_GetWhatsAppFlowInput.mapFields(
        FxStruct_pick(["id", "flowId"]),
      ),
    },
    input: Schemas_GetWhatsAppFlowInput,
    output: Schemas_GetWhatsAppFlowResponseContent,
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
      query: Schemas_GetWhatsAppFlowPreviewInput.mapFields(
        FxStruct_pick(["id", "invalidate", "flowId"]),
      ),
    },
    input: Schemas_GetWhatsAppFlowPreviewInput,
    output: Schemas_GetWhatsAppFlowPreviewResponseContent,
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
      payload: Schemas_GetWhatsAppMessageMediaInput.mapFields(
        FxStruct_pick([
          "originationPhoneNumberId",
          "destinationS3File",
          "metadataOnly",
          "destinationS3PresignedUrl",
          "mediaId",
        ]),
      ),
    },
    input: Schemas_GetWhatsAppMessageMediaInput,
    output: Schemas_GetWhatsAppMessageMediaResponseContent,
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
      query: Schemas_GetWhatsAppMessageTemplateInput.mapFields(
        FxStruct_pick([
          "templateLanguageCode",
          "templateName",
          "metaTemplateId",
          "id",
        ]),
      ),
    },
    input: Schemas_GetWhatsAppMessageTemplateInput,
    output: Schemas_GetWhatsAppMessageTemplateResponseContent,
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
      query: Schemas_ListLinkedWhatsAppBusinessAccountsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListLinkedWhatsAppBusinessAccountsInput,
    output: Schemas_ListLinkedWhatsAppBusinessAccountsResponseContent,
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
      query: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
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
      query: Schemas_ListWhatsAppFlowAssetsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "id", "flowId"]),
      ),
    },
    input: Schemas_ListWhatsAppFlowAssetsInput,
    output: Schemas_ListWhatsAppFlowAssetsResponseContent,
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
      query: Schemas_ListWhatsAppFlowsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "id"]),
      ),
    },
    input: Schemas_ListWhatsAppFlowsInput,
    output: Schemas_ListWhatsAppFlowsResponseContent,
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
      query: Schemas_ListWhatsAppMessageTemplatesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "id"]),
      ),
    },
    input: Schemas_ListWhatsAppMessageTemplatesInput,
    output: Schemas_ListWhatsAppMessageTemplatesResponseContent,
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
      query: Schemas_ListWhatsAppTemplateLibraryInput.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_ListWhatsAppTemplateLibraryInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "filters"]),
      ),
    },
    input: Schemas_ListWhatsAppTemplateLibraryInput,
    output: Schemas_ListWhatsAppTemplateLibraryResponseContent,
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

const postWhatsAppMessageMediaOperation = () =>
  ({
    name: "PostWhatsAppMessageMedia",
    method: "POST",
    path: "/v1/whatsapp/media",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PostWhatsAppMessageMediaInput.mapFields(
        FxStruct_pick([
          "originationPhoneNumberId",
          "sourceS3File",
          "sourceS3PresignedUrl",
        ]),
      ),
    },
    input: Schemas_PostWhatsAppMessageMediaInput,
    output: Schemas_PostWhatsAppMessageMediaResponseContent,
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
      payload: Schemas_PublishWhatsAppFlowInput.mapFields(
        FxStruct_pick(["id", "flowId"]),
      ),
    },
    input: Schemas_PublishWhatsAppFlowInput,
    output: HttpApiSchema_Empty(200),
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
      payload:
        Schemas_PutWhatsAppBusinessAccountEventDestinationsInput.mapFields(
          FxStruct_pick(["eventDestinations", "id"]),
        ),
    },
    input: Schemas_PutWhatsAppBusinessAccountEventDestinationsInput,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_PutWhatsAppBusinessPublicKeyInput.mapFields(
        FxStruct_pick([
          "businessPublicKey",
          "originationPhoneNumberId",
          "kmsKeyArn",
        ]),
      ),
    },
    input: Schemas_PutWhatsAppBusinessPublicKeyInput,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_SendWhatsAppCallEventInput.mapFields(
        FxStruct_pick([
          "originationPhoneNumberId",
          "callEvent",
          "metaApiVersion",
        ]),
      ),
    },
    input: Schemas_SendWhatsAppCallEventInput,
    output: Schemas_SendWhatsAppCallEventResponseContent,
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
      payload: Schemas_SendWhatsAppConversionEventInput.mapFields(
        FxStruct_pick(["eventData", "datasetId", "id"]),
      ),
    },
    input: Schemas_SendWhatsAppConversionEventInput,
    output: Schemas_SendWhatsAppConversionEventResponseContent,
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
      payload: Schemas_SendWhatsAppMessageInput.mapFields(
        FxStruct_pick([
          "originationPhoneNumberId",
          "metaApiVersion",
          "message",
        ]),
      ),
    },
    input: Schemas_SendWhatsAppMessageInput,
    output: Schemas_SendWhatsAppMessageResponseContent,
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
      payload: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["resourceArn", "tags"]),
      ),
    },
    input: Schemas_TagResourceInput,
    output: Schemas_TagResourceResponseContent,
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
      payload: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["tagKeys", "resourceArn"]),
      ),
    },
    input: Schemas_UntagResourceInput,
    output: Schemas_UntagResourceResponseContent,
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
      query:
        Schemas_UpdateLinkedWhatsAppBusinessAccountPhoneNumberInput.mapFields(
          FxStruct_pick(["id"]),
        ),
      payload:
        Schemas_UpdateLinkedWhatsAppBusinessAccountPhoneNumberInput.mapFields(
          FxStruct_pick(["callSettings"]),
        ),
    },
    input: Schemas_UpdateLinkedWhatsAppBusinessAccountPhoneNumberInput,
    output:
      Schemas_UpdateLinkedWhatsAppBusinessAccountPhoneNumberResponseContent,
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
      payload: Schemas_UpdateWhatsAppFlowInput.mapFields(
        FxStruct_pick([
          "id",
          "categories",
          "endpointUri",
          "metaAppId",
          "flowId",
          "flowName",
        ]),
      ),
    },
    input: Schemas_UpdateWhatsAppFlowInput,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_UpdateWhatsAppFlowAssetsInput.mapFields(
        FxStruct_pick(["flowJson", "id", "flowId"]),
      ),
    },
    input: Schemas_UpdateWhatsAppFlowAssetsInput,
    output: Schemas_UpdateWhatsAppFlowAssetsResponseContent,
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
      payload: Schemas_UpdateWhatsAppMessageTemplateInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateWhatsAppMessageTemplateInput,
    output: HttpApiSchema_Empty(200),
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

/** This is only used through the Amazon Web Services console during sign-up to associate your WhatsApp Business Account to your Amazon Web Services account. */
export const makeAssociateWhatsAppBusinessAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      associateWhatsAppBusinessAccountOperation(),
    ),
  );

/** Creates a Meta Conversions API dataset for a WhatsApp Business Account. */
export const makeCreateWhatsAppDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(createWhatsAppDatasetOperation()),
  );

/** Creates a new WhatsApp Flow. Flows enable businesses to create rich, interactive forms and experiences that users can complete without leaving WhatsApp. The Flow is created in DRAFT status. If publish is set to true and a valid flowJson is provided, the Flow is published immediately. */
export const makeCreateWhatsAppFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(createWhatsAppFlowOperation()),
  );

/** Creates a new WhatsApp message template from a custom definition. */
export const makeCreateWhatsAppMessageTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      createWhatsAppMessageTemplateOperation(),
    ),
  );

/** Creates a new WhatsApp message template using a template from Meta's template library. */
export const makeCreateWhatsAppMessageTemplateFromLibrary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      createWhatsAppMessageTemplateFromLibraryOperation(),
    ),
  );

/** Uploads media for use in a WhatsApp message template. */
export const makeCreateWhatsAppMessageTemplateMedia = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      createWhatsAppMessageTemplateMediaOperation(),
    ),
  );

/** Deletes a WhatsApp Flow permanently. Only Flows in DRAFT status can be deleted. Published or deprecated Flows cannot be deleted. Success means AWS accepted the request. */
export const makeDeleteWhatsAppFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(deleteWhatsAppFlowOperation()),
  );

/** Delete a media object from the WhatsApp service. If the object is still in an Amazon S3 bucket you should delete it from there too. */
export const makeDeleteWhatsAppMessageMedia = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      deleteWhatsAppMessageMediaOperation(),
    ),
  );

/** Deletes a WhatsApp message template. Success means AWS accepted the request. */
export const makeDeleteWhatsAppMessageTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      deleteWhatsAppMessageTemplateOperation(),
    ),
  );

/** Deprecates a published WhatsApp Flow, marking it as no longer recommended for use. The Flow must be in PUBLISHED status. This is an irreversible operation. Success means AWS accepted the request. */
export const makeDeprecateWhatsAppFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(deprecateWhatsAppFlowOperation()),
  );

/** Disassociate a WhatsApp Business Account (WABA) from your Amazon Web Services account. Success means AWS accepted the request. */
export const makeDisassociateWhatsAppBusinessAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      disassociateWhatsAppBusinessAccountOperation(),
    ),
  );

/** Get the details of your linked WhatsApp Business Account. */
export const makeGetLinkedWhatsAppBusinessAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      getLinkedWhatsAppBusinessAccountOperation(),
    ),
  );

/** Retrieve the WABA account id and phone number details of a WhatsApp business account phone number. */
export const makeGetLinkedWhatsAppBusinessAccountPhoneNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      getLinkedWhatsAppBusinessAccountPhoneNumberOperation(),
    ),
  );

/** Retrieves the business public key for a phone number and its signature status. */
export const makeGetWhatsAppBusinessPublicKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      getWhatsAppBusinessPublicKeyOperation(),
    ),
  );

/** Retrieves the current calling permission for a WhatsApp end user, along with the calling actions the business is allowed to take with that user. Provide the destination phone number or the business-scoped user ID to identify the end user. */
export const makeGetWhatsAppCallPermission = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      getWhatsAppCallPermissionOperation(),
    ),
  );

/** Retrieves the metadata and status of a WhatsApp Flow, including validation errors, preview information, and health status. */
export const makeGetWhatsAppFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(getWhatsAppFlowOperation()),
  );

/** Generates a web preview URL for testing a WhatsApp Flow before publishing. Preview URLs expire in 30 days and can be shared with stakeholders for review. */
export const makeGetWhatsAppFlowPreview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      getWhatsAppFlowPreviewOperation(),
    ),
  );

/** Get a media file from the WhatsApp service. On successful completion the media file is retrieved from Meta and stored in the specified Amazon S3 bucket. Use either destinationS3File or destinationS3PresignedUrl for the destination. If both are used then an InvalidParameterException is returned. */
export const makeGetWhatsAppMessageMedia = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      getWhatsAppMessageMediaOperation(),
    ),
  );

/** Retrieves a specific WhatsApp message template. */
export const makeGetWhatsAppMessageTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      getWhatsAppMessageTemplateOperation(),
    ),
  );

/** List all WhatsApp Business Accounts linked to your Amazon Web Services account. This call returns one page. Use listLinkedWhatsAppBusinessAccountsPages to read subsequent pages. */
export const makeListLinkedWhatsAppBusinessAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      listLinkedWhatsAppBusinessAccountsOperation(),
    ),
  );

/** List all tags associated with a resource, such as a phone number or WABA. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(listTagsForResourceOperation()),
  );

/** Lists the assets (Flow JSON definition) of a WhatsApp Flow with presigned download URLs. Download URLs are generated by Meta and expire after a short period. This call returns one page. Use listWhatsAppFlowAssetsPages to read subsequent pages. */
export const makeListWhatsAppFlowAssets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      listWhatsAppFlowAssetsOperation(),
    ),
  );

/** Lists all WhatsApp Flows for a WhatsApp Business Account. Returns summary information including Flow ID, name, status, and categories. This call returns one page. Use listWhatsAppFlowsPages to read subsequent pages. */
export const makeListWhatsAppFlows = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(listWhatsAppFlowsOperation()),
  );

/** Lists WhatsApp message templates for a specific WhatsApp Business Account. This call returns one page. Use listWhatsAppMessageTemplatesPages to read subsequent pages. */
export const makeListWhatsAppMessageTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      listWhatsAppMessageTemplatesOperation(),
    ),
  );

/** Lists templates available in Meta's template library for WhatsApp messaging. This call returns one page. Use listWhatsAppTemplateLibraryPages to read subsequent pages. */
export const makeListWhatsAppTemplateLibrary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      listWhatsAppTemplateLibraryOperation(),
    ),
  );

/** Upload a media file to the WhatsApp service. Only the specified originationPhoneNumberId has the permissions to send the media file when using SendWhatsAppMessage. You must use either sourceS3File or sourceS3PresignedUrl for the source. If both or neither are specified then an InvalidParameterException is returned. */
export const makePostWhatsAppMessageMedia = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      postWhatsAppMessageMediaOperation(),
    ),
  );

/** Publishes a WhatsApp Flow, making it available for use in template messages. The Flow must be in DRAFT status with valid Flow JSON that passes Meta's validation. This is an irreversible operation. Success means AWS accepted the request. */
export const makePublishWhatsAppFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(publishWhatsAppFlowOperation()),
  );

/** Add an event destination to log event data from WhatsApp for a WhatsApp Business Account (WABA). A WABA can only have one event destination at a time. All resources associated with the WABA use the same event destination. Success means AWS accepted the request. */
export const makePutWhatsAppBusinessAccountEventDestinations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      putWhatsAppBusinessAccountEventDestinationsOperation(),
    ),
  );

/** Sets the business public key used to encrypt the data exchanged with the endpoint of a data exchange Flow. Success means AWS accepted the request. */
export const makePutWhatsAppBusinessPublicKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      putWhatsAppBusinessPublicKeyOperation(),
    ),
  );

/** Sends a WhatsApp calling event, such as connecting or terminating a call, for a business phone number. This operation passes the event through to Meta. To use this operation, the origination phone number must belong to a WhatsApp Business Account that is linked to your Amazon Web Services account. */
export const makeSendWhatsAppCallEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(sendWhatsAppCallEventOperation()),
  );

/** Sends a conversion event to Meta's Conversions API for the specified WhatsApp Business Account dataset. */
export const makeSendWhatsAppConversionEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      sendWhatsAppConversionEventOperation(),
    ),
  );

/** Send a WhatsApp message. For examples of sending a message using the Amazon Web Services CLI, see Sending messages in the Amazon Web Services End User Messaging Social User Guide . */
export const makeSendWhatsAppMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(sendWhatsAppMessageOperation()),
  );

/** Adds or overwrites only the specified tags for the specified resource. When you specify an existing tag key, the value is overwritten with the new value. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(tagResourceOperation()),
  );

/** Removes the specified tags from a resource. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(untagResourceOperation()),
  );

/** Updates the calling settings for a linked WhatsApp business phone number, such as whether calling is enabled and the hours during which the business accepts calls. */
export const makeUpdateLinkedWhatsAppBusinessAccountPhoneNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      updateLinkedWhatsAppBusinessAccountPhoneNumberOperation(),
    ),
  );

/** Updates the metadata of a WhatsApp Flow, such as its name or categories. This does not update the Flow JSON definition. Use UpdateWhatsAppFlowAssets to update the Flow JSON. Success means AWS accepted the request. */
export const makeUpdateWhatsAppFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(updateWhatsAppFlowOperation()),
  );

/** Updates the Flow JSON definition (assets) of a WhatsApp Flow. Updating a published Flow's assets reverts it to DRAFT status, requiring re-publishing. */
export const makeUpdateWhatsAppFlowAssets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      updateWhatsAppFlowAssetsOperation(),
    ),
  );

/** Updates an existing WhatsApp message template. Success means AWS accepted the request. */
export const makeUpdateWhatsAppMessageTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(socialMessagingService)(
      updateWhatsAppMessageTemplateOperation(),
    ),
  );

/** The makeSocialMessagingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSocialMessagingClient = /* @__PURE__ */ FxEffect_map(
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

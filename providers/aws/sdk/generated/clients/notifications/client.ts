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
  AssociateChannelRequest as Schemas_AssociateChannelRequest,
  AssociateManagedNotificationAccountContactRequest as Schemas_AssociateManagedNotificationAccountContactRequest,
  AssociateManagedNotificationAdditionalChannelRequest as Schemas_AssociateManagedNotificationAdditionalChannelRequest,
  AssociateOrganizationalUnitRequest as Schemas_AssociateOrganizationalUnitRequest,
  ConflictException as Schemas_ConflictException,
  CreateEventRuleRequest as Schemas_CreateEventRuleRequest,
  CreateEventRuleResponseContent as Schemas_CreateEventRuleResponseContent,
  CreateNotificationConfigurationRequest as Schemas_CreateNotificationConfigurationRequest,
  CreateNotificationConfigurationResponseContent as Schemas_CreateNotificationConfigurationResponseContent,
  DeleteEventRuleRequest as Schemas_DeleteEventRuleRequest,
  DeleteNotificationConfigurationRequest as Schemas_DeleteNotificationConfigurationRequest,
  DeregisterNotificationHubRequest as Schemas_DeregisterNotificationHubRequest,
  DeregisterNotificationHubResponseContent as Schemas_DeregisterNotificationHubResponseContent,
  DisableNotificationsAccessForOrganizationRequest as Schemas_DisableNotificationsAccessForOrganizationRequest,
  DisassociateChannelRequest as Schemas_DisassociateChannelRequest,
  DisassociateManagedNotificationAccountContactRequest as Schemas_DisassociateManagedNotificationAccountContactRequest,
  DisassociateManagedNotificationAdditionalChannelRequest as Schemas_DisassociateManagedNotificationAdditionalChannelRequest,
  DisassociateOrganizationalUnitRequest as Schemas_DisassociateOrganizationalUnitRequest,
  EnableNotificationsAccessForOrganizationRequest as Schemas_EnableNotificationsAccessForOrganizationRequest,
  GetEventRuleRequest as Schemas_GetEventRuleRequest,
  GetEventRuleResponseContent as Schemas_GetEventRuleResponseContent,
  GetManagedNotificationChildEventRequest as Schemas_GetManagedNotificationChildEventRequest,
  GetManagedNotificationChildEventResponseContent as Schemas_GetManagedNotificationChildEventResponseContent,
  GetManagedNotificationConfigurationRequest as Schemas_GetManagedNotificationConfigurationRequest,
  GetManagedNotificationConfigurationResponseContent as Schemas_GetManagedNotificationConfigurationResponseContent,
  GetManagedNotificationEventRequest as Schemas_GetManagedNotificationEventRequest,
  GetManagedNotificationEventResponseContent as Schemas_GetManagedNotificationEventResponseContent,
  GetNotificationConfigurationRequest as Schemas_GetNotificationConfigurationRequest,
  GetNotificationConfigurationResponseContent as Schemas_GetNotificationConfigurationResponseContent,
  GetNotificationEventRequest as Schemas_GetNotificationEventRequest,
  GetNotificationEventResponseContent as Schemas_GetNotificationEventResponseContent,
  GetNotificationsAccessForOrganizationRequest as Schemas_GetNotificationsAccessForOrganizationRequest,
  GetNotificationsAccessForOrganizationResponseContent as Schemas_GetNotificationsAccessForOrganizationResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListChannelsRequest as Schemas_ListChannelsRequest,
  ListChannelsResponseContent as Schemas_ListChannelsResponseContent,
  ListEventRulesRequest as Schemas_ListEventRulesRequest,
  ListEventRulesResponseContent as Schemas_ListEventRulesResponseContent,
  ListManagedNotificationChannelAssociationsRequest as Schemas_ListManagedNotificationChannelAssociationsRequest,
  ListManagedNotificationChannelAssociationsResponseContent as Schemas_ListManagedNotificationChannelAssociationsResponseContent,
  ListManagedNotificationChildEventsRequest as Schemas_ListManagedNotificationChildEventsRequest,
  ListManagedNotificationChildEventsResponseContent as Schemas_ListManagedNotificationChildEventsResponseContent,
  ListManagedNotificationConfigurationsRequest as Schemas_ListManagedNotificationConfigurationsRequest,
  ListManagedNotificationConfigurationsResponseContent as Schemas_ListManagedNotificationConfigurationsResponseContent,
  ListManagedNotificationEventsRequest as Schemas_ListManagedNotificationEventsRequest,
  ListManagedNotificationEventsResponseContent as Schemas_ListManagedNotificationEventsResponseContent,
  ListMemberAccountsRequest as Schemas_ListMemberAccountsRequest,
  ListMemberAccountsResponseContent as Schemas_ListMemberAccountsResponseContent,
  ListNotificationConfigurationsRequest as Schemas_ListNotificationConfigurationsRequest,
  ListNotificationConfigurationsResponseContent as Schemas_ListNotificationConfigurationsResponseContent,
  ListNotificationEventsRequest as Schemas_ListNotificationEventsRequest,
  ListNotificationEventsResponseContent as Schemas_ListNotificationEventsResponseContent,
  ListNotificationHubsRequest as Schemas_ListNotificationHubsRequest,
  ListNotificationHubsResponseContent as Schemas_ListNotificationHubsResponseContent,
  ListOrganizationalUnitsRequest as Schemas_ListOrganizationalUnitsRequest,
  ListOrganizationalUnitsResponseContent as Schemas_ListOrganizationalUnitsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  RegisterNotificationHubRequest as Schemas_RegisterNotificationHubRequest,
  RegisterNotificationHubResponseContent as Schemas_RegisterNotificationHubResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateEventRuleRequest as Schemas_UpdateEventRuleRequest,
  UpdateEventRuleResponseContent as Schemas_UpdateEventRuleResponseContent,
  UpdateManagedNotificationChannelAssociationRequest as Schemas_UpdateManagedNotificationChannelAssociationRequest,
  UpdateNotificationConfigurationRequest as Schemas_UpdateNotificationConfigurationRequest,
  UpdateNotificationConfigurationResponseContent as Schemas_UpdateNotificationConfigurationResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const notificationsService: AwsServiceDefinition = {
  service: "com.amazonaws.notifications#Notifications",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "notifications",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://notifications.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://notifications.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://notifications.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://notifications.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://notifications.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://notifications.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://notifications-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://notifications-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://notifications-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://notifications-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://notifications-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://notifications-fips.{region}.api.amazonwebservices.eu",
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

const notificationsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const notificationsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const notificationsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const notificationsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const notificationsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const notificationsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const notificationsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const associateChannelOperation = () =>
  ({
    name: "AssociateChannel",
    method: "POST",
    path: "/channels/associate/:arn",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_AssociateChannelRequest.mapFields(FxStruct_pick(["arn"])),
      payload: Schemas_AssociateChannelRequest.mapFields(
        FxStruct_pick(["notificationConfigurationArn"]),
      ),
    },
    input: Schemas_AssociateChannelRequest,
    output: HttpApiSchema_Empty(201),
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorConflictException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorServiceQuotaExceededException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const associateManagedNotificationAccountContactOperation = () =>
  ({
    name: "AssociateManagedNotificationAccountContact",
    method: "PUT",
    path: "/contacts/associate-managed-notification/:contactIdentifier",
    rest: {
      status: 201,
    },
    requestFields: {
      params:
        Schemas_AssociateManagedNotificationAccountContactRequest.mapFields(
          FxStruct_pick(["contactIdentifier"]),
        ),
      payload:
        Schemas_AssociateManagedNotificationAccountContactRequest.mapFields(
          FxStruct_pick([
            "managedNotificationConfigurationArn",
            "isSensitiveEventsSubscribed",
          ]),
        ),
    },
    input: Schemas_AssociateManagedNotificationAccountContactRequest,
    output: HttpApiSchema_Empty(201),
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorConflictException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorServiceQuotaExceededException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const associateManagedNotificationAdditionalChannelOperation = () =>
  ({
    name: "AssociateManagedNotificationAdditionalChannel",
    method: "PUT",
    path: "/channels/associate-managed-notification/:channelArn",
    rest: {
      status: 201,
    },
    requestFields: {
      params:
        Schemas_AssociateManagedNotificationAdditionalChannelRequest.mapFields(
          FxStruct_pick(["channelArn"]),
        ),
      payload:
        Schemas_AssociateManagedNotificationAdditionalChannelRequest.mapFields(
          FxStruct_pick([
            "managedNotificationConfigurationArn",
            "isSensitiveEventsSubscribed",
          ]),
        ),
    },
    input: Schemas_AssociateManagedNotificationAdditionalChannelRequest,
    output: HttpApiSchema_Empty(201),
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorConflictException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorServiceQuotaExceededException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const associateOrganizationalUnitOperation = () =>
  ({
    name: "AssociateOrganizationalUnit",
    method: "POST",
    path: "/organizational-units/associate/:organizationalUnitId",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_AssociateOrganizationalUnitRequest.mapFields(
        FxStruct_pick(["organizationalUnitId"]),
      ),
      payload: Schemas_AssociateOrganizationalUnitRequest.mapFields(
        FxStruct_pick(["notificationConfigurationArn"]),
      ),
    },
    input: Schemas_AssociateOrganizationalUnitRequest,
    output: HttpApiSchema_Empty(201),
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorConflictException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorServiceQuotaExceededException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const createEventRuleOperation = () =>
  ({
    name: "CreateEventRule",
    method: "POST",
    path: "/event-rules",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateEventRuleRequest.mapFields(
        FxStruct_pick([
          "regions",
          "notificationConfigurationArn",
          "source",
          "eventType",
          "eventPattern",
        ]),
      ),
    },
    input: Schemas_CreateEventRuleRequest,
    output: Schemas_CreateEventRuleResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorConflictException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorServiceQuotaExceededException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const createNotificationConfigurationOperation = () =>
  ({
    name: "CreateNotificationConfiguration",
    method: "POST",
    path: "/notification-configurations",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateNotificationConfigurationRequest.mapFields(
        FxStruct_pick(["name", "description", "aggregationDuration", "tags"]),
      ),
    },
    input: Schemas_CreateNotificationConfigurationRequest,
    output: Schemas_CreateNotificationConfigurationResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorConflictException,
      notificationsErrorInternalServerException,
      notificationsErrorServiceQuotaExceededException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const deleteEventRuleOperation = () =>
  ({
    name: "DeleteEventRule",
    method: "DELETE",
    path: "/event-rules/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteEventRuleRequest.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_DeleteEventRuleRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorConflictException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const deleteNotificationConfigurationOperation = () =>
  ({
    name: "DeleteNotificationConfiguration",
    method: "DELETE",
    path: "/notification-configurations/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteNotificationConfigurationRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_DeleteNotificationConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorConflictException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const deregisterNotificationHubOperation = () =>
  ({
    name: "DeregisterNotificationHub",
    method: "DELETE",
    path: "/notification-hubs/:notificationHubRegion",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeregisterNotificationHubRequest.mapFields(
        FxStruct_pick(["notificationHubRegion"]),
      ),
    },
    input: Schemas_DeregisterNotificationHubRequest,
    output: Schemas_DeregisterNotificationHubResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorConflictException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const disableNotificationsAccessForOrganizationOperation = () =>
  ({
    name: "DisableNotificationsAccessForOrganization",
    method: "DELETE",
    path: "/organization/access",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DisableNotificationsAccessForOrganizationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorConflictException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorServiceQuotaExceededException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const disassociateChannelOperation = () =>
  ({
    name: "DisassociateChannel",
    method: "POST",
    path: "/channels/disassociate/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateChannelRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
      payload: Schemas_DisassociateChannelRequest.mapFields(
        FxStruct_pick(["notificationConfigurationArn"]),
      ),
    },
    input: Schemas_DisassociateChannelRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const disassociateManagedNotificationAccountContactOperation = () =>
  ({
    name: "DisassociateManagedNotificationAccountContact",
    method: "PUT",
    path: "/contacts/disassociate-managed-notification/:contactIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_DisassociateManagedNotificationAccountContactRequest.mapFields(
          FxStruct_pick(["contactIdentifier"]),
        ),
      payload:
        Schemas_DisassociateManagedNotificationAccountContactRequest.mapFields(
          FxStruct_pick(["managedNotificationConfigurationArn"]),
        ),
    },
    input: Schemas_DisassociateManagedNotificationAccountContactRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorConflictException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const disassociateManagedNotificationAdditionalChannelOperation = () =>
  ({
    name: "DisassociateManagedNotificationAdditionalChannel",
    method: "PUT",
    path: "/channels/disassociate-managed-notification/:channelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_DisassociateManagedNotificationAdditionalChannelRequest.mapFields(
          FxStruct_pick(["channelArn"]),
        ),
      payload:
        Schemas_DisassociateManagedNotificationAdditionalChannelRequest.mapFields(
          FxStruct_pick(["managedNotificationConfigurationArn"]),
        ),
    },
    input: Schemas_DisassociateManagedNotificationAdditionalChannelRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const disassociateOrganizationalUnitOperation = () =>
  ({
    name: "DisassociateOrganizationalUnit",
    method: "POST",
    path: "/organizational-units/disassociate/:organizationalUnitId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateOrganizationalUnitRequest.mapFields(
        FxStruct_pick(["organizationalUnitId"]),
      ),
      payload: Schemas_DisassociateOrganizationalUnitRequest.mapFields(
        FxStruct_pick(["notificationConfigurationArn"]),
      ),
    },
    input: Schemas_DisassociateOrganizationalUnitRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const enableNotificationsAccessForOrganizationOperation = () =>
  ({
    name: "EnableNotificationsAccessForOrganization",
    method: "POST",
    path: "/organization/access",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_EnableNotificationsAccessForOrganizationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorConflictException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorServiceQuotaExceededException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const getEventRuleOperation = () =>
  ({
    name: "GetEventRule",
    method: "GET",
    path: "/event-rules/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEventRuleRequest.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_GetEventRuleRequest,
    output: Schemas_GetEventRuleResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const getManagedNotificationChildEventOperation = () =>
  ({
    name: "GetManagedNotificationChildEvent",
    method: "GET",
    path: "/managed-notification-child-events/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetManagedNotificationChildEventRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
      query: Schemas_GetManagedNotificationChildEventRequest.mapFields(
        FxStruct_pick(["locale"]),
      ),
    },
    input: Schemas_GetManagedNotificationChildEventRequest,
    output: Schemas_GetManagedNotificationChildEventResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const getManagedNotificationConfigurationOperation = () =>
  ({
    name: "GetManagedNotificationConfiguration",
    method: "GET",
    path: "/managed-notification-configurations/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetManagedNotificationConfigurationRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_GetManagedNotificationConfigurationRequest,
    output: Schemas_GetManagedNotificationConfigurationResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const getManagedNotificationEventOperation = () =>
  ({
    name: "GetManagedNotificationEvent",
    method: "GET",
    path: "/managed-notification-events/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetManagedNotificationEventRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
      query: Schemas_GetManagedNotificationEventRequest.mapFields(
        FxStruct_pick(["locale"]),
      ),
    },
    input: Schemas_GetManagedNotificationEventRequest,
    output: Schemas_GetManagedNotificationEventResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const getNotificationConfigurationOperation = () =>
  ({
    name: "GetNotificationConfiguration",
    method: "GET",
    path: "/notification-configurations/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNotificationConfigurationRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_GetNotificationConfigurationRequest,
    output: Schemas_GetNotificationConfigurationResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const getNotificationEventOperation = () =>
  ({
    name: "GetNotificationEvent",
    method: "GET",
    path: "/notification-events/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNotificationEventRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
      query: Schemas_GetNotificationEventRequest.mapFields(
        FxStruct_pick(["locale"]),
      ),
    },
    input: Schemas_GetNotificationEventRequest,
    output: Schemas_GetNotificationEventResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const getNotificationsAccessForOrganizationOperation = () =>
  ({
    name: "GetNotificationsAccessForOrganization",
    method: "GET",
    path: "/organization/access",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetNotificationsAccessForOrganizationRequest,
    output: Schemas_GetNotificationsAccessForOrganizationResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const listChannelsOperation = () =>
  ({
    name: "ListChannels",
    method: "GET",
    path: "/channels",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListChannelsRequest.mapFields(
        FxStruct_pick([
          "notificationConfigurationArn",
          "maxResults",
          "nextToken",
        ]),
      ),
    },
    input: Schemas_ListChannelsRequest,
    output: Schemas_ListChannelsResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const listEventRulesOperation = () =>
  ({
    name: "ListEventRules",
    method: "GET",
    path: "/event-rules",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEventRulesRequest.mapFields(
        FxStruct_pick([
          "notificationConfigurationArn",
          "maxResults",
          "nextToken",
        ]),
      ),
    },
    input: Schemas_ListEventRulesRequest,
    output: Schemas_ListEventRulesResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const listManagedNotificationChannelAssociationsOperation = () =>
  ({
    name: "ListManagedNotificationChannelAssociations",
    method: "GET",
    path: "/channels/list-managed-notification-channel-associations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query:
        Schemas_ListManagedNotificationChannelAssociationsRequest.mapFields(
          FxStruct_pick([
            "managedNotificationConfigurationArn",
            "maxResults",
            "nextToken",
          ]),
        ),
    },
    input: Schemas_ListManagedNotificationChannelAssociationsRequest,
    output: Schemas_ListManagedNotificationChannelAssociationsResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const listManagedNotificationChildEventsOperation = () =>
  ({
    name: "ListManagedNotificationChildEvents",
    method: "GET",
    path: "/list-managed-notification-child-events/:aggregateManagedNotificationEventArn",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListManagedNotificationChildEventsRequest.mapFields(
        FxStruct_pick(["aggregateManagedNotificationEventArn"]),
      ),
      query: Schemas_ListManagedNotificationChildEventsRequest.mapFields(
        FxStruct_pick([
          "relatedAccount",
          "organizationalUnitId",
          "maxResults",
          "nextToken",
          "startTime",
          "endTime",
          "locale",
        ]),
      ),
    },
    input: Schemas_ListManagedNotificationChildEventsRequest,
    output: Schemas_ListManagedNotificationChildEventsResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const listManagedNotificationConfigurationsOperation = () =>
  ({
    name: "ListManagedNotificationConfigurations",
    method: "GET",
    path: "/managed-notification-configurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListManagedNotificationConfigurationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "channelIdentifier"]),
      ),
    },
    input: Schemas_ListManagedNotificationConfigurationsRequest,
    output: Schemas_ListManagedNotificationConfigurationsResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const listManagedNotificationEventsOperation = () =>
  ({
    name: "ListManagedNotificationEvents",
    method: "GET",
    path: "/managed-notification-events",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListManagedNotificationEventsRequest.mapFields(
        FxStruct_pick([
          "organizationalUnitId",
          "relatedAccount",
          "maxResults",
          "nextToken",
          "includeSensitiveEvents",
          "startTime",
          "endTime",
          "source",
          "locale",
        ]),
      ),
    },
    input: Schemas_ListManagedNotificationEventsRequest,
    output: Schemas_ListManagedNotificationEventsResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const listMemberAccountsOperation = () =>
  ({
    name: "ListMemberAccounts",
    method: "GET",
    path: "/list-member-accounts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMemberAccountsRequest.mapFields(
        FxStruct_pick([
          "notificationConfigurationArn",
          "organizationalUnitId",
          "maxResults",
          "nextToken",
          "memberAccount",
          "status",
        ]),
      ),
    },
    input: Schemas_ListMemberAccountsRequest,
    output: Schemas_ListMemberAccountsResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const listNotificationConfigurationsOperation = () =>
  ({
    name: "ListNotificationConfigurations",
    method: "GET",
    path: "/notification-configurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListNotificationConfigurationsRequest.mapFields(
        FxStruct_pick([
          "channelArn",
          "subtype",
          "maxResults",
          "nextToken",
          "eventRuleSource",
          "status",
        ]),
      ),
    },
    input: Schemas_ListNotificationConfigurationsRequest,
    output: Schemas_ListNotificationConfigurationsResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const listNotificationEventsOperation = () =>
  ({
    name: "ListNotificationEvents",
    method: "GET",
    path: "/notification-events",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListNotificationEventsRequest.mapFields(
        FxStruct_pick([
          "organizationalUnitId",
          "includeChildEvents",
          "maxResults",
          "nextToken",
          "startTime",
          "endTime",
          "source",
          "aggregateNotificationEventArn",
          "locale",
        ]),
      ),
    },
    input: Schemas_ListNotificationEventsRequest,
    output: Schemas_ListNotificationEventsResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const listNotificationHubsOperation = () =>
  ({
    name: "ListNotificationHubs",
    method: "GET",
    path: "/notification-hubs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListNotificationHubsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListNotificationHubsRequest,
    output: Schemas_ListNotificationHubsResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const listOrganizationalUnitsOperation = () =>
  ({
    name: "ListOrganizationalUnits",
    method: "GET",
    path: "/organizational-units",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListOrganizationalUnitsRequest.mapFields(
        FxStruct_pick([
          "notificationConfigurationArn",
          "maxResults",
          "nextToken",
        ]),
      ),
    },
    input: Schemas_ListOrganizationalUnitsRequest,
    output: Schemas_ListOrganizationalUnitsResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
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
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const registerNotificationHubOperation = () =>
  ({
    name: "RegisterNotificationHub",
    method: "POST",
    path: "/notification-hubs",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_RegisterNotificationHubRequest.mapFields(
        FxStruct_pick(["notificationHubRegion"]),
      ),
    },
    input: Schemas_RegisterNotificationHubRequest,
    output: Schemas_RegisterNotificationHubResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorConflictException,
      notificationsErrorInternalServerException,
      notificationsErrorServiceQuotaExceededException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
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
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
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
      notificationsErrorAccessDeniedException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const updateEventRuleOperation = () =>
  ({
    name: "UpdateEventRule",
    method: "PUT",
    path: "/event-rules/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateEventRuleRequest.mapFields(FxStruct_pick(["arn"])),
      payload: Schemas_UpdateEventRuleRequest.mapFields(
        FxStruct_pick(["regions", "eventPattern"]),
      ),
    },
    input: Schemas_UpdateEventRuleRequest,
    output: Schemas_UpdateEventRuleResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorConflictException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const updateManagedNotificationChannelAssociationOperation = () =>
  ({
    name: "UpdateManagedNotificationChannelAssociation",
    method: "PUT",
    path: "/channels/update-managed-notification-channel-association",
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_UpdateManagedNotificationChannelAssociationRequest.mapFields(
          FxStruct_pick([
            "managedNotificationConfigurationArn",
            "isSensitiveEventsSubscribed",
            "channelIdentifier",
          ]),
        ),
    },
    input: Schemas_UpdateManagedNotificationChannelAssociationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorConflictException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

const updateNotificationConfigurationOperation = () =>
  ({
    name: "UpdateNotificationConfiguration",
    method: "PUT",
    path: "/notification-configurations/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateNotificationConfigurationRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
      payload: Schemas_UpdateNotificationConfigurationRequest.mapFields(
        FxStruct_pick(["name", "description", "aggregationDuration"]),
      ),
    },
    input: Schemas_UpdateNotificationConfigurationRequest,
    output: Schemas_UpdateNotificationConfigurationResponseContent,
    errors: [
      notificationsErrorAccessDeniedException,
      notificationsErrorConflictException,
      notificationsErrorInternalServerException,
      notificationsErrorResourceNotFoundException,
      notificationsErrorThrottlingException,
      notificationsErrorValidationException,
    ],
  }) as const;

/** Associates a delivery Channel with a particular NotificationConfiguration. Supported Channels include Amazon Q Developer in chat applications, the Console Mobile Application, and emails (notifications-contacts). Success means AWS accepted the request. */
export const makeAssociateChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(associateChannelOperation()),
  );

/** Associates an Account Contact with a particular ManagedNotificationConfiguration. Success means AWS accepted the request. */
export const makeAssociateManagedNotificationAccountContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      associateManagedNotificationAccountContactOperation(),
    ),
  );

/** Associates an additional Channel with a particular ManagedNotificationConfiguration. Success means AWS accepted the request. */
export const makeAssociateManagedNotificationAdditionalChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      associateManagedNotificationAdditionalChannelOperation(),
    ),
  );

/** Associates an organizational unit with a notification configuration. Success means AWS accepted the request. */
export const makeAssociateOrganizationalUnit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      associateOrganizationalUnitOperation(),
    ),
  );

/** Creates an EventRule that is associated with a specified NotificationConfiguration. */
export const makeCreateEventRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(createEventRuleOperation()),
  );

/** Creates a new NotificationConfiguration. */
export const makeCreateNotificationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      createNotificationConfigurationOperation(),
    ),
  );

/** Deletes an EventRule. Success means AWS accepted the request. */
export const makeDeleteEventRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(deleteEventRuleOperation()),
  );

/** Deletes a NotificationConfiguration. Success means AWS accepted the request. */
export const makeDeleteNotificationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      deleteNotificationConfigurationOperation(),
    ),
  );

/** Deregisters a NotificationHub in the specified Region. */
export const makeDeregisterNotificationHub = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      deregisterNotificationHubOperation(),
    ),
  );

/** Disables service trust between User Notifications and Amazon Web Services Organizations. Success means AWS accepted the request. */
export const makeDisableNotificationsAccessForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      disableNotificationsAccessForOrganizationOperation(),
    ),
  );

/** Disassociates a Channel from a specified NotificationConfiguration. Supported Channels include Amazon Q Developer in chat applications, the Console Mobile Application, and emails (notifications-contacts). Success means AWS accepted the request. */
export const makeDisassociateChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(disassociateChannelOperation()),
  );

/** Disassociates an Account Contact with a particular ManagedNotificationConfiguration. Success means AWS accepted the request. */
export const makeDisassociateManagedNotificationAccountContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      disassociateManagedNotificationAccountContactOperation(),
    ),
  );

/** Disassociates an additional Channel from a particular ManagedNotificationConfiguration. Success means AWS accepted the request. */
export const makeDisassociateManagedNotificationAdditionalChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      disassociateManagedNotificationAdditionalChannelOperation(),
    ),
  );

/** Removes the association between an organizational unit and a notification configuration. Success means AWS accepted the request. */
export const makeDisassociateOrganizationalUnit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      disassociateOrganizationalUnitOperation(),
    ),
  );

/** Enables service trust between User Notifications and Amazon Web Services Organizations. Success means AWS accepted the request. */
export const makeEnableNotificationsAccessForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      enableNotificationsAccessForOrganizationOperation(),
    ),
  );

/** Returns a specified EventRule. */
export const makeGetEventRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(getEventRuleOperation()),
  );

/** Returns the child event of a specific given ManagedNotificationEvent. */
export const makeGetManagedNotificationChildEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      getManagedNotificationChildEventOperation(),
    ),
  );

/** Returns a specified ManagedNotificationConfiguration. */
export const makeGetManagedNotificationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      getManagedNotificationConfigurationOperation(),
    ),
  );

/** Returns a specified ManagedNotificationEvent. */
export const makeGetManagedNotificationEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      getManagedNotificationEventOperation(),
    ),
  );

/** Returns a specified NotificationConfiguration. */
export const makeGetNotificationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      getNotificationConfigurationOperation(),
    ),
  );

/** Returns a specified NotificationEvent. */
export const makeGetNotificationEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(getNotificationEventOperation()),
  );

/** Returns the AccessStatus of Service Trust Enablement for User Notifications and Amazon Web Services Organizations. */
export const makeGetNotificationsAccessForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      getNotificationsAccessForOrganizationOperation(),
    ),
  );

/** Returns a list of Channels for a NotificationConfiguration. This call returns one page. Use listChannelsPages to read subsequent pages. */
export const makeListChannels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(listChannelsOperation()),
  );

/** Returns a list of EventRules according to specified filters, in reverse chronological order (newest first). This call returns one page. Use listEventRulesPages to read subsequent pages. */
export const makeListEventRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(listEventRulesOperation()),
  );

/** Returns a list of Account contacts and Channels associated with a ManagedNotificationConfiguration, in paginated format. This call returns one page. Use listManagedNotificationChannelAssociationsPages to read subsequent pages. */
export const makeListManagedNotificationChannelAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      listManagedNotificationChannelAssociationsOperation(),
    ),
  );

/** Returns a list of ManagedNotificationChildEvents for a specified aggregate ManagedNotificationEvent, ordered by creation time in reverse chronological order (newest first). This call returns one page. Use listManagedNotificationChildEventsPages to read subsequent pages. */
export const makeListManagedNotificationChildEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      listManagedNotificationChildEventsOperation(),
    ),
  );

/** Returns a list of Managed Notification Configurations according to specified filters, ordered by creation time in reverse chronological order (newest first). This call returns one page. Use listManagedNotificationConfigurationsPages to read subsequent pages. */
export const makeListManagedNotificationConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      listManagedNotificationConfigurationsOperation(),
    ),
  );

/** Returns a list of Managed Notification Events according to specified filters, ordered by creation time in reverse chronological order (newest first). This call returns one page. Use listManagedNotificationEventsPages to read subsequent pages. */
export const makeListManagedNotificationEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      listManagedNotificationEventsOperation(),
    ),
  );

/** Returns a list of member accounts associated with a notification configuration. This call returns one page. Use listMemberAccountsPages to read subsequent pages. */
export const makeListMemberAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(listMemberAccountsOperation()),
  );

/** Returns a list of abbreviated NotificationConfigurations according to specified filters, in reverse chronological order (newest first). This call returns one page. Use listNotificationConfigurationsPages to read subsequent pages. */
export const makeListNotificationConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      listNotificationConfigurationsOperation(),
    ),
  );

/** Returns a list of NotificationEvents according to specified filters, in reverse chronological order (newest first). This call returns one page. Use listNotificationEventsPages to read subsequent pages. */
export const makeListNotificationEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(listNotificationEventsOperation()),
  );

/** Returns a list of NotificationHubs. This call returns one page. Use listNotificationHubsPages to read subsequent pages. */
export const makeListNotificationHubs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(listNotificationHubsOperation()),
  );

/** Returns a list of organizational units associated with a notification configuration. This call returns one page. Use listOrganizationalUnitsPages to read subsequent pages. */
export const makeListOrganizationalUnits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(listOrganizationalUnitsOperation()),
  );

/** Returns a list of tags for a specified Amazon Resource Name (ARN). */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(listTagsForResourceOperation()),
  );

/** Registers a NotificationHub in the specified Region. */
export const makeRegisterNotificationHub = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(registerNotificationHubOperation()),
  );

/** Tags the resource with a tag key and value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(tagResourceOperation()),
  );

/** Untags a resource with a specified Amazon Resource Name (ARN). Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(untagResourceOperation()),
  );

/** Updates an existing EventRule. */
export const makeUpdateEventRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(updateEventRuleOperation()),
  );

/** Updates the isSensitiveEventsSubscribed property of a particular ManagedNotification channel association. Success means AWS accepted the request. */
export const makeUpdateManagedNotificationChannelAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      updateManagedNotificationChannelAssociationOperation(),
    ),
  );

/** Updates a NotificationConfiguration. */
export const makeUpdateNotificationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(notificationsService)(
      updateNotificationConfigurationOperation(),
    ),
  );

/** The makeNotificationsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeNotificationsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(notificationsService);
    const bindOperationPages = aws.bindOperationPages(notificationsService);
    const listChannelsOperationDefinition = listChannelsOperation();
    const listEventRulesOperationDefinition = listEventRulesOperation();
    const listManagedNotificationChannelAssociationsOperationDefinition =
      listManagedNotificationChannelAssociationsOperation();
    const listManagedNotificationChildEventsOperationDefinition =
      listManagedNotificationChildEventsOperation();
    const listManagedNotificationConfigurationsOperationDefinition =
      listManagedNotificationConfigurationsOperation();
    const listManagedNotificationEventsOperationDefinition =
      listManagedNotificationEventsOperation();
    const listMemberAccountsOperationDefinition = listMemberAccountsOperation();
    const listNotificationConfigurationsOperationDefinition =
      listNotificationConfigurationsOperation();
    const listNotificationEventsOperationDefinition =
      listNotificationEventsOperation();
    const listNotificationHubsOperationDefinition =
      listNotificationHubsOperation();
    const listOrganizationalUnitsOperationDefinition =
      listOrganizationalUnitsOperation();
    return {
      /** Associates a delivery Channel with a particular NotificationConfiguration. Supported Channels include Amazon Q Developer in chat applications, the Console Mobile Application, and emails (notifications-contacts). Success means AWS accepted the request. */
      associateChannel: bindOperation(associateChannelOperation()),
      /** Associates an Account Contact with a particular ManagedNotificationConfiguration. Success means AWS accepted the request. */
      associateManagedNotificationAccountContact: bindOperation(
        associateManagedNotificationAccountContactOperation(),
      ),
      /** Associates an additional Channel with a particular ManagedNotificationConfiguration. Success means AWS accepted the request. */
      associateManagedNotificationAdditionalChannel: bindOperation(
        associateManagedNotificationAdditionalChannelOperation(),
      ),
      /** Associates an organizational unit with a notification configuration. Success means AWS accepted the request. */
      associateOrganizationalUnit: bindOperation(
        associateOrganizationalUnitOperation(),
      ),
      /** Creates an EventRule that is associated with a specified NotificationConfiguration. */
      createEventRule: bindOperation(createEventRuleOperation()),
      /** Creates a new NotificationConfiguration. */
      createNotificationConfiguration: bindOperation(
        createNotificationConfigurationOperation(),
      ),
      /** Deletes an EventRule. Success means AWS accepted the request. */
      deleteEventRule: bindOperation(deleteEventRuleOperation()),
      /** Deletes a NotificationConfiguration. Success means AWS accepted the request. */
      deleteNotificationConfiguration: bindOperation(
        deleteNotificationConfigurationOperation(),
      ),
      /** Deregisters a NotificationHub in the specified Region. */
      deregisterNotificationHub: bindOperation(
        deregisterNotificationHubOperation(),
      ),
      /** Disables service trust between User Notifications and Amazon Web Services Organizations. Success means AWS accepted the request. */
      disableNotificationsAccessForOrganization: bindOperation(
        disableNotificationsAccessForOrganizationOperation(),
      ),
      /** Disassociates a Channel from a specified NotificationConfiguration. Supported Channels include Amazon Q Developer in chat applications, the Console Mobile Application, and emails (notifications-contacts). Success means AWS accepted the request. */
      disassociateChannel: bindOperation(disassociateChannelOperation()),
      /** Disassociates an Account Contact with a particular ManagedNotificationConfiguration. Success means AWS accepted the request. */
      disassociateManagedNotificationAccountContact: bindOperation(
        disassociateManagedNotificationAccountContactOperation(),
      ),
      /** Disassociates an additional Channel from a particular ManagedNotificationConfiguration. Success means AWS accepted the request. */
      disassociateManagedNotificationAdditionalChannel: bindOperation(
        disassociateManagedNotificationAdditionalChannelOperation(),
      ),
      /** Removes the association between an organizational unit and a notification configuration. Success means AWS accepted the request. */
      disassociateOrganizationalUnit: bindOperation(
        disassociateOrganizationalUnitOperation(),
      ),
      /** Enables service trust between User Notifications and Amazon Web Services Organizations. Success means AWS accepted the request. */
      enableNotificationsAccessForOrganization: bindOperation(
        enableNotificationsAccessForOrganizationOperation(),
      ),
      /** Returns a specified EventRule. */
      getEventRule: bindOperation(getEventRuleOperation()),
      /** Returns the child event of a specific given ManagedNotificationEvent. */
      getManagedNotificationChildEvent: bindOperation(
        getManagedNotificationChildEventOperation(),
      ),
      /** Returns a specified ManagedNotificationConfiguration. */
      getManagedNotificationConfiguration: bindOperation(
        getManagedNotificationConfigurationOperation(),
      ),
      /** Returns a specified ManagedNotificationEvent. */
      getManagedNotificationEvent: bindOperation(
        getManagedNotificationEventOperation(),
      ),
      /** Returns a specified NotificationConfiguration. */
      getNotificationConfiguration: bindOperation(
        getNotificationConfigurationOperation(),
      ),
      /** Returns a specified NotificationEvent. */
      getNotificationEvent: bindOperation(getNotificationEventOperation()),
      /** Returns the AccessStatus of Service Trust Enablement for User Notifications and Amazon Web Services Organizations. */
      getNotificationsAccessForOrganization: bindOperation(
        getNotificationsAccessForOrganizationOperation(),
      ),
      /** Returns a list of Channels for a NotificationConfiguration. This call returns one page. Use listChannelsPages to read subsequent pages. */
      listChannels: bindOperation(listChannelsOperationDefinition),
      /** Returns a list of EventRules according to specified filters, in reverse chronological order (newest first). This call returns one page. Use listEventRulesPages to read subsequent pages. */
      listEventRules: bindOperation(listEventRulesOperationDefinition),
      /** Returns a list of Account contacts and Channels associated with a ManagedNotificationConfiguration, in paginated format. This call returns one page. Use listManagedNotificationChannelAssociationsPages to read subsequent pages. */
      listManagedNotificationChannelAssociations: bindOperation(
        listManagedNotificationChannelAssociationsOperationDefinition,
      ),
      /** Returns a list of ManagedNotificationChildEvents for a specified aggregate ManagedNotificationEvent, ordered by creation time in reverse chronological order (newest first). This call returns one page. Use listManagedNotificationChildEventsPages to read subsequent pages. */
      listManagedNotificationChildEvents: bindOperation(
        listManagedNotificationChildEventsOperationDefinition,
      ),
      /** Returns a list of Managed Notification Configurations according to specified filters, ordered by creation time in reverse chronological order (newest first). This call returns one page. Use listManagedNotificationConfigurationsPages to read subsequent pages. */
      listManagedNotificationConfigurations: bindOperation(
        listManagedNotificationConfigurationsOperationDefinition,
      ),
      /** Returns a list of Managed Notification Events according to specified filters, ordered by creation time in reverse chronological order (newest first). This call returns one page. Use listManagedNotificationEventsPages to read subsequent pages. */
      listManagedNotificationEvents: bindOperation(
        listManagedNotificationEventsOperationDefinition,
      ),
      /** Returns a list of member accounts associated with a notification configuration. This call returns one page. Use listMemberAccountsPages to read subsequent pages. */
      listMemberAccounts: bindOperation(listMemberAccountsOperationDefinition),
      /** Returns a list of abbreviated NotificationConfigurations according to specified filters, in reverse chronological order (newest first). This call returns one page. Use listNotificationConfigurationsPages to read subsequent pages. */
      listNotificationConfigurations: bindOperation(
        listNotificationConfigurationsOperationDefinition,
      ),
      /** Returns a list of NotificationEvents according to specified filters, in reverse chronological order (newest first). This call returns one page. Use listNotificationEventsPages to read subsequent pages. */
      listNotificationEvents: bindOperation(
        listNotificationEventsOperationDefinition,
      ),
      /** Returns a list of NotificationHubs. This call returns one page. Use listNotificationHubsPages to read subsequent pages. */
      listNotificationHubs: bindOperation(
        listNotificationHubsOperationDefinition,
      ),
      /** Returns a list of organizational units associated with a notification configuration. This call returns one page. Use listOrganizationalUnitsPages to read subsequent pages. */
      listOrganizationalUnits: bindOperation(
        listOrganizationalUnitsOperationDefinition,
      ),
      /** Returns a list of tags for a specified Amazon Resource Name (ARN). */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Registers a NotificationHub in the specified Region. */
      registerNotificationHub: bindOperation(
        registerNotificationHubOperation(),
      ),
      /** Tags the resource with a tag key and value. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Untags a resource with a specified Amazon Resource Name (ARN). Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing EventRule. */
      updateEventRule: bindOperation(updateEventRuleOperation()),
      /** Updates the isSensitiveEventsSubscribed property of a particular ManagedNotification channel association. Success means AWS accepted the request. */
      updateManagedNotificationChannelAssociation: bindOperation(
        updateManagedNotificationChannelAssociationOperation(),
      ),
      /** Updates a NotificationConfiguration. */
      updateNotificationConfiguration: bindOperation(
        updateNotificationConfigurationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelsPages: bindOperationPages(listChannelsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventRulesPages: bindOperationPages(
        listEventRulesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listManagedNotificationChannelAssociationsPages: bindOperationPages(
        listManagedNotificationChannelAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listManagedNotificationChildEventsPages: bindOperationPages(
        listManagedNotificationChildEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listManagedNotificationConfigurationsPages: bindOperationPages(
        listManagedNotificationConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listManagedNotificationEventsPages: bindOperationPages(
        listManagedNotificationEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMemberAccountsPages: bindOperationPages(
        listMemberAccountsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNotificationConfigurationsPages: bindOperationPages(
        listNotificationConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNotificationEventsPages: bindOperationPages(
        listNotificationEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNotificationHubsPages: bindOperationPages(
        listNotificationHubsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOrganizationalUnitsPages: bindOperationPages(
        listOrganizationalUnitsOperationDefinition,
      ),
    };
  },
);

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
  BadRequestException as Schemas_BadRequestException,
  BatchCreateAttendeeRequest as Schemas_BatchCreateAttendeeRequest,
  BatchCreateAttendeeResponseContent as Schemas_BatchCreateAttendeeResponseContent,
  BatchUpdateAttendeeCapabilitiesExceptRequest as Schemas_BatchUpdateAttendeeCapabilitiesExceptRequest,
  ConflictException as Schemas_ConflictException,
  CreateAttendeeRequest as Schemas_CreateAttendeeRequest,
  CreateAttendeeResponseContent as Schemas_CreateAttendeeResponseContent,
  CreateMeetingRequest as Schemas_CreateMeetingRequest,
  CreateMeetingResponseContent as Schemas_CreateMeetingResponseContent,
  CreateMeetingWithAttendeesRequest as Schemas_CreateMeetingWithAttendeesRequest,
  CreateMeetingWithAttendeesResponseContent as Schemas_CreateMeetingWithAttendeesResponseContent,
  DeleteAttendeeRequest as Schemas_DeleteAttendeeRequest,
  DeleteMeetingRequest as Schemas_DeleteMeetingRequest,
  ForbiddenException as Schemas_ForbiddenException,
  GetAttendeeRequest as Schemas_GetAttendeeRequest,
  GetAttendeeResponseContent as Schemas_GetAttendeeResponseContent,
  GetMeetingRequest as Schemas_GetMeetingRequest,
  GetMeetingResponseContent as Schemas_GetMeetingResponseContent,
  LimitExceededException as Schemas_LimitExceededException,
  ListAttendeesRequest as Schemas_ListAttendeesRequest,
  ListAttendeesResponseContent as Schemas_ListAttendeesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  NotFoundException as Schemas_NotFoundException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceFailureException as Schemas_ServiceFailureException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StartMeetingTranscriptionRequest as Schemas_StartMeetingTranscriptionRequest,
  StopMeetingTranscriptionRequest as Schemas_StopMeetingTranscriptionRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UnauthorizedException as Schemas_UnauthorizedException,
  UnprocessableEntityException as Schemas_UnprocessableEntityException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAttendeeCapabilitiesRequest as Schemas_UpdateAttendeeCapabilitiesRequest,
  UpdateAttendeeCapabilitiesResponseContent as Schemas_UpdateAttendeeCapabilitiesResponseContent,
} from "./schemas.js";

export const chimeSdkMeetingsService: AwsServiceDefinition = {
  service: "com.amazonaws.chimesdkmeetings#ChimeMeetingsSDKService",
  version: "2021-07-15",
  protocol: "restJson1",
  signingName: "chime",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://meetings-chime.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://meetings-chime.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://meetings-chime.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://meetings-chime.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://meetings-chime.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://meetings-chime.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://meetings-chime-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://meetings-chime-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://meetings-chime-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://meetings-chime-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://meetings-chime-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://meetings-chime-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://meetings-chime.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://meetings-chime.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://meetings-chime.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://meetings-chime.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://meetings-chime.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://meetings-chime.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://meetings-chime-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://meetings-chime-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://meetings-chime-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://meetings-chime-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://meetings-chime-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://meetings-chime-fips.{region}.api.amazonwebservices.eu",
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

const chimeSdkMeetingsErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const chimeSdkMeetingsErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const chimeSdkMeetingsErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const chimeSdkMeetingsErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const chimeSdkMeetingsErrorServiceFailureException = {
  name: "ServiceFailureException",
  retryable: null,
  schema: Schemas_ServiceFailureException,
};

const chimeSdkMeetingsErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const chimeSdkMeetingsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const chimeSdkMeetingsErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const chimeSdkMeetingsErrorUnprocessableEntityException = {
  name: "UnprocessableEntityException",
  retryable: null,
  schema: Schemas_UnprocessableEntityException,
};

const chimeSdkMeetingsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const chimeSdkMeetingsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const chimeSdkMeetingsErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const batchCreateAttendeeOperation = () =>
  ({
    name: "BatchCreateAttendee",
    method: "POST",
    path: "/meetings/:MeetingId/attendees?operation=batch-create",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchCreateAttendeeRequest.mapFields(
        FxStruct_pick(["MeetingId"]),
      ),
      payload: Schemas_BatchCreateAttendeeRequest.mapFields(
        FxStruct_pick(["Attendees"]),
      ),
    },
    input: Schemas_BatchCreateAttendeeRequest,
    output: Schemas_BatchCreateAttendeeResponseContent,
    errors: [
      chimeSdkMeetingsErrorBadRequestException,
      chimeSdkMeetingsErrorForbiddenException,
      chimeSdkMeetingsErrorLimitExceededException,
      chimeSdkMeetingsErrorNotFoundException,
      chimeSdkMeetingsErrorServiceFailureException,
      chimeSdkMeetingsErrorServiceUnavailableException,
      chimeSdkMeetingsErrorThrottlingException,
      chimeSdkMeetingsErrorUnauthorizedException,
      chimeSdkMeetingsErrorUnprocessableEntityException,
    ],
  }) as const;

const batchUpdateAttendeeCapabilitiesExceptOperation = () =>
  ({
    name: "BatchUpdateAttendeeCapabilitiesExcept",
    method: "PUT",
    path: "/meetings/:MeetingId/attendees/capabilities?operation=batch-update-except",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchUpdateAttendeeCapabilitiesExceptRequest.mapFields(
        FxStruct_pick(["MeetingId"]),
      ),
      payload: Schemas_BatchUpdateAttendeeCapabilitiesExceptRequest.mapFields(
        FxStruct_pick(["Capabilities", "ExcludedAttendeeIds"]),
      ),
    },
    input: Schemas_BatchUpdateAttendeeCapabilitiesExceptRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      chimeSdkMeetingsErrorBadRequestException,
      chimeSdkMeetingsErrorConflictException,
      chimeSdkMeetingsErrorForbiddenException,
      chimeSdkMeetingsErrorNotFoundException,
      chimeSdkMeetingsErrorServiceFailureException,
      chimeSdkMeetingsErrorServiceUnavailableException,
      chimeSdkMeetingsErrorThrottlingException,
      chimeSdkMeetingsErrorUnauthorizedException,
    ],
  }) as const;

const createAttendeeOperation = () =>
  ({
    name: "CreateAttendee",
    method: "POST",
    path: "/meetings/:MeetingId/attendees",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateAttendeeRequest.mapFields(
        FxStruct_pick(["MeetingId"]),
      ),
      payload: Schemas_CreateAttendeeRequest.mapFields(
        FxStruct_pick(["Capabilities", "ExternalUserId"]),
      ),
    },
    input: Schemas_CreateAttendeeRequest,
    output: Schemas_CreateAttendeeResponseContent,
    errors: [
      chimeSdkMeetingsErrorBadRequestException,
      chimeSdkMeetingsErrorForbiddenException,
      chimeSdkMeetingsErrorLimitExceededException,
      chimeSdkMeetingsErrorNotFoundException,
      chimeSdkMeetingsErrorServiceFailureException,
      chimeSdkMeetingsErrorServiceUnavailableException,
      chimeSdkMeetingsErrorThrottlingException,
      chimeSdkMeetingsErrorUnauthorizedException,
      chimeSdkMeetingsErrorUnprocessableEntityException,
    ],
  }) as const;

const createMeetingOperation = () =>
  ({
    name: "CreateMeeting",
    method: "POST",
    path: "/meetings",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateMeetingRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "MeetingFeatures",
          "MediaPlacementNetworkType",
          "MeetingHostId",
          "MediaRegion",
          "PrimaryMeetingId",
          "TenantIds",
          "ExternalMeetingId",
          "NotificationsConfiguration",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateMeetingRequest,
    output: Schemas_CreateMeetingResponseContent,
    errors: [
      chimeSdkMeetingsErrorBadRequestException,
      chimeSdkMeetingsErrorConflictException,
      chimeSdkMeetingsErrorForbiddenException,
      chimeSdkMeetingsErrorLimitExceededException,
      chimeSdkMeetingsErrorServiceFailureException,
      chimeSdkMeetingsErrorServiceUnavailableException,
      chimeSdkMeetingsErrorThrottlingException,
      chimeSdkMeetingsErrorUnauthorizedException,
    ],
  }) as const;

const createMeetingWithAttendeesOperation = () =>
  ({
    name: "CreateMeetingWithAttendees",
    method: "POST",
    path: "/meetings?operation=create-attendees",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateMeetingWithAttendeesRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "MeetingFeatures",
          "MediaPlacementNetworkType",
          "Attendees",
          "MeetingHostId",
          "MediaRegion",
          "PrimaryMeetingId",
          "TenantIds",
          "ExternalMeetingId",
          "NotificationsConfiguration",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateMeetingWithAttendeesRequest,
    output: Schemas_CreateMeetingWithAttendeesResponseContent,
    errors: [
      chimeSdkMeetingsErrorBadRequestException,
      chimeSdkMeetingsErrorConflictException,
      chimeSdkMeetingsErrorForbiddenException,
      chimeSdkMeetingsErrorLimitExceededException,
      chimeSdkMeetingsErrorServiceFailureException,
      chimeSdkMeetingsErrorServiceUnavailableException,
      chimeSdkMeetingsErrorThrottlingException,
      chimeSdkMeetingsErrorUnauthorizedException,
    ],
  }) as const;

const deleteAttendeeOperation = () =>
  ({
    name: "DeleteAttendee",
    method: "DELETE",
    path: "/meetings/:MeetingId/attendees/:AttendeeId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAttendeeRequest.mapFields(
        FxStruct_pick(["MeetingId", "AttendeeId"]),
      ),
    },
    input: Schemas_DeleteAttendeeRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMeetingsErrorBadRequestException,
      chimeSdkMeetingsErrorForbiddenException,
      chimeSdkMeetingsErrorNotFoundException,
      chimeSdkMeetingsErrorServiceFailureException,
      chimeSdkMeetingsErrorServiceUnavailableException,
      chimeSdkMeetingsErrorThrottlingException,
      chimeSdkMeetingsErrorUnauthorizedException,
    ],
  }) as const;

const deleteMeetingOperation = () =>
  ({
    name: "DeleteMeeting",
    method: "DELETE",
    path: "/meetings/:MeetingId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteMeetingRequest.mapFields(
        FxStruct_pick(["MeetingId"]),
      ),
    },
    input: Schemas_DeleteMeetingRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMeetingsErrorBadRequestException,
      chimeSdkMeetingsErrorForbiddenException,
      chimeSdkMeetingsErrorNotFoundException,
      chimeSdkMeetingsErrorServiceFailureException,
      chimeSdkMeetingsErrorServiceUnavailableException,
      chimeSdkMeetingsErrorThrottlingException,
      chimeSdkMeetingsErrorUnauthorizedException,
    ],
  }) as const;

const getAttendeeOperation = () =>
  ({
    name: "GetAttendee",
    method: "GET",
    path: "/meetings/:MeetingId/attendees/:AttendeeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAttendeeRequest.mapFields(
        FxStruct_pick(["MeetingId", "AttendeeId"]),
      ),
    },
    input: Schemas_GetAttendeeRequest,
    output: Schemas_GetAttendeeResponseContent,
    errors: [
      chimeSdkMeetingsErrorBadRequestException,
      chimeSdkMeetingsErrorForbiddenException,
      chimeSdkMeetingsErrorNotFoundException,
      chimeSdkMeetingsErrorServiceFailureException,
      chimeSdkMeetingsErrorServiceUnavailableException,
      chimeSdkMeetingsErrorThrottlingException,
      chimeSdkMeetingsErrorUnauthorizedException,
    ],
  }) as const;

const getMeetingOperation = () =>
  ({
    name: "GetMeeting",
    method: "GET",
    path: "/meetings/:MeetingId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMeetingRequest.mapFields(FxStruct_pick(["MeetingId"])),
    },
    input: Schemas_GetMeetingRequest,
    output: Schemas_GetMeetingResponseContent,
    errors: [
      chimeSdkMeetingsErrorBadRequestException,
      chimeSdkMeetingsErrorForbiddenException,
      chimeSdkMeetingsErrorNotFoundException,
      chimeSdkMeetingsErrorServiceFailureException,
      chimeSdkMeetingsErrorServiceUnavailableException,
      chimeSdkMeetingsErrorThrottlingException,
      chimeSdkMeetingsErrorUnauthorizedException,
    ],
  }) as const;

const listAttendeesOperation = () =>
  ({
    name: "ListAttendees",
    method: "GET",
    path: "/meetings/:MeetingId/attendees",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAttendeesRequest.mapFields(
        FxStruct_pick(["MeetingId"]),
      ),
      query: Schemas_ListAttendeesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListAttendeesRequest,
    output: Schemas_ListAttendeesResponseContent,
    errors: [
      chimeSdkMeetingsErrorBadRequestException,
      chimeSdkMeetingsErrorForbiddenException,
      chimeSdkMeetingsErrorNotFoundException,
      chimeSdkMeetingsErrorServiceFailureException,
      chimeSdkMeetingsErrorServiceUnavailableException,
      chimeSdkMeetingsErrorThrottlingException,
      chimeSdkMeetingsErrorUnauthorizedException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN"]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceARN: "arn",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      chimeSdkMeetingsErrorBadRequestException,
      chimeSdkMeetingsErrorForbiddenException,
      chimeSdkMeetingsErrorLimitExceededException,
      chimeSdkMeetingsErrorResourceNotFoundException,
      chimeSdkMeetingsErrorServiceFailureException,
      chimeSdkMeetingsErrorServiceUnavailableException,
      chimeSdkMeetingsErrorThrottlingException,
      chimeSdkMeetingsErrorUnauthorizedException,
    ],
  }) as const;

const startMeetingTranscriptionOperation = () =>
  ({
    name: "StartMeetingTranscription",
    method: "POST",
    path: "/meetings/:MeetingId/transcription?operation=start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartMeetingTranscriptionRequest.mapFields(
        FxStruct_pick(["MeetingId"]),
      ),
      payload: Schemas_StartMeetingTranscriptionRequest.mapFields(
        FxStruct_pick(["TranscriptionConfiguration"]),
      ),
    },
    input: Schemas_StartMeetingTranscriptionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      chimeSdkMeetingsErrorBadRequestException,
      chimeSdkMeetingsErrorForbiddenException,
      chimeSdkMeetingsErrorLimitExceededException,
      chimeSdkMeetingsErrorNotFoundException,
      chimeSdkMeetingsErrorServiceFailureException,
      chimeSdkMeetingsErrorServiceUnavailableException,
      chimeSdkMeetingsErrorThrottlingException,
      chimeSdkMeetingsErrorUnauthorizedException,
      chimeSdkMeetingsErrorUnprocessableEntityException,
    ],
  }) as const;

const stopMeetingTranscriptionOperation = () =>
  ({
    name: "StopMeetingTranscription",
    method: "POST",
    path: "/meetings/:MeetingId/transcription?operation=stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopMeetingTranscriptionRequest.mapFields(
        FxStruct_pick(["MeetingId"]),
      ),
    },
    input: Schemas_StopMeetingTranscriptionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      chimeSdkMeetingsErrorBadRequestException,
      chimeSdkMeetingsErrorForbiddenException,
      chimeSdkMeetingsErrorNotFoundException,
      chimeSdkMeetingsErrorServiceFailureException,
      chimeSdkMeetingsErrorServiceUnavailableException,
      chimeSdkMeetingsErrorThrottlingException,
      chimeSdkMeetingsErrorUnauthorizedException,
      chimeSdkMeetingsErrorUnprocessableEntityException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags?operation=tag-resource",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN", "Tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMeetingsErrorBadRequestException,
      chimeSdkMeetingsErrorForbiddenException,
      chimeSdkMeetingsErrorLimitExceededException,
      chimeSdkMeetingsErrorResourceNotFoundException,
      chimeSdkMeetingsErrorServiceFailureException,
      chimeSdkMeetingsErrorServiceUnavailableException,
      chimeSdkMeetingsErrorThrottlingException,
      chimeSdkMeetingsErrorTooManyTagsException,
      chimeSdkMeetingsErrorUnauthorizedException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/tags?operation=untag-resource",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN", "TagKeys"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMeetingsErrorBadRequestException,
      chimeSdkMeetingsErrorForbiddenException,
      chimeSdkMeetingsErrorLimitExceededException,
      chimeSdkMeetingsErrorResourceNotFoundException,
      chimeSdkMeetingsErrorServiceFailureException,
      chimeSdkMeetingsErrorServiceUnavailableException,
      chimeSdkMeetingsErrorThrottlingException,
      chimeSdkMeetingsErrorUnauthorizedException,
    ],
  }) as const;

const updateAttendeeCapabilitiesOperation = () =>
  ({
    name: "UpdateAttendeeCapabilities",
    method: "PUT",
    path: "/meetings/:MeetingId/attendees/:AttendeeId/capabilities",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAttendeeCapabilitiesRequest.mapFields(
        FxStruct_pick(["MeetingId", "AttendeeId"]),
      ),
      payload: Schemas_UpdateAttendeeCapabilitiesRequest.mapFields(
        FxStruct_pick(["Capabilities"]),
      ),
    },
    input: Schemas_UpdateAttendeeCapabilitiesRequest,
    output: Schemas_UpdateAttendeeCapabilitiesResponseContent,
    errors: [
      chimeSdkMeetingsErrorBadRequestException,
      chimeSdkMeetingsErrorConflictException,
      chimeSdkMeetingsErrorForbiddenException,
      chimeSdkMeetingsErrorNotFoundException,
      chimeSdkMeetingsErrorServiceFailureException,
      chimeSdkMeetingsErrorServiceUnavailableException,
      chimeSdkMeetingsErrorThrottlingException,
      chimeSdkMeetingsErrorUnauthorizedException,
    ],
  }) as const;

/** Creates up to 100 attendees for an active Amazon Chime SDK meeting. For more information about the Amazon Chime SDK, see Using the Amazon Chime SDK in the Amazon Chime Developer Guide. */
export const makeBatchCreateAttendee = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMeetingsService)(batchCreateAttendeeOperation()),
  );

/** Updates AttendeeCapabilities except the capabilities listed in an ExcludedAttendeeIds table. Success means AWS accepted the request. */
export const makeBatchUpdateAttendeeCapabilitiesExcept = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMeetingsService)(
      batchUpdateAttendeeCapabilitiesExceptOperation(),
    ),
  );

/** Creates a new attendee for an active Amazon Chime SDK meeting. For more information about the Amazon Chime SDK, see Using the Amazon Chime SDK in the Amazon Chime Developer Guide. */
export const makeCreateAttendee = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMeetingsService)(createAttendeeOperation()),
  );

/** Creates a new Amazon Chime SDK meeting in the specified media Region with no initial attendees. For more information about specifying media Regions, see Available Regions and Using meeting Regions, both in the Amazon Chime SDK Developer Guide. For more information about the Amazon Chime SDK, see Using the Amazon Chime SDK in the Amazon Chime SDK Developer Guide. */
export const makeCreateMeeting = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMeetingsService)(createMeetingOperation()),
  );

/** Creates a new Amazon Chime SDK meeting in the specified media Region, with attendees. For more information about specifying media Regions, see Available Regions and Using meeting Regions, both in the Amazon Chime SDK Developer Guide. For more information about the Amazon Chime SDK, see Using the Amazon Chime SDK in the Amazon Chime SDK Developer Guide. */
export const makeCreateMeetingWithAttendees = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMeetingsService)(
      createMeetingWithAttendeesOperation(),
    ),
  );

/** Deletes an attendee from the specified Amazon Chime SDK meeting and deletes their JoinToken. Attendees are automatically deleted when a Amazon Chime SDK meeting is deleted. For more information about the Amazon Chime SDK, see Using the Amazon Chime SDK in the Amazon Chime Developer Guide. Success means AWS accepted the request. */
export const makeDeleteAttendee = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMeetingsService)(deleteAttendeeOperation()),
  );

/** Deletes the specified Amazon Chime SDK meeting. The operation deletes all attendees, disconnects all clients, and prevents new clients from joining the meeting. For more information about the Amazon Chime SDK, see Using the Amazon Chime SDK in the Amazon Chime Developer Guide. Success means AWS accepted the request. */
export const makeDeleteMeeting = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMeetingsService)(deleteMeetingOperation()),
  );

/** Gets the Amazon Chime SDK attendee details for a specified meeting ID and attendee ID. For more information about the Amazon Chime SDK, see Using the Amazon Chime SDK in the Amazon Chime Developer Guide. */
export const makeGetAttendee = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMeetingsService)(getAttendeeOperation()),
  );

/** Gets the Amazon Chime SDK meeting details for the specified meeting ID. For more information about the Amazon Chime SDK, see Using the Amazon Chime SDK in the Amazon Chime Developer Guide. */
export const makeGetMeeting = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMeetingsService)(getMeetingOperation()),
  );

/** Lists the attendees for the specified Amazon Chime SDK meeting. For more information about the Amazon Chime SDK, see Using the Amazon Chime SDK in the Amazon Chime Developer Guide. This call returns one page. Use listAttendeesPages to read subsequent pages. */
export const makeListAttendees = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMeetingsService)(listAttendeesOperation()),
  );

/** Returns a list of the tags available for the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMeetingsService)(listTagsForResourceOperation()),
  );

/** Starts transcription for the specified meetingId. For more information, refer to Using Amazon Chime SDK live transcription in the Amazon Chime SDK Developer Guide. Success means AWS accepted the request. */
export const makeStartMeetingTranscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMeetingsService)(
      startMeetingTranscriptionOperation(),
    ),
  );

/** Stops transcription for the specified meetingId. For more information, refer to Using Amazon Chime SDK live transcription in the Amazon Chime SDK Developer Guide. Success means AWS accepted the request. */
export const makeStopMeetingTranscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMeetingsService)(
      stopMeetingTranscriptionOperation(),
    ),
  );

/** The resource that supports tags. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMeetingsService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resources. When you specify a tag key, the action removes both that key and its associated value. The operation succeeds even if you attempt to remove tags from a resource that were already removed. Note the following: Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMeetingsService)(untagResourceOperation()),
  );

/** The capabilities that you want to update. */
export const makeUpdateAttendeeCapabilities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMeetingsService)(
      updateAttendeeCapabilitiesOperation(),
    ),
  );

/** The makeChimeSDKMeetingsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeChimeSDKMeetingsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(chimeSdkMeetingsService);
    const bindOperationPages = aws.bindOperationPages(chimeSdkMeetingsService);
    const listAttendeesOperationDefinition = listAttendeesOperation();
    return {
      /** Creates up to 100 attendees for an active Amazon Chime SDK meeting. For more information about the Amazon Chime SDK, see Using the Amazon Chime SDK in the Amazon Chime Developer Guide. */
      batchCreateAttendee: bindOperation(batchCreateAttendeeOperation()),
      /** Updates AttendeeCapabilities except the capabilities listed in an ExcludedAttendeeIds table. Success means AWS accepted the request. */
      batchUpdateAttendeeCapabilitiesExcept: bindOperation(
        batchUpdateAttendeeCapabilitiesExceptOperation(),
      ),
      /** Creates a new attendee for an active Amazon Chime SDK meeting. For more information about the Amazon Chime SDK, see Using the Amazon Chime SDK in the Amazon Chime Developer Guide. */
      createAttendee: bindOperation(createAttendeeOperation()),
      /** Creates a new Amazon Chime SDK meeting in the specified media Region with no initial attendees. For more information about specifying media Regions, see Available Regions and Using meeting Regions, both in the Amazon Chime SDK Developer Guide. For more information about the Amazon Chime SDK, see Using the Amazon Chime SDK in the Amazon Chime SDK Developer Guide. */
      createMeeting: bindOperation(createMeetingOperation()),
      /** Creates a new Amazon Chime SDK meeting in the specified media Region, with attendees. For more information about specifying media Regions, see Available Regions and Using meeting Regions, both in the Amazon Chime SDK Developer Guide. For more information about the Amazon Chime SDK, see Using the Amazon Chime SDK in the Amazon Chime SDK Developer Guide. */
      createMeetingWithAttendees: bindOperation(
        createMeetingWithAttendeesOperation(),
      ),
      /** Deletes an attendee from the specified Amazon Chime SDK meeting and deletes their JoinToken. Attendees are automatically deleted when a Amazon Chime SDK meeting is deleted. For more information about the Amazon Chime SDK, see Using the Amazon Chime SDK in the Amazon Chime Developer Guide. Success means AWS accepted the request. */
      deleteAttendee: bindOperation(deleteAttendeeOperation()),
      /** Deletes the specified Amazon Chime SDK meeting. The operation deletes all attendees, disconnects all clients, and prevents new clients from joining the meeting. For more information about the Amazon Chime SDK, see Using the Amazon Chime SDK in the Amazon Chime Developer Guide. Success means AWS accepted the request. */
      deleteMeeting: bindOperation(deleteMeetingOperation()),
      /** Gets the Amazon Chime SDK attendee details for a specified meeting ID and attendee ID. For more information about the Amazon Chime SDK, see Using the Amazon Chime SDK in the Amazon Chime Developer Guide. */
      getAttendee: bindOperation(getAttendeeOperation()),
      /** Gets the Amazon Chime SDK meeting details for the specified meeting ID. For more information about the Amazon Chime SDK, see Using the Amazon Chime SDK in the Amazon Chime Developer Guide. */
      getMeeting: bindOperation(getMeetingOperation()),
      /** Lists the attendees for the specified Amazon Chime SDK meeting. For more information about the Amazon Chime SDK, see Using the Amazon Chime SDK in the Amazon Chime Developer Guide. This call returns one page. Use listAttendeesPages to read subsequent pages. */
      listAttendees: bindOperation(listAttendeesOperationDefinition),
      /** Returns a list of the tags available for the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Starts transcription for the specified meetingId. For more information, refer to Using Amazon Chime SDK live transcription in the Amazon Chime SDK Developer Guide. Success means AWS accepted the request. */
      startMeetingTranscription: bindOperation(
        startMeetingTranscriptionOperation(),
      ),
      /** Stops transcription for the specified meetingId. For more information, refer to Using Amazon Chime SDK live transcription in the Amazon Chime SDK Developer Guide. Success means AWS accepted the request. */
      stopMeetingTranscription: bindOperation(
        stopMeetingTranscriptionOperation(),
      ),
      /** The resource that supports tags. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from the specified resources. When you specify a tag key, the action removes both that key and its associated value. The operation succeeds even if you attempt to remove tags from a resource that were already removed. Note the following: Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** The capabilities that you want to update. */
      updateAttendeeCapabilities: bindOperation(
        updateAttendeeCapabilitiesOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAttendeesPages: bindOperationPages(listAttendeesOperationDefinition),
    };
  },
);

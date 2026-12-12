import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  CancelPracticeRunRequest as Schemas_CancelPracticeRunRequest,
  CancelPracticeRunResponseContent as Schemas_CancelPracticeRunResponseContent,
  CancelZonalShiftRequest as Schemas_CancelZonalShiftRequest,
  CancelZonalShiftResponseContent as Schemas_CancelZonalShiftResponseContent,
  ConflictException as Schemas_ConflictException,
  CreatePracticeRunConfigurationRequest as Schemas_CreatePracticeRunConfigurationRequest,
  CreatePracticeRunConfigurationResponseContent as Schemas_CreatePracticeRunConfigurationResponseContent,
  DeletePracticeRunConfigurationRequest as Schemas_DeletePracticeRunConfigurationRequest,
  DeletePracticeRunConfigurationResponseContent as Schemas_DeletePracticeRunConfigurationResponseContent,
  GetAutoshiftObserverNotificationStatusRequest as Schemas_GetAutoshiftObserverNotificationStatusRequest,
  GetAutoshiftObserverNotificationStatusResponseContent as Schemas_GetAutoshiftObserverNotificationStatusResponseContent,
  GetManagedResourceRequest as Schemas_GetManagedResourceRequest,
  GetManagedResourceResponseContent as Schemas_GetManagedResourceResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAutoshiftsRequest as Schemas_ListAutoshiftsRequest,
  ListAutoshiftsResponseContent as Schemas_ListAutoshiftsResponseContent,
  ListManagedResourcesRequest as Schemas_ListManagedResourcesRequest,
  ListManagedResourcesResponseContent as Schemas_ListManagedResourcesResponseContent,
  ListZonalShiftsRequest as Schemas_ListZonalShiftsRequest,
  ListZonalShiftsResponseContent as Schemas_ListZonalShiftsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  StartPracticeRunRequest as Schemas_StartPracticeRunRequest,
  StartPracticeRunResponseContent as Schemas_StartPracticeRunResponseContent,
  StartZonalShiftRequest as Schemas_StartZonalShiftRequest,
  StartZonalShiftResponseContent as Schemas_StartZonalShiftResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
  UpdateAutoshiftObserverNotificationStatusRequest as Schemas_UpdateAutoshiftObserverNotificationStatusRequest,
  UpdateAutoshiftObserverNotificationStatusResponseContent as Schemas_UpdateAutoshiftObserverNotificationStatusResponseContent,
  UpdatePracticeRunConfigurationRequest as Schemas_UpdatePracticeRunConfigurationRequest,
  UpdatePracticeRunConfigurationResponseContent as Schemas_UpdatePracticeRunConfigurationResponseContent,
  UpdateZonalAutoshiftConfigurationRequest as Schemas_UpdateZonalAutoshiftConfigurationRequest,
  UpdateZonalAutoshiftConfigurationResponseContent as Schemas_UpdateZonalAutoshiftConfigurationResponseContent,
  UpdateZonalShiftRequest as Schemas_UpdateZonalShiftRequest,
  UpdateZonalShiftResponseContent as Schemas_UpdateZonalShiftResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const arcZonalShiftService: AwsServiceDefinition = {
  service: "com.amazonaws.arczonalshift#PercDataPlane",
  version: "2022-10-30",
  protocol: "restJson1",
  signingName: "arc-zonal-shift",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://arc-zonal-shift.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://arc-zonal-shift.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://arc-zonal-shift.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://arc-zonal-shift.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://arc-zonal-shift.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://arc-zonal-shift.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://arc-zonal-shift-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://arc-zonal-shift-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://arc-zonal-shift-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://arc-zonal-shift-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://arc-zonal-shift-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://arc-zonal-shift-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://arc-zonal-shift.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://arc-zonal-shift.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://arc-zonal-shift.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://arc-zonal-shift.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://arc-zonal-shift.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://arc-zonal-shift.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://arc-zonal-shift-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://arc-zonal-shift-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://arc-zonal-shift-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://arc-zonal-shift-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://arc-zonal-shift-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://arc-zonal-shift-fips.{region}.api.amazonwebservices.eu",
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

const arcZonalShiftErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const arcZonalShiftErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const arcZonalShiftErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const arcZonalShiftErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const arcZonalShiftErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const arcZonalShiftErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const cancelPracticeRunOperation = () =>
  ({
    name: "CancelPracticeRun",
    method: "DELETE",
    path: "/practiceruns/:zonalShiftId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelPracticeRunRequest.mapFields(
        FxStruct_pick(["zonalShiftId"]),
      ),
    },
    input: Schemas_CancelPracticeRunRequest,
    output: Schemas_CancelPracticeRunResponseContent,
    errors: [
      arcZonalShiftErrorAccessDeniedException,
      arcZonalShiftErrorConflictException,
      arcZonalShiftErrorInternalServerException,
      arcZonalShiftErrorResourceNotFoundException,
      arcZonalShiftErrorThrottlingException,
      arcZonalShiftErrorValidationException,
    ],
  }) as const;

const cancelZonalShiftOperation = () =>
  ({
    name: "CancelZonalShift",
    method: "DELETE",
    path: "/zonalshifts/:zonalShiftId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelZonalShiftRequest.mapFields(
        FxStruct_pick(["zonalShiftId"]),
      ),
    },
    input: Schemas_CancelZonalShiftRequest,
    output: Schemas_CancelZonalShiftResponseContent,
    errors: [
      arcZonalShiftErrorAccessDeniedException,
      arcZonalShiftErrorConflictException,
      arcZonalShiftErrorInternalServerException,
      arcZonalShiftErrorResourceNotFoundException,
      arcZonalShiftErrorThrottlingException,
      arcZonalShiftErrorValidationException,
    ],
  }) as const;

const createPracticeRunConfigurationOperation = () =>
  ({
    name: "CreatePracticeRunConfiguration",
    method: "POST",
    path: "/configuration",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreatePracticeRunConfigurationRequest.mapFields(
        FxStruct_pick([
          "blockingAlarms",
          "outcomeAlarms",
          "blockedWindows",
          "resourceIdentifier",
          "blockedDates",
          "allowedWindows",
        ]),
      ),
    },
    input: Schemas_CreatePracticeRunConfigurationRequest,
    output: Schemas_CreatePracticeRunConfigurationResponseContent,
    errors: [
      arcZonalShiftErrorAccessDeniedException,
      arcZonalShiftErrorConflictException,
      arcZonalShiftErrorInternalServerException,
      arcZonalShiftErrorResourceNotFoundException,
      arcZonalShiftErrorThrottlingException,
      arcZonalShiftErrorValidationException,
    ],
  }) as const;

const deletePracticeRunConfigurationOperation = () =>
  ({
    name: "DeletePracticeRunConfiguration",
    method: "DELETE",
    path: "/configuration/:resourceIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePracticeRunConfigurationRequest.mapFields(
        FxStruct_pick(["resourceIdentifier"]),
      ),
    },
    input: Schemas_DeletePracticeRunConfigurationRequest,
    output: Schemas_DeletePracticeRunConfigurationResponseContent,
    errors: [
      arcZonalShiftErrorAccessDeniedException,
      arcZonalShiftErrorConflictException,
      arcZonalShiftErrorInternalServerException,
      arcZonalShiftErrorResourceNotFoundException,
      arcZonalShiftErrorThrottlingException,
      arcZonalShiftErrorValidationException,
    ],
  }) as const;

const getAutoshiftObserverNotificationStatusOperation = () =>
  ({
    name: "GetAutoshiftObserverNotificationStatus",
    method: "GET",
    path: "/autoshift-observer-notification",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetAutoshiftObserverNotificationStatusRequest,
    output: Schemas_GetAutoshiftObserverNotificationStatusResponseContent,
    errors: [
      arcZonalShiftErrorAccessDeniedException,
      arcZonalShiftErrorInternalServerException,
      arcZonalShiftErrorThrottlingException,
    ],
  }) as const;

const getManagedResourceOperation = () =>
  ({
    name: "GetManagedResource",
    method: "GET",
    path: "/managedresources/:resourceIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetManagedResourceRequest.mapFields(
        FxStruct_pick(["resourceIdentifier"]),
      ),
    },
    input: Schemas_GetManagedResourceRequest,
    output: Schemas_GetManagedResourceResponseContent,
    errors: [
      arcZonalShiftErrorAccessDeniedException,
      arcZonalShiftErrorInternalServerException,
      arcZonalShiftErrorResourceNotFoundException,
      arcZonalShiftErrorThrottlingException,
      arcZonalShiftErrorValidationException,
    ],
  }) as const;

const listAutoshiftsOperation = () =>
  ({
    name: "ListAutoshifts",
    method: "GET",
    path: "/autoshifts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAutoshiftsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: Schemas_ListAutoshiftsRequest,
    output: Schemas_ListAutoshiftsResponseContent,
    errors: [
      arcZonalShiftErrorAccessDeniedException,
      arcZonalShiftErrorInternalServerException,
      arcZonalShiftErrorThrottlingException,
      arcZonalShiftErrorValidationException,
    ],
  }) as const;

const listManagedResourcesOperation = () =>
  ({
    name: "ListManagedResources",
    method: "GET",
    path: "/managedresources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListManagedResourcesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListManagedResourcesRequest,
    output: Schemas_ListManagedResourcesResponseContent,
    errors: [
      arcZonalShiftErrorAccessDeniedException,
      arcZonalShiftErrorInternalServerException,
      arcZonalShiftErrorThrottlingException,
      arcZonalShiftErrorValidationException,
    ],
  }) as const;

const listZonalShiftsOperation = () =>
  ({
    name: "ListZonalShifts",
    method: "GET",
    path: "/zonalshifts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListZonalShiftsRequest.mapFields(
        FxStruct_pick([
          "resourceIdentifier",
          "nextToken",
          "maxResults",
          "status",
        ]),
      ),
    },
    input: Schemas_ListZonalShiftsRequest,
    output: Schemas_ListZonalShiftsResponseContent,
    errors: [
      arcZonalShiftErrorAccessDeniedException,
      arcZonalShiftErrorInternalServerException,
      arcZonalShiftErrorThrottlingException,
      arcZonalShiftErrorValidationException,
    ],
  }) as const;

const startPracticeRunOperation = () =>
  ({
    name: "StartPracticeRun",
    method: "POST",
    path: "/practiceruns",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartPracticeRunRequest.mapFields(
        FxStruct_pick(["awayFrom", "resourceIdentifier", "comment"]),
      ),
    },
    input: Schemas_StartPracticeRunRequest,
    output: Schemas_StartPracticeRunResponseContent,
    errors: [
      arcZonalShiftErrorAccessDeniedException,
      arcZonalShiftErrorConflictException,
      arcZonalShiftErrorInternalServerException,
      arcZonalShiftErrorResourceNotFoundException,
      arcZonalShiftErrorThrottlingException,
      arcZonalShiftErrorValidationException,
    ],
  }) as const;

const startZonalShiftOperation = () =>
  ({
    name: "StartZonalShift",
    method: "POST",
    path: "/zonalshifts",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_StartZonalShiftRequest.mapFields(
        FxStruct_pick([
          "awayFrom",
          "expiresIn",
          "resourceIdentifier",
          "comment",
        ]),
      ),
    },
    input: Schemas_StartZonalShiftRequest,
    output: Schemas_StartZonalShiftResponseContent,
    errors: [
      arcZonalShiftErrorAccessDeniedException,
      arcZonalShiftErrorConflictException,
      arcZonalShiftErrorInternalServerException,
      arcZonalShiftErrorResourceNotFoundException,
      arcZonalShiftErrorThrottlingException,
      arcZonalShiftErrorValidationException,
    ],
  }) as const;

const updateAutoshiftObserverNotificationStatusOperation = () =>
  ({
    name: "UpdateAutoshiftObserverNotificationStatus",
    method: "PUT",
    path: "/autoshift-observer-notification",
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_UpdateAutoshiftObserverNotificationStatusRequest.mapFields(
          FxStruct_pick(["status"]),
        ),
    },
    input: Schemas_UpdateAutoshiftObserverNotificationStatusRequest,
    output: Schemas_UpdateAutoshiftObserverNotificationStatusResponseContent,
    errors: [
      arcZonalShiftErrorAccessDeniedException,
      arcZonalShiftErrorInternalServerException,
      arcZonalShiftErrorThrottlingException,
      arcZonalShiftErrorValidationException,
    ],
  }) as const;

const updatePracticeRunConfigurationOperation = () =>
  ({
    name: "UpdatePracticeRunConfiguration",
    method: "PATCH",
    path: "/configuration/:resourceIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdatePracticeRunConfigurationRequest.mapFields(
        FxStruct_pick(["resourceIdentifier"]),
      ),
      payload: Schemas_UpdatePracticeRunConfigurationRequest.mapFields(
        FxStruct_pick([
          "blockingAlarms",
          "outcomeAlarms",
          "blockedWindows",
          "blockedDates",
          "allowedWindows",
        ]),
      ),
    },
    input: Schemas_UpdatePracticeRunConfigurationRequest,
    output: Schemas_UpdatePracticeRunConfigurationResponseContent,
    errors: [
      arcZonalShiftErrorAccessDeniedException,
      arcZonalShiftErrorConflictException,
      arcZonalShiftErrorInternalServerException,
      arcZonalShiftErrorResourceNotFoundException,
      arcZonalShiftErrorThrottlingException,
      arcZonalShiftErrorValidationException,
    ],
  }) as const;

const updateZonalAutoshiftConfigurationOperation = () =>
  ({
    name: "UpdateZonalAutoshiftConfiguration",
    method: "PUT",
    path: "/managedresources/:resourceIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateZonalAutoshiftConfigurationRequest.mapFields(
        FxStruct_pick(["resourceIdentifier"]),
      ),
      payload: Schemas_UpdateZonalAutoshiftConfigurationRequest.mapFields(
        FxStruct_pick(["zonalAutoshiftStatus"]),
      ),
    },
    input: Schemas_UpdateZonalAutoshiftConfigurationRequest,
    output: Schemas_UpdateZonalAutoshiftConfigurationResponseContent,
    errors: [
      arcZonalShiftErrorAccessDeniedException,
      arcZonalShiftErrorConflictException,
      arcZonalShiftErrorInternalServerException,
      arcZonalShiftErrorResourceNotFoundException,
      arcZonalShiftErrorThrottlingException,
      arcZonalShiftErrorValidationException,
    ],
  }) as const;

const updateZonalShiftOperation = () =>
  ({
    name: "UpdateZonalShift",
    method: "PATCH",
    path: "/zonalshifts/:zonalShiftId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateZonalShiftRequest.mapFields(
        FxStruct_pick(["zonalShiftId"]),
      ),
      payload: Schemas_UpdateZonalShiftRequest.mapFields(
        FxStruct_pick(["expiresIn", "comment"]),
      ),
    },
    input: Schemas_UpdateZonalShiftRequest,
    output: Schemas_UpdateZonalShiftResponseContent,
    errors: [
      arcZonalShiftErrorAccessDeniedException,
      arcZonalShiftErrorConflictException,
      arcZonalShiftErrorInternalServerException,
      arcZonalShiftErrorResourceNotFoundException,
      arcZonalShiftErrorThrottlingException,
      arcZonalShiftErrorValidationException,
    ],
  }) as const;

/** Cancel an in-progress practice run zonal shift in Amazon Application Recovery Controller. */
export const makeCancelPracticeRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcZonalShiftService)(cancelPracticeRunOperation()),
  );

/** Cancel a zonal shift in Amazon Application Recovery Controller. To cancel the zonal shift, specify the zonal shift ID. */
export const makeCancelZonalShift = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcZonalShiftService)(cancelZonalShiftOperation()),
  );

/** A practice run configuration for zonal autoshift is required when you enable zonal autoshift. A practice run configuration includes specifications for blocked dates and blocked time windows, and for Amazon CloudWatch alarms that you create to use with practice runs. The alarms that you specify are an outcome alarm, to monitor application health during practice runs and, optionally, a blocking alarm, to block practice runs from starting. */
export const makeCreatePracticeRunConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcZonalShiftService)(
      createPracticeRunConfigurationOperation(),
    ),
  );

/** Deletes the practice run configuration for a resource. Before you can delete a practice run configuration for a resource., you must disable zonal autoshift for the resource. Practice runs must be configured for zonal autoshift to be enabled. */
export const makeDeletePracticeRunConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcZonalShiftService)(
      deletePracticeRunConfigurationOperation(),
    ),
  );

/** Returns the status of the autoshift observer notification. Autoshift observer notifications notify you through Amazon EventBridge when there is an autoshift event for zonal autoshift. The status can be ENABLED or DISABLED. When ENABLED, a notification is sent when an autoshift is triggered. When DISABLED, notifications are not sent. */
export const makeGetAutoshiftObserverNotificationStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcZonalShiftService)(
      getAutoshiftObserverNotificationStatusOperation(),
    ),
  );

/** Get information about a resource that's been registered for zonal shifts with Amazon Application Recovery Controller in this Amazon Web Services Region. Resources that are registered for zonal shifts are managed resources in ARC. You can start zonal shifts and configure zonal autoshift for managed resources. */
export const makeGetManagedResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcZonalShiftService)(getManagedResourceOperation()),
  );

/** Returns the autoshifts for an Amazon Web Services Region. By default, the call returns only ACTIVE autoshifts. Optionally, you can specify the status parameter to return COMPLETED autoshifts. This call returns one page. Use listAutoshiftsPages to read subsequent pages. */
export const makeListAutoshifts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcZonalShiftService)(listAutoshiftsOperation()),
  );

/** Lists all the resources in your Amazon Web Services account in this Amazon Web Services Region that are managed for zonal shifts in Amazon Application Recovery Controller, and information about them. The information includes the zonal autoshift status for the resource, as well as the Amazon Resource Name (ARN), the Availability Zones that each resource is deployed in, and the resource name. This call returns one page. Use listManagedResourcesPages to read subsequent pages. */
export const makeListManagedResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcZonalShiftService)(listManagedResourcesOperation()),
  );

/** Lists all active and completed zonal shifts in Amazon Application Recovery Controller in your Amazon Web Services account in this Amazon Web Services Region. ListZonalShifts returns customer-initiated zonal shifts, as well as practice run zonal shifts that ARC started on your behalf for zonal autoshift. This call returns one page. Use listZonalShiftsPages to read subsequent pages. */
export const makeListZonalShifts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcZonalShiftService)(listZonalShiftsOperation()),
  );

/** Start an on-demand practice run zonal shift in Amazon Application Recovery Controller. With zonal autoshift enabled, you can start an on-demand practice run to verify preparedness at any time. Amazon Web Services also runs automated practice runs about weekly when you have enabled zonal autoshift. */
export const makeStartPracticeRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcZonalShiftService)(startPracticeRunOperation()),
  );

/** You start a zonal shift to temporarily move load balancer traffic away from an Availability Zone in an Amazon Web Services Region, to help your application recover immediately, for example, from a developer's bad code deployment or from an Amazon Web Services infrastructure failure in a single Availability Zone. You can start a zonal shift in ARC only for managed resources in your Amazon Web Services account in an Amazon Web Services Region. Resources are automatically registered with ARC by Amazon Web Services services. */
export const makeStartZonalShift = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcZonalShiftService)(startZonalShiftOperation()),
  );

/** Update the status of autoshift observer notification. Autoshift observer notification enables you to be notified, through Amazon EventBridge, when there is an autoshift event for zonal autoshift. */
export const makeUpdateAutoshiftObserverNotificationStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcZonalShiftService)(
      updateAutoshiftObserverNotificationStatusOperation(),
    ),
  );

/** Update a practice run configuration to change one or more of the following: add, change, or remove the blocking alarm; change the outcome alarm; or add, change, or remove blocking dates or time windows. */
export const makeUpdatePracticeRunConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcZonalShiftService)(
      updatePracticeRunConfigurationOperation(),
    ),
  );

/** The zonal autoshift configuration for a resource includes the practice run configuration and the status for running autoshifts, zonal autoshift status. When a resource has a practice run configuration, ARC starts weekly zonal shifts for the resource, to shift traffic away from an Availability Zone. Weekly practice runs help you to make sure that your application can continue to operate normally with the loss of one Availability Zone. */
export const makeUpdateZonalAutoshiftConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcZonalShiftService)(
      updateZonalAutoshiftConfigurationOperation(),
    ),
  );

/** Update an active zonal shift in Amazon Application Recovery Controller in your Amazon Web Services account. You can update a zonal shift to set a new expiration, or edit or replace the comment for the zonal shift. */
export const makeUpdateZonalShift = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcZonalShiftService)(updateZonalShiftOperation()),
  );

/** The makeARCZonalShiftClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeARCZonalShiftClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(arcZonalShiftService);
    const bindOperationPages = aws.bindOperationPages(arcZonalShiftService);
    const listAutoshiftsOperationDefinition = listAutoshiftsOperation();
    const listManagedResourcesOperationDefinition =
      listManagedResourcesOperation();
    const listZonalShiftsOperationDefinition = listZonalShiftsOperation();
    return {
      /** Cancel an in-progress practice run zonal shift in Amazon Application Recovery Controller. */
      cancelPracticeRun: bindOperation(cancelPracticeRunOperation()),
      /** Cancel a zonal shift in Amazon Application Recovery Controller. To cancel the zonal shift, specify the zonal shift ID. */
      cancelZonalShift: bindOperation(cancelZonalShiftOperation()),
      /** A practice run configuration for zonal autoshift is required when you enable zonal autoshift. A practice run configuration includes specifications for blocked dates and blocked time windows, and for Amazon CloudWatch alarms that you create to use with practice runs. The alarms that you specify are an outcome alarm, to monitor application health during practice runs and, optionally, a blocking alarm, to block practice runs from starting. */
      createPracticeRunConfiguration: bindOperation(
        createPracticeRunConfigurationOperation(),
      ),
      /** Deletes the practice run configuration for a resource. Before you can delete a practice run configuration for a resource., you must disable zonal autoshift for the resource. Practice runs must be configured for zonal autoshift to be enabled. */
      deletePracticeRunConfiguration: bindOperation(
        deletePracticeRunConfigurationOperation(),
      ),
      /** Returns the status of the autoshift observer notification. Autoshift observer notifications notify you through Amazon EventBridge when there is an autoshift event for zonal autoshift. The status can be ENABLED or DISABLED. When ENABLED, a notification is sent when an autoshift is triggered. When DISABLED, notifications are not sent. */
      getAutoshiftObserverNotificationStatus: bindOperation(
        getAutoshiftObserverNotificationStatusOperation(),
      ),
      /** Get information about a resource that's been registered for zonal shifts with Amazon Application Recovery Controller in this Amazon Web Services Region. Resources that are registered for zonal shifts are managed resources in ARC. You can start zonal shifts and configure zonal autoshift for managed resources. */
      getManagedResource: bindOperation(getManagedResourceOperation()),
      /** Returns the autoshifts for an Amazon Web Services Region. By default, the call returns only ACTIVE autoshifts. Optionally, you can specify the status parameter to return COMPLETED autoshifts. This call returns one page. Use listAutoshiftsPages to read subsequent pages. */
      listAutoshifts: bindOperation(listAutoshiftsOperationDefinition),
      /** Lists all the resources in your Amazon Web Services account in this Amazon Web Services Region that are managed for zonal shifts in Amazon Application Recovery Controller, and information about them. The information includes the zonal autoshift status for the resource, as well as the Amazon Resource Name (ARN), the Availability Zones that each resource is deployed in, and the resource name. This call returns one page. Use listManagedResourcesPages to read subsequent pages. */
      listManagedResources: bindOperation(
        listManagedResourcesOperationDefinition,
      ),
      /** Lists all active and completed zonal shifts in Amazon Application Recovery Controller in your Amazon Web Services account in this Amazon Web Services Region. ListZonalShifts returns customer-initiated zonal shifts, as well as practice run zonal shifts that ARC started on your behalf for zonal autoshift. This call returns one page. Use listZonalShiftsPages to read subsequent pages. */
      listZonalShifts: bindOperation(listZonalShiftsOperationDefinition),
      /** Start an on-demand practice run zonal shift in Amazon Application Recovery Controller. With zonal autoshift enabled, you can start an on-demand practice run to verify preparedness at any time. Amazon Web Services also runs automated practice runs about weekly when you have enabled zonal autoshift. */
      startPracticeRun: bindOperation(startPracticeRunOperation()),
      /** You start a zonal shift to temporarily move load balancer traffic away from an Availability Zone in an Amazon Web Services Region, to help your application recover immediately, for example, from a developer's bad code deployment or from an Amazon Web Services infrastructure failure in a single Availability Zone. You can start a zonal shift in ARC only for managed resources in your Amazon Web Services account in an Amazon Web Services Region. Resources are automatically registered with ARC by Amazon Web Services services. */
      startZonalShift: bindOperation(startZonalShiftOperation()),
      /** Update the status of autoshift observer notification. Autoshift observer notification enables you to be notified, through Amazon EventBridge, when there is an autoshift event for zonal autoshift. */
      updateAutoshiftObserverNotificationStatus: bindOperation(
        updateAutoshiftObserverNotificationStatusOperation(),
      ),
      /** Update a practice run configuration to change one or more of the following: add, change, or remove the blocking alarm; change the outcome alarm; or add, change, or remove blocking dates or time windows. */
      updatePracticeRunConfiguration: bindOperation(
        updatePracticeRunConfigurationOperation(),
      ),
      /** The zonal autoshift configuration for a resource includes the practice run configuration and the status for running autoshifts, zonal autoshift status. When a resource has a practice run configuration, ARC starts weekly zonal shifts for the resource, to shift traffic away from an Availability Zone. Weekly practice runs help you to make sure that your application can continue to operate normally with the loss of one Availability Zone. */
      updateZonalAutoshiftConfiguration: bindOperation(
        updateZonalAutoshiftConfigurationOperation(),
      ),
      /** Update an active zonal shift in Amazon Application Recovery Controller in your Amazon Web Services account. You can update a zonal shift to set a new expiration, or edit or replace the comment for the zonal shift. */
      updateZonalShift: bindOperation(updateZonalShiftOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAutoshiftsPages: bindOperationPages(
        listAutoshiftsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listManagedResourcesPages: bindOperationPages(
        listManagedResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listZonalShiftsPages: bindOperationPages(
        listZonalShiftsOperationDefinition,
      ),
    };
  },
);

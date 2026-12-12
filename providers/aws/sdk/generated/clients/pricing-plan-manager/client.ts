import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ApprovePaidSubscriptionInput as Schemas_ApprovePaidSubscriptionInput,
  AssociateResourcesToSubscriptionInput as Schemas_AssociateResourcesToSubscriptionInput,
  CancelSubscriptionChangeInput as Schemas_CancelSubscriptionChangeInput,
  CancelSubscriptionInput as Schemas_CancelSubscriptionInput,
  ConflictException as Schemas_ConflictException,
  CreateSubscriptionInput as Schemas_CreateSubscriptionInput,
  DisassociateResourcesFromSubscriptionInput as Schemas_DisassociateResourcesFromSubscriptionInput,
  GetSubscriptionInput as Schemas_GetSubscriptionInput,
  InternalServerException as Schemas_InternalServerException,
  ListSubscriptionsInput as Schemas_ListSubscriptionsInput,
  ListSubscriptionsResponseContent as Schemas_ListSubscriptionsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  Subscription as Schemas_Subscription,
  ThrottlingException as Schemas_ThrottlingException,
  UpdateSubscriptionInput as Schemas_UpdateSubscriptionInput,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const pricingPlanManagerService: AwsServiceDefinition = {
  service: "com.amazonaws.pricingplanmanager#AWSPricingPlanManager",
  version: "2025-08-05",
  protocol: "restJson1",
  signingName: "pricingplanmanager",
  routes: {
    standard: [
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
        url: "https://pricingplanmanager.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://pricingplanmanager.{region}.api.aws",
      },
    ],
    fips: [],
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
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "{url}",
      },
    ],
  },
};

const pricingPlanManagerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const pricingPlanManagerErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const pricingPlanManagerErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const pricingPlanManagerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const pricingPlanManagerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const pricingPlanManagerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const pricingPlanManagerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const approvePaidSubscriptionOperation = () =>
  ({
    name: "ApprovePaidSubscription",
    method: "POST",
    path: "/v1/ApprovePaidSubscription",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ApprovePaidSubscriptionInput.mapFields(
        FxStruct_pick(["ifMatch"]),
      ).pipe(
        FxSchema_encodeKeys({
          ifMatch: "If-Match",
        }),
      ),
      payload: Schemas_ApprovePaidSubscriptionInput.mapFields(
        FxStruct_pick(["clientToken", "arn"]),
      ),
    },
    input: Schemas_ApprovePaidSubscriptionInput,
    output: Schemas_Subscription,
    errors: [
      pricingPlanManagerErrorAccessDeniedException,
      pricingPlanManagerErrorConflictException,
      pricingPlanManagerErrorInternalServerException,
      pricingPlanManagerErrorResourceNotFoundException,
      pricingPlanManagerErrorThrottlingException,
      pricingPlanManagerErrorValidationException,
    ],
  }) as const;

const associateResourcesToSubscriptionOperation = () =>
  ({
    name: "AssociateResourcesToSubscription",
    method: "POST",
    path: "/v1/AssociateResourcesToSubscription",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_AssociateResourcesToSubscriptionInput.mapFields(
        FxStruct_pick(["ifMatch"]),
      ).pipe(
        FxSchema_encodeKeys({
          ifMatch: "If-Match",
        }),
      ),
      payload: Schemas_AssociateResourcesToSubscriptionInput.mapFields(
        FxStruct_pick(["clientToken", "resourceArns", "arn"]),
      ),
    },
    input: Schemas_AssociateResourcesToSubscriptionInput,
    output: Schemas_Subscription,
    errors: [
      pricingPlanManagerErrorAccessDeniedException,
      pricingPlanManagerErrorConflictException,
      pricingPlanManagerErrorInternalServerException,
      pricingPlanManagerErrorResourceNotFoundException,
      pricingPlanManagerErrorThrottlingException,
      pricingPlanManagerErrorValidationException,
    ],
  }) as const;

const cancelSubscriptionOperation = () =>
  ({
    name: "CancelSubscription",
    method: "POST",
    path: "/v1/CancelSubscription",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CancelSubscriptionInput.mapFields(
        FxStruct_pick(["ifMatch"]),
      ).pipe(
        FxSchema_encodeKeys({
          ifMatch: "If-Match",
        }),
      ),
      payload: Schemas_CancelSubscriptionInput.mapFields(
        FxStruct_pick(["clientToken", "arn"]),
      ),
    },
    input: Schemas_CancelSubscriptionInput,
    output: Schemas_Subscription,
    errors: [
      pricingPlanManagerErrorAccessDeniedException,
      pricingPlanManagerErrorConflictException,
      pricingPlanManagerErrorInternalServerException,
      pricingPlanManagerErrorResourceNotFoundException,
      pricingPlanManagerErrorThrottlingException,
      pricingPlanManagerErrorValidationException,
    ],
  }) as const;

const cancelSubscriptionChangeOperation = () =>
  ({
    name: "CancelSubscriptionChange",
    method: "POST",
    path: "/v1/CancelSubscriptionChange",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CancelSubscriptionChangeInput.mapFields(
        FxStruct_pick(["ifMatch"]),
      ).pipe(
        FxSchema_encodeKeys({
          ifMatch: "If-Match",
        }),
      ),
      payload: Schemas_CancelSubscriptionChangeInput.mapFields(
        FxStruct_pick(["clientToken", "arn"]),
      ),
    },
    input: Schemas_CancelSubscriptionChangeInput,
    output: Schemas_Subscription,
    errors: [
      pricingPlanManagerErrorAccessDeniedException,
      pricingPlanManagerErrorConflictException,
      pricingPlanManagerErrorInternalServerException,
      pricingPlanManagerErrorResourceNotFoundException,
      pricingPlanManagerErrorThrottlingException,
      pricingPlanManagerErrorValidationException,
    ],
  }) as const;

const createSubscriptionOperation = () =>
  ({
    name: "CreateSubscription",
    method: "POST",
    path: "/v1/CreateSubscription",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSubscriptionInput.mapFields(
        FxStruct_pick([
          "planFamily",
          "approvalMode",
          "clientToken",
          "usageLevel",
          "resourceArns",
          "planTier",
        ]),
      ),
    },
    input: Schemas_CreateSubscriptionInput,
    output: Schemas_Subscription,
    errors: [
      pricingPlanManagerErrorAccessDeniedException,
      pricingPlanManagerErrorConflictException,
      pricingPlanManagerErrorInternalServerException,
      pricingPlanManagerErrorResourceNotFoundException,
      pricingPlanManagerErrorServiceQuotaExceededException,
      pricingPlanManagerErrorThrottlingException,
      pricingPlanManagerErrorValidationException,
    ],
  }) as const;

const disassociateResourcesFromSubscriptionOperation = () =>
  ({
    name: "DisassociateResourcesFromSubscription",
    method: "POST",
    path: "/v1/DisassociateResourcesFromSubscription",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_DisassociateResourcesFromSubscriptionInput.mapFields(
        FxStruct_pick(["ifMatch"]),
      ).pipe(
        FxSchema_encodeKeys({
          ifMatch: "If-Match",
        }),
      ),
      payload: Schemas_DisassociateResourcesFromSubscriptionInput.mapFields(
        FxStruct_pick(["clientToken", "resourceArns", "arn"]),
      ),
    },
    input: Schemas_DisassociateResourcesFromSubscriptionInput,
    output: Schemas_Subscription,
    errors: [
      pricingPlanManagerErrorAccessDeniedException,
      pricingPlanManagerErrorConflictException,
      pricingPlanManagerErrorInternalServerException,
      pricingPlanManagerErrorResourceNotFoundException,
      pricingPlanManagerErrorThrottlingException,
      pricingPlanManagerErrorValidationException,
    ],
  }) as const;

const getSubscriptionOperation = () =>
  ({
    name: "GetSubscription",
    method: "POST",
    path: "/v1/GetSubscription",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetSubscriptionInput.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_GetSubscriptionInput,
    output: Schemas_Subscription,
    errors: [
      pricingPlanManagerErrorAccessDeniedException,
      pricingPlanManagerErrorInternalServerException,
      pricingPlanManagerErrorResourceNotFoundException,
      pricingPlanManagerErrorThrottlingException,
      pricingPlanManagerErrorValidationException,
    ],
  }) as const;

const listSubscriptionsOperation = () =>
  ({
    name: "ListSubscriptions",
    method: "POST",
    path: "/v1/ListSubscriptions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListSubscriptionsInput.mapFields(
        FxStruct_pick(["nextToken"]),
      ),
    },
    input: Schemas_ListSubscriptionsInput,
    output: Schemas_ListSubscriptionsResponseContent,
    errors: [
      pricingPlanManagerErrorAccessDeniedException,
      pricingPlanManagerErrorInternalServerException,
      pricingPlanManagerErrorResourceNotFoundException,
      pricingPlanManagerErrorThrottlingException,
      pricingPlanManagerErrorValidationException,
    ],
  }) as const;

const updateSubscriptionOperation = () =>
  ({
    name: "UpdateSubscription",
    method: "POST",
    path: "/v1/UpdateSubscription",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_UpdateSubscriptionInput.mapFields(
        FxStruct_pick(["ifMatch"]),
      ).pipe(
        FxSchema_encodeKeys({
          ifMatch: "If-Match",
        }),
      ),
      payload: Schemas_UpdateSubscriptionInput.mapFields(
        FxStruct_pick(["clientToken", "usageLevel", "planTier", "arn"]),
      ),
    },
    input: Schemas_UpdateSubscriptionInput,
    output: Schemas_Subscription,
    errors: [
      pricingPlanManagerErrorAccessDeniedException,
      pricingPlanManagerErrorConflictException,
      pricingPlanManagerErrorInternalServerException,
      pricingPlanManagerErrorResourceNotFoundException,
      pricingPlanManagerErrorServiceQuotaExceededException,
      pricingPlanManagerErrorThrottlingException,
      pricingPlanManagerErrorValidationException,
    ],
  }) as const;

/** Approves a subscription that is in PENDING_APPROVAL status, activating it and starting billing. */
export const makeApprovePaidSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pricingPlanManagerService)(
      approvePaidSubscriptionOperation(),
    ),
  );

/** Adds one or more resources to an existing subscription. The subscription must be in an active state that is not pending other changes. */
export const makeAssociateResourcesToSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pricingPlanManagerService)(
      associateResourcesToSubscriptionOperation(),
    ),
  );

/** Cancels a flat-rate pricing subscription. */
export const makeCancelSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pricingPlanManagerService)(cancelSubscriptionOperation()),
  );

/** Cancels a pending scheduled change on a subscription, such as a pending downgrade or cancellation. The subscription returns to its state before the change was scheduled. */
export const makeCancelSubscriptionChange = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pricingPlanManagerService)(
      cancelSubscriptionChangeOperation(),
    ),
  );

/** Creates a flat-rate pricing subscription for the specified resources. */
export const makeCreateSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pricingPlanManagerService)(createSubscriptionOperation()),
  );

/** Removes one or more resources from an existing subscription. */
export const makeDisassociateResourcesFromSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pricingPlanManagerService)(
      disassociateResourcesFromSubscriptionOperation(),
    ),
  );

/** Returns the details of a flat-rate pricing subscription, including its current status, associated resources, and any pending scheduled changes. */
export const makeGetSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pricingPlanManagerService)(getSubscriptionOperation()),
  );

/** Returns a summary of all flat-rate pricing subscriptions in the calling account. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
export const makeListSubscriptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pricingPlanManagerService)(listSubscriptionsOperation()),
  );

/** Changes the plan tier of an existing subscription. */
export const makeUpdateSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pricingPlanManagerService)(updateSubscriptionOperation()),
  );

/** The makePricingPlanManagerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePricingPlanManagerClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(pricingPlanManagerService);
    const bindOperationPages = aws.bindOperationPages(
      pricingPlanManagerService,
    );
    const listSubscriptionsOperationDefinition = listSubscriptionsOperation();
    return {
      /** Approves a subscription that is in PENDING_APPROVAL status, activating it and starting billing. */
      approvePaidSubscription: bindOperation(
        approvePaidSubscriptionOperation(),
      ),
      /** Adds one or more resources to an existing subscription. The subscription must be in an active state that is not pending other changes. */
      associateResourcesToSubscription: bindOperation(
        associateResourcesToSubscriptionOperation(),
      ),
      /** Cancels a flat-rate pricing subscription. */
      cancelSubscription: bindOperation(cancelSubscriptionOperation()),
      /** Cancels a pending scheduled change on a subscription, such as a pending downgrade or cancellation. The subscription returns to its state before the change was scheduled. */
      cancelSubscriptionChange: bindOperation(
        cancelSubscriptionChangeOperation(),
      ),
      /** Creates a flat-rate pricing subscription for the specified resources. */
      createSubscription: bindOperation(createSubscriptionOperation()),
      /** Removes one or more resources from an existing subscription. */
      disassociateResourcesFromSubscription: bindOperation(
        disassociateResourcesFromSubscriptionOperation(),
      ),
      /** Returns the details of a flat-rate pricing subscription, including its current status, associated resources, and any pending scheduled changes. */
      getSubscription: bindOperation(getSubscriptionOperation()),
      /** Returns a summary of all flat-rate pricing subscriptions in the calling account. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
      listSubscriptions: bindOperation(listSubscriptionsOperationDefinition),
      /** Changes the plan tier of an existing subscription. */
      updateSubscription: bindOperation(updateSubscriptionOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSubscriptionsPages: bindOperationPages(
        listSubscriptionsOperationDefinition,
      ),
    };
  },
);

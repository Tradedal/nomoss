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
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  ConfigurationException as Schemas_ConfigurationException,
  CreateNotificationRuleRequest as Schemas_CreateNotificationRuleRequest,
  CreateNotificationRuleResponseContent as Schemas_CreateNotificationRuleResponseContent,
  DeleteNotificationRuleRequest as Schemas_DeleteNotificationRuleRequest,
  DeleteNotificationRuleResponseContent as Schemas_DeleteNotificationRuleResponseContent,
  DeleteTargetRequest as Schemas_DeleteTargetRequest,
  DescribeNotificationRuleRequest as Schemas_DescribeNotificationRuleRequest,
  DescribeNotificationRuleResponseContent as Schemas_DescribeNotificationRuleResponseContent,
  InvalidNextTokenException as Schemas_InvalidNextTokenException,
  LimitExceededException as Schemas_LimitExceededException,
  ListEventTypesRequest as Schemas_ListEventTypesRequest,
  ListEventTypesResponseContent as Schemas_ListEventTypesResponseContent,
  ListNotificationRulesRequest as Schemas_ListNotificationRulesRequest,
  ListNotificationRulesResponseContent as Schemas_ListNotificationRulesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTargetsRequest as Schemas_ListTargetsRequest,
  ListTargetsResponseContent as Schemas_ListTargetsResponseContent,
  ResourceAlreadyExistsException as Schemas_ResourceAlreadyExistsException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SubscribeRequest as Schemas_SubscribeRequest,
  SubscribeResponseContent as Schemas_SubscribeResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  TagResourceResponseContent as Schemas_TagResourceResponseContent,
  UnsubscribeRequest as Schemas_UnsubscribeRequest,
  UnsubscribeResponseContent as Schemas_UnsubscribeResponseContent,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateNotificationRuleRequest as Schemas_UpdateNotificationRuleRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const codestarNotificationsService: AwsServiceDefinition = {
  service: "com.amazonaws.codestarnotifications#CodeStarNotifications_20191015",
  version: "2019-10-15",
  protocol: "restJson1",
  signingName: "codestar-notifications",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codestar-notifications.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codestar-notifications.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codestar-notifications.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codestar-notifications.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codestar-notifications.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codestar-notifications.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codestar-notifications-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codestar-notifications-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codestar-notifications-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codestar-notifications-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codestar-notifications-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codestar-notifications-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codestar-notifications.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codestar-notifications.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codestar-notifications.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codestar-notifications.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codestar-notifications.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codestar-notifications.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codestar-notifications-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codestar-notifications-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codestar-notifications-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codestar-notifications-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codestar-notifications-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codestar-notifications-fips.{region}.api.amazonwebservices.eu",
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

const codestarNotificationsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const codestarNotificationsErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas_ConcurrentModificationException,
};

const codestarNotificationsErrorConfigurationException = {
  name: "ConfigurationException",
  retryable: null,
  schema: Schemas_ConfigurationException,
};

const codestarNotificationsErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const codestarNotificationsErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistsException,
};

const codestarNotificationsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const codestarNotificationsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const codestarNotificationsErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas_InvalidNextTokenException,
};

const createNotificationRuleOperation = () =>
  ({
    name: "CreateNotificationRule",
    method: "POST",
    path: "/createNotificationRule",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateNotificationRuleRequest.mapFields(
        FxStruct_pick([
          "EventTypeIds",
          "Status",
          "ClientRequestToken",
          "DetailType",
          "Resource",
          "Targets",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateNotificationRuleRequest,
    output: Schemas_CreateNotificationRuleResponseContent,
    errors: [
      codestarNotificationsErrorAccessDeniedException,
      codestarNotificationsErrorConcurrentModificationException,
      codestarNotificationsErrorConfigurationException,
      codestarNotificationsErrorLimitExceededException,
      codestarNotificationsErrorResourceAlreadyExistsException,
      codestarNotificationsErrorValidationException,
    ],
  }) as const;

const deleteNotificationRuleOperation = () =>
  ({
    name: "DeleteNotificationRule",
    method: "POST",
    path: "/deleteNotificationRule",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteNotificationRuleRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_DeleteNotificationRuleRequest,
    output: Schemas_DeleteNotificationRuleResponseContent,
    errors: [
      codestarNotificationsErrorConcurrentModificationException,
      codestarNotificationsErrorLimitExceededException,
      codestarNotificationsErrorValidationException,
    ],
  }) as const;

const deleteTargetOperation = () =>
  ({
    name: "DeleteTarget",
    method: "POST",
    path: "/deleteTarget",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteTargetRequest.mapFields(
        FxStruct_pick(["TargetAddress", "ForceUnsubscribeAll"]),
      ),
    },
    input: Schemas_DeleteTargetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [codestarNotificationsErrorValidationException],
  }) as const;

const describeNotificationRuleOperation = () =>
  ({
    name: "DescribeNotificationRule",
    method: "POST",
    path: "/describeNotificationRule",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeNotificationRuleRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_DescribeNotificationRuleRequest,
    output: Schemas_DescribeNotificationRuleResponseContent,
    errors: [
      codestarNotificationsErrorResourceNotFoundException,
      codestarNotificationsErrorValidationException,
    ],
  }) as const;

const listEventTypesOperation = () =>
  ({
    name: "ListEventTypes",
    method: "POST",
    path: "/listEventTypes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListEventTypesRequest.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListEventTypesRequest,
    output: Schemas_ListEventTypesResponseContent,
    errors: [
      codestarNotificationsErrorInvalidNextTokenException,
      codestarNotificationsErrorValidationException,
    ],
  }) as const;

const listNotificationRulesOperation = () =>
  ({
    name: "ListNotificationRules",
    method: "POST",
    path: "/listNotificationRules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListNotificationRulesRequest.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListNotificationRulesRequest,
    output: Schemas_ListNotificationRulesResponseContent,
    errors: [
      codestarNotificationsErrorInvalidNextTokenException,
      codestarNotificationsErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/listTagsForResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      codestarNotificationsErrorResourceNotFoundException,
      codestarNotificationsErrorValidationException,
    ],
  }) as const;

const listTargetsOperation = () =>
  ({
    name: "ListTargets",
    method: "POST",
    path: "/listTargets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTargetsRequest.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListTargetsRequest,
    output: Schemas_ListTargetsResponseContent,
    errors: [
      codestarNotificationsErrorInvalidNextTokenException,
      codestarNotificationsErrorValidationException,
    ],
  }) as const;

const subscribeOperation = () =>
  ({
    name: "Subscribe",
    method: "POST",
    path: "/subscribe",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SubscribeRequest.mapFields(
        FxStruct_pick(["ClientRequestToken", "Target", "Arn"]),
      ),
    },
    input: Schemas_SubscribeRequest,
    output: Schemas_SubscribeResponseContent,
    errors: [
      codestarNotificationsErrorConfigurationException,
      codestarNotificationsErrorResourceNotFoundException,
      codestarNotificationsErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["Arn", "Tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: Schemas_TagResourceResponseContent,
    errors: [
      codestarNotificationsErrorConcurrentModificationException,
      codestarNotificationsErrorLimitExceededException,
      codestarNotificationsErrorResourceNotFoundException,
      codestarNotificationsErrorValidationException,
    ],
  }) as const;

const unsubscribeOperation = () =>
  ({
    name: "Unsubscribe",
    method: "POST",
    path: "/unsubscribe",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UnsubscribeRequest.mapFields(
        FxStruct_pick(["TargetAddress", "Arn"]),
      ),
    },
    input: Schemas_UnsubscribeRequest,
    output: Schemas_UnsubscribeResponseContent,
    errors: [codestarNotificationsErrorValidationException],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/untagResource/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["Arn"])),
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
      codestarNotificationsErrorConcurrentModificationException,
      codestarNotificationsErrorLimitExceededException,
      codestarNotificationsErrorResourceNotFoundException,
      codestarNotificationsErrorValidationException,
    ],
  }) as const;

const updateNotificationRuleOperation = () =>
  ({
    name: "UpdateNotificationRule",
    method: "POST",
    path: "/updateNotificationRule",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateNotificationRuleRequest.mapFields(
        FxStruct_pick([
          "Status",
          "EventTypeIds",
          "DetailType",
          "Targets",
          "Arn",
          "Name",
        ]),
      ),
    },
    input: Schemas_UpdateNotificationRuleRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      codestarNotificationsErrorConfigurationException,
      codestarNotificationsErrorResourceNotFoundException,
      codestarNotificationsErrorValidationException,
    ],
  }) as const;

/** Creates a notification rule for a resource. The rule specifies the events you want notifications about and the targets (such as Amazon Q Developer in chat applications topics or Amazon Q Developer in chat applications clients configured for Slack) where you want to receive them. */
export const makeCreateNotificationRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codestarNotificationsService)(
      createNotificationRuleOperation(),
    ),
  );

/** Deletes a notification rule for a resource. */
export const makeDeleteNotificationRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codestarNotificationsService)(
      deleteNotificationRuleOperation(),
    ),
  );

/** Deletes a specified target for notifications. Success means AWS accepted the request. */
export const makeDeleteTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codestarNotificationsService)(deleteTargetOperation()),
  );

/** Returns information about a specified notification rule. */
export const makeDescribeNotificationRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codestarNotificationsService)(
      describeNotificationRuleOperation(),
    ),
  );

/** Returns information about the event types available for configuring notifications. This call returns one page. Use listEventTypesPages to read subsequent pages. */
export const makeListEventTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codestarNotificationsService)(listEventTypesOperation()),
  );

/** Returns a list of the notification rules for an Amazon Web Services account. This call returns one page. Use listNotificationRulesPages to read subsequent pages. */
export const makeListNotificationRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codestarNotificationsService)(
      listNotificationRulesOperation(),
    ),
  );

/** Returns a list of the tags associated with a notification rule. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codestarNotificationsService)(
      listTagsForResourceOperation(),
    ),
  );

/** Returns a list of the notification rule targets for an Amazon Web Services account. This call returns one page. Use listTargetsPages to read subsequent pages. */
export const makeListTargets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codestarNotificationsService)(listTargetsOperation()),
  );

/** Creates an association between a notification rule and an Amazon Q Developer in chat applications topic or Amazon Q Developer in chat applications client so that the associated target can receive notifications when the events described in the rule are triggered. */
export const makeSubscribe = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codestarNotificationsService)(subscribeOperation()),
  );

/** Associates a set of provided tags with a notification rule. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codestarNotificationsService)(tagResourceOperation()),
  );

/** Removes an association between a notification rule and an Amazon Q Developer in chat applications topic so that subscribers to that topic stop receiving notifications when the events described in the rule are triggered. */
export const makeUnsubscribe = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codestarNotificationsService)(unsubscribeOperation()),
  );

/** Removes the association between one or more provided tags and a notification rule. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codestarNotificationsService)(untagResourceOperation()),
  );

/** Updates a notification rule for a resource. You can change the events that trigger the notification rule, the status of the rule, and the targets that receive the notifications. Success means AWS accepted the request. */
export const makeUpdateNotificationRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codestarNotificationsService)(
      updateNotificationRuleOperation(),
    ),
  );

/** The makeCodestarNotificationsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCodestarNotificationsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(codestarNotificationsService);
    const bindOperationPages = aws.bindOperationPages(
      codestarNotificationsService,
    );
    const listEventTypesOperationDefinition = listEventTypesOperation();
    const listNotificationRulesOperationDefinition =
      listNotificationRulesOperation();
    const listTargetsOperationDefinition = listTargetsOperation();
    return {
      /** Creates a notification rule for a resource. The rule specifies the events you want notifications about and the targets (such as Amazon Q Developer in chat applications topics or Amazon Q Developer in chat applications clients configured for Slack) where you want to receive them. */
      createNotificationRule: bindOperation(createNotificationRuleOperation()),
      /** Deletes a notification rule for a resource. */
      deleteNotificationRule: bindOperation(deleteNotificationRuleOperation()),
      /** Deletes a specified target for notifications. Success means AWS accepted the request. */
      deleteTarget: bindOperation(deleteTargetOperation()),
      /** Returns information about a specified notification rule. */
      describeNotificationRule: bindOperation(
        describeNotificationRuleOperation(),
      ),
      /** Returns information about the event types available for configuring notifications. This call returns one page. Use listEventTypesPages to read subsequent pages. */
      listEventTypes: bindOperation(listEventTypesOperationDefinition),
      /** Returns a list of the notification rules for an Amazon Web Services account. This call returns one page. Use listNotificationRulesPages to read subsequent pages. */
      listNotificationRules: bindOperation(
        listNotificationRulesOperationDefinition,
      ),
      /** Returns a list of the tags associated with a notification rule. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Returns a list of the notification rule targets for an Amazon Web Services account. This call returns one page. Use listTargetsPages to read subsequent pages. */
      listTargets: bindOperation(listTargetsOperationDefinition),
      /** Creates an association between a notification rule and an Amazon Q Developer in chat applications topic or Amazon Q Developer in chat applications client so that the associated target can receive notifications when the events described in the rule are triggered. */
      subscribe: bindOperation(subscribeOperation()),
      /** Associates a set of provided tags with a notification rule. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes an association between a notification rule and an Amazon Q Developer in chat applications topic so that subscribers to that topic stop receiving notifications when the events described in the rule are triggered. */
      unsubscribe: bindOperation(unsubscribeOperation()),
      /** Removes the association between one or more provided tags and a notification rule. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a notification rule for a resource. You can change the events that trigger the notification rule, the status of the rule, and the targets that receive the notifications. Success means AWS accepted the request. */
      updateNotificationRule: bindOperation(updateNotificationRuleOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventTypesPages: bindOperationPages(
        listEventTypesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNotificationRulesPages: bindOperationPages(
        listNotificationRulesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTargetsPages: bindOperationPages(listTargetsOperationDefinition),
    };
  },
);

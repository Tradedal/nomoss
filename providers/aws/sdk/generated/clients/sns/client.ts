import { AwsClient } from "@nomoss/aws";
import {
  awsQueryEmptyOutput,
  awsQueryForm,
  awsQueryOutput,
} from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";
import {
  AddPermissionInput,
  AuthorizationErrorException,
  BatchEntryIdsNotDistinctException,
  BatchRequestTooLongException,
  CheckIfPhoneNumberIsOptedOutInput,
  CheckIfPhoneNumberIsOptedOutResponse,
  ConcurrentAccessException,
  ConfirmSubscriptionInput,
  ConfirmSubscriptionResponse,
  CreateEndpointResponse,
  CreatePlatformApplicationInput,
  CreatePlatformApplicationResponse,
  CreatePlatformEndpointInput,
  CreateSMSSandboxPhoneNumberInput,
  CreateSMSSandboxPhoneNumberResult,
  CreateTopicInput,
  CreateTopicResponse,
  DeleteEndpointInput,
  DeletePlatformApplicationInput,
  DeleteSMSSandboxPhoneNumberInput,
  DeleteSMSSandboxPhoneNumberResult,
  DeleteTopicInput,
  EmptyBatchRequestException,
  EndpointDisabledException,
  FilterPolicyLimitExceededException,
  GetDataProtectionPolicyInput,
  GetDataProtectionPolicyResponse,
  GetEndpointAttributesInput,
  GetEndpointAttributesResponse,
  GetPlatformApplicationAttributesInput,
  GetPlatformApplicationAttributesResponse,
  GetSMSAttributesInput,
  GetSMSAttributesResponse,
  GetSMSSandboxAccountStatusInput,
  GetSMSSandboxAccountStatusResult,
  GetSubscriptionAttributesInput,
  GetSubscriptionAttributesResponse,
  GetTopicAttributesInput,
  GetTopicAttributesResponse,
  InternalErrorException,
  InvalidBatchEntryIdException,
  InvalidParameterException,
  InvalidParameterValueException,
  InvalidSecurityException,
  InvalidStateException,
  KMSAccessDeniedException,
  KMSDisabledException,
  KMSInvalidStateException,
  KMSNotFoundException,
  KMSOptInRequired,
  KMSThrottlingException,
  ListEndpointsByPlatformApplicationInput,
  ListEndpointsByPlatformApplicationResponse,
  ListOriginationNumbersRequest,
  ListOriginationNumbersResult,
  ListPhoneNumbersOptedOutInput,
  ListPhoneNumbersOptedOutResponse,
  ListPlatformApplicationsInput,
  ListPlatformApplicationsResponse,
  ListSMSSandboxPhoneNumbersInput,
  ListSMSSandboxPhoneNumbersResult,
  ListSubscriptionsByTopicInput,
  ListSubscriptionsByTopicResponse,
  ListSubscriptionsInput,
  ListSubscriptionsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ListTopicsInput,
  ListTopicsResponse,
  NotFoundException,
  OptedOutException,
  OptInPhoneNumberInput,
  OptInPhoneNumberResponse,
  PlatformApplicationDisabledException,
  PublishBatchInput,
  PublishBatchResponse,
  PublishInput,
  PublishResponse,
  PutDataProtectionPolicyInput,
  RemovePermissionInput,
  ReplayLimitExceededException,
  ResourceNotFoundException,
  SetEndpointAttributesInput,
  SetPlatformApplicationAttributesInput,
  SetSMSAttributesInput,
  SetSMSAttributesResponse,
  SetSubscriptionAttributesInput,
  SetTopicAttributesInput,
  StaleTagException,
  SubscribeInput,
  SubscribeResponse,
  SubscriptionLimitExceededException,
  TagLimitExceededException,
  TagPolicyException,
  TagResourceRequest,
  TagResourceResponse,
  ThrottledException,
  TooManyEntriesInBatchRequestException,
  TopicLimitExceededException,
  UnsubscribeInput,
  UntagResourceRequest,
  UntagResourceResponse,
  UserErrorException,
  ValidationException,
  VerificationException,
  VerifySMSSandboxPhoneNumberInput,
  VerifySMSSandboxPhoneNumberResult,
} from "./schemas.js";

export const snsService: AwsServiceDefinition = {
  service: "com.amazonaws.sns#AmazonSimpleNotificationService",
  version: "2010-03-31",
  protocol: "awsQuery",
  signingName: "sns",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sns.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://sns.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sns.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sns.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sns.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sns.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov-global"],
        url: "https://sns-fips.{region}.amazonaws.com",
      },
      {
        locations: ["us-gov-west-1", "us-gov-east-1"],
        url: "https://sns.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://sns-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sns-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sns-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sns-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sns-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sns.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sns.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sns.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sns.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sns.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sns.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sns-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sns-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sns-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sns-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sns-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sns-fips.{region}.api.amazonwebservices.eu",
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
  xmlNamespace: "http://sns.amazonaws.com/doc/2010-03-31/",
};

const snsErrors = {
  AuthorizationErrorException: {
    name: "AuthorizationErrorException",
    code: "AuthorizationError",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: AuthorizationErrorException,
  },
  InternalErrorException: {
    name: "InternalErrorException",
    code: "InternalError",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: InternalErrorException,
  },
  InvalidParameterException: {
    name: "InvalidParameterException",
    code: "InvalidParameter",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterException,
  },
  NotFoundException: {
    name: "NotFoundException",
    code: "NotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NotFoundException,
  },
  ThrottledException: {
    name: "ThrottledException",
    code: "Throttled",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: ThrottledException,
  },
  FilterPolicyLimitExceededException: {
    name: "FilterPolicyLimitExceededException",
    code: "FilterPolicyLimitExceeded",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: FilterPolicyLimitExceededException,
  },
  ReplayLimitExceededException: {
    name: "ReplayLimitExceededException",
    code: "ReplayLimitExceeded",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: ReplayLimitExceededException,
  },
  SubscriptionLimitExceededException: {
    name: "SubscriptionLimitExceededException",
    code: "SubscriptionLimitExceeded",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: SubscriptionLimitExceededException,
  },
  OptedOutException: {
    name: "OptedOutException",
    code: "OptedOut",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OptedOutException,
  },
  UserErrorException: {
    name: "UserErrorException",
    code: "UserError",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UserErrorException,
  },
  ConcurrentAccessException: {
    name: "ConcurrentAccessException",
    code: "ConcurrentAccess",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ConcurrentAccessException,
  },
  InvalidSecurityException: {
    name: "InvalidSecurityException",
    code: "InvalidSecurity",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: InvalidSecurityException,
  },
  StaleTagException: {
    name: "StaleTagException",
    code: "StaleTag",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StaleTagException,
  },
  TagLimitExceededException: {
    name: "TagLimitExceededException",
    code: "TagLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TagLimitExceededException,
  },
  TagPolicyException: {
    name: "TagPolicyException",
    code: "TagPolicy",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TagPolicyException,
  },
  TopicLimitExceededException: {
    name: "TopicLimitExceededException",
    code: "TopicLimitExceeded",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: TopicLimitExceededException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    code: "ResourceNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  InvalidStateException: {
    name: "InvalidStateException",
    code: "InvalidState",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidStateException,
  },
  ValidationException: {
    name: "ValidationException",
    code: "ValidationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ValidationException,
  },
  EndpointDisabledException: {
    name: "EndpointDisabledException",
    code: "EndpointDisabled",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: EndpointDisabledException,
  },
  InvalidParameterValueException: {
    name: "InvalidParameterValueException",
    code: "ParameterValueInvalid",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterValueException,
  },
  KMSAccessDeniedException: {
    name: "KMSAccessDeniedException",
    code: "KMSAccessDenied",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KMSAccessDeniedException,
  },
  KMSDisabledException: {
    name: "KMSDisabledException",
    code: "KMSDisabled",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KMSDisabledException,
  },
  KMSInvalidStateException: {
    name: "KMSInvalidStateException",
    code: "KMSInvalidState",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KMSInvalidStateException,
  },
  KMSNotFoundException: {
    name: "KMSNotFoundException",
    code: "KMSNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KMSNotFoundException,
  },
  KMSOptInRequired: {
    name: "KMSOptInRequired",
    code: "KMSOptInRequired",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: KMSOptInRequired,
  },
  KMSThrottlingException: {
    name: "KMSThrottlingException",
    code: "KMSThrottling",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KMSThrottlingException,
  },
  PlatformApplicationDisabledException: {
    name: "PlatformApplicationDisabledException",
    code: "PlatformApplicationDisabled",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PlatformApplicationDisabledException,
  },
  BatchEntryIdsNotDistinctException: {
    name: "BatchEntryIdsNotDistinctException",
    code: "BatchEntryIdsNotDistinct",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BatchEntryIdsNotDistinctException,
  },
  BatchRequestTooLongException: {
    name: "BatchRequestTooLongException",
    code: "BatchRequestTooLong",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BatchRequestTooLongException,
  },
  EmptyBatchRequestException: {
    name: "EmptyBatchRequestException",
    code: "EmptyBatchRequest",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: EmptyBatchRequestException,
  },
  InvalidBatchEntryIdException: {
    name: "InvalidBatchEntryIdException",
    code: "InvalidBatchEntryId",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidBatchEntryIdException,
  },
  TooManyEntriesInBatchRequestException: {
    name: "TooManyEntriesInBatchRequestException",
    code: "TooManyEntriesInBatchRequest",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyEntriesInBatchRequestException,
  },
  VerificationException: {
    name: "VerificationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: VerificationException,
  },
};

const addPermissionOperation = {
  name: "AddPermission",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AddPermissionInput,
      "AddPermission",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TopicArn", String(_value.TopicArn))],
          [Fx.Tuple.make("Label", String(_value.Label))],
          Fx.Array.match(_value.AWSAccountId, {
            onEmpty: () => [Fx.Tuple.make("AWSAccountId", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "AWSAccountId" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
          Fx.Array.match(_value.ActionName, {
            onEmpty: () => [Fx.Tuple.make("ActionName", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "ActionName" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: AddPermissionInput,
  output: awsQueryEmptyOutput("AddPermission"),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.NotFoundException,
  ],
} as const;

const checkIfPhoneNumberIsOptedOutOperation = {
  name: "CheckIfPhoneNumberIsOptedOut",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CheckIfPhoneNumberIsOptedOutInput,
      "CheckIfPhoneNumberIsOptedOut",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("phoneNumber", String(_value.phoneNumber))],
        ]),
    ),
  },
  input: CheckIfPhoneNumberIsOptedOutInput,
  output: awsQueryOutput(
    "CheckIfPhoneNumberIsOptedOut",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CheckIfPhoneNumberIsOptedOutResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CheckIfPhoneNumberIsOptedOutResponse.mapFields(
        Fx.Struct.evolve({
          isOptedOut: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.ThrottledException,
  ],
} as const;

const confirmSubscriptionOperation = {
  name: "ConfirmSubscription",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ConfirmSubscriptionInput,
      "ConfirmSubscription",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TopicArn", String(_value.TopicArn))],
          [Fx.Tuple.make("Token", String(_value.Token))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AuthenticateOnUnsubscribe),
              (_field) => [
                Fx.Tuple.make("AuthenticateOnUnsubscribe", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ConfirmSubscriptionInput,
  output: awsQueryOutput(
    "ConfirmSubscription",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ConfirmSubscriptionResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ConfirmSubscriptionResponse,
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.FilterPolicyLimitExceededException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.NotFoundException,
    snsErrors.ReplayLimitExceededException,
    snsErrors.SubscriptionLimitExceededException,
  ],
} as const;

const createPlatformApplicationOperation = {
  name: "CreatePlatformApplication",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreatePlatformApplicationInput,
      "CreatePlatformApplication",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("Name", String(_value.Name))],
          [Fx.Tuple.make("Platform", String(_value.Platform))],
          Fx.Array.flatMap(
            Fx.Record.toEntries(_value.Attributes),
            (entry1, index1) =>
              Fx.Array.prepend(
                [
                  Fx.Tuple.make(
                    "Attributes" +
                      "." +
                      "entry" +
                      "." +
                      (index1 + 1) +
                      "." +
                      "value",
                    String(entry1[1]),
                  ),
                ],
                Fx.Tuple.make(
                  "Attributes" +
                    "." +
                    "entry" +
                    "." +
                    (index1 + 1) +
                    "." +
                    "key",
                  entry1[0],
                ),
              ),
          ),
        ]),
    ),
  },
  input: CreatePlatformApplicationInput,
  output: awsQueryOutput(
    "CreatePlatformApplication",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreatePlatformApplicationResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreatePlatformApplicationResponse,
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
  ],
} as const;

const createPlatformEndpointOperation = {
  name: "CreatePlatformEndpoint",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreatePlatformEndpointInput,
      "CreatePlatformEndpoint",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "PlatformApplicationArn",
              String(_value.PlatformApplicationArn),
            ),
          ],
          [Fx.Tuple.make("Token", String(_value.Token))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CustomUserData),
              (_field) => [Fx.Tuple.make("CustomUserData", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Attributes),
              (_field) =>
                Fx.Array.flatMap(
                  Fx.Record.toEntries(_field),
                  (entry1, index1) =>
                    Fx.Array.prepend(
                      [
                        Fx.Tuple.make(
                          "Attributes" +
                            "." +
                            "entry" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "value",
                          String(entry1[1]),
                        ),
                      ],
                      Fx.Tuple.make(
                        "Attributes" +
                          "." +
                          "entry" +
                          "." +
                          (index1 + 1) +
                          "." +
                          "key",
                        entry1[0],
                      ),
                    ),
                ),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreatePlatformEndpointInput,
  output: awsQueryOutput(
    "CreatePlatformEndpoint",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateEndpointResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateEndpointResponse,
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.NotFoundException,
  ],
} as const;

const createSMSSandboxPhoneNumberOperation = {
  name: "CreateSMSSandboxPhoneNumber",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateSMSSandboxPhoneNumberInput,
      "CreateSMSSandboxPhoneNumber",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PhoneNumber", String(_value.PhoneNumber))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.LanguageCode),
              (_field) => [Fx.Tuple.make("LanguageCode", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateSMSSandboxPhoneNumberInput,
  output: awsQueryOutput(
    "CreateSMSSandboxPhoneNumber",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateSMSSandboxPhoneNumberResult),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateSMSSandboxPhoneNumberResult,
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.OptedOutException,
    snsErrors.ThrottledException,
    snsErrors.UserErrorException,
  ],
} as const;

const createTopicOperation = {
  name: "CreateTopic",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateTopicInput,
      "CreateTopic",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("Name", String(_value.Name))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Attributes),
              (_field) =>
                Fx.Array.flatMap(
                  Fx.Record.toEntries(_field),
                  (entry1, index1) =>
                    Fx.Array.prepend(
                      [
                        Fx.Tuple.make(
                          "Attributes" +
                            "." +
                            "entry" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "value",
                          String(entry1[1]),
                        ),
                      ],
                      Fx.Tuple.make(
                        "Attributes" +
                          "." +
                          "entry" +
                          "." +
                          (index1 + 1) +
                          "." +
                          "key",
                        entry1[0],
                      ),
                    ),
                ),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DataProtectionPolicy),
              (_field) => [
                Fx.Tuple.make("DataProtectionPolicy", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateTopicInput,
  output: awsQueryOutput(
    "CreateTopic",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateTopicResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateTopicResponse,
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.ConcurrentAccessException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.InvalidSecurityException,
    snsErrors.StaleTagException,
    snsErrors.TagLimitExceededException,
    snsErrors.TagPolicyException,
    snsErrors.TopicLimitExceededException,
  ],
} as const;

const deleteEndpointOperation = {
  name: "DeleteEndpoint",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteEndpointInput,
      "DeleteEndpoint",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("EndpointArn", String(_value.EndpointArn))],
        ]),
    ),
  },
  input: DeleteEndpointInput,
  output: awsQueryEmptyOutput("DeleteEndpoint"),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
  ],
} as const;

const deletePlatformApplicationOperation = {
  name: "DeletePlatformApplication",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeletePlatformApplicationInput,
      "DeletePlatformApplication",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "PlatformApplicationArn",
              String(_value.PlatformApplicationArn),
            ),
          ],
        ]),
    ),
  },
  input: DeletePlatformApplicationInput,
  output: awsQueryEmptyOutput("DeletePlatformApplication"),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
  ],
} as const;

const deleteSMSSandboxPhoneNumberOperation = {
  name: "DeleteSMSSandboxPhoneNumber",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteSMSSandboxPhoneNumberInput,
      "DeleteSMSSandboxPhoneNumber",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PhoneNumber", String(_value.PhoneNumber))],
        ]),
    ),
  },
  input: DeleteSMSSandboxPhoneNumberInput,
  output: awsQueryOutput(
    "DeleteSMSSandboxPhoneNumber",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DeleteSMSSandboxPhoneNumberResult),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DeleteSMSSandboxPhoneNumberResult,
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.ResourceNotFoundException,
    snsErrors.ThrottledException,
    snsErrors.UserErrorException,
  ],
} as const;

const deleteTopicOperation = {
  name: "DeleteTopic",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteTopicInput,
      "DeleteTopic",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TopicArn", String(_value.TopicArn))],
        ]),
    ),
  },
  input: DeleteTopicInput,
  output: awsQueryEmptyOutput("DeleteTopic"),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.ConcurrentAccessException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.InvalidStateException,
    snsErrors.NotFoundException,
    snsErrors.StaleTagException,
    snsErrors.TagPolicyException,
  ],
} as const;

const getDataProtectionPolicyOperation = {
  name: "GetDataProtectionPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetDataProtectionPolicyInput,
      "GetDataProtectionPolicy",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ResourceArn", String(_value.ResourceArn))],
        ]),
    ),
  },
  input: GetDataProtectionPolicyInput,
  output: awsQueryOutput(
    "GetDataProtectionPolicy",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetDataProtectionPolicyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetDataProtectionPolicyResponse,
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.InvalidSecurityException,
    snsErrors.NotFoundException,
  ],
} as const;

const getEndpointAttributesOperation = {
  name: "GetEndpointAttributes",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetEndpointAttributesInput,
      "GetEndpointAttributes",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("EndpointArn", String(_value.EndpointArn))],
        ]),
    ),
  },
  input: GetEndpointAttributesInput,
  output: awsQueryOutput(
    "GetEndpointAttributes",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetEndpointAttributesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetEndpointAttributesResponse.mapFields(
        Fx.Struct.evolve({
          Attributes: (field) =>
            Schema.optionalKey(
              Schema.Struct({
                entry: Schema.ArrayEnsure(
                  Schema.Struct({
                    key: field.schema.key,
                    value: field.schema.value,
                  }),
                ).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: (rows) =>
                        Fx.Record.fromEntries(
                          Fx.Array.map(rows, (row) =>
                            Fx.Tuple.make(row.key, row.value),
                          ),
                        ),
                      encode: (value) =>
                        Fx.Array.map(Fx.Record.toEntries(value), (pair) => ({
                          key: pair[0],
                          value: pair[1],
                        })),
                    }),
                  ),
                ),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: ({ entry: content }) => content,
                    encode: (content) => ({
                      entry: content,
                    }),
                  }),
                ),
              ),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.NotFoundException,
  ],
} as const;

const getPlatformApplicationAttributesOperation = {
  name: "GetPlatformApplicationAttributes",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetPlatformApplicationAttributesInput,
      "GetPlatformApplicationAttributes",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "PlatformApplicationArn",
              String(_value.PlatformApplicationArn),
            ),
          ],
        ]),
    ),
  },
  input: GetPlatformApplicationAttributesInput,
  output: awsQueryOutput(
    "GetPlatformApplicationAttributes",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetPlatformApplicationAttributesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetPlatformApplicationAttributesResponse.mapFields(
        Fx.Struct.evolve({
          Attributes: (field) =>
            Schema.optionalKey(
              Schema.Struct({
                entry: Schema.ArrayEnsure(
                  Schema.Struct({
                    key: field.schema.key,
                    value: field.schema.value,
                  }),
                ).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: (rows) =>
                        Fx.Record.fromEntries(
                          Fx.Array.map(rows, (row) =>
                            Fx.Tuple.make(row.key, row.value),
                          ),
                        ),
                      encode: (value) =>
                        Fx.Array.map(Fx.Record.toEntries(value), (pair) => ({
                          key: pair[0],
                          value: pair[1],
                        })),
                    }),
                  ),
                ),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: ({ entry: content }) => content,
                    encode: (content) => ({
                      entry: content,
                    }),
                  }),
                ),
              ),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.NotFoundException,
  ],
} as const;

const getSMSAttributesOperation = {
  name: "GetSMSAttributes",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetSMSAttributesInput,
      "GetSMSAttributes",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.attributes),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("attributes", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "attributes" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetSMSAttributesInput,
  output: awsQueryOutput(
    "GetSMSAttributes",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetSMSAttributesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetSMSAttributesResponse.mapFields(
        Fx.Struct.evolve({
          attributes: (field) =>
            Schema.optionalKey(
              Schema.Struct({
                entry: Schema.ArrayEnsure(
                  Schema.Struct({
                    key: field.schema.key,
                    value: field.schema.value,
                  }),
                ).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: (rows) =>
                        Fx.Record.fromEntries(
                          Fx.Array.map(rows, (row) =>
                            Fx.Tuple.make(row.key, row.value),
                          ),
                        ),
                      encode: (value) =>
                        Fx.Array.map(Fx.Record.toEntries(value), (pair) => ({
                          key: pair[0],
                          value: pair[1],
                        })),
                    }),
                  ),
                ),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: ({ entry: content }) => content,
                    encode: (content) => ({
                      entry: content,
                    }),
                  }),
                ),
              ),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.ThrottledException,
  ],
} as const;

const getSMSSandboxAccountStatusOperation = {
  name: "GetSMSSandboxAccountStatus",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetSMSSandboxAccountStatusInput,
      "GetSMSSandboxAccountStatus",
      "2010-03-31",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: GetSMSSandboxAccountStatusInput,
  output: awsQueryOutput(
    "GetSMSSandboxAccountStatus",
    GetSMSSandboxAccountStatusResult.mapFields(
      Fx.Struct.evolve({
        IsInSandbox: (field) => Schema.toCodecStringTree(field),
      }),
    ),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.ThrottledException,
  ],
} as const;

const getSubscriptionAttributesOperation = {
  name: "GetSubscriptionAttributes",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetSubscriptionAttributesInput,
      "GetSubscriptionAttributes",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SubscriptionArn", String(_value.SubscriptionArn))],
        ]),
    ),
  },
  input: GetSubscriptionAttributesInput,
  output: awsQueryOutput(
    "GetSubscriptionAttributes",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetSubscriptionAttributesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetSubscriptionAttributesResponse.mapFields(
        Fx.Struct.evolve({
          Attributes: (field) =>
            Schema.optionalKey(
              Schema.Struct({
                entry: Schema.ArrayEnsure(
                  Schema.Struct({
                    key: field.schema.key,
                    value: field.schema.value,
                  }),
                ).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: (rows) =>
                        Fx.Record.fromEntries(
                          Fx.Array.map(rows, (row) =>
                            Fx.Tuple.make(row.key, row.value),
                          ),
                        ),
                      encode: (value) =>
                        Fx.Array.map(Fx.Record.toEntries(value), (pair) => ({
                          key: pair[0],
                          value: pair[1],
                        })),
                    }),
                  ),
                ),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: ({ entry: content }) => content,
                    encode: (content) => ({
                      entry: content,
                    }),
                  }),
                ),
              ),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.NotFoundException,
  ],
} as const;

const getTopicAttributesOperation = {
  name: "GetTopicAttributes",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetTopicAttributesInput,
      "GetTopicAttributes",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TopicArn", String(_value.TopicArn))],
        ]),
    ),
  },
  input: GetTopicAttributesInput,
  output: awsQueryOutput(
    "GetTopicAttributes",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetTopicAttributesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetTopicAttributesResponse.mapFields(
        Fx.Struct.evolve({
          Attributes: (field) =>
            Schema.optionalKey(
              Schema.Struct({
                entry: Schema.ArrayEnsure(
                  Schema.Struct({
                    key: field.schema.key,
                    value: field.schema.value,
                  }),
                ).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: (rows) =>
                        Fx.Record.fromEntries(
                          Fx.Array.map(rows, (row) =>
                            Fx.Tuple.make(row.key, row.value),
                          ),
                        ),
                      encode: (value) =>
                        Fx.Array.map(Fx.Record.toEntries(value), (pair) => ({
                          key: pair[0],
                          value: pair[1],
                        })),
                    }),
                  ),
                ),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: ({ entry: content }) => content,
                    encode: (content) => ({
                      entry: content,
                    }),
                  }),
                ),
              ),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.InvalidSecurityException,
    snsErrors.NotFoundException,
  ],
} as const;

const listEndpointsByPlatformApplicationOperation = {
  name: "ListEndpointsByPlatformApplication",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Endpoints",
  },
  requestFields: {
    payload: awsQueryForm(
      ListEndpointsByPlatformApplicationInput,
      "ListEndpointsByPlatformApplication",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "PlatformApplicationArn",
              String(_value.PlatformApplicationArn),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListEndpointsByPlatformApplicationInput,
  output: awsQueryOutput(
    "ListEndpointsByPlatformApplication",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListEndpointsByPlatformApplicationResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListEndpointsByPlatformApplicationResponse.mapFields(
        Fx.Struct.evolve({
          Endpoints: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Attributes: (field) =>
                            Schema.optionalKey(
                              Schema.Struct({
                                entry: Schema.ArrayEnsure(
                                  Schema.Struct({
                                    key: field.schema.key,
                                    value: field.schema.value,
                                  }),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: (rows) =>
                                        Fx.Record.fromEntries(
                                          Fx.Array.map(rows, (row) =>
                                            Fx.Tuple.make(row.key, row.value),
                                          ),
                                        ),
                                      encode: (value) =>
                                        Fx.Array.map(
                                          Fx.Record.toEntries(value),
                                          (pair) => ({
                                            key: pair[0],
                                            value: pair[1],
                                          }),
                                        ),
                                    }),
                                  ),
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ entry: content }) => content,
                                    encode: (content) => ({
                                      entry: content,
                                    }),
                                  }),
                                ),
                              ),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.NotFoundException,
  ],
} as const;

const listOriginationNumbersOperation = {
  name: "ListOriginationNumbers",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "PhoneNumbers",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: awsQueryForm(
      ListOriginationNumbersRequest,
      "ListOriginationNumbers",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxResults),
              (_field) => [Fx.Tuple.make("MaxResults", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListOriginationNumbersRequest,
  output: awsQueryOutput(
    "ListOriginationNumbers",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListOriginationNumbersResult),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListOriginationNumbersResult.mapFields(
        Fx.Struct.evolve({
          PhoneNumbers: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          NumberCapabilities: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.ThrottledException,
    snsErrors.ValidationException,
  ],
} as const;

const listPhoneNumbersOptedOutOperation = {
  name: "ListPhoneNumbersOptedOut",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "phoneNumbers",
  },
  requestFields: {
    payload: awsQueryForm(
      ListPhoneNumbersOptedOutInput,
      "ListPhoneNumbersOptedOut",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.nextToken),
              (_field) => [Fx.Tuple.make("nextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListPhoneNumbersOptedOutInput,
  output: awsQueryOutput(
    "ListPhoneNumbersOptedOut",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListPhoneNumbersOptedOutResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListPhoneNumbersOptedOutResponse.mapFields(
        Fx.Struct.evolve({
          phoneNumbers: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.ThrottledException,
  ],
} as const;

const listPlatformApplicationsOperation = {
  name: "ListPlatformApplications",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "PlatformApplications",
  },
  requestFields: {
    payload: awsQueryForm(
      ListPlatformApplicationsInput,
      "ListPlatformApplications",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListPlatformApplicationsInput,
  output: awsQueryOutput(
    "ListPlatformApplications",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListPlatformApplicationsResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListPlatformApplicationsResponse.mapFields(
        Fx.Struct.evolve({
          PlatformApplications: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Attributes: (field) =>
                            Schema.optionalKey(
                              Schema.Struct({
                                entry: Schema.ArrayEnsure(
                                  Schema.Struct({
                                    key: field.schema.key,
                                    value: field.schema.value,
                                  }),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: (rows) =>
                                        Fx.Record.fromEntries(
                                          Fx.Array.map(rows, (row) =>
                                            Fx.Tuple.make(row.key, row.value),
                                          ),
                                        ),
                                      encode: (value) =>
                                        Fx.Array.map(
                                          Fx.Record.toEntries(value),
                                          (pair) => ({
                                            key: pair[0],
                                            value: pair[1],
                                          }),
                                        ),
                                    }),
                                  ),
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ entry: content }) => content,
                                    encode: (content) => ({
                                      entry: content,
                                    }),
                                  }),
                                ),
                              ),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
  ],
} as const;

const listSMSSandboxPhoneNumbersOperation = {
  name: "ListSMSSandboxPhoneNumbers",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "PhoneNumbers",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: awsQueryForm(
      ListSMSSandboxPhoneNumbersInput,
      "ListSMSSandboxPhoneNumbers",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxResults),
              (_field) => [Fx.Tuple.make("MaxResults", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListSMSSandboxPhoneNumbersInput,
  output: awsQueryOutput(
    "ListSMSSandboxPhoneNumbers",
    ListSMSSandboxPhoneNumbersResult.mapFields(
      Fx.Struct.evolve({
        PhoneNumbers: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.value),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.value,
                ]),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
      }),
    ),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.ResourceNotFoundException,
    snsErrors.ThrottledException,
  ],
} as const;

const listSubscriptionsOperation = {
  name: "ListSubscriptions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Subscriptions",
  },
  requestFields: {
    payload: awsQueryForm(
      ListSubscriptionsInput,
      "ListSubscriptions",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListSubscriptionsInput,
  output: awsQueryOutput(
    "ListSubscriptions",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListSubscriptionsResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListSubscriptionsResponse.mapFields(
        Fx.Struct.evolve({
          Subscriptions: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
  ],
} as const;

const listSubscriptionsByTopicOperation = {
  name: "ListSubscriptionsByTopic",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Subscriptions",
  },
  requestFields: {
    payload: awsQueryForm(
      ListSubscriptionsByTopicInput,
      "ListSubscriptionsByTopic",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TopicArn", String(_value.TopicArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListSubscriptionsByTopicInput,
  output: awsQueryOutput(
    "ListSubscriptionsByTopic",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListSubscriptionsByTopicResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListSubscriptionsByTopicResponse.mapFields(
        Fx.Struct.evolve({
          Subscriptions: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.NotFoundException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ListTagsForResourceRequest,
      "ListTagsForResource",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ResourceArn", String(_value.ResourceArn))],
        ]),
    ),
  },
  input: ListTagsForResourceRequest,
  output: awsQueryOutput(
    "ListTagsForResource",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListTagsForResourceResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListTagsForResourceResponse.mapFields(
        Fx.Struct.evolve({
          Tags: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.ConcurrentAccessException,
    snsErrors.InvalidParameterException,
    snsErrors.ResourceNotFoundException,
    snsErrors.TagPolicyException,
  ],
} as const;

const listTopicsOperation = {
  name: "ListTopics",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Topics",
  },
  requestFields: {
    payload: awsQueryForm(
      ListTopicsInput,
      "ListTopics",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListTopicsInput,
  output: awsQueryOutput(
    "ListTopics",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListTopicsResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListTopicsResponse.mapFields(
        Fx.Struct.evolve({
          Topics: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
  ],
} as const;

const optInPhoneNumberOperation = {
  name: "OptInPhoneNumber",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      OptInPhoneNumberInput,
      "OptInPhoneNumber",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("phoneNumber", String(_value.phoneNumber))],
        ]),
    ),
  },
  input: OptInPhoneNumberInput,
  output: awsQueryOutput(
    "OptInPhoneNumber",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(OptInPhoneNumberResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      OptInPhoneNumberResponse,
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.ThrottledException,
  ],
} as const;

const publishOperation = {
  name: "Publish",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(PublishInput, "Publish", "2010-03-31", (_value) =>
      Fx.Array.flatten([
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.TopicArn),
            (_field) => [Fx.Tuple.make("TopicArn", String(_field))],
          ),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.TargetArn),
            (_field) => [Fx.Tuple.make("TargetArn", String(_field))],
          ),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.PhoneNumber),
            (_field) => [Fx.Tuple.make("PhoneNumber", String(_field))],
          ),
          Fx.Array.empty,
        ),
        [Fx.Tuple.make("Message", String(_value.Message))],
        Fx.Option.getOrElse(
          Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Subject), (_field) => [
            Fx.Tuple.make("Subject", String(_field)),
          ]),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.MessageStructure),
            (_field) => [Fx.Tuple.make("MessageStructure", String(_field))],
          ),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.MessageAttributes),
            (_field) =>
              Fx.Array.flatMap(Fx.Record.toEntries(_field), (entry1, index1) =>
                Fx.Array.prepend(
                  Fx.Array.flatten([
                    [
                      Fx.Tuple.make(
                        "MessageAttributes" +
                          "." +
                          "entry" +
                          "." +
                          (index1 + 1) +
                          "." +
                          "Value" +
                          "." +
                          "DataType",
                        String(entry1[1].DataType),
                      ),
                    ],
                    Fx.Option.getOrElse(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(entry1[1].StringValue),
                        (_field) => [
                          Fx.Tuple.make(
                            "MessageAttributes" +
                              "." +
                              "entry" +
                              "." +
                              (index1 + 1) +
                              "." +
                              "Value" +
                              "." +
                              "StringValue",
                            String(_field),
                          ),
                        ],
                      ),
                      Fx.Array.empty,
                    ),
                    Fx.Option.getOrElse(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(entry1[1].BinaryValue),
                        (_field) => [
                          Fx.Tuple.make(
                            "MessageAttributes" +
                              "." +
                              "entry" +
                              "." +
                              (index1 + 1) +
                              "." +
                              "Value" +
                              "." +
                              "BinaryValue",
                            String(_field),
                          ),
                        ],
                      ),
                      Fx.Array.empty,
                    ),
                  ]),
                  Fx.Tuple.make(
                    "MessageAttributes" +
                      "." +
                      "entry" +
                      "." +
                      (index1 + 1) +
                      "." +
                      "Name",
                    entry1[0],
                  ),
                ),
              ),
          ),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.MessageDeduplicationId),
            (_field) => [
              Fx.Tuple.make("MessageDeduplicationId", String(_field)),
            ],
          ),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.MessageGroupId),
            (_field) => [Fx.Tuple.make("MessageGroupId", String(_field))],
          ),
          Fx.Array.empty,
        ),
      ]),
    ),
  },
  input: PublishInput,
  output: awsQueryOutput(
    "Publish",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(PublishResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      PublishResponse,
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.EndpointDisabledException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.InvalidParameterValueException,
    snsErrors.InvalidSecurityException,
    snsErrors.KMSAccessDeniedException,
    snsErrors.KMSDisabledException,
    snsErrors.KMSInvalidStateException,
    snsErrors.KMSNotFoundException,
    snsErrors.KMSOptInRequired,
    snsErrors.KMSThrottlingException,
    snsErrors.NotFoundException,
    snsErrors.PlatformApplicationDisabledException,
    snsErrors.ValidationException,
  ],
} as const;

const publishBatchOperation = {
  name: "PublishBatch",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      PublishBatchInput,
      "PublishBatch",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TopicArn", String(_value.TopicArn))],
          Fx.Array.match(_value.PublishBatchRequestEntries, {
            onEmpty: () => [Fx.Tuple.make("PublishBatchRequestEntries", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      "PublishBatchRequestEntries" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Id",
                      String(_item1.Id),
                    ),
                  ],
                  [
                    Fx.Tuple.make(
                      "PublishBatchRequestEntries" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Message",
                      String(_item1.Message),
                    ),
                  ],
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.Subject),
                      (_field) => [
                        Fx.Tuple.make(
                          "PublishBatchRequestEntries" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Subject",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.MessageStructure),
                      (_field) => [
                        Fx.Tuple.make(
                          "PublishBatchRequestEntries" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "MessageStructure",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.MessageAttributes),
                      (_field) =>
                        Fx.Array.flatMap(
                          Fx.Record.toEntries(_field),
                          (entry3, index3) =>
                            Fx.Array.prepend(
                              Fx.Array.flatten([
                                [
                                  Fx.Tuple.make(
                                    "PublishBatchRequestEntries" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index1 + 1) +
                                      "." +
                                      "MessageAttributes" +
                                      "." +
                                      "entry" +
                                      "." +
                                      (index3 + 1) +
                                      "." +
                                      "Value" +
                                      "." +
                                      "DataType",
                                    String(entry3[1].DataType),
                                  ),
                                ],
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      entry3[1].StringValue,
                                    ),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        "PublishBatchRequestEntries" +
                                          "." +
                                          "member" +
                                          "." +
                                          (index1 + 1) +
                                          "." +
                                          "MessageAttributes" +
                                          "." +
                                          "entry" +
                                          "." +
                                          (index3 + 1) +
                                          "." +
                                          "Value" +
                                          "." +
                                          "StringValue",
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                                Fx.Option.getOrElse(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      entry3[1].BinaryValue,
                                    ),
                                    (_field) => [
                                      Fx.Tuple.make(
                                        "PublishBatchRequestEntries" +
                                          "." +
                                          "member" +
                                          "." +
                                          (index1 + 1) +
                                          "." +
                                          "MessageAttributes" +
                                          "." +
                                          "entry" +
                                          "." +
                                          (index3 + 1) +
                                          "." +
                                          "Value" +
                                          "." +
                                          "BinaryValue",
                                        String(_field),
                                      ),
                                    ],
                                  ),
                                  Fx.Array.empty,
                                ),
                              ]),
                              Fx.Tuple.make(
                                "PublishBatchRequestEntries" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "MessageAttributes" +
                                  "." +
                                  "entry" +
                                  "." +
                                  (index3 + 1) +
                                  "." +
                                  "Name",
                                entry3[0],
                              ),
                            ),
                        ),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.MessageDeduplicationId),
                      (_field) => [
                        Fx.Tuple.make(
                          "PublishBatchRequestEntries" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "MessageDeduplicationId",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.MessageGroupId),
                      (_field) => [
                        Fx.Tuple.make(
                          "PublishBatchRequestEntries" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "MessageGroupId",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
              ),
          }),
        ]),
    ),
  },
  input: PublishBatchInput,
  output: awsQueryOutput(
    "PublishBatch",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(PublishBatchResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      PublishBatchResponse.mapFields(
        Fx.Struct.evolve({
          Successful: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          Failed: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    field.schema.value.mapFields(
                      Fx.Struct.evolve({
                        SenderFault: (field) => Schema.toCodecStringTree(field),
                      }),
                    ),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.BatchEntryIdsNotDistinctException,
    snsErrors.BatchRequestTooLongException,
    snsErrors.EmptyBatchRequestException,
    snsErrors.EndpointDisabledException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidBatchEntryIdException,
    snsErrors.InvalidParameterException,
    snsErrors.InvalidParameterValueException,
    snsErrors.InvalidSecurityException,
    snsErrors.KMSAccessDeniedException,
    snsErrors.KMSDisabledException,
    snsErrors.KMSInvalidStateException,
    snsErrors.KMSNotFoundException,
    snsErrors.KMSOptInRequired,
    snsErrors.KMSThrottlingException,
    snsErrors.NotFoundException,
    snsErrors.PlatformApplicationDisabledException,
    snsErrors.TooManyEntriesInBatchRequestException,
    snsErrors.ValidationException,
  ],
} as const;

const putDataProtectionPolicyOperation = {
  name: "PutDataProtectionPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      PutDataProtectionPolicyInput,
      "PutDataProtectionPolicy",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ResourceArn", String(_value.ResourceArn))],
          [
            Fx.Tuple.make(
              "DataProtectionPolicy",
              String(_value.DataProtectionPolicy),
            ),
          ],
        ]),
    ),
  },
  input: PutDataProtectionPolicyInput,
  output: awsQueryEmptyOutput("PutDataProtectionPolicy"),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.InvalidSecurityException,
    snsErrors.NotFoundException,
  ],
} as const;

const removePermissionOperation = {
  name: "RemovePermission",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      RemovePermissionInput,
      "RemovePermission",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TopicArn", String(_value.TopicArn))],
          [Fx.Tuple.make("Label", String(_value.Label))],
        ]),
    ),
  },
  input: RemovePermissionInput,
  output: awsQueryEmptyOutput("RemovePermission"),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.NotFoundException,
  ],
} as const;

const setEndpointAttributesOperation = {
  name: "SetEndpointAttributes",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      SetEndpointAttributesInput,
      "SetEndpointAttributes",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("EndpointArn", String(_value.EndpointArn))],
          Fx.Array.flatMap(
            Fx.Record.toEntries(_value.Attributes),
            (entry1, index1) =>
              Fx.Array.prepend(
                [
                  Fx.Tuple.make(
                    "Attributes" +
                      "." +
                      "entry" +
                      "." +
                      (index1 + 1) +
                      "." +
                      "value",
                    String(entry1[1]),
                  ),
                ],
                Fx.Tuple.make(
                  "Attributes" +
                    "." +
                    "entry" +
                    "." +
                    (index1 + 1) +
                    "." +
                    "key",
                  entry1[0],
                ),
              ),
          ),
        ]),
    ),
  },
  input: SetEndpointAttributesInput,
  output: awsQueryEmptyOutput("SetEndpointAttributes"),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.NotFoundException,
  ],
} as const;

const setPlatformApplicationAttributesOperation = {
  name: "SetPlatformApplicationAttributes",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      SetPlatformApplicationAttributesInput,
      "SetPlatformApplicationAttributes",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "PlatformApplicationArn",
              String(_value.PlatformApplicationArn),
            ),
          ],
          Fx.Array.flatMap(
            Fx.Record.toEntries(_value.Attributes),
            (entry1, index1) =>
              Fx.Array.prepend(
                [
                  Fx.Tuple.make(
                    "Attributes" +
                      "." +
                      "entry" +
                      "." +
                      (index1 + 1) +
                      "." +
                      "value",
                    String(entry1[1]),
                  ),
                ],
                Fx.Tuple.make(
                  "Attributes" +
                    "." +
                    "entry" +
                    "." +
                    (index1 + 1) +
                    "." +
                    "key",
                  entry1[0],
                ),
              ),
          ),
        ]),
    ),
  },
  input: SetPlatformApplicationAttributesInput,
  output: awsQueryEmptyOutput("SetPlatformApplicationAttributes"),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.NotFoundException,
  ],
} as const;

const setSMSAttributesOperation = {
  name: "SetSMSAttributes",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      SetSMSAttributesInput,
      "SetSMSAttributes",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          Fx.Array.flatMap(
            Fx.Record.toEntries(_value.attributes),
            (entry1, index1) =>
              Fx.Array.prepend(
                [
                  Fx.Tuple.make(
                    "attributes" +
                      "." +
                      "entry" +
                      "." +
                      (index1 + 1) +
                      "." +
                      "value",
                    String(entry1[1]),
                  ),
                ],
                Fx.Tuple.make(
                  "attributes" +
                    "." +
                    "entry" +
                    "." +
                    (index1 + 1) +
                    "." +
                    "key",
                  entry1[0],
                ),
              ),
          ),
        ]),
    ),
  },
  input: SetSMSAttributesInput,
  output: awsQueryOutput(
    "SetSMSAttributes",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(SetSMSAttributesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      SetSMSAttributesResponse,
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.ThrottledException,
  ],
} as const;

const setSubscriptionAttributesOperation = {
  name: "SetSubscriptionAttributes",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      SetSubscriptionAttributesInput,
      "SetSubscriptionAttributes",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SubscriptionArn", String(_value.SubscriptionArn))],
          [Fx.Tuple.make("AttributeName", String(_value.AttributeName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AttributeValue),
              (_field) => [Fx.Tuple.make("AttributeValue", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: SetSubscriptionAttributesInput,
  output: awsQueryEmptyOutput("SetSubscriptionAttributes"),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.FilterPolicyLimitExceededException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.NotFoundException,
    snsErrors.ReplayLimitExceededException,
  ],
} as const;

const setTopicAttributesOperation = {
  name: "SetTopicAttributes",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      SetTopicAttributesInput,
      "SetTopicAttributes",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TopicArn", String(_value.TopicArn))],
          [Fx.Tuple.make("AttributeName", String(_value.AttributeName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AttributeValue),
              (_field) => [Fx.Tuple.make("AttributeValue", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: SetTopicAttributesInput,
  output: awsQueryEmptyOutput("SetTopicAttributes"),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.InvalidSecurityException,
    snsErrors.NotFoundException,
  ],
} as const;

const subscribeOperation = {
  name: "Subscribe",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(SubscribeInput, "Subscribe", "2010-03-31", (_value) =>
      Fx.Array.flatten([
        [Fx.Tuple.make("TopicArn", String(_value.TopicArn))],
        [Fx.Tuple.make("Protocol", String(_value.Protocol))],
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.Endpoint),
            (_field) => [Fx.Tuple.make("Endpoint", String(_field))],
          ),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.Attributes),
            (_field) =>
              Fx.Array.flatMap(Fx.Record.toEntries(_field), (entry1, index1) =>
                Fx.Array.prepend(
                  [
                    Fx.Tuple.make(
                      "Attributes" +
                        "." +
                        "entry" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "value",
                      String(entry1[1]),
                    ),
                  ],
                  Fx.Tuple.make(
                    "Attributes" +
                      "." +
                      "entry" +
                      "." +
                      (index1 + 1) +
                      "." +
                      "key",
                    entry1[0],
                  ),
                ),
              ),
          ),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.ReturnSubscriptionArn),
            (_field) => [
              Fx.Tuple.make("ReturnSubscriptionArn", String(_field)),
            ],
          ),
          Fx.Array.empty,
        ),
      ]),
    ),
  },
  input: SubscribeInput,
  output: awsQueryOutput(
    "Subscribe",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(SubscribeResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      SubscribeResponse,
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.FilterPolicyLimitExceededException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.InvalidSecurityException,
    snsErrors.NotFoundException,
    snsErrors.ReplayLimitExceededException,
    snsErrors.SubscriptionLimitExceededException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      TagResourceRequest,
      "TagResource",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ResourceArn", String(_value.ResourceArn))],
          Fx.Array.match(_value.Tags, {
            onEmpty: () => [Fx.Tuple.make("Tags", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Key",
                      String(_item1.Key),
                    ),
                  ],
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Value",
                      String(_item1.Value),
                    ),
                  ],
                ]),
              ),
          }),
        ]),
    ),
  },
  input: TagResourceRequest,
  output: awsQueryOutput(
    "TagResource",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(TagResourceResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      TagResourceResponse,
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.ConcurrentAccessException,
    snsErrors.InvalidParameterException,
    snsErrors.ResourceNotFoundException,
    snsErrors.StaleTagException,
    snsErrors.TagLimitExceededException,
    snsErrors.TagPolicyException,
  ],
} as const;

const unsubscribeOperation = {
  name: "Unsubscribe",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UnsubscribeInput,
      "Unsubscribe",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SubscriptionArn", String(_value.SubscriptionArn))],
        ]),
    ),
  },
  input: UnsubscribeInput,
  output: awsQueryEmptyOutput("Unsubscribe"),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.InvalidSecurityException,
    snsErrors.NotFoundException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UntagResourceRequest,
      "UntagResource",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ResourceArn", String(_value.ResourceArn))],
          Fx.Array.match(_value.TagKeys, {
            onEmpty: () => [Fx.Tuple.make("TagKeys", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "TagKeys" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UntagResourceRequest,
  output: awsQueryOutput(
    "UntagResource",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(UntagResourceResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      UntagResourceResponse,
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.ConcurrentAccessException,
    snsErrors.InvalidParameterException,
    snsErrors.ResourceNotFoundException,
    snsErrors.StaleTagException,
    snsErrors.TagLimitExceededException,
    snsErrors.TagPolicyException,
  ],
} as const;

const verifySMSSandboxPhoneNumberOperation = {
  name: "VerifySMSSandboxPhoneNumber",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      VerifySMSSandboxPhoneNumberInput,
      "VerifySMSSandboxPhoneNumber",
      "2010-03-31",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PhoneNumber", String(_value.PhoneNumber))],
          [Fx.Tuple.make("OneTimePassword", String(_value.OneTimePassword))],
        ]),
    ),
  },
  input: VerifySMSSandboxPhoneNumberInput,
  output: awsQueryOutput(
    "VerifySMSSandboxPhoneNumber",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(VerifySMSSandboxPhoneNumberResult),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      VerifySMSSandboxPhoneNumberResult,
    ]),
  ),
  errors: [
    snsErrors.AuthorizationErrorException,
    snsErrors.InternalErrorException,
    snsErrors.InvalidParameterException,
    snsErrors.ResourceNotFoundException,
    snsErrors.ThrottledException,
    snsErrors.VerificationException,
  ],
} as const;

/** The makeSNSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSNSClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(snsService);
  const bindOperationPages = aws.bindOperationPages(snsService);
  return {
    /** Adds a statement to a topic's access control policy, granting access for the specified Amazon Web Services accounts to the specified actions. Success means AWS accepted the request. */
    addPermission: bindOperation(addPermissionOperation),
    /** Accepts a phone number and indicates whether the phone holder has opted out of receiving SMS messages from your Amazon Web Services account. You cannot send SMS messages to a number that is opted out. */
    checkIfPhoneNumberIsOptedOut: bindOperation(
      checkIfPhoneNumberIsOptedOutOperation,
    ),
    /** Verifies an endpoint owner's intent to receive messages by validating the token sent to the endpoint by an earlier Subscribe action. If the token is valid, the action creates a new subscription and returns its Amazon Resource Name (ARN). This call requires an AWS signature only when the AuthenticateOnUnsubscribe flag is set to "true". */
    confirmSubscription: bindOperation(confirmSubscriptionOperation),
    /** Creates a platform application object for one of the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging), to which devices and mobile apps may register. You must specify PlatformPrincipal and PlatformCredential attributes when using the CreatePlatformApplication action. */
    createPlatformApplication: bindOperation(
      createPlatformApplicationOperation,
    ),
    /** Creates an endpoint for a device and mobile app on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. CreatePlatformEndpoint requires the PlatformApplicationArn that is returned from CreatePlatformApplication. You can use the returned EndpointArn to send a message to a mobile app or by the Subscribe action for subscription to a topic. The CreatePlatformEndpoint action is idempotent, so if the requester already owns an endpoint with the same device token and attributes, that endpoint's ARN is returned without creating a new endpoint. For more information, see Using Amazon SNS Mobile Push Notifications. */
    createPlatformEndpoint: bindOperation(createPlatformEndpointOperation),
    /** Adds a destination phone number to an Amazon Web Services account in the SMS sandbox and sends a one-time password (OTP) to that phone number. */
    createSMSSandboxPhoneNumber: bindOperation(
      createSMSSandboxPhoneNumberOperation,
    ),
    /** Creates a topic to which notifications can be published. Users can create at most 100,000 standard topics (at most 1,000 FIFO topics). For more information, see Creating an Amazon SNS topic in the Amazon SNS Developer Guide. This action is idempotent, so if the requester already owns a topic with the specified name, that topic's ARN is returned without creating a new topic. */
    createTopic: bindOperation(createTopicOperation),
    /** Deletes the endpoint for a device and mobile app from Amazon SNS. This action is idempotent. For more information, see Using Amazon SNS Mobile Push Notifications. Success means AWS accepted the request. */
    deleteEndpoint: bindOperation(deleteEndpointOperation),
    /** Deletes a platform application object for one of the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see Using Amazon SNS Mobile Push Notifications. Success means AWS accepted the request. */
    deletePlatformApplication: bindOperation(
      deletePlatformApplicationOperation,
    ),
    /** Deletes an Amazon Web Services account's verified or pending phone number from the SMS sandbox. */
    deleteSMSSandboxPhoneNumber: bindOperation(
      deleteSMSSandboxPhoneNumberOperation,
    ),
    /** Deletes a topic and all its subscriptions. Deleting a topic might prevent some messages previously sent to the topic from being delivered to subscribers. This action is idempotent, so deleting a topic that does not exist does not result in an error. Success means AWS accepted the request. */
    deleteTopic: bindOperation(deleteTopicOperation),
    /** Amazon SNS message data protection is no longer available to new customers. For more information and guidance on alternatives, see Amazon SNS message data protection availability change. */
    getDataProtectionPolicy: bindOperation(getDataProtectionPolicyOperation),
    /** Retrieves the endpoint attributes for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see Using Amazon SNS Mobile Push Notifications. */
    getEndpointAttributes: bindOperation(getEndpointAttributesOperation),
    /** Retrieves the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see Using Amazon SNS Mobile Push Notifications. */
    getPlatformApplicationAttributes: bindOperation(
      getPlatformApplicationAttributesOperation,
    ),
    /** Returns the settings for sending SMS messages from your Amazon Web Services account. */
    getSMSAttributes: bindOperation(getSMSAttributesOperation),
    /** Retrieves the SMS sandbox status for the calling Amazon Web Services account in the target Amazon Web Services Region. */
    getSMSSandboxAccountStatus: bindOperation(
      getSMSSandboxAccountStatusOperation,
    ),
    /** Returns all of the properties of a subscription. */
    getSubscriptionAttributes: bindOperation(
      getSubscriptionAttributesOperation,
    ),
    /** Returns all of the properties of a topic. Topic properties returned might differ based on the authorization of the user. */
    getTopicAttributes: bindOperation(getTopicAttributesOperation),
    /** Lists the endpoints and endpoint attributes for devices in a supported push notification service, such as GCM (Firebase Cloud Messaging) and APNS. The results for ListEndpointsByPlatformApplication are paginated and return a limited list of endpoints, up to 100. If additional records are available after the first page results, then a NextToken string will be returned. To receive the next page, you call ListEndpointsByPlatformApplication again using the NextToken string received from the previous call. When there are no more records to return, NextToken will be null. For more information, see Using Amazon SNS Mobile Push Notifications. This call returns one page. Use listEndpointsByPlatformApplicationPages to read subsequent pages. */
    listEndpointsByPlatformApplication: bindOperation(
      listEndpointsByPlatformApplicationOperation,
    ),
    /** Lists the calling Amazon Web Services account's dedicated origination numbers and their metadata. For more information about origination numbers, see Origination numbers in the Amazon SNS Developer Guide. This call returns one page. Use listOriginationNumbersPages to read subsequent pages. */
    listOriginationNumbers: bindOperation(listOriginationNumbersOperation),
    /** Returns a list of phone numbers that are opted out, meaning you cannot send SMS messages to them. This call returns one page. Use listPhoneNumbersOptedOutPages to read subsequent pages. */
    listPhoneNumbersOptedOut: bindOperation(listPhoneNumbersOptedOutOperation),
    /** Lists the platform application objects for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). The results for ListPlatformApplications are paginated and return a limited list of applications, up to 100. If additional records are available after the first page results, then a NextToken string will be returned. To receive the next page, you call ListPlatformApplications using the NextToken string received from the previous call. When there are no more records to return, NextToken will be null. For more information, see Using Amazon SNS Mobile Push Notifications. This call returns one page. Use listPlatformApplicationsPages to read subsequent pages. */
    listPlatformApplications: bindOperation(listPlatformApplicationsOperation),
    /** Lists the calling Amazon Web Services account's current verified and pending destination phone numbers in the SMS sandbox. This call returns one page. Use listSMSSandboxPhoneNumbersPages to read subsequent pages. */
    listSMSSandboxPhoneNumbers: bindOperation(
      listSMSSandboxPhoneNumbersOperation,
    ),
    /** Returns a list of the requester's subscriptions. Each call returns a limited list of subscriptions, up to 100. If there are more subscriptions, a NextToken is also returned. Use the NextToken parameter in a new ListSubscriptions call to get further results. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
    listSubscriptions: bindOperation(listSubscriptionsOperation),
    /** Returns a list of the subscriptions to a specific topic. Each call returns a limited list of subscriptions, up to 100. If there are more subscriptions, a NextToken is also returned. Use the NextToken parameter in a new ListSubscriptionsByTopic call to get further results. This call returns one page. Use listSubscriptionsByTopicPages to read subsequent pages. */
    listSubscriptionsByTopic: bindOperation(listSubscriptionsByTopicOperation),
    /** List all tags added to the specified Amazon SNS topic. For an overview, see Amazon SNS Tags in the Amazon Simple Notification Service Developer Guide. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Returns a list of the requester's topics. Each call returns a limited list of topics, up to 100. If there are more topics, a NextToken is also returned. Use the NextToken parameter in a new ListTopics call to get further results. This call returns one page. Use listTopicsPages to read subsequent pages. */
    listTopics: bindOperation(listTopicsOperation),
    /** Use this request to opt in a phone number that is opted out, which enables you to resume sending SMS messages to the number. */
    optInPhoneNumber: bindOperation(optInPhoneNumberOperation),
    /** Sends a message to an Amazon SNS topic, a text message (SMS message) directly to a phone number, or a message to a mobile platform endpoint (when you specify the TargetArn). */
    publish: bindOperation(publishOperation),
    /** Publishes up to 10 messages to the specified topic in a single batch. This is a batch version of the Publish API. If you try to send more than 10 messages in a single batch request, you will receive a TooManyEntriesInBatchRequest exception. */
    publishBatch: bindOperation(publishBatchOperation),
    /** Amazon SNS message data protection is no longer available to new customers. For more information and guidance on alternatives, see Amazon SNS message data protection availability change. Success means AWS accepted the request. */
    putDataProtectionPolicy: bindOperation(putDataProtectionPolicyOperation),
    /** Removes a statement from a topic's access control policy. Success means AWS accepted the request. */
    removePermission: bindOperation(removePermissionOperation),
    /** Sets the attributes for an endpoint for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see Using Amazon SNS Mobile Push Notifications. Success means AWS accepted the request. */
    setEndpointAttributes: bindOperation(setEndpointAttributesOperation),
    /** Sets the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see Using Amazon SNS Mobile Push Notifications. For information on configuring attributes for message delivery status, see Using Amazon SNS Application Attributes for Message Delivery Status. Success means AWS accepted the request. */
    setPlatformApplicationAttributes: bindOperation(
      setPlatformApplicationAttributesOperation,
    ),
    /** Use this request to set the default settings for sending SMS messages and receiving daily SMS usage reports. */
    setSMSAttributes: bindOperation(setSMSAttributesOperation),
    /** Allows a subscription owner to set an attribute of the subscription to a new value. Success means AWS accepted the request. */
    setSubscriptionAttributes: bindOperation(
      setSubscriptionAttributesOperation,
    ),
    /** Allows a topic owner to set an attribute of the topic to a new value. Success means AWS accepted the request. */
    setTopicAttributes: bindOperation(setTopicAttributesOperation),
    /** Subscribes an endpoint to an Amazon SNS topic. If the endpoint type is HTTP/S or email, or if the endpoint and the topic are not in the same Amazon Web Services account, the endpoint owner must run the ConfirmSubscription action to confirm the subscription. */
    subscribe: bindOperation(subscribeOperation),
    /** Add tags to the specified Amazon SNS topic. For an overview, see Amazon SNS Tags in the Amazon SNS Developer Guide. */
    tagResource: bindOperation(tagResourceOperation),
    /** Deletes a subscription. If the subscription requires authentication for deletion, only the owner of the subscription or the topic's owner can unsubscribe, and an Amazon Web Services signature is required. If the Unsubscribe call does not require authentication and the requester is not the subscription owner, a final cancellation message is delivered to the endpoint, so that the endpoint owner can easily resubscribe to the topic if the Unsubscribe request was unintended. Success means AWS accepted the request. */
    unsubscribe: bindOperation(unsubscribeOperation),
    /** Remove tags from the specified Amazon SNS topic. For an overview, see Amazon SNS Tags in the Amazon SNS Developer Guide. */
    untagResource: bindOperation(untagResourceOperation),
    /** Verifies a destination phone number with a one-time password (OTP) for the calling Amazon Web Services account. */
    verifySMSSandboxPhoneNumber: bindOperation(
      verifySMSSandboxPhoneNumberOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEndpointsByPlatformApplicationPages: bindOperationPages(
      listEndpointsByPlatformApplicationOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOriginationNumbersPages: bindOperationPages(
      listOriginationNumbersOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPhoneNumbersOptedOutPages: bindOperationPages(
      listPhoneNumbersOptedOutOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPlatformApplicationsPages: bindOperationPages(
      listPlatformApplicationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSMSSandboxPhoneNumbersPages: bindOperationPages(
      listSMSSandboxPhoneNumbersOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSubscriptionsPages: bindOperationPages(listSubscriptionsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSubscriptionsByTopicPages: bindOperationPages(
      listSubscriptionsByTopicOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTopicsPages: bindOperationPages(listTopicsOperation),
  };
});

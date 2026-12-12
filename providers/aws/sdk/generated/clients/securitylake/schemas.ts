// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isUnique as Schema_isUnique,
  Json as Schema_Json,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\-_:\\.]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-\\._]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z_0-9]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z\\-]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\\\\\w\\-_:/.@=+]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\\\\\w\\s\\-_:/,.@=+]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(us(-gov)?|af|ap|ca|eu|me|sa)-(central|north|(north(?:east|west))|south|south(?:east|west)|east|west)-\\d+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn):securitylake:[A-Za-z0-9_/.\\-]{0,63}:[A-Za-z0-9_/.\\-]{0,63}:[A-Za-z0-9][A-Za-z0-9_/.\\-]{0,127}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(latest|[0-9]\\.[0-9])$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-9]{12}|[a-z0-9\\.\\-]*\\.(amazonaws|amazon)\\.com)$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w+=,.@:\\/-]*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^LakeFormation(?:-V[0-9]+)-([a-zA-Z0-9]+)-([\\\\\\w\\-_:/.@=+]*)$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3[an]?:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/[^/].*)+$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https?:\\/\\/.+$", "u")),
);

export const CreateAwsLogSourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      failed: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern,
            ),
          ).check(
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }),
  );

export type CreateAwsLogSourceResponseContent =
  typeof CreateAwsLogSourceResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    errorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = BadRequestException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const CreateDataLakeExceptionSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      subscriptionProtocol: Schema_String.check(schemaPattern_6),
      notificationEndpoint: Schema_String.check(schemaPattern_7),
      exceptionTimeToLive: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
  );

export type CreateDataLakeExceptionSubscriptionRequest =
  typeof CreateDataLakeExceptionSubscriptionRequest.Type;

export const CreateSubscriberNotificationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      subscriberEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
  );

export type CreateSubscriberNotificationResponseContent =
  typeof CreateSubscriberNotificationResponseContent.Type;

export const DeleteAwsLogSourceResponseContent =
  CreateAwsLogSourceResponseContent;

export type DeleteAwsLogSourceResponseContent =
  typeof DeleteAwsLogSourceResponseContent.Type;

export const DeleteCustomLogSourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sourceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      sourceVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type DeleteCustomLogSourceRequest =
  typeof DeleteCustomLogSourceRequest.Type;

export const DeleteDataLakeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    regions: Schema_Array(Schema_String.check(schemaPattern_10)).check(
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }),
);

export type DeleteDataLakeRequest = typeof DeleteDataLakeRequest.Type;

export const DeleteDataLakeExceptionSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type DeleteDataLakeExceptionSubscriptionRequest =
  typeof DeleteDataLakeExceptionSubscriptionRequest.Type;

export const DeleteSubscriberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subscriberId: Schema_String.check(schemaPattern_9),
  }),
);

export type DeleteSubscriberRequest = typeof DeleteSubscriberRequest.Type;

export const DeleteSubscriberNotificationRequest = DeleteSubscriberRequest;

export type DeleteSubscriberNotificationRequest =
  typeof DeleteSubscriberNotificationRequest.Type;

export const DeregisterDataLakeDelegatedAdministratorRequest =
  DeleteDataLakeExceptionSubscriptionRequest;

export type DeregisterDataLakeDelegatedAdministratorRequest =
  typeof DeregisterDataLakeDelegatedAdministratorRequest.Type;

export const GetDataLakeExceptionSubscriptionRequest =
  DeleteDataLakeExceptionSubscriptionRequest;

export type GetDataLakeExceptionSubscriptionRequest =
  typeof GetDataLakeExceptionSubscriptionRequest.Type;

export const GetDataLakeExceptionSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      subscriptionProtocol: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      notificationEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      exceptionTimeToLive: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetDataLakeExceptionSubscriptionResponseContent =
  typeof GetDataLakeExceptionSubscriptionResponseContent.Type;

export const GetDataLakeOrganizationConfigurationRequest =
  DeleteDataLakeExceptionSubscriptionRequest;

export type GetDataLakeOrganizationConfigurationRequest =
  typeof GetDataLakeOrganizationConfigurationRequest.Type;

export const GetDataLakeSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accounts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern,
          ),
        ).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 50 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2048))),
    ),
  }),
);

export type GetDataLakeSourcesRequest = typeof GetDataLakeSourcesRequest.Type;

export const GetSubscriberRequest = DeleteSubscriberRequest;

export type GetSubscriberRequest = typeof GetSubscriberRequest.Type;

export const ListDataLakeExceptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      regions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_10)).check(
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 50 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListDataLakeExceptionsRequest =
  typeof ListDataLakeExceptionsRequest.Type;

export const ListDataLakesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    regions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_10)).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }),
);

export type ListDataLakesRequest = typeof ListDataLakesRequest.Type;

export const ListSubscribersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2048))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 50 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListSubscribersRequest = typeof ListSubscribersRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_11,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RegisterDataLakeDelegatedAdministratorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountId: Schema_String.check(schemaPattern_7),
    }),
  );

export type RegisterDataLakeDelegatedAdministratorRequest =
  typeof RegisterDataLakeDelegatedAdministratorRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_11,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateDataLakeExceptionSubscriptionRequest =
  CreateDataLakeExceptionSubscriptionRequest;

export type UpdateDataLakeExceptionSubscriptionRequest =
  typeof UpdateDataLakeExceptionSubscriptionRequest.Type;

export const UpdateSubscriberNotificationResponseContent =
  CreateSubscriberNotificationResponseContent;

export type UpdateSubscriberNotificationResponseContent =
  typeof UpdateSubscriberNotificationResponseContent.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const AwsIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    principal: Schema_String.check(schemaPattern_13),
    externalId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(1224),
      schemaPattern_14,
    ),
  }).annotate({ identifier: "AwsIdentity" }),
);

export type AwsIdentity = typeof AwsIdentity.Type;

export const AccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessType" }),
);

export type AccessType = typeof AccessType.Type;

export const DataLakeException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    region: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    exception: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    remediation: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    timestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "DataLakeException" }),
);

export type DataLakeException = typeof DataLakeException.Type;

export const AwsLogSourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AwsLogSourceName" }),
);

export type AwsLogSourceName = typeof AwsLogSourceName.Type;

export const CustomLogSourceCrawlerConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      roleArn: Schema_String.check(schemaPattern_5),
    }).annotate({ identifier: "CustomLogSourceCrawlerConfiguration" }),
  );

export type CustomLogSourceCrawlerConfiguration =
  typeof CustomLogSourceCrawlerConfiguration.Type;

export const CustomLogSourceProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    location: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_16,
        ),
      ),
    ),
  }).annotate({ identifier: "CustomLogSourceProvider" }),
);

export type CustomLogSourceProvider = typeof CustomLogSourceProvider.Type;

export const CustomLogSourceAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    crawlerArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_11,
        ),
      ),
    ),
    databaseArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_11,
        ),
      ),
    ),
    tableArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "CustomLogSourceAttributes" }),
);

export type CustomLogSourceAttributes = typeof CustomLogSourceAttributes.Type;

export const DataLakeEncryptionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "DataLakeEncryptionConfiguration" }),
);

export type DataLakeEncryptionConfiguration =
  typeof DataLakeEncryptionConfiguration.Type;

export const DataLakeReplicationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      regions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_10)).check(
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
    }).annotate({ identifier: "DataLakeReplicationConfiguration" }),
  );

export type DataLakeReplicationConfiguration =
  typeof DataLakeReplicationConfiguration.Type;

export const DataLakeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataLakeStatus" }),
);

export type DataLakeStatus = typeof DataLakeStatus.Type;

export const SubscriberStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubscriberStatus" }),
);

export type SubscriberStatus = typeof SubscriberStatus.Type;

export const SqsNotificationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "SqsNotificationConfiguration" }),
);

export type SqsNotificationConfiguration =
  typeof SqsNotificationConfiguration.Type;

export const DataLakeLifecycleExpiration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      days: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "DataLakeLifecycleExpiration" }),
);

export type DataLakeLifecycleExpiration =
  typeof DataLakeLifecycleExpiration.Type;

export const DataLakeLifecycleTransition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      storageClass: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      days: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "DataLakeLifecycleTransition" }),
);

export type DataLakeLifecycleTransition =
  typeof DataLakeLifecycleTransition.Type;

export const DataLakeUpdateException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DataLakeUpdateException" }),
);

export type DataLakeUpdateException = typeof DataLakeUpdateException.Type;

export const HttpMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HttpMethod" }),
);

export type HttpMethod = typeof HttpMethod.Type;

export const SourceCollectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceCollectionStatus" }),
);

export type SourceCollectionStatus = typeof SourceCollectionStatus.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_11,
    ),
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListDataLakeExceptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      exceptions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataLakeException)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListDataLakeExceptionsResponseContent =
  typeof ListDataLakeExceptionsResponseContent.Type;

export const AwsLogSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accounts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern,
          ),
        ).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    regions: Schema_Array(Schema_String.check(schemaPattern_10)).check(
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    sourceName: AwsLogSourceName,
    sourceVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "latest" }).check(schemaPattern_12),
      ),
    ),
  }).annotate({ identifier: "AwsLogSourceConfiguration" }),
);

export type AwsLogSourceConfiguration = typeof AwsLogSourceConfiguration.Type;

export const AwsLogSourceResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceName: Schema_optionalKey(optionalRestJsonMember(AwsLogSourceName)),
    sourceVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
  }).annotate({ identifier: "AwsLogSourceResource" }),
);

export type AwsLogSourceResource = typeof AwsLogSourceResource.Type;

export const CustomLogSourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      crawlerConfiguration: CustomLogSourceCrawlerConfiguration,
      providerIdentity: AwsIdentity,
    }).annotate({ identifier: "CustomLogSourceConfiguration" }),
);

export type CustomLogSourceConfiguration =
  typeof CustomLogSourceConfiguration.Type;

export const CustomLogSourceResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    sourceVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_3,
        ),
      ),
    ),
    provider: Schema_optionalKey(
      optionalRestJsonMember(CustomLogSourceProvider),
    ),
    attributes: Schema_optionalKey(
      optionalRestJsonMember(CustomLogSourceAttributes),
    ),
  }).annotate({ identifier: "CustomLogSourceResource" }),
);

export type CustomLogSourceResource = typeof CustomLogSourceResource.Type;

export const DataLakeLifecycleConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      expiration: Schema_optionalKey(
        optionalRestJsonMember(DataLakeLifecycleExpiration),
      ),
      transitions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataLakeLifecycleTransition)),
      ),
    }).annotate({ identifier: "DataLakeLifecycleConfiguration" }),
);

export type DataLakeLifecycleConfiguration =
  typeof DataLakeLifecycleConfiguration.Type;

export const DataLakeUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    requestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(DataLakeStatus)),
    exception: Schema_optionalKey(
      optionalRestJsonMember(DataLakeUpdateException),
    ),
  }).annotate({ identifier: "DataLakeUpdateStatus" }),
);

export type DataLakeUpdateStatus = typeof DataLakeUpdateStatus.Type;

export const HttpsNotificationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      endpoint: Schema_String.check(schemaPattern_17),
      authorizationApiKeyName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      authorizationApiKeyValue: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      httpMethod: Schema_optionalKey(optionalRestJsonMember(HttpMethod)),
      targetRoleArn: Schema_String.check(schemaPattern_5),
    }).annotate({ identifier: "HttpsNotificationConfiguration" }),
);

export type HttpsNotificationConfiguration =
  typeof HttpsNotificationConfiguration.Type;

export const DataLakeSourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resource: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(SourceCollectionStatus)),
  }).annotate({ identifier: "DataLakeSourceStatus" }),
);

export type DataLakeSourceStatus = typeof DataLakeSourceStatus.Type;

export const CreateAwsLogSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sources: Schema_Array(AwsLogSourceConfiguration).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type CreateAwsLogSourceRequest = typeof CreateAwsLogSourceRequest.Type;

export const DeleteAwsLogSourceRequest = CreateAwsLogSourceRequest;

export type DeleteAwsLogSourceRequest = typeof DeleteAwsLogSourceRequest.Type;

export const DataLakeAutoEnableNewAccountConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      region: Schema_String.check(schemaPattern_10),
      sources: Schema_Array(AwsLogSourceResource).check(Schema_isMinLength(1)),
    }).annotate({ identifier: "DataLakeAutoEnableNewAccountConfiguration" }),
  );

export type DataLakeAutoEnableNewAccountConfiguration =
  typeof DataLakeAutoEnableNewAccountConfiguration.Type;

export const CreateCustomLogSourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sourceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      sourceVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
            schemaPattern_3,
          ),
        ),
      ),
      eventClasses: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_4)),
        ),
      ),
      configuration: CustomLogSourceConfiguration,
    }),
);

export type CreateCustomLogSourceRequest =
  typeof CreateCustomLogSourceRequest.Type;

export const CreateCustomLogSourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      source: Schema_optionalKey(
        optionalRestJsonMember(CustomLogSourceResource),
      ),
    }),
  );

export type CreateCustomLogSourceResponseContent =
  typeof CreateCustomLogSourceResponseContent.Type;

export const LogSourceResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        awsLogSource: AwsLogSourceResource,
      }).annotate({ title: "awsLogSource" }),
      Schema_Struct({
        customLogSource: CustomLogSourceResource,
      }).annotate({ title: "customLogSource" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "LogSourceResource" }),
);

export type LogSourceResource = typeof LogSourceResource.Type;

export const DataLakeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    region: Schema_String.check(schemaPattern_10),
    encryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DataLakeEncryptionConfiguration),
    ),
    lifecycleConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DataLakeLifecycleConfiguration),
    ),
    replicationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DataLakeReplicationConfiguration),
    ),
  }).annotate({ identifier: "DataLakeConfiguration" }),
);

export type DataLakeConfiguration = typeof DataLakeConfiguration.Type;

export const DataLakeResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataLakeArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_11,
    ),
    region: Schema_String.check(schemaPattern_10),
    s3BucketArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    encryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DataLakeEncryptionConfiguration),
    ),
    lifecycleConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DataLakeLifecycleConfiguration),
    ),
    replicationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DataLakeReplicationConfiguration),
    ),
    createStatus: Schema_optionalKey(optionalRestJsonMember(DataLakeStatus)),
    updateStatus: Schema_optionalKey(
      optionalRestJsonMember(DataLakeUpdateStatus),
    ),
  }).annotate({ identifier: "DataLakeResource" }),
);

export type DataLakeResource = typeof DataLakeResource.Type;

export const NotificationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        sqsNotificationConfiguration: SqsNotificationConfiguration,
      }).annotate({ title: "sqsNotificationConfiguration" }),
      Schema_Struct({
        httpsNotificationConfiguration: HttpsNotificationConfiguration,
      }).annotate({ title: "httpsNotificationConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "NotificationConfiguration" }),
);

export type NotificationConfiguration = typeof NotificationConfiguration.Type;

export const DataLakeSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    account: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    eventClasses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_4)),
      ),
    ),
    sourceStatuses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DataLakeSourceStatus)),
    ),
  }).annotate({ identifier: "DataLakeSource" }),
);

export type DataLakeSource = typeof DataLakeSource.Type;

export const CreateDataLakeOrganizationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      autoEnableNewAccount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataLakeAutoEnableNewAccountConfiguration).check(
            Schema_isMinLength(1),
          ),
        ),
      ),
    }),
  );

export type CreateDataLakeOrganizationConfigurationRequest =
  typeof CreateDataLakeOrganizationConfigurationRequest.Type;

export const DeleteDataLakeOrganizationConfigurationRequest =
  CreateDataLakeOrganizationConfigurationRequest;

export type DeleteDataLakeOrganizationConfigurationRequest =
  typeof DeleteDataLakeOrganizationConfigurationRequest.Type;

export const GetDataLakeOrganizationConfigurationResponseContent =
  CreateDataLakeOrganizationConfigurationRequest;

export type GetDataLakeOrganizationConfigurationResponseContent =
  typeof GetDataLakeOrganizationConfigurationResponseContent.Type;

export const CreateSubscriberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subscriberIdentity: AwsIdentity,
    subscriberName: Schema_String.check(Schema_isMaxCodePoints(64)),
    subscriberDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    sources: Schema_Array(LogSourceResource),
    accessTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AccessType)),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
  }),
);

export type CreateSubscriberRequest = typeof CreateSubscriberRequest.Type;

export const ListLogSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accounts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern,
          ),
        ).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    regions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_10)).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    sources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LogSourceResource)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 50 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2048))),
    ),
  }),
);

export type ListLogSourcesRequest = typeof ListLogSourcesRequest.Type;

export const UpdateSubscriberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subscriberId: Schema_String.check(schemaPattern_9),
    subscriberIdentity: Schema_optionalKey(optionalRestJsonMember(AwsIdentity)),
    subscriberName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(64), schemaPattern_7),
      ),
    ),
    subscriberDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    sources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LogSourceResource)),
    ),
  }),
);

export type UpdateSubscriberRequest = typeof UpdateSubscriberRequest.Type;

export const SubscriberResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subscriberId: Schema_String.check(schemaPattern_9),
    subscriberArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_11,
    ),
    subscriberIdentity: AwsIdentity,
    subscriberName: Schema_String.check(schemaPattern_7),
    subscriberDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    sources: Schema_Array(LogSourceResource),
    accessTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AccessType)),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    s3BucketArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    subscriberEndpoint: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    subscriberStatus: Schema_optionalKey(
      optionalRestJsonMember(SubscriberStatus),
    ),
    resourceShareArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceShareName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "SubscriberResource" }),
);

export type SubscriberResource = typeof SubscriberResource.Type;

export const LogSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    account: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    region: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    sources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LogSourceResource)),
    ),
  }).annotate({ identifier: "LogSource" }),
);

export type LogSource = typeof LogSource.Type;

export const CreateDataLakeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configurations: Schema_Array(DataLakeConfiguration).check(
      Schema_isMinLength(1),
    ),
    metaStoreManagerRoleArn: Schema_String.check(schemaPattern_5),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
  }),
);

export type CreateDataLakeRequest = typeof CreateDataLakeRequest.Type;

export const UpdateDataLakeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configurations: Schema_Array(DataLakeConfiguration).check(
      Schema_isMinLength(1),
    ),
    metaStoreManagerRoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }),
);

export type UpdateDataLakeRequest = typeof UpdateDataLakeRequest.Type;

export const CreateDataLakeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dataLakes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataLakeResource)),
      ),
    }),
);

export type CreateDataLakeResponseContent =
  typeof CreateDataLakeResponseContent.Type;

export const ListDataLakesResponseContent = CreateDataLakeResponseContent;

export type ListDataLakesResponseContent =
  typeof ListDataLakesResponseContent.Type;

export const UpdateDataLakeResponseContent = CreateDataLakeResponseContent;

export type UpdateDataLakeResponseContent =
  typeof UpdateDataLakeResponseContent.Type;

export const CreateSubscriberNotificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      subscriberId: Schema_String.check(schemaPattern_9),
      configuration: NotificationConfiguration,
    }),
  );

export type CreateSubscriberNotificationRequest =
  typeof CreateSubscriberNotificationRequest.Type;

export const UpdateSubscriberNotificationRequest =
  CreateSubscriberNotificationRequest;

export type UpdateSubscriberNotificationRequest =
  typeof UpdateSubscriberNotificationRequest.Type;

export const GetDataLakeSourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataLakeArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
            schemaPattern_11,
          ),
        ),
      ),
      dataLakeSources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataLakeSource)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type GetDataLakeSourcesResponseContent =
  typeof GetDataLakeSourcesResponseContent.Type;

export const CreateSubscriberResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      subscriber: Schema_optionalKey(
        optionalRestJsonMember(SubscriberResource),
      ),
    }),
);

export type CreateSubscriberResponseContent =
  typeof CreateSubscriberResponseContent.Type;

export const GetSubscriberResponseContent = CreateSubscriberResponseContent;

export type GetSubscriberResponseContent =
  typeof GetSubscriberResponseContent.Type;

export const ListSubscribersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      subscribers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SubscriberResource)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListSubscribersResponseContent =
  typeof ListSubscribersResponseContent.Type;

export const UpdateSubscriberResponseContent = CreateSubscriberResponseContent;

export type UpdateSubscriberResponseContent =
  typeof UpdateSubscriberResponseContent.Type;

export const ListLogSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LogSource)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListLogSourcesResponseContent =
  typeof ListLogSourcesResponseContent.Type;

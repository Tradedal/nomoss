// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  isUnique as Schema_isUnique,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{1,510}\\/[a-z0-9-\\.]{1,510}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:secretsmanager:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:secret:[^/]{1,1023}$",
      "u",
    ),
  ),
);

export const DeregisterSubscriptionProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SubscriptionProviderArn: Schema_String.check(schemaPattern),
    }),
  );

export type DeregisterSubscriptionProviderRequest =
  typeof DeregisterSubscriptionProviderRequest.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = InternalServerException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = InternalServerException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = InternalServerException;

export type ValidationException = typeof ValidationException.Type;

export const GetRegisteredSubscriptionProviderRequest =
  DeregisterSubscriptionProviderRequest;

export type GetRegisteredSubscriptionProviderRequest =
  typeof GetRegisteredSubscriptionProviderRequest.Type;

export const GetServiceSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ),
);

export type GetServiceSettingsRequest = typeof GetServiceSettingsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern),
    tagKeys: Schema_Array(Schema_String)
      .annotate({ format: "password" })
      .check(Schema_isMinLength(0), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const SubscriptionProviderSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubscriptionProviderSource" }),
);

export type SubscriptionProviderSource = typeof SubscriptionProviderSource.Type;

export const SubscriptionProviderStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubscriptionProviderStatus" }),
);

export type SubscriptionProviderStatus = typeof SubscriptionProviderStatus.Type;

export const LinuxSubscriptionsDiscovery = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "LinuxSubscriptionsDiscovery" }),
);

export type LinuxSubscriptionsDiscovery =
  typeof LinuxSubscriptionsDiscovery.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "StringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = typeof StringMap.Type;

export const Instance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AmiId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InstanceID: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InstanceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AccountID: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Region: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    UsageOperation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ProductCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    LastUpdatedTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SubscriptionName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    OsVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SubscriptionProviderCreateTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    SubscriptionProviderUpdateTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    DualSubscription: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RegisteredWithSubscriptionProvider: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "Instance" }),
);

export type Instance = typeof Instance.Type;

export const Subscription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InstanceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Subscription" }),
);

export type Subscription = typeof Subscription.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String)
    .annotate({ format: "password" })
    .check(
      Schema_isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema_isMaxProperties(50).annotate({
        expected: "a value with at most 50 entries",
      }),
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "Tags",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Tags = typeof Tags.Type;

export const OrganizationIntegration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrganizationIntegration" }),
);

export type OrganizationIntegration = typeof OrganizationIntegration.Type;

export const Operator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(20).annotate({ identifier: "Operator" }),
  ),
);

export type Operator = typeof Operator.Type;

export const ListRegisteredSubscriptionProvidersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SubscriptionProviderSources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SubscriptionProviderSource)),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRegisteredSubscriptionProvidersRequest =
  typeof ListRegisteredSubscriptionProvidersRequest.Type;

export const GetRegisteredSubscriptionProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SubscriptionProviderArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SubscriptionProviderSource: Schema_optionalKey(
        optionalRestJsonMember(SubscriptionProviderSource),
      ),
      SecretArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      SubscriptionProviderStatus: Schema_optionalKey(
        optionalRestJsonMember(SubscriptionProviderStatus),
      ),
      SubscriptionProviderStatusMessage: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      LastSuccessfulDataRetrievalTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type GetRegisteredSubscriptionProviderResponseContent =
  typeof GetRegisteredSubscriptionProviderResponseContent.Type;

export const RegisterSubscriptionProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SubscriptionProviderSource: Schema_optionalKey(
        optionalRestJsonMember(SubscriptionProviderSource),
      ),
      SubscriptionProviderArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      SubscriptionProviderStatus: Schema_optionalKey(
        optionalRestJsonMember(SubscriptionProviderStatus),
      ),
    }),
  );

export type RegisterSubscriptionProviderResponseContent =
  typeof RegisterSubscriptionProviderResponseContent.Type;

export const RegisteredSubscriptionProvider = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SubscriptionProviderArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      SubscriptionProviderSource: Schema_optionalKey(
        optionalRestJsonMember(SubscriptionProviderSource),
      ),
      SecretArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      SubscriptionProviderStatus: Schema_optionalKey(
        optionalRestJsonMember(SubscriptionProviderStatus),
      ),
      SubscriptionProviderStatusMessage: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      LastSuccessfulDataRetrievalTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "RegisteredSubscriptionProvider" }),
);

export type RegisteredSubscriptionProvider =
  typeof RegisteredSubscriptionProvider.Type;

export const ListLinuxSubscriptionInstancesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Instances: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Instance)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListLinuxSubscriptionInstancesResponseContent =
  typeof ListLinuxSubscriptionInstancesResponseContent.Type;

export const ListLinuxSubscriptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Subscriptions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Subscription)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListLinuxSubscriptionsResponseContent =
  typeof ListLinuxSubscriptionsResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const RegisterSubscriptionProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SubscriptionProviderSource: SubscriptionProviderSource,
      SecretArn: Schema_String.check(schemaPattern_2),
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type RegisterSubscriptionProviderRequest =
  typeof RegisterSubscriptionProviderRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern),
    tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const LinuxSubscriptionsDiscoverySettings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SourceRegions: Schema_Array(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      OrganizationIntegration: OrganizationIntegration,
    }).annotate({ identifier: "LinuxSubscriptionsDiscoverySettings" }),
  );

export type LinuxSubscriptionsDiscoverySettings =
  typeof LinuxSubscriptionsDiscoverySettings.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Values: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Operator: Schema_optionalKey(optionalRestJsonMember(Operator)),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const ListRegisteredSubscriptionProvidersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegisteredSubscriptionProviders: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RegisteredSubscriptionProvider)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRegisteredSubscriptionProvidersResponseContent =
  typeof ListRegisteredSubscriptionProvidersResponseContent.Type;

export const GetServiceSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LinuxSubscriptionsDiscovery: Schema_optionalKey(
        optionalRestJsonMember(LinuxSubscriptionsDiscovery),
      ),
      LinuxSubscriptionsDiscoverySettings: Schema_optionalKey(
        optionalRestJsonMember(LinuxSubscriptionsDiscoverySettings),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(Status)),
      StatusMessage: Schema_optionalKey(optionalRestJsonMember(StringMap)),
      HomeRegions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }),
  );

export type GetServiceSettingsResponseContent =
  typeof GetServiceSettingsResponseContent.Type;

export const UpdateServiceSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LinuxSubscriptionsDiscovery: LinuxSubscriptionsDiscovery,
      LinuxSubscriptionsDiscoverySettings: LinuxSubscriptionsDiscoverySettings,
      AllowUpdate: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type UpdateServiceSettingsRequest =
  typeof UpdateServiceSettingsRequest.Type;

export const UpdateServiceSettingsResponseContent =
  GetServiceSettingsResponseContent;

export type UpdateServiceSettingsResponseContent =
  typeof UpdateServiceSettingsResponseContent.Type;

export const ListLinuxSubscriptionInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Filters: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Filter))),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(16384),
          ),
        ),
      ),
    }),
  );

export type ListLinuxSubscriptionInstancesRequest =
  typeof ListLinuxSubscriptionInstancesRequest.Type;

export const ListLinuxSubscriptionsRequest =
  ListLinuxSubscriptionInstancesRequest;

export type ListLinuxSubscriptionsRequest =
  typeof ListLinuxSubscriptionsRequest.Type;

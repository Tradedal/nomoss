// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\/\\._ \\-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\/\\._\\-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\/\\._\\-\\*]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((\\w+:\\/\\/[\\w.-]+[\\w/!@#+=.-]+)|(\\w+:\\/\\/[\\w.-]+[\\w/!@#+=.-]+[\\w/!@#+=.-]+[\\w/!@#+=.,-]+))$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})(:[\\w\\$]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2,4}(-[a-z0-9]+){1,3}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9\\/\\._\\-]+::[a-zA-Z0-9\\/\\._\\-]+(?:\\*)?$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z-]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(aws\\.(partner\\/.*|cases|cases-test))|Pipe\\s.[a-zA-Z0-9\\/\\._\\-]+$|app-integrations\\.webhooks\\/[a-zA-Z0-9\\-_.\\/]+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\w+:\\/\\/.*$", "u")),
);

export const CreateApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      Id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
    }),
  );

export type CreateApplicationResponseContent =
  typeof CreateApplicationResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const DuplicateResourceException = AccessDeniedException;

export type DuplicateResourceException = typeof DuplicateResourceException.Type;

export const InternalServiceError = AccessDeniedException;

export type InternalServiceError = typeof InternalServiceError.Type;

export const InvalidRequestException = AccessDeniedException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ResourceQuotaExceededException = AccessDeniedException;

export type ResourceQuotaExceededException =
  typeof ResourceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const UnsupportedOperationException = AccessDeniedException;

export type UnsupportedOperationException =
  typeof UnsupportedOperationException.Type;

export const CreateDataIntegrationAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataIntegrationAssociationId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      DataIntegrationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type CreateDataIntegrationAssociationResponseContent =
  typeof CreateDataIntegrationAssociationResponseContent.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const CreateEventIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EventIntegrationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type CreateEventIntegrationResponseContent =
  typeof CreateEventIntegrationResponseContent.Type;

export const DeleteApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    Force: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteApplicationRequest = typeof DeleteApplicationRequest.Type;

export const DeleteDataIntegrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DataIntegrationIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_7,
      ),
    }),
);

export type DeleteDataIntegrationRequest =
  typeof DeleteDataIntegrationRequest.Type;

export const DeleteEventIntegrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_2,
      ),
    }),
);

export type DeleteEventIntegrationRequest =
  typeof DeleteEventIntegrationRequest.Type;

export const GetApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }),
);

export type GetApplicationRequest = typeof GetApplicationRequest.Type;

export const GetDataIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_7,
    ),
  }),
);

export type GetDataIntegrationRequest = typeof GetDataIntegrationRequest.Type;

export const GetEventIntegrationRequest = DeleteEventIntegrationRequest;

export type GetEventIntegrationRequest = typeof GetEventIntegrationRequest.Type;

export const ListApplicationAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_9,
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }),
  );

export type ListApplicationAssociationsRequest =
  typeof ListApplicationAssociationsRequest.Type;

export const ListDataIntegrationAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataIntegrationIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_7,
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }),
  );

export type ListDataIntegrationAssociationsRequest =
  typeof ListDataIntegrationAssociationsRequest.Type;

export const ListDataIntegrationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }),
);

export type ListDataIntegrationsRequest =
  typeof ListDataIntegrationsRequest.Type;

export const ListEventIntegrationAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EventIntegrationName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_2,
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }),
  );

export type ListEventIntegrationAssociationsRequest =
  typeof ListEventIntegrationAssociationsRequest.Type;

export const ListEventIntegrationsRequest = ListDataIntegrationsRequest;

export type ListEventIntegrationsRequest =
  typeof ListEventIntegrationsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateDataIntegrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Identifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_7,
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type UpdateDataIntegrationRequest =
  typeof UpdateDataIntegrationRequest.Type;

export const UpdateEventIntegrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_2,
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type UpdateEventIntegrationRequest =
  typeof UpdateEventIntegrationRequest.Type;

export const Subscription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Event: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_11,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "Subscription" }),
);

export type Subscription = typeof Subscription.Type;

export const Publication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Event: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_11,
    ),
    Schema: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10240),
      schemaPattern_12,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "Publication" }),
);

export type Publication = typeof Publication.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const IframeConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Allow: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_13,
          ),
        ).check(isMinLength(0), isMaxLength(25)),
      ),
    ),
    Sandbox: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_13,
          ),
        ).check(isMinLength(0), isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "IframeConfig" }),
);

export type IframeConfig = typeof IframeConfig.Type;

export const ApplicationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationType" }),
);

export type ApplicationType = typeof ApplicationType.Type;

export const ScheduleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirstExecutionFrom: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_7,
        ),
      ),
    ),
    Object: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    ScheduleExpression: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "ScheduleConfiguration" }),
);

export type ScheduleConfiguration = typeof ScheduleConfiguration.Type;

export const ClientAssociationMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(255), schemaPattern_7),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "ClientAssociationMetadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ClientAssociationMetadata = typeof ClientAssociationMetadata.Type;

export const EventFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Source: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_14,
    ),
  }).annotate({ identifier: "EventFilter" }),
);

export type EventFilter = typeof EventFilter.Type;

export const ApplicationAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplicationAssociationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      ApplicationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      ClientId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
    }).annotate({ identifier: "ApplicationAssociationSummary" }),
);

export type ApplicationAssociationSummary =
  typeof ApplicationAssociationSummary.Type;

export const DataIntegrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    SourceURI: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
    ),
  }).annotate({ identifier: "DataIntegrationSummary" }),
);

export type DataIntegrationSummary = typeof DataIntegrationSummary.Type;

export const ExternalUrlConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessUrl: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1000),
      schemaPattern_15,
    ),
    ApprovedOrigins: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_15,
          ),
        ).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "ExternalUrlConfig" }),
);

export type ExternalUrlConfig = typeof ExternalUrlConfig.Type;

export const AuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthType" }),
);

export type AuthType = typeof AuthType.Type;

export const FieldsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_2,
      ),
    ).check(isMinLength(1), isMaxLength(2048)),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "FieldsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FieldsMap = typeof FieldsMap.Type;

export const ExecutionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExecutionMode" }),
);

export type ExecutionMode = typeof ExecutionMode.Type;

export const OnDemandConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartTime: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_7,
    ),
    EndTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "OnDemandConfiguration" }),
);

export type OnDemandConfiguration = typeof OnDemandConfiguration.Type;

export const ContactHandlingScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactHandlingScope" }),
);

export type ContactHandlingScope = typeof ContactHandlingScope.Type;

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus = typeof ExecutionStatus.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    ApplicationType: optionalKey(optionalRestJsonMember(ApplicationType)),
  }),
);

export type ListApplicationsRequest = typeof ListApplicationsRequest.Type;

export const ApplicationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    Id: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Namespace: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(211),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(25),
          schemaPattern_10,
        ),
      ),
    ),
    IsService: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ApplicationType: optionalKey(optionalRestJsonMember(ApplicationType)),
  }).annotate({ identifier: "ApplicationSummary" }),
);

export type ApplicationSummary = typeof ApplicationSummary.Type;

export const EventIntegrationAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EventIntegrationAssociationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      EventIntegrationAssociationId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      EventIntegrationName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
      ClientId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      EventBridgeRuleName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      ClientAssociationMetadata: optionalKey(
        optionalRestJsonMember(ClientAssociationMetadata),
      ),
    }).annotate({ identifier: "EventIntegrationAssociation" }),
);

export type EventIntegrationAssociation =
  typeof EventIntegrationAssociation.Type;

export const CreateEventIntegrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_2,
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      EventFilter: EventFilter,
      EventBridgeBus: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_2,
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateEventIntegrationRequest =
  typeof CreateEventIntegrationRequest.Type;

export const GetEventIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      EventIntegrationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      EventBridgeBus: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
      EventFilter: optionalKey(optionalRestJsonMember(EventFilter)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetEventIntegrationResponseContent =
  typeof GetEventIntegrationResponseContent.Type;

export const EventIntegration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventIntegrationArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    EventFilter: optionalKey(optionalRestJsonMember(EventFilter)),
    EventBridgeBus: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "EventIntegration" }),
);

export type EventIntegration = typeof EventIntegration.Type;

export const ListApplicationAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationAssociations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ApplicationAssociationSummary).check(
            isMinLength(1),
            isMaxLength(50),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type ListApplicationAssociationsResponseContent =
  typeof ListApplicationAssociationsResponseContent.Type;

export const ListDataIntegrationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataIntegrations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataIntegrationSummary).check(
            isMinLength(1),
            isMaxLength(50),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type ListDataIntegrationsResponseContent =
  typeof ListDataIntegrationsResponseContent.Type;

export const ApplicationSourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExternalUrlConfig: optionalKey(optionalRestJsonMember(ExternalUrlConfig)),
  }).annotate({ identifier: "ApplicationSourceConfig" }),
);

export type ApplicationSourceConfig = typeof ApplicationSourceConfig.Type;

export const AuthConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AuthType: optionalKey(optionalRestJsonMember(AuthType)),
    CredentialProviderIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    AudienceOverride: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "AuthConfig" }),
);

export type AuthConfig = typeof AuthConfig.Type;

export const FileConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Folders: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(200),
        schemaPattern_7,
      ),
    ).check(isMinLength(1), isMaxLength(10)),
    Filters: optionalKey(optionalRestJsonMember(FieldsMap)),
  }).annotate({ identifier: "FileConfiguration" }),
);

export type FileConfiguration = typeof FileConfiguration.Type;

export const ObjectConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FieldsMap).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "ObjectConfiguration",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ObjectConfiguration = typeof ObjectConfiguration.Type;

export const ExecutionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExecutionMode: ExecutionMode,
    OnDemandConfiguration: optionalKey(
      optionalRestJsonMember(OnDemandConfiguration),
    ),
    ScheduleConfiguration: optionalKey(
      optionalRestJsonMember(ScheduleConfiguration),
    ),
  }).annotate({ identifier: "ExecutionConfiguration" }),
);

export type ExecutionConfiguration = typeof ExecutionConfiguration.Type;

export const ContactHandling = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Scope: optionalKey(optionalRestJsonMember(ContactHandlingScope)),
  }).annotate({ identifier: "ContactHandling" }),
);

export type ContactHandling = typeof ContactHandling.Type;

export const LastExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExecutionStatus: optionalKey(optionalRestJsonMember(ExecutionStatus)),
    StatusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "LastExecutionStatus" }),
);

export type LastExecutionStatus = typeof LastExecutionStatus.Type;

export const ListApplicationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Applications: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ApplicationSummary).check(
            isMinLength(1),
            isMaxLength(50),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type ListApplicationsResponseContent =
  typeof ListApplicationsResponseContent.Type;

export const ListEventIntegrationAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EventIntegrationAssociations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EventIntegrationAssociation).check(
            isMinLength(1),
            isMaxLength(50),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type ListEventIntegrationAssociationsResponseContent =
  typeof ListEventIntegrationAssociationsResponseContent.Type;

export const ListEventIntegrationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EventIntegrations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EventIntegration).check(isMinLength(1), isMaxLength(50)),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type ListEventIntegrationsResponseContent =
  typeof ListEventIntegrationsResponseContent.Type;

export const CreateDataIntegrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_2,
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      KmsKey: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_7,
      ),
      SourceURI: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
      ScheduleConfig: optionalKey(
        optionalRestJsonMember(ScheduleConfiguration),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      FileConfiguration: optionalKey(optionalRestJsonMember(FileConfiguration)),
      ObjectConfiguration: optionalKey(
        optionalRestJsonMember(ObjectConfiguration),
      ),
    }),
);

export type CreateDataIntegrationRequest =
  typeof CreateDataIntegrationRequest.Type;

export const CreateDataIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      Id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      KmsKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_7,
          ),
        ),
      ),
      SourceURI: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
      ScheduleConfiguration: optionalKey(
        optionalRestJsonMember(ScheduleConfiguration),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      FileConfiguration: optionalKey(optionalRestJsonMember(FileConfiguration)),
      ObjectConfiguration: optionalKey(
        optionalRestJsonMember(ObjectConfiguration),
      ),
    }),
  );

export type CreateDataIntegrationResponseContent =
  typeof CreateDataIntegrationResponseContent.Type;

export const GetDataIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      Id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      KmsKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_7,
          ),
        ),
      ),
      SourceURI: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
      ScheduleConfiguration: optionalKey(
        optionalRestJsonMember(ScheduleConfiguration),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      FileConfiguration: optionalKey(optionalRestJsonMember(FileConfiguration)),
      ObjectConfiguration: optionalKey(
        optionalRestJsonMember(ObjectConfiguration),
      ),
    }),
  );

export type GetDataIntegrationResponseContent =
  typeof GetDataIntegrationResponseContent.Type;

export const CreateDataIntegrationAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataIntegrationIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_7,
      ),
      ClientId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      ObjectConfiguration: optionalKey(
        optionalRestJsonMember(ObjectConfiguration),
      ),
      DestinationURI: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
      ClientAssociationMetadata: optionalKey(
        optionalRestJsonMember(ClientAssociationMetadata),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      ExecutionConfiguration: optionalKey(
        optionalRestJsonMember(ExecutionConfiguration),
      ),
    }),
  );

export type CreateDataIntegrationAssociationRequest =
  typeof CreateDataIntegrationAssociationRequest.Type;

export const UpdateDataIntegrationAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataIntegrationIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_7,
      ),
      DataIntegrationAssociationIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_7,
      ),
      ExecutionConfiguration: ExecutionConfiguration,
    }),
  );

export type UpdateDataIntegrationAssociationRequest =
  typeof UpdateDataIntegrationAssociationRequest.Type;

export const ApplicationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContactHandling: optionalKey(optionalRestJsonMember(ContactHandling)),
  }).annotate({ identifier: "ApplicationConfig" }),
);

export type ApplicationConfig = typeof ApplicationConfig.Type;

export const DataIntegrationAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataIntegrationAssociationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      DataIntegrationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      ClientId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      DestinationURI: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
      LastExecutionStatus: optionalKey(
        optionalRestJsonMember(LastExecutionStatus),
      ),
      ExecutionConfiguration: optionalKey(
        optionalRestJsonMember(ExecutionConfiguration),
      ),
    }).annotate({ identifier: "DataIntegrationAssociationSummary" }),
  );

export type DataIntegrationAssociationSummary =
  typeof DataIntegrationAssociationSummary.Type;

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(211),
      schemaPattern_2,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    ApplicationSourceConfig: ApplicationSourceConfig,
    Subscriptions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Subscription).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    Publications: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Publication).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    Permissions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ).check(isMinLength(0), isMaxLength(150)),
      ),
    ),
    IsService: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    InitializationTimeout: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(600000).annotate({
            expected: "a value less than or equal to 600000",
          }),
        ),
      ),
    ),
    ApplicationConfig: optionalKey(optionalRestJsonMember(ApplicationConfig)),
    IframeConfig: optionalKey(optionalRestJsonMember(IframeConfig)),
    ApplicationType: optionalKey(optionalRestJsonMember(ApplicationType)),
    AuthConfig: optionalKey(optionalRestJsonMember(AuthConfig)),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const GetApplicationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      Id: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      Namespace: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(211),
            schemaPattern_2,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      ApplicationSourceConfig: optionalKey(
        optionalRestJsonMember(ApplicationSourceConfig),
      ),
      Subscriptions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Subscription).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      Publications: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Publication).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(25),
            schemaPattern_10,
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      Permissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_4,
            ),
          ).check(isMinLength(0), isMaxLength(150)),
        ),
      ),
      IsService: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      InitializationTimeout: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(600000).annotate({
              expected: "a value less than or equal to 600000",
            }),
          ),
        ),
      ),
      ApplicationConfig: optionalKey(optionalRestJsonMember(ApplicationConfig)),
      IframeConfig: optionalKey(optionalRestJsonMember(IframeConfig)),
      ApplicationType: optionalKey(optionalRestJsonMember(ApplicationType)),
      AuthConfig: optionalKey(optionalRestJsonMember(AuthConfig)),
    }),
);

export type GetApplicationResponseContent =
  typeof GetApplicationResponseContent.Type;

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    ApplicationSourceConfig: optionalKey(
      optionalRestJsonMember(ApplicationSourceConfig),
    ),
    Subscriptions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Subscription).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    Publications: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Publication).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    Permissions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ).check(isMinLength(0), isMaxLength(150)),
      ),
    ),
    IsService: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    InitializationTimeout: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(600000).annotate({
            expected: "a value less than or equal to 600000",
          }),
        ),
      ),
    ),
    ApplicationConfig: optionalKey(optionalRestJsonMember(ApplicationConfig)),
    IframeConfig: optionalKey(optionalRestJsonMember(IframeConfig)),
    ApplicationType: optionalKey(optionalRestJsonMember(ApplicationType)),
    AuthConfig: optionalKey(optionalRestJsonMember(AuthConfig)),
  }),
);

export type UpdateApplicationRequest = typeof UpdateApplicationRequest.Type;

export const ListDataIntegrationAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataIntegrationAssociations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataIntegrationAssociationSummary).check(
            isMinLength(1),
            isMaxLength(50),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type ListDataIntegrationAssociationsResponseContent =
  typeof ListDataIntegrationAssociationsResponseContent.Type;

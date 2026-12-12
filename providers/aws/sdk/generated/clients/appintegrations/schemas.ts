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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\/\\._ \\-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\/\\._\\-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\/\\._\\-\\*]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(\\w+:\\/\\/[\\w.-]+[\\w/!@#+=.-]+$)|(\\w+:\\/\\/[\\w.-]+[\\w/!@#+=.-]+[\\w/!@#+=.-]+[\\w/!@#+=.,-]+$)$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})(:[\\w\\$]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9\\/\\._\\-]+::[a-zA-Z0-9\\/\\._\\-]+(?:\\*)?$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z-]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(aws\\.(partner\\/.*|cases|cases-test))|Pipe\\s.[a-zA-Z0-9\\/\\._\\-]+$|app-integrations\\.webhooks\\/[a-zA-Z0-9\\-_.\\/]+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\w+:\\/\\/.*$", "u")),
);

export const CreateApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
    }),
  );

export type CreateApplicationResponseContent =
  typeof CreateApplicationResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
      DataIntegrationAssociationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      DataIntegrationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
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
    Schema_Struct({
      EventIntegrationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type CreateEventIntegrationResponseContent =
  typeof CreateEventIntegrationResponseContent.Type;

export const DeleteApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    Force: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteApplicationRequest = typeof DeleteApplicationRequest.Type;

export const DeleteDataIntegrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataIntegrationIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_7,
      ),
    }),
);

export type DeleteDataIntegrationRequest =
  typeof DeleteDataIntegrationRequest.Type;

export const DeleteEventIntegrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_2,
      ),
    }),
);

export type DeleteEventIntegrationRequest =
  typeof DeleteEventIntegrationRequest.Type;

export const GetApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }),
);

export type GetApplicationRequest = typeof GetApplicationRequest.Type;

export const GetDataIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_7,
    ),
  }),
);

export type GetDataIntegrationRequest = typeof GetDataIntegrationRequest.Type;

export const GetEventIntegrationRequest = DeleteEventIntegrationRequest;

export type GetEventIntegrationRequest = typeof GetEventIntegrationRequest.Type;

export const ListApplicationAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_9,
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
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
    Schema_Struct({
      DataIntegrationIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_7,
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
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
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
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
    Schema_Struct({
      EventIntegrationName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_2,
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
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
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_10,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const UpdateDataIntegrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_7,
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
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
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_2,
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type UpdateEventIntegrationRequest =
  typeof UpdateEventIntegrationRequest.Type;

export const Subscription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Event: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_11,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "Subscription" }),
);

export type Subscription = typeof Subscription.Type;

export const Publication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Event: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_11,
    ),
    Schema: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10240),
      schemaPattern_12,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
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
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_10,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const IframeConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Allow: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_13,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
      ),
    ),
    Sandbox: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_13,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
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
  Schema_Struct({
    FirstExecutionFrom: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_7,
        ),
      ),
    ),
    Object: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    ScheduleExpression: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "ScheduleConfiguration" }),
);

export type ScheduleConfiguration = typeof ScheduleConfiguration.Type;

export const ClientAssociationMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_7,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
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
  Schema_Struct({
    Source: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_14,
    ),
  }).annotate({ identifier: "EventFilter" }),
);

export type EventFilter = typeof EventFilter.Type;

export const ApplicationAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationAssociationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      ApplicationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      ClientId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
    }).annotate({ identifier: "ApplicationAssociationSummary" }),
);

export type ApplicationAssociationSummary =
  typeof ApplicationAssociationSummary.Type;

export const DataIntegrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    SourceURI: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
    ),
  }).annotate({ identifier: "DataIntegrationSummary" }),
);

export type DataIntegrationSummary = typeof DataIntegrationSummary.Type;

export const ExternalUrlConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccessUrl: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
      schemaPattern_15,
    ),
    ApprovedOrigins: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_15,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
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
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_2,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(2048)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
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
  Schema_Struct({
    StartTime: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_7,
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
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
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    ApplicationType: Schema_optionalKey(
      optionalRestJsonMember(ApplicationType),
    ),
  }),
);

export type ListApplicationsRequest = typeof ListApplicationsRequest.Type;

export const ApplicationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    Id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(211),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    IsService: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ApplicationType: Schema_optionalKey(
      optionalRestJsonMember(ApplicationType),
    ),
  }).annotate({ identifier: "ApplicationSummary" }),
);

export type ApplicationSummary = typeof ApplicationSummary.Type;

export const EventIntegrationAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EventIntegrationAssociationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      EventIntegrationAssociationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      EventIntegrationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
      ClientId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      EventBridgeRuleName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      ClientAssociationMetadata: Schema_optionalKey(
        optionalRestJsonMember(ClientAssociationMetadata),
      ),
    }).annotate({ identifier: "EventIntegrationAssociation" }),
);

export type EventIntegrationAssociation =
  typeof EventIntegrationAssociation.Type;

export const CreateEventIntegrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_2,
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      EventFilter: EventFilter,
      EventBridgeBus: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_2,
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateEventIntegrationRequest =
  typeof CreateEventIntegrationRequest.Type;

export const GetEventIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      EventIntegrationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      EventBridgeBus: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
      EventFilter: Schema_optionalKey(optionalRestJsonMember(EventFilter)),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetEventIntegrationResponseContent =
  typeof GetEventIntegrationResponseContent.Type;

export const EventIntegration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventIntegrationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    EventFilter: Schema_optionalKey(optionalRestJsonMember(EventFilter)),
    EventBridgeBus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "EventIntegration" }),
);

export type EventIntegration = typeof EventIntegration.Type;

export const ListApplicationAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationAssociations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ApplicationAssociationSummary).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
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
    Schema_Struct({
      DataIntegrations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataIntegrationSummary).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type ListDataIntegrationsResponseContent =
  typeof ListDataIntegrationsResponseContent.Type;

export const ApplicationSourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExternalUrlConfig: Schema_optionalKey(
      optionalRestJsonMember(ExternalUrlConfig),
    ),
  }).annotate({ identifier: "ApplicationSourceConfig" }),
);

export type ApplicationSourceConfig = typeof ApplicationSourceConfig.Type;

export const AuthConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthType: Schema_optionalKey(optionalRestJsonMember(AuthType)),
    CredentialProviderIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    AudienceOverride: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "AuthConfig" }),
);

export type AuthConfig = typeof AuthConfig.Type;

export const FileConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Folders: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_7,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
    Filters: Schema_optionalKey(optionalRestJsonMember(FieldsMap)),
  }).annotate({ identifier: "FileConfiguration" }),
);

export type FileConfiguration = typeof FileConfiguration.Type;

export const ObjectConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FieldsMap).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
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
  Schema_Struct({
    ExecutionMode: ExecutionMode,
    OnDemandConfiguration: Schema_optionalKey(
      optionalRestJsonMember(OnDemandConfiguration),
    ),
    ScheduleConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ScheduleConfiguration),
    ),
  }).annotate({ identifier: "ExecutionConfiguration" }),
);

export type ExecutionConfiguration = typeof ExecutionConfiguration.Type;

export const ContactHandling = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Scope: Schema_optionalKey(optionalRestJsonMember(ContactHandlingScope)),
  }).annotate({ identifier: "ContactHandling" }),
);

export type ContactHandling = typeof ContactHandling.Type;

export const LastExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExecutionStatus: Schema_optionalKey(
      optionalRestJsonMember(ExecutionStatus),
    ),
    StatusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "LastExecutionStatus" }),
);

export type LastExecutionStatus = typeof LastExecutionStatus.Type;

export const ListApplicationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Applications: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ApplicationSummary).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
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
    Schema_Struct({
      EventIntegrationAssociations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(EventIntegrationAssociation).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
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
    Schema_Struct({
      EventIntegrations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(EventIntegration).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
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
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_2,
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      KmsKey: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_7,
      ),
      SourceURI: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
      ScheduleConfig: Schema_optionalKey(
        optionalRestJsonMember(ScheduleConfiguration),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      FileConfiguration: Schema_optionalKey(
        optionalRestJsonMember(FileConfiguration),
      ),
      ObjectConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ObjectConfiguration),
      ),
    }),
);

export type CreateDataIntegrationRequest =
  typeof CreateDataIntegrationRequest.Type;

export const CreateDataIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      KmsKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_7,
          ),
        ),
      ),
      SourceURI: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
      ScheduleConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ScheduleConfiguration),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      FileConfiguration: Schema_optionalKey(
        optionalRestJsonMember(FileConfiguration),
      ),
      ObjectConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ObjectConfiguration),
      ),
    }),
  );

export type CreateDataIntegrationResponseContent =
  typeof CreateDataIntegrationResponseContent.Type;

export const GetDataIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      KmsKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_7,
          ),
        ),
      ),
      SourceURI: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
      ScheduleConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ScheduleConfiguration),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      FileConfiguration: Schema_optionalKey(
        optionalRestJsonMember(FileConfiguration),
      ),
      ObjectConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ObjectConfiguration),
      ),
    }),
  );

export type GetDataIntegrationResponseContent =
  typeof GetDataIntegrationResponseContent.Type;

export const CreateDataIntegrationAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataIntegrationIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_7,
      ),
      ClientId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      ObjectConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ObjectConfiguration),
      ),
      DestinationURI: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
      ClientAssociationMetadata: Schema_optionalKey(
        optionalRestJsonMember(ClientAssociationMetadata),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      ExecutionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ExecutionConfiguration),
      ),
    }),
  );

export type CreateDataIntegrationAssociationRequest =
  typeof CreateDataIntegrationAssociationRequest.Type;

export const UpdateDataIntegrationAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataIntegrationIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_7,
      ),
      DataIntegrationAssociationIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_7,
      ),
      ExecutionConfiguration: ExecutionConfiguration,
    }),
  );

export type UpdateDataIntegrationAssociationRequest =
  typeof UpdateDataIntegrationAssociationRequest.Type;

export const ApplicationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactHandling: Schema_optionalKey(
      optionalRestJsonMember(ContactHandling),
    ),
  }).annotate({ identifier: "ApplicationConfig" }),
);

export type ApplicationConfig = typeof ApplicationConfig.Type;

export const DataIntegrationAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataIntegrationAssociationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      DataIntegrationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      ClientId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      DestinationURI: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
      LastExecutionStatus: Schema_optionalKey(
        optionalRestJsonMember(LastExecutionStatus),
      ),
      ExecutionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ExecutionConfiguration),
      ),
    }).annotate({ identifier: "DataIntegrationAssociationSummary" }),
  );

export type DataIntegrationAssociationSummary =
  typeof DataIntegrationAssociationSummary.Type;

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    Namespace: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(211),
      schemaPattern_2,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    ApplicationSourceConfig: ApplicationSourceConfig,
    Subscriptions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Subscription).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    Publications: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Publication).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    Permissions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(150)),
      ),
    ),
    IsService: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    InitializationTimeout: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(600000).annotate({
            expected: "a value less than or equal to 600000",
          }),
        ),
      ),
    ),
    ApplicationConfig: Schema_optionalKey(
      optionalRestJsonMember(ApplicationConfig),
    ),
    IframeConfig: Schema_optionalKey(optionalRestJsonMember(IframeConfig)),
    ApplicationType: Schema_optionalKey(
      optionalRestJsonMember(ApplicationType),
    ),
    AuthConfig: Schema_optionalKey(optionalRestJsonMember(AuthConfig)),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const GetApplicationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      Namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(211),
            schemaPattern_2,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      ApplicationSourceConfig: Schema_optionalKey(
        optionalRestJsonMember(ApplicationSourceConfig),
      ),
      Subscriptions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Subscription).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      Publications: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Publication).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_4,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(150)),
        ),
      ),
      IsService: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      InitializationTimeout: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(600000).annotate({
              expected: "a value less than or equal to 600000",
            }),
          ),
        ),
      ),
      ApplicationConfig: Schema_optionalKey(
        optionalRestJsonMember(ApplicationConfig),
      ),
      IframeConfig: Schema_optionalKey(optionalRestJsonMember(IframeConfig)),
      ApplicationType: Schema_optionalKey(
        optionalRestJsonMember(ApplicationType),
      ),
      AuthConfig: Schema_optionalKey(optionalRestJsonMember(AuthConfig)),
    }),
);

export type GetApplicationResponseContent =
  typeof GetApplicationResponseContent.Type;

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    ApplicationSourceConfig: Schema_optionalKey(
      optionalRestJsonMember(ApplicationSourceConfig),
    ),
    Subscriptions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Subscription).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    Publications: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Publication).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    Permissions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(150)),
      ),
    ),
    IsService: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    InitializationTimeout: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(600000).annotate({
            expected: "a value less than or equal to 600000",
          }),
        ),
      ),
    ),
    ApplicationConfig: Schema_optionalKey(
      optionalRestJsonMember(ApplicationConfig),
    ),
    IframeConfig: Schema_optionalKey(optionalRestJsonMember(IframeConfig)),
    ApplicationType: Schema_optionalKey(
      optionalRestJsonMember(ApplicationType),
    ),
    AuthConfig: Schema_optionalKey(optionalRestJsonMember(AuthConfig)),
  }),
);

export type UpdateApplicationRequest = typeof UpdateApplicationRequest.Type;

export const ListDataIntegrationAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataIntegrationAssociations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataIntegrationAssociationSummary).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type ListDataIntegrationAssociationsResponseContent =
  typeof ListDataIntegrationAssociationsResponseContent.Type;

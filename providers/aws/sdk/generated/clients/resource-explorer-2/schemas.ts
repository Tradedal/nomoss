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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z-]+-[a-z]+-[0-9]$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]{1,64}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-]{1,64}$", "u")),
);

export const AssociateDefaultViewInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ViewArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
  }),
);

export type AssociateDefaultViewInput = typeof AssociateDefaultViewInput.Type;

export const AssociateDefaultViewResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ViewArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type AssociateDefaultViewResponseContent =
  typeof AssociateDefaultViewResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const BatchGetViewInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ViewArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
    ),
  }),
);

export type BatchGetViewInput = typeof BatchGetViewInput.Type;

export const UnauthorizedException = AccessDeniedException;

export type UnauthorizedException = typeof UnauthorizedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const CreateResourceExplorerSetupInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegionList: Schema_Array(Schema_String.check(schemaPattern)).check(
        Schema_isMinLength(1),
      ),
      AggregatorRegions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      ViewName: Schema_String.check(schemaPattern_2),
    }),
  );

export type CreateResourceExplorerSetupInput =
  typeof CreateResourceExplorerSetupInput.Type;

export const CreateResourceExplorerSetupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TaskId: Schema_String.check(schemaPattern_3),
    }),
  );

export type CreateResourceExplorerSetupResponseContent =
  typeof CreateResourceExplorerSetupResponseContent.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_String,
      Name: Schema_String,
      Value: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DeleteIndexInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String,
  }),
);

export type DeleteIndexInput = typeof DeleteIndexInput.Type;

export const DeleteResourceExplorerSetupInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RegionList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      DeleteInAllRegions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type DeleteResourceExplorerSetupInput =
  typeof DeleteResourceExplorerSetupInput.Type;

export const DeleteResourceExplorerSetupResponseContent =
  CreateResourceExplorerSetupResponseContent;

export type DeleteResourceExplorerSetupResponseContent =
  typeof DeleteResourceExplorerSetupResponseContent.Type;

export const DeleteViewInput = AssociateDefaultViewInput;

export type DeleteViewInput = typeof DeleteViewInput.Type;

export const DeleteViewResponseContent = AssociateDefaultViewResponseContent;

export type DeleteViewResponseContent = typeof DeleteViewResponseContent.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const GetDefaultViewResponseContent =
  AssociateDefaultViewResponseContent;

export type GetDefaultViewResponseContent =
  typeof GetDefaultViewResponseContent.Type;

export const GetManagedViewInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ManagedViewArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
  }),
);

export type GetManagedViewInput = typeof GetManagedViewInput.Type;

export const GetResourceExplorerSetupInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TaskId: Schema_String.check(schemaPattern_3),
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
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type GetResourceExplorerSetupInput =
  typeof GetResourceExplorerSetupInput.Type;

export const GetServiceViewInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceViewArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
  }),
);

export type GetServiceViewInput = typeof GetServiceViewInput.Type;

export const GetViewInput = AssociateDefaultViewInput;

export type GetViewInput = typeof GetViewInput.Type;

export const ListIndexesForMembersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountIdList: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListIndexesForMembersInput = typeof ListIndexesForMembersInput.Type;

export const ListManagedViewsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    ServicePrincipal: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }),
);

export type ListManagedViewsInput = typeof ListManagedViewsInput.Type;

export const ListManagedViewsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ManagedViews: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
);

export type ListManagedViewsResponseContent =
  typeof ListManagedViewsResponseContent.Type;

export const ListServiceIndexesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Regions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern)).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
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
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListServiceIndexesInput = typeof ListServiceIndexesInput.Type;

export const ListServiceViewsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListServiceViewsInput = typeof ListServiceViewsInput.Type;

export const ListServiceViewsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ServiceViews: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
);

export type ListServiceViewsResponseContent =
  typeof ListServiceViewsResponseContent.Type;

export const ListStreamingAccessForServicesInput = ListServiceViewsInput;

export type ListStreamingAccessForServicesInput =
  typeof ListStreamingAccessForServicesInput.Type;

export const ListSupportedResourceTypesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
);

export type ListSupportedResourceTypesInput =
  typeof ListSupportedResourceTypesInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const ListViewsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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

export type ListViewsInput = typeof ListViewsInput.Type;

export const ListViewsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Views: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListViewsResponseContent = typeof ListViewsResponseContent.Type;

export const SearchInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryString: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1280),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    ViewArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type SearchInput = typeof SearchInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(Schema_String).annotate({ format: "password" }),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    ValidationIssue: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const BatchGetViewError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ViewArn: Schema_String,
    ErrorMessage: Schema_String,
  }).annotate({ identifier: "BatchGetViewError" }),
);

export type BatchGetViewError = typeof BatchGetViewError.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String)
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "TagMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TagMap = typeof TagMap.Type;

export const IndexState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IndexState" }),
);

export type IndexState = typeof IndexState.Type;

export const IncludedProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
  }).annotate({ identifier: "IncludedProperty" }),
);

export type IncludedProperty = typeof IncludedProperty.Type;

export const SearchFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FilterString: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "SearchFilter", format: "password" }),
);

export type SearchFilter = typeof SearchFilter.Type;

export const IndexType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IndexType" }),
);

export type IndexType = typeof IndexType.Type;

export const StreamingAccessDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServicePrincipal: Schema_String,
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "StreamingAccessDetails" }),
);

export type StreamingAccessDetails = typeof StreamingAccessDetails.Type;

export const SupportedResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Service: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CFNResourceTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "SupportedResourceType" }),
);

export type SupportedResourceType = typeof SupportedResourceType.Type;

export const ResourceCount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TotalResources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Complete: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ResourceCount" }),
);

export type ResourceCount = typeof ResourceCount.Type;

export const AWSServiceAccessStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AWSServiceAccessStatus" }),
);

export type AWSServiceAccessStatus = typeof AWSServiceAccessStatus.Type;

export const ResourceProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastReportedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Data: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "ResourceProperty" }),
);

export type ResourceProperty = typeof ResourceProperty.Type;

export const OperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OperationStatus" }),
);

export type OperationStatus = typeof OperationStatus.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const RecorderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecorderType" }),
);

export type RecorderType = typeof RecorderType.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    FieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateIndexInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateIndexInput = typeof CreateIndexInput.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const CreateIndexResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    State: Schema_optionalKey(optionalRestJsonMember(IndexState)),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }),
);

export type CreateIndexResponseContent = typeof CreateIndexResponseContent.Type;

export const DeleteIndexResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    State: Schema_optionalKey(optionalRestJsonMember(IndexState)),
    LastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }),
);

export type DeleteIndexResponseContent = typeof DeleteIndexResponseContent.Type;

export const CreateViewInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    ViewName: Schema_String.check(schemaPattern_4),
    IncludedProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IncludedProperty)),
    ),
    Scope: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Filters: Schema_optionalKey(optionalRestJsonMember(SearchFilter)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateViewInput = typeof CreateViewInput.Type;

export const ListResourcesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: Schema_optionalKey(optionalRestJsonMember(SearchFilter)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    ViewArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListResourcesInput = typeof ListResourcesInput.Type;

export const UpdateViewInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ViewArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    IncludedProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IncludedProperty)),
    ),
    Filters: Schema_optionalKey(optionalRestJsonMember(SearchFilter)),
  }),
);

export type UpdateViewInput = typeof UpdateViewInput.Type;

export const View = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ViewArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ViewName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    Owner: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Scope: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IncludedProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IncludedProperty)),
    ),
    Filters: Schema_optionalKey(optionalRestJsonMember(SearchFilter)),
  }).annotate({ identifier: "View" }),
);

export type View = typeof View.Type;

export const ManagedView = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ManagedViewArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ManagedViewName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TrustedService: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Owner: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Scope: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IncludedProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IncludedProperty)),
    ),
    Filters: Schema_optionalKey(optionalRestJsonMember(SearchFilter)),
    ResourcePolicy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ManagedView" }),
);

export type ManagedView = typeof ManagedView.Type;

export const GetIndexResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_optionalKey(optionalRestJsonMember(IndexType)),
    State: Schema_optionalKey(optionalRestJsonMember(IndexState)),
    ReplicatingFrom: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    ReplicatingTo: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    LastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type GetIndexResponseContent = typeof GetIndexResponseContent.Type;

export const GetServiceIndexResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Type: Schema_optionalKey(optionalRestJsonMember(IndexType)),
    }),
);

export type GetServiceIndexResponseContent =
  typeof GetServiceIndexResponseContent.Type;

export const ListIndexesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(IndexType)),
    Regions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern)).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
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
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListIndexesInput = typeof ListIndexesInput.Type;

export const UpdateIndexTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String,
    Type: IndexType,
  }),
);

export type UpdateIndexTypeInput = typeof UpdateIndexTypeInput.Type;

export const UpdateIndexTypeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Type: Schema_optionalKey(optionalRestJsonMember(IndexType)),
      State: Schema_optionalKey(optionalRestJsonMember(IndexState)),
      LastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type UpdateIndexTypeResponseContent =
  typeof UpdateIndexTypeResponseContent.Type;

export const Index = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Region: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_optionalKey(optionalRestJsonMember(IndexType)),
  }).annotate({ identifier: "Index" }),
);

export type Index = typeof Index.Type;

export const MemberIndex = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Region: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_optionalKey(optionalRestJsonMember(IndexType)),
  }).annotate({ identifier: "MemberIndex" }),
);

export type MemberIndex = typeof MemberIndex.Type;

export const ListStreamingAccessForServicesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StreamingAccessForServices: Schema_Array(StreamingAccessDetails),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListStreamingAccessForServicesResponseContent =
  typeof ListStreamingAccessForServicesResponseContent.Type;

export const ListSupportedResourceTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SupportedResourceType)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSupportedResourceTypesResponseContent =
  typeof ListSupportedResourceTypesResponseContent.Type;

export const OrgConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AWSServiceAccessStatus: AWSServiceAccessStatus,
    ServiceLinkedRole: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "OrgConfiguration" }),
);

export type OrgConfiguration = typeof OrgConfiguration.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    OwningAccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Region: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Service: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CfnResourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastReportedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Properties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceProperty)),
    ),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const ServiceLinkedRecorderInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServicePrincipal: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RecorderName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RecorderType: Schema_optionalKey(optionalRestJsonMember(RecorderType)),
  }).annotate({ identifier: "ServiceLinkedRecorderInfo" }),
);

export type ServiceLinkedRecorderInfo = typeof ServiceLinkedRecorderInfo.Type;

export const BatchGetViewResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Views: Schema_optionalKey(optionalRestJsonMember(Schema_Array(View))),
      Errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BatchGetViewError)),
      ),
    }),
);

export type BatchGetViewResponseContent =
  typeof BatchGetViewResponseContent.Type;

export const CreateViewResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    View: Schema_optionalKey(optionalRestJsonMember(View)),
  }),
);

export type CreateViewResponseContent = typeof CreateViewResponseContent.Type;

export const GetViewResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    View: Schema_optionalKey(optionalRestJsonMember(View)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type GetViewResponseContent = typeof GetViewResponseContent.Type;

export const UpdateViewResponseContent = CreateViewResponseContent;

export type UpdateViewResponseContent = typeof UpdateViewResponseContent.Type;

export const ViewStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(optionalRestJsonMember(OperationStatus)),
    View: Schema_optionalKey(optionalRestJsonMember(View)),
    ErrorDetails: Schema_optionalKey(optionalRestJsonMember(ErrorDetails)),
  }).annotate({ identifier: "ViewStatus" }),
);

export type ViewStatus = typeof ViewStatus.Type;

export const GetManagedViewResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ManagedView: Schema_optionalKey(optionalRestJsonMember(ManagedView)),
    }),
);

export type GetManagedViewResponseContent =
  typeof GetManagedViewResponseContent.Type;

export const ListIndexesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Indexes: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Index))),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListIndexesResponseContent = typeof ListIndexesResponseContent.Type;

export const ListServiceIndexesResponseContent = ListIndexesResponseContent;

export type ListServiceIndexesResponseContent =
  typeof ListServiceIndexesResponseContent.Type;

export const IndexStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(optionalRestJsonMember(OperationStatus)),
    Index: Schema_optionalKey(optionalRestJsonMember(Index)),
    ErrorDetails: Schema_optionalKey(optionalRestJsonMember(ErrorDetails)),
  }).annotate({ identifier: "IndexStatus" }),
);

export type IndexStatus = typeof IndexStatus.Type;

export const ListIndexesForMembersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Indexes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MemberIndex)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIndexesForMembersResponseContent =
  typeof ListIndexesForMembersResponseContent.Type;

export const GetAccountLevelServiceConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrgConfiguration: Schema_optionalKey(
        optionalRestJsonMember(OrgConfiguration),
      ),
    }),
  );

export type GetAccountLevelServiceConfigurationResponseContent =
  typeof GetAccountLevelServiceConfigurationResponseContent.Type;

export const ListResourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Resources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Resource)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      ViewArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
          ),
        ),
      ),
    }),
);

export type ListResourcesResponseContent =
  typeof ListResourcesResponseContent.Type;

export const SearchResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Resources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Resource)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    ViewArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
        ),
      ),
    ),
    Count: Schema_optionalKey(optionalRestJsonMember(ResourceCount)),
  }),
);

export type SearchResponseContent = typeof SearchResponseContent.Type;

export const ServiceView = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceViewArn: Schema_String,
    ServiceViewName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    Filters: Schema_optionalKey(optionalRestJsonMember(SearchFilter)),
    IncludedProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IncludedProperty)),
    ),
    StreamingAccessForService: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ScopeType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ServiceLinkedRecorder: Schema_optionalKey(
      optionalRestJsonMember(ServiceLinkedRecorderInfo),
    ),
  }).annotate({ identifier: "ServiceView" }),
);

export type ServiceView = typeof ServiceView.Type;

export const RegionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Region: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Index: Schema_optionalKey(optionalRestJsonMember(IndexStatus)),
    View: Schema_optionalKey(optionalRestJsonMember(ViewStatus)),
  }).annotate({ identifier: "RegionStatus" }),
);

export type RegionStatus = typeof RegionStatus.Type;

export const GetServiceViewResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      View: ServiceView,
    }),
);

export type GetServiceViewResponseContent =
  typeof GetServiceViewResponseContent.Type;

export const GetResourceExplorerSetupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Regions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RegionStatus)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type GetResourceExplorerSetupResponseContent =
  typeof GetResourceExplorerSetupResponseContent.Type;

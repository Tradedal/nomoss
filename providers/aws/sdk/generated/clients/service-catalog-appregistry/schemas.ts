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
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Never as Schema_Never,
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
      "^([-.\\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:\\/applications\\/[-.\\w]+)$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([-.\\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:\\/attribute-groups\\/[-.\\w]+)$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:\\/applications\\/[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:\\/attribute-groups\\/[-.\\w]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]{2}(-gov)?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-.\\w]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9+/=]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?!-)([a-z0-9-]+\\.)+(aws\\.internal|amazonaws\\.com(\\.cn)?)$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^AWS::[a-zA-Z0-9]+::\\w+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!\\s+$)[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u"),
  ),
);

export const AssociateAttributeGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      application: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      attributeGroup: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
    }),
);

export type AssociateAttributeGroupRequest =
  typeof AssociateAttributeGroupRequest.Type;

export const AssociateAttributeGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      attributeGroupArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
    }),
  );

export type AssociateAttributeGroupResponseContent =
  typeof AssociateAttributeGroupResponseContent.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = ConflictException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = ConflictException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = ConflictException;

export type ValidationException = typeof ValidationException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const DeleteApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    application: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
  }),
);

export type DeleteApplicationRequest = typeof DeleteApplicationRequest.Type;

export const DeleteAttributeGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      attributeGroup: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
    }),
);

export type DeleteAttributeGroupRequest =
  typeof DeleteAttributeGroupRequest.Type;

export const DisassociateAttributeGroupRequest = AssociateAttributeGroupRequest;

export type DisassociateAttributeGroupRequest =
  typeof DisassociateAttributeGroupRequest.Type;

export const DisassociateAttributeGroupResponseContent =
  AssociateAttributeGroupResponseContent;

export type DisassociateAttributeGroupResponseContent =
  typeof DisassociateAttributeGroupResponseContent.Type;

export const DisassociateResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      resourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1600),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type DisassociateResourceResponseContent =
  typeof DisassociateResourceResponseContent.Type;

export const GetApplicationRequest = DeleteApplicationRequest;

export type GetApplicationRequest = typeof GetApplicationRequest.Type;

export const GetAttributeGroupRequest = DeleteAttributeGroupRequest;

export type GetAttributeGroupRequest = typeof GetAttributeGroupRequest.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2024),
          schemaPattern_11,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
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
  }),
);

export type ListApplicationsRequest = typeof ListApplicationsRequest.Type;

export const ListAssociatedAttributeGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      application: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2024),
            schemaPattern_11,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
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
    }),
  );

export type ListAssociatedAttributeGroupsRequest =
  typeof ListAssociatedAttributeGroupsRequest.Type;

export const ListAssociatedAttributeGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      attributeGroups: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
              schemaPattern_7,
            ),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2024),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListAssociatedAttributeGroupsResponseContent =
  typeof ListAssociatedAttributeGroupsResponseContent.Type;

export const ListAssociatedResourcesRequest =
  ListAssociatedAttributeGroupsRequest;

export type ListAssociatedResourcesRequest =
  typeof ListAssociatedResourcesRequest.Type;

export const ListAttributeGroupsRequest = ListApplicationsRequest;

export type ListAttributeGroupsRequest = typeof ListAttributeGroupsRequest.Type;

export const ListAttributeGroupsForApplicationRequest =
  ListAssociatedAttributeGroupsRequest;

export type ListAttributeGroupsForApplicationRequest =
  typeof ListAttributeGroupsForApplicationRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_6,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_6,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_13,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    application: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }),
);

export type UpdateApplicationRequest = typeof UpdateApplicationRequest.Type;

export const UpdateAttributeGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      attributeGroup: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      attributes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8000),
            schemaPattern_9,
          ),
        ),
      ),
    }),
);

export type UpdateAttributeGroupRequest =
  typeof UpdateAttributeGroupRequest.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const AssociationOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssociationOption" }),
);

export type AssociationOption = typeof AssociationOption.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_14,
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_13,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const ApplicationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(26),
          Schema_isMaxCodePoints(26),
          schemaPattern_10,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdateTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ApplicationSummary" }),
);

export type ApplicationSummary = typeof ApplicationSummary.Type;

export const AttributeGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdateTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
  }).annotate({ identifier: "AttributeGroupSummary" }),
);

export type AttributeGroupSummary = typeof AttributeGroupSummary.Type;

export const ApplicationTagDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_14,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_13,
      ),
    ).annotate({
      identifier: "ApplicationTagDefinition",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ApplicationTagDefinition = typeof ApplicationTagDefinition.Type;

export const ResourceItemStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceItemStatus" }),
);

export type ResourceItemStatus = typeof ResourceItemStatus.Type;

export const AttributeGroupDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    createdBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
  }).annotate({ identifier: "AttributeGroupDetails" }),
);

export type AttributeGroupDetails = typeof AttributeGroupDetails.Type;

export const SyncAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SyncAction" }),
);

export type SyncAction = typeof SyncAction.Type;

export const ApplicationTagStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationTagStatus" }),
);

export type ApplicationTagStatus = typeof ApplicationTagStatus.Type;

export const ResourcesListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_6,
        ),
      ),
    ),
    errorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
  }).annotate({ identifier: "ResourcesListItem" }),
);

export type ResourcesListItem = typeof ResourcesListItem.Type;

export const TagQueryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tagKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_16,
        ),
      ),
    ),
  }).annotate({ identifier: "TagQueryConfiguration" }),
);

export type TagQueryConfiguration = typeof TagQueryConfiguration.Type;

export const ResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tagValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_14,
        ),
      ),
    ),
  }).annotate({ identifier: "ResourceDetails" }),
);

export type ResourceDetails = typeof ResourceDetails.Type;

export const ResourceGroupState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceGroupState" }),
);

export type ResourceGroupState = typeof ResourceGroupState.Type;

export const DisassociateResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      application: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      resourceType: ResourceType,
      resource: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_5,
      ),
    }),
);

export type DisassociateResourceRequest =
  typeof DisassociateResourceRequest.Type;

export const SyncResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceType: ResourceType,
    resource: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_5,
    ),
  }),
);

export type SyncResourceRequest = typeof SyncResourceRequest.Type;

export const AssociateResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    application: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    resourceType: ResourceType,
    resource: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_5,
    ),
    options: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssociationOption)),
    ),
  }),
);

export type AssociateResourceRequest = typeof AssociateResourceRequest.Type;

export const AssociateResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      resourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1600),
            schemaPattern_6,
          ),
        ),
      ),
      options: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssociationOption)),
      ),
    }),
  );

export type AssociateResourceResponseContent =
  typeof AssociateResourceResponseContent.Type;

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_7,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_8,
    ),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const CreateAttributeGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_7,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      attributes: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(8000),
        schemaPattern_9,
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_8,
      ),
    }),
);

export type CreateAttributeGroupRequest =
  typeof CreateAttributeGroupRequest.Type;

export const GetAttributeGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      attributes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8000),
            schemaPattern_9,
          ),
        ),
      ),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastUpdateTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
      createdBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_12,
          ),
        ),
      ),
    }),
  );

export type GetAttributeGroupResponseContent =
  typeof GetAttributeGroupResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_6,
    ),
    tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const AttributeGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdateTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "AttributeGroup" }),
);

export type AttributeGroup = typeof AttributeGroup.Type;

export const DeleteApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      application: Schema_optionalKey(
        optionalRestJsonMember(ApplicationSummary),
      ),
    }),
  );

export type DeleteApplicationResponseContent =
  typeof DeleteApplicationResponseContent.Type;

export const ListApplicationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applications: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ApplicationSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2024),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListApplicationsResponseContent =
  typeof ListApplicationsResponseContent.Type;

export const DeleteAttributeGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      attributeGroup: Schema_optionalKey(
        optionalRestJsonMember(AttributeGroupSummary),
      ),
    }),
  );

export type DeleteAttributeGroupResponseContent =
  typeof DeleteAttributeGroupResponseContent.Type;

export const ListAttributeGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      attributeGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AttributeGroupSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2024),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListAttributeGroupsResponseContent =
  typeof ListAttributeGroupsResponseContent.Type;

export const Application = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(26),
          Schema_isMaxCodePoints(26),
          schemaPattern_10,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdateTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    applicationTag: Schema_optionalKey(
      optionalRestJsonMember(ApplicationTagDefinition),
    ),
  }).annotate({ identifier: "Application" }),
);

export type Application = typeof Application.Type;

export const GetAssociatedResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      application: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      resourceType: ResourceType,
      resource: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_5,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2024),
            schemaPattern_11,
          ),
        ),
      ),
      resourceTagStatus: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourceItemStatus).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(4),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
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
    }),
);

export type GetAssociatedResourceRequest =
  typeof GetAssociatedResourceRequest.Type;

export const ListAttributeGroupsForApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      attributeGroupsDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AttributeGroupDetails)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2024),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListAttributeGroupsForApplicationResponseContent =
  typeof ListAttributeGroupsForApplicationResponseContent.Type;

export const SyncResourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      resourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1600),
            schemaPattern_6,
          ),
        ),
      ),
      actionTaken: Schema_optionalKey(optionalRestJsonMember(SyncAction)),
    }),
);

export type SyncResourceResponseContent =
  typeof SyncResourceResponseContent.Type;

export const ApplicationTagResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationTagStatus: Schema_optionalKey(
      optionalRestJsonMember(ApplicationTagStatus),
    ),
    errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ResourcesListItem)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2024),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "ApplicationTagResult" }),
);

export type ApplicationTagResult = typeof ApplicationTagResult.Type;

export const AppRegistryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tagQueryConfiguration: Schema_optionalKey(
      optionalRestJsonMember(TagQueryConfiguration),
    ),
  }).annotate({ identifier: "AppRegistryConfiguration" }),
);

export type AppRegistryConfiguration = typeof AppRegistryConfiguration.Type;

export const ResourceInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_6,
        ),
      ),
    ),
    resourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    resourceDetails: Schema_optionalKey(
      optionalRestJsonMember(ResourceDetails),
    ),
    options: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssociationOption)),
    ),
  }).annotate({ identifier: "ResourceInfo" }),
);

export type ResourceInfo = typeof ResourceInfo.Type;

export const ResourceGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: Schema_optionalKey(optionalRestJsonMember(ResourceGroupState)),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_6,
        ),
      ),
    ),
    errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ResourceGroup" }),
);

export type ResourceGroup = typeof ResourceGroup.Type;

export const CreateAttributeGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      attributeGroup: Schema_optionalKey(
        optionalRestJsonMember(AttributeGroup),
      ),
    }),
  );

export type CreateAttributeGroupResponseContent =
  typeof CreateAttributeGroupResponseContent.Type;

export const UpdateAttributeGroupResponseContent =
  CreateAttributeGroupResponseContent;

export type UpdateAttributeGroupResponseContent =
  typeof UpdateAttributeGroupResponseContent.Type;

export const CreateApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      application: Schema_optionalKey(optionalRestJsonMember(Application)),
    }),
  );

export type CreateApplicationResponseContent =
  typeof CreateApplicationResponseContent.Type;

export const UpdateApplicationResponseContent =
  CreateApplicationResponseContent;

export type UpdateApplicationResponseContent =
  typeof UpdateApplicationResponseContent.Type;

export const GetConfigurationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      configuration: Schema_optionalKey(
        optionalRestJsonMember(AppRegistryConfiguration),
      ),
    }),
);

export type GetConfigurationResponseContent =
  typeof GetConfigurationResponseContent.Type;

export const PutConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: AppRegistryConfiguration,
  }),
);

export type PutConfigurationRequest = typeof PutConfigurationRequest.Type;

export const ListAssociatedResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceInfo)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2024),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListAssociatedResourcesResponseContent =
  typeof ListAssociatedResourcesResponseContent.Type;

export const Integrations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceGroup: Schema_optionalKey(optionalRestJsonMember(ResourceGroup)),
    applicationTagResourceGroup: Schema_optionalKey(
      optionalRestJsonMember(ResourceGroup),
    ),
  }).annotate({ identifier: "Integrations" }),
);

export type Integrations = typeof Integrations.Type;

export const ResourceIntegrations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceGroup: Schema_optionalKey(optionalRestJsonMember(ResourceGroup)),
  }).annotate({ identifier: "ResourceIntegrations" }),
);

export type ResourceIntegrations = typeof ResourceIntegrations.Type;

export const GetApplicationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(26),
            Schema_isMaxCodePoints(26),
            schemaPattern_10,
          ),
        ),
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastUpdateTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      associatedResourceCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
      integrations: Schema_optionalKey(optionalRestJsonMember(Integrations)),
      applicationTag: Schema_optionalKey(
        optionalRestJsonMember(ApplicationTagDefinition),
      ),
    }),
);

export type GetApplicationResponseContent =
  typeof GetApplicationResponseContent.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_6,
        ),
      ),
    ),
    associationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    integrations: Schema_optionalKey(
      optionalRestJsonMember(ResourceIntegrations),
    ),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const GetAssociatedResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resource: Schema_optionalKey(optionalRestJsonMember(Resource)),
      options: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssociationOption)),
      ),
      applicationTagResult: Schema_optionalKey(
        optionalRestJsonMember(ApplicationTagResult),
      ),
    }),
  );

export type GetAssociatedResourceResponseContent =
  typeof GetAssociatedResourceResponseContent.Type;

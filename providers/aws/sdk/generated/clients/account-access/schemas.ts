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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:account-access:[a-z0-9]+(-[a-z0-9]+)*:[0-9]{12}:application\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:iam::[0-9]{12}:role\\/([a-zA-Z0-9+=,.@_-]+\\/)*[a-zA-Z0-9+=,.@_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:sso::[0-9]{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      "u",
    ),
  ),
);

export const CreateApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationArn: Schema_String.check(
        Schema_isMinCodePoints(49),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
  );

export type CreateApplicationResponseContent =
  typeof CreateApplicationResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const AlreadyCreatedException = AccessDeniedException;

export type AlreadyCreatedException = typeof AlreadyCreatedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const CreateEntitlementResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entitlementId: Schema_String,
    }),
  );

export type CreateEntitlementResponseContent =
  typeof CreateEntitlementResponseContent.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DeleteApplicationRequest = CreateApplicationResponseContent;

export type DeleteApplicationRequest = typeof DeleteApplicationRequest.Type;

export const DeleteEntitlementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationArn: Schema_String.check(
      Schema_isMinCodePoints(49),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    entitlementId: Schema_String,
  }),
);

export type DeleteEntitlementRequest = typeof DeleteEntitlementRequest.Type;

export const GetApplicationRequest = CreateApplicationResponseContent;

export type GetApplicationRequest = typeof GetApplicationRequest.Type;

export const GetEntitlementRequest = DeleteEntitlementRequest;

export type GetEntitlementRequest = typeof GetEntitlementRequest.Type;

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListApplicationsRequest = typeof ListApplicationsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(49),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(49),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    tagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TagsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagsMap = typeof TagsMap.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const ApplicationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationArn: Schema_String.check(
      Schema_isMinCodePoints(49),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    tenantId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ApplicationSummary" }),
);

export type ApplicationSummary = typeof ApplicationSummary.Type;

export const IdentityCenter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceArn: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(1224),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "IdentityCenter" }),
);

export type IdentityCenter = typeof IdentityCenter.Type;

export const IdentityCenterDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceArn: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(1224),
      schemaPattern_2,
    ),
    applicationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(1224),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "IdentityCenterDetails" }),
);

export type IdentityCenterDetails = typeof IdentityCenterDetails.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const IdentityCenterPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        userId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(47),
          schemaPattern_6,
        ),
      }).annotate({ title: "userId" }),
      Schema_Struct({
        groupId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(47),
          schemaPattern_6,
        ),
      }).annotate({ title: "groupId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IdentityCenterPrincipal" }),
);

export type IdentityCenterPrincipal = typeof IdentityCenterPrincipal.Type;

export const IdentityCenterPrincipalFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          userId: Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(47),
            schemaPattern_6,
          ),
        }).annotate({ title: "userId" }),
        Schema_Struct({
          groupId: Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(47),
            schemaPattern_6,
          ),
        }).annotate({ title: "groupId" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "IdentityCenterPrincipalFilter" }),
);

export type IdentityCenterPrincipalFilter =
  typeof IdentityCenterPrincipalFilter.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(49),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    tags: TagsMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListApplicationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applications: Schema_Array(ApplicationSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListApplicationsResponseContent =
  typeof ListApplicationsResponseContent.Type;

export const IdentitySource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        identityCenter: IdentityCenter,
      }).annotate({ title: "identityCenter" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IdentitySource" }),
);

export type IdentitySource = typeof IdentitySource.Type;

export const IdentitySourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        identityCenter: IdentityCenterDetails,
      }).annotate({ title: "identityCenter" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IdentitySourceDetails" }),
);

export type IdentitySourceDetails = typeof IdentitySourceDetails.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: ErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const Principal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        identityCenter: IdentityCenterPrincipal,
      }).annotate({ title: "identityCenter" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Principal" }),
);

export type Principal = typeof Principal.Type;

export const PrincipalFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        identityCenter: IdentityCenterPrincipalFilter,
      }).annotate({ title: "identityCenter" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PrincipalFilter" }),
);

export type PrincipalFilter = typeof PrincipalFilter.Type;

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identitySource: IdentitySource,
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const GetApplicationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      identitySource: IdentitySourceDetails,
      status: Status,
      tenantId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      error: Schema_optionalKey(optionalRestJsonMember(ErrorDetails)),
    }),
);

export type GetApplicationResponseContent =
  typeof GetApplicationResponseContent.Type;

export const PrincipalRoleEntitlement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    principal: Principal,
    roleArn: Schema_String.check(schemaPattern_3),
  }).annotate({ identifier: "PrincipalRoleEntitlement" }),
);

export type PrincipalRoleEntitlement = typeof PrincipalRoleEntitlement.Type;

export const PrincipalRoleEntitlementDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      principal: Principal,
      roleArn: Schema_String.check(schemaPattern_3),
      account: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_5,
      ),
      accountName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "PrincipalRoleEntitlementDetails" }),
);

export type PrincipalRoleEntitlementDetails =
  typeof PrincipalRoleEntitlementDetails.Type;

export const PrincipalRoleEntitlementSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      principal: Principal,
      roleArn: Schema_String.check(schemaPattern_3),
      account: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_5,
      ),
      accountName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "PrincipalRoleEntitlementSummary" }),
);

export type PrincipalRoleEntitlementSummary =
  typeof PrincipalRoleEntitlementSummary.Type;

export const PrincipalRoleEntitlementFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      principal: Schema_optionalKey(optionalRestJsonMember(PrincipalFilter)),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      account: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_5,
          ),
        ),
      ),
    }).annotate({ identifier: "PrincipalRoleEntitlementFilter" }),
);

export type PrincipalRoleEntitlementFilter =
  typeof PrincipalRoleEntitlementFilter.Type;

export const Entitlement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        principalRole: PrincipalRoleEntitlement,
      }).annotate({ title: "principalRole" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Entitlement" }),
);

export type Entitlement = typeof Entitlement.Type;

export const EntitlementDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        principalRole: PrincipalRoleEntitlementDetails,
      }).annotate({ title: "principalRole" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EntitlementDetails" }),
);

export type EntitlementDetails = typeof EntitlementDetails.Type;

export const EntitlementSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        principalRole: PrincipalRoleEntitlementSummary,
      }).annotate({ title: "principalRole" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EntitlementSummary" }),
);

export type EntitlementSummary = typeof EntitlementSummary.Type;

export const EntitlementFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    principalRole: Schema_optionalKey(
      optionalRestJsonMember(PrincipalRoleEntitlementFilter),
    ),
  }).annotate({ identifier: "EntitlementFilter" }),
);

export type EntitlementFilter = typeof EntitlementFilter.Type;

export const CreateEntitlementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationArn: Schema_String.check(
      Schema_isMinCodePoints(49),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    entitlement: Entitlement,
  }),
);

export type CreateEntitlementRequest = typeof CreateEntitlementRequest.Type;

export const GetEntitlementResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationArn: Schema_String.check(
        Schema_isMinCodePoints(49),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      entitlementId: Schema_String,
      entitlement: EntitlementDetails,
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type GetEntitlementResponseContent =
  typeof GetEntitlementResponseContent.Type;

export const EntitlementsListMember = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entitlementId: Schema_String,
    entitlement: EntitlementSummary,
    createdAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "EntitlementsListMember" }),
);

export type EntitlementsListMember = typeof EntitlementsListMember.Type;

export const ListEntitlementsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationArn: Schema_String.check(
      Schema_isMinCodePoints(49),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    filter: EntitlementFilter,
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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

export type ListEntitlementsRequest = typeof ListEntitlementsRequest.Type;

export const ListEntitlementsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      entitlements: Schema_Array(EntitlementsListMember),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListEntitlementsResponseContent =
  typeof ListEntitlementsResponseContent.Type;

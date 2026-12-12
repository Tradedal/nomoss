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
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{1,256}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/-]{1,512}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:[a-z0-9-]+:[a-z0-9-]*:[0-9]{12}:.+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z][a-z0-9-]*:[A-Za-z0-9_.-]+$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9/+=%_-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9/:_-]{1,512}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/_.-]+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceId: Schema_String,
      resourceType: Schema_String,
      serviceCode: Schema_String,
      quotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = InternalServerException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const DeleteSupportPermitInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    supportPermitIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_4,
    ),
  }),
);

export type DeleteSupportPermitInput = typeof DeleteSupportPermitInput.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const GetActionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(255),
      schemaPattern_5,
    ),
  }),
);

export type GetActionInput = typeof GetActionInput.Type;

export const GetActionResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(255),
      schemaPattern_5,
    ),
    service: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_6,
    ),
    description: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10240),
    ),
  }),
);

export type GetActionResponseContent = typeof GetActionResponseContent.Type;

export const GetSupportPermitInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    supportPermitIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
  }),
);

export type GetSupportPermitInput = typeof GetSupportPermitInput.Type;

export const ListActionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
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
    service: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_6,
    ),
  }),
);

export type ListActionsInput = typeof ListActionsInput.Type;

export const ListSupportPermitRequestsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_7,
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
      supportCaseDisplayId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListSupportPermitRequestsInput =
  typeof ListSupportPermitRequestsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_4,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const RejectSupportPermitRequestInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      requestArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
    }),
);

export type RejectSupportPermitRequestInput =
  typeof RejectSupportPermitRequestInput.Type;

export const RejectSupportPermitRequestResponseContent =
  RejectSupportPermitRequestInput;

export type RejectSupportPermitRequestResponseContent =
  typeof RejectSupportPermitRequestResponseContent.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_4,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const SigningKeyInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        kmsKey: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
      }).annotate({ title: "kmsKey" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SigningKeyInfo" }),
);

export type SigningKeyInfo = typeof SigningKeyInfo.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const SupportPermitStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SupportPermitStatus" }),
);

export type SupportPermitStatus = typeof SupportPermitStatus.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const ActionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(255),
      schemaPattern_5,
    ),
    service: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_6,
    ),
    description: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10240),
    ),
  }).annotate({ identifier: "ActionSummary" }),
);

export type ActionSummary = typeof ActionSummary.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        allowAfter: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "allowAfter" }),
      Schema_Struct({
        allowBefore: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "allowBefore" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Condition" }),
);

export type Condition = typeof Condition.Type;

export const SupportPermitRequestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SupportPermitRequestStatus" }),
);

export type SupportPermitRequestStatus = typeof SupportPermitRequestStatus.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Unit" }),
);

export type Unit = typeof Unit.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_4,
    ),
    tags: Tags,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ListSupportPermitsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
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
    supportPermitStatuses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SupportPermitStatus).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }),
);

export type ListSupportPermitsInput = typeof ListSupportPermitsInput.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ListActionsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionSummaries: Schema_Array(ActionSummary).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type ListActionsResponseContent = typeof ListActionsResponseContent.Type;

export const ActionSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        allActions: Unit,
      }).annotate({ title: "allActions" }),
      Schema_Struct({
        actions: Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      }).annotate({ title: "actions" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ActionSet" }),
);

export type ActionSet = typeof ActionSet.Type;

export const ResourceSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        allResourcesInRegion: Unit,
      }).annotate({ title: "allResourcesInRegion" }),
      Schema_Struct({
        resources: Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_9,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      }).annotate({ title: "resources" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResourceSet" }),
);

export type ResourceSet = typeof ResourceSet.Type;

export const Permit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actions: ActionSet,
    resources: ResourceSet,
    conditions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Condition).check(Schema_isMaxLength(2)),
      ),
    ),
  }).annotate({ identifier: "Permit" }),
);

export type Permit = typeof Permit.Type;

export const CreateSupportPermitInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    permit: Permit,
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    signingKeyInfo: SigningKeyInfo,
    supportCaseDisplayId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateSupportPermitInput = typeof CreateSupportPermitInput.Type;

export const CreateSupportPermitResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      permit: Permit,
      status: SupportPermitStatus,
      signingKeyInfo: SigningKeyInfo,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      supportCaseDisplayId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_2,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateSupportPermitResponseContent =
  typeof CreateSupportPermitResponseContent.Type;

export const DeleteSupportPermitResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      permit: Permit,
      status: SupportPermitStatus,
      signingKeyInfo: SigningKeyInfo,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      supportCaseDisplayId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type DeleteSupportPermitResponseContent =
  typeof DeleteSupportPermitResponseContent.Type;

export const GetSupportPermitResponseContent =
  CreateSupportPermitResponseContent;

export type GetSupportPermitResponseContent =
  typeof GetSupportPermitResponseContent.Type;

export const SupportPermitRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    requestArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
    permit: Permit,
    supportCaseDisplayId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
    status: SupportPermitRequestStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "SupportPermitRequest" }),
);

export type SupportPermitRequest = typeof SupportPermitRequest.Type;

export const SupportPermitSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_4,
    ),
    permit: Permit,
    status: SupportPermitStatus,
    signingKeyInfo: SigningKeyInfo,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    supportCaseDisplayId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "SupportPermitSummary" }),
);

export type SupportPermitSummary = typeof SupportPermitSummary.Type;

export const ListSupportPermitRequestsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      supportPermitRequests: Schema_Array(SupportPermitRequest).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListSupportPermitRequestsResponseContent =
  typeof ListSupportPermitRequestsResponseContent.Type;

export const ListSupportPermitsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      supportPermits: Schema_Array(SupportPermitSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListSupportPermitsResponseContent =
  typeof ListSupportPermitsResponseContent.Type;

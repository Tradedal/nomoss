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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ a-zA-Z0-9]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-a-zA-Z0-9]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[-a-zA-Z0-9_.+]+[-a-zA-Z0-9_.+ ]*$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-a-zA-Z0-9_.+, ]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-a-zA-Z0-9_.+]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*\\S.*", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:migrationhub-orchestrator:[a-z0-9-]+:[0-9]+:(template|workflow)\\/[.]*$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_ ()]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[0-9a-z]+[0-9a-z\\.\\-]*[0-9a-z]+$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const CreateWorkflowStepResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      stepGroupId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      workflowId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateWorkflowStepResponseContent =
  typeof CreateWorkflowStepResponseContent.Type;

export const CreateWorkflowStepGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workflowId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_7,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_5,
          ),
        ),
      ),
      next: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
      previous: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
    }),
);

export type CreateWorkflowStepGroupRequest =
  typeof CreateWorkflowStepGroupRequest.Type;

export const DeleteTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
  }),
);

export type DeleteTemplateRequest = typeof DeleteTemplateRequest.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DeleteMigrationWorkflowRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_7,
      ),
    }),
);

export type DeleteMigrationWorkflowRequest =
  typeof DeleteMigrationWorkflowRequest.Type;

export const DeleteWorkflowStepRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_7,
    ),
    stepGroupId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_7,
    ),
    workflowId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_7,
    ),
  }),
);

export type DeleteWorkflowStepRequest = typeof DeleteWorkflowStepRequest.Type;

export const DeleteWorkflowStepGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workflowId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_7,
      ),
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_7,
      ),
    }),
);

export type DeleteWorkflowStepGroupRequest =
  typeof DeleteWorkflowStepGroupRequest.Type;

export const GetMigrationWorkflowTemplateRequest = DeleteTemplateRequest;

export type GetMigrationWorkflowTemplateRequest =
  typeof GetMigrationWorkflowTemplateRequest.Type;

export const GetTemplateStepRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_7,
    ),
    templateId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    stepGroupId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_7,
    ),
  }),
);

export type GetTemplateStepRequest = typeof GetTemplateStepRequest.Type;

export const GetTemplateStepGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      templateId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_7,
      ),
    }),
);

export type GetTemplateStepGroupRequest =
  typeof GetTemplateStepGroupRequest.Type;

export const GetMigrationWorkflowRequest = DeleteMigrationWorkflowRequest;

export type GetMigrationWorkflowRequest =
  typeof GetMigrationWorkflowRequest.Type;

export const GetWorkflowStepRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_7,
    ),
    stepGroupId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_7,
    ),
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_7,
    ),
  }),
);

export type GetWorkflowStepRequest = typeof GetWorkflowStepRequest.Type;

export const GetWorkflowStepGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_7,
      ),
      workflowId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_7,
      ),
    }),
);

export type GetWorkflowStepGroupRequest =
  typeof GetWorkflowStepGroupRequest.Type;

export const ListPluginsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type ListPluginsRequest = typeof ListPluginsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_9),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTemplateStepGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      templateId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
    }),
);

export type ListTemplateStepGroupsRequest =
  typeof ListTemplateStepGroupsRequest.Type;

export const ListTemplateStepsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    templateId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    stepGroupId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_7,
    ),
  }),
);

export type ListTemplateStepsRequest = typeof ListTemplateStepsRequest.Type;

export const ListMigrationWorkflowTemplatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type ListMigrationWorkflowTemplatesRequest =
  typeof ListMigrationWorkflowTemplatesRequest.Type;

export const ListWorkflowStepGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      workflowId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_7,
      ),
    }),
);

export type ListWorkflowStepGroupsRequest =
  typeof ListWorkflowStepGroupsRequest.Type;

export const ListWorkflowStepsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    workflowId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_7,
    ),
    stepGroupId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_7,
    ),
  }),
);

export type ListWorkflowStepsRequest = typeof ListWorkflowStepsRequest.Type;

export const RetryWorkflowStepRequest = GetWorkflowStepRequest;

export type RetryWorkflowStepRequest = typeof RetryWorkflowStepRequest.Type;

export const StartMigrationWorkflowRequest = DeleteMigrationWorkflowRequest;

export type StartMigrationWorkflowRequest =
  typeof StartMigrationWorkflowRequest.Type;

export const StopMigrationWorkflowRequest = DeleteMigrationWorkflowRequest;

export type StopMigrationWorkflowRequest =
  typeof StopMigrationWorkflowRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_9),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_10,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    templateName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    templateDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(250),
          schemaPattern_2,
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type UpdateTemplateRequest = typeof UpdateTemplateRequest.Type;

export const UpdateWorkflowStepResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_7,
          ),
        ),
      ),
      stepGroupId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      workflowId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateWorkflowStepResponseContent =
  typeof UpdateWorkflowStepResponseContent.Type;

export const UpdateWorkflowStepGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workflowId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_7,
      ),
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_7,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_5,
          ),
        ),
      ),
      next: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
      previous: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
    }),
);

export type UpdateWorkflowStepGroupRequest =
  typeof UpdateWorkflowStepGroupRequest.Type;

export const TemplateSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        workflowId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_7,
        ),
      }).annotate({ title: "workflowId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TemplateSource" }),
);

export type TemplateSource = typeof TemplateSource.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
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

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(100)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_11,
      ),
    ).annotate({
      identifier: "StringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = typeof StringMap.Type;

export const MigrationWorkflowStatusEnum = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MigrationWorkflowStatusEnum" }),
);

export type MigrationWorkflowStatusEnum =
  typeof MigrationWorkflowStatusEnum.Type;

export const StepActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StepActionType" }),
);

export type StepActionType = typeof StepActionType.Type;

export const Tool = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Tool" }),
);

export type Tool = typeof Tool.Type;

export const TemplateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TemplateStatus" }),
);

export type TemplateStatus = typeof TemplateStatus.Type;

export const StepGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StepGroupStatus" }),
);

export type StepGroupStatus = typeof StepGroupStatus.Type;

export const Owner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Owner" }),
);

export type Owner = typeof Owner.Type;

export const StepStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StepStatus" }),
);

export type StepStatus = typeof StepStatus.Type;

export const TemplateStepGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    previous: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    ),
    next: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "TemplateStepGroupSummary" }),
);

export type TemplateStepGroupSummary = typeof TemplateStepGroupSummary.Type;

export const TemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TemplateSummary" }),
);

export type TemplateSummary = typeof TemplateSummary.Type;

export const PlatformScriptKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    linux: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    windows: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "PlatformScriptKey" }),
);

export type PlatformScriptKey = typeof PlatformScriptKey.Type;

export const PlatformCommand = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    linux: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    windows: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PlatformCommand" }),
);

export type PlatformCommand = typeof PlatformCommand.Type;

export const RunEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RunEnvironment" }),
);

export type RunEnvironment = typeof RunEnvironment.Type;

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetType" }),
);

export type TargetType = typeof TargetType.Type;

export const DataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataType" }),
);

export type DataType = typeof DataType.Type;

export const WorkflowStepOutputUnion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        integerValue: Schema_Number.check(Schema_isFinite()),
      }).annotate({ title: "integerValue" }),
      Schema_Struct({
        stringValue: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      }).annotate({ title: "stringValue" }),
      Schema_Struct({
        listOfStringValue: Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      }).annotate({ title: "listOfStringValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "WorkflowStepOutputUnion" }),
);

export type WorkflowStepOutputUnion = typeof WorkflowStepOutputUnion.Type;

export const PluginHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PluginHealth" }),
);

export type PluginHealth = typeof PluginHealth.Type;

export const CreateTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    templateDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(250),
          schemaPattern_2,
        ),
      ),
    ),
    templateSource: TemplateSource,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateTemplateRequest = typeof CreateTemplateRequest.Type;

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
    resourceArn: Schema_String.check(schemaPattern_9),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateTemplateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      templateId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      templateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    }),
);

export type CreateTemplateResponseContent =
  typeof CreateTemplateResponseContent.Type;

export const UpdateTemplateResponseContent = CreateTemplateResponseContent;

export type UpdateTemplateResponseContent =
  typeof UpdateTemplateResponseContent.Type;

export const StepInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        integerValue: Schema_Number.check(Schema_isFinite()),
      }).annotate({ title: "integerValue" }),
      Schema_Struct({
        stringValue: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      }).annotate({ title: "stringValue" }),
      Schema_Struct({
        listOfStringsValue: Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      }).annotate({ title: "listOfStringsValue" }),
      Schema_Struct({
        mapOfStringValue: StringMap,
      }).annotate({ title: "mapOfStringValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "StepInput" }),
);

export type StepInput = typeof StepInput.Type;

export const DeleteWorkflowResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_7,
          ),
        ),
      ),
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(
        optionalRestJsonMember(MigrationWorkflowStatusEnum),
      ),
    }),
);

export type DeleteWorkflowResponseContent =
  typeof DeleteWorkflowResponseContent.Type;

export const ListMigrationWorkflowsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      templateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      adsApplicationConfigurationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(MigrationWorkflowStatusEnum),
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListMigrationWorkflowsRequest =
  typeof ListMigrationWorkflowsRequest.Type;

export const StartWorkflowResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_7,
          ),
        ),
      ),
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(
        optionalRestJsonMember(MigrationWorkflowStatusEnum),
      ),
      statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      lastStartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type StartWorkflowResponseContent =
  typeof StartWorkflowResponseContent.Type;

export const StopWorkflowResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_7,
          ),
        ),
      ),
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(
        optionalRestJsonMember(MigrationWorkflowStatusEnum),
      ),
      statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      lastStopTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type StopWorkflowResponseContent =
  typeof StopWorkflowResponseContent.Type;

export const MigrationWorkflowSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_7,
        ),
      ),
    ),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    templateId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    adsApplicationConfigurationName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    status: Schema_optionalKey(
      optionalRestJsonMember(MigrationWorkflowStatusEnum),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    completedSteps: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalSteps: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "MigrationWorkflowSummary" }),
);

export type MigrationWorkflowSummary = typeof MigrationWorkflowSummary.Type;

export const CreateWorkflowStepGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tools: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tool))),
      next: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
      previous: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateWorkflowStepGroupResponseContent =
  typeof CreateWorkflowStepGroupResponseContent.Type;

export const UpdateWorkflowStepGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tools: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tool))),
      next: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
      previous: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
      lastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type UpdateWorkflowStepGroupResponseContent =
  typeof UpdateWorkflowStepGroupResponseContent.Type;

export const GetTemplateStepGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templateId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(StepGroupStatus)),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      tools: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tool))),
      previous: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
      next: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
    }),
  );

export type GetTemplateStepGroupResponseContent =
  typeof GetTemplateStepGroupResponseContent.Type;

export const GetWorkflowStepGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_7,
          ),
        ),
      ),
      workflowId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(StepGroupStatus)),
      owner: Schema_optionalKey(optionalRestJsonMember(Owner)),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      tools: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tool))),
      previous: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
      next: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
    }),
  );

export type GetWorkflowStepGroupResponseContent =
  typeof GetWorkflowStepGroupResponseContent.Type;

export const WorkflowStepGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    owner: Schema_optionalKey(optionalRestJsonMember(Owner)),
    status: Schema_optionalKey(optionalRestJsonMember(StepGroupStatus)),
    previous: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    ),
    next: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "WorkflowStepGroupSummary" }),
);

export type WorkflowStepGroupSummary = typeof WorkflowStepGroupSummary.Type;

export const RetryWorkflowStepResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      stepGroupId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      workflowId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(StepStatus)),
    }),
  );

export type RetryWorkflowStepResponseContent =
  typeof RetryWorkflowStepResponseContent.Type;

export const WorkflowStepSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stepId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    stepActionType: Schema_optionalKey(optionalRestJsonMember(StepActionType)),
    owner: Schema_optionalKey(optionalRestJsonMember(Owner)),
    previous: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    ),
    next: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(StepStatus)),
    statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    noOfSrvCompleted: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    noOfSrvFailed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalNoOfSrv: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    scriptLocation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "WorkflowStepSummary" }),
);

export type WorkflowStepSummary = typeof WorkflowStepSummary.Type;

export const ListTemplateStepGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      templateStepGroupSummary: Schema_Array(TemplateStepGroupSummary),
    }),
  );

export type ListTemplateStepGroupsResponseContent =
  typeof ListTemplateStepGroupsResponseContent.Type;

export const ListTemplatesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      templateSummary: Schema_Array(TemplateSummary),
    }),
);

export type ListTemplatesResponseContent =
  typeof ListTemplatesResponseContent.Type;

export const WorkflowStepAutomationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scriptLocationS3Bucket: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(63),
            schemaPattern_12,
          ),
        ),
      ),
      scriptLocationS3Key: Schema_optionalKey(
        optionalRestJsonMember(PlatformScriptKey),
      ),
      command: Schema_optionalKey(optionalRestJsonMember(PlatformCommand)),
      runEnvironment: Schema_optionalKey(
        optionalRestJsonMember(RunEnvironment),
      ),
      targetType: Schema_optionalKey(optionalRestJsonMember(TargetType)),
    }).annotate({ identifier: "WorkflowStepAutomationConfiguration" }),
  );

export type WorkflowStepAutomationConfiguration =
  typeof WorkflowStepAutomationConfiguration.Type;

export const StepAutomationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scriptLocationS3Bucket: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      scriptLocationS3Key: Schema_optionalKey(
        optionalRestJsonMember(PlatformScriptKey),
      ),
      command: Schema_optionalKey(optionalRestJsonMember(PlatformCommand)),
      runEnvironment: Schema_optionalKey(
        optionalRestJsonMember(RunEnvironment),
      ),
      targetType: Schema_optionalKey(optionalRestJsonMember(TargetType)),
    }).annotate({ identifier: "StepAutomationConfiguration" }),
);

export type StepAutomationConfiguration =
  typeof StepAutomationConfiguration.Type;

export const TemplateStepSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    stepGroupId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    templateId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    stepActionType: Schema_optionalKey(optionalRestJsonMember(StepActionType)),
    targetType: Schema_optionalKey(optionalRestJsonMember(TargetType)),
    owner: Schema_optionalKey(optionalRestJsonMember(Owner)),
    previous: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    ),
    next: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "TemplateStepSummary" }),
);

export type TemplateStepSummary = typeof TemplateStepSummary.Type;

export const TemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    dataType: Schema_optionalKey(optionalRestJsonMember(DataType)),
    required: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "TemplateInput" }),
);

export type TemplateInput = typeof TemplateInput.Type;

export const StepOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    dataType: Schema_optionalKey(optionalRestJsonMember(DataType)),
    required: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "StepOutput" }),
);

export type StepOutput = typeof StepOutput.Type;

export const WorkflowStepOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    dataType: Schema_optionalKey(optionalRestJsonMember(DataType)),
    required: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    value: Schema_optionalKey(optionalRestJsonMember(WorkflowStepOutputUnion)),
  }).annotate({ identifier: "WorkflowStepOutput" }),
);

export type WorkflowStepOutput = typeof WorkflowStepOutput.Type;

export const PluginSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pluginId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(60),
          schemaPattern_8,
        ),
      ),
    ),
    hostname: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(PluginHealth)),
    ipAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(15),
          schemaPattern_13,
        ),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_14,
        ),
      ),
    ),
    registeredTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PluginSummary" }),
);

export type PluginSummary = typeof PluginSummary.Type;

export const StepInputParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, StepInput)
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ).annotate({
        identifier: "StepInputParameters",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type StepInputParameters = typeof StepInputParameters.Type;

export const ListWorkflowsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      migrationWorkflowSummary: Schema_Array(MigrationWorkflowSummary),
    }),
);

export type ListWorkflowsResponseContent =
  typeof ListWorkflowsResponseContent.Type;

export const ListWorkflowStepGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      workflowStepGroupsSummary: Schema_Array(WorkflowStepGroupSummary),
    }),
  );

export type ListWorkflowStepGroupsResponseContent =
  typeof ListWorkflowStepGroupsResponseContent.Type;

export const ListWorkflowStepsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      workflowStepsSummary: Schema_Array(WorkflowStepSummary),
    }),
  );

export type ListWorkflowStepsResponseContent =
  typeof ListWorkflowStepsResponseContent.Type;

export const ListTemplateStepsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      templateStepSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TemplateStepSummary)),
      ),
    }),
  );

export type ListTemplateStepsResponseContent =
  typeof ListTemplateStepsResponseContent.Type;

export const GetTemplateResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    templateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    inputs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TemplateInput)),
    ),
    tools: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tool))),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    owner: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(TemplateStatus)),
    statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    templateClass: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(StringMap)),
  }),
);

export type GetTemplateResponseContent = typeof GetTemplateResponseContent.Type;

export const GetTemplateStepResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_7,
          ),
        ),
      ),
      stepGroupId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_7,
          ),
        ),
      ),
      templateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      stepActionType: Schema_optionalKey(
        optionalRestJsonMember(StepActionType),
      ),
      creationTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      previous: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
      next: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
      outputs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(StepOutput)),
      ),
      stepAutomationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(StepAutomationConfiguration),
      ),
    }),
);

export type GetTemplateStepResponseContent =
  typeof GetTemplateStepResponseContent.Type;

export const CreateWorkflowStepRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    stepGroupId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_7,
    ),
    workflowId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_7,
    ),
    stepActionType: StepActionType,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_5,
        ),
      ),
    ),
    workflowStepAutomationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WorkflowStepAutomationConfiguration),
    ),
    stepTarget: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    ),
    outputs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(WorkflowStepOutput)),
    ),
    previous: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    ),
    next: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    ),
  }),
);

export type CreateWorkflowStepRequest = typeof CreateWorkflowStepRequest.Type;

export const GetWorkflowStepResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      stepGroupId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      workflowId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      stepId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      stepActionType: Schema_optionalKey(
        optionalRestJsonMember(StepActionType),
      ),
      owner: Schema_optionalKey(optionalRestJsonMember(Owner)),
      workflowStepAutomationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(WorkflowStepAutomationConfiguration),
      ),
      stepTarget: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
      outputs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(WorkflowStepOutput).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(5),
          ),
        ),
      ),
      previous: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
      next: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(StepStatus)),
      statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      scriptOutputLocation: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastStartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      noOfSrvCompleted: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      noOfSrvFailed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      totalNoOfSrv: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type GetWorkflowStepResponseContent =
  typeof GetWorkflowStepResponseContent.Type;

export const UpdateWorkflowStepRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_7,
    ),
    stepGroupId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_7,
    ),
    workflowId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_7,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_5,
        ),
      ),
    ),
    stepActionType: Schema_optionalKey(optionalRestJsonMember(StepActionType)),
    workflowStepAutomationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WorkflowStepAutomationConfiguration),
    ),
    stepTarget: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    ),
    outputs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(WorkflowStepOutput)),
    ),
    previous: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    ),
    next: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(StepStatus)),
  }),
);

export type UpdateWorkflowStepRequest = typeof UpdateWorkflowStepRequest.Type;

export const ListPluginsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    plugins: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PluginSummary)),
    ),
  }),
);

export type ListPluginsResponseContent = typeof ListPluginsResponseContent.Type;

export const CreateMigrationWorkflowRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_5,
          ),
        ),
      ),
      templateId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      applicationConfigurationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(100),
            schemaPattern_6,
          ),
        ),
      ),
      inputParameters: StepInputParameters,
      stepTargets: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    }),
);

export type CreateMigrationWorkflowRequest =
  typeof CreateMigrationWorkflowRequest.Type;

export const CreateWorkflowResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_7,
          ),
        ),
      ),
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      templateId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      adsApplicationConfigurationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      workflowInputs: Schema_optionalKey(
        optionalRestJsonMember(StepInputParameters),
      ),
      stepTargets: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(MigrationWorkflowStatusEnum),
      ),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    }),
);

export type CreateWorkflowResponseContent =
  typeof CreateWorkflowResponseContent.Type;

export const GetWorkflowResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_7,
        ),
      ),
    ),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    templateId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    adsApplicationConfigurationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    adsApplicationName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    status: Schema_optionalKey(
      optionalRestJsonMember(MigrationWorkflowStatusEnum),
    ),
    statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastStartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastStopTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tools: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tool))),
    totalSteps: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    completedSteps: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    workflowInputs: Schema_optionalKey(
      optionalRestJsonMember(StepInputParameters),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    workflowBucket: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetWorkflowResponseContent = typeof GetWorkflowResponseContent.Type;

export const UpdateMigrationWorkflowRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_7,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_5,
          ),
        ),
      ),
      inputParameters: Schema_optionalKey(
        optionalRestJsonMember(StepInputParameters),
      ),
      stepTargets: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
    }),
);

export type UpdateMigrationWorkflowRequest =
  typeof UpdateMigrationWorkflowRequest.Type;

export const UpdateWorkflowResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_7,
          ),
        ),
      ),
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      templateId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      adsApplicationConfigurationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      workflowInputs: Schema_optionalKey(
        optionalRestJsonMember(StepInputParameters),
      ),
      stepTargets: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(MigrationWorkflowStatusEnum),
      ),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    }),
);

export type UpdateWorkflowResponseContent =
  typeof UpdateWorkflowResponseContent.Type;

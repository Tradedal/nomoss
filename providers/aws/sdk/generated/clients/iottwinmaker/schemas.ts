// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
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
  isUnique as Schema_isUnique,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z_0-9][a-zA-Z_\\-0-9]*[a-zA-Z0-9]+$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:((aws)|(aws-cn)|(aws-us-gov)):iottwinmaker:[a-z0-9-]+:[0-9]{12}:[\\/a-zA-Z0-9_\\-\\.:]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_\\.\\-0-9:]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[^\\u0000-\\u001F\\u007F]*", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|^[a-zA-Z0-9][a-zA-Z_\\-0-9.:]*[a-zA-Z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\u0000-\\u001F\\u007F]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^\\$ROOT|^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|^[a-zA-Z0-9][a-zA-Z_\\-0-9.:]*[a-zA-Z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[sS]3:\\/\\/[A-Za-z0-9._/-]+$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_0-9]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:((aws)|(aws-cn)|(aws-us-gov)):iam::[0-9]{12}:role\\/",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "(^arn:((aws)|(aws-cn)|(aws-us-gov)):s3:::)([a-zA-Z0-9_-]+$)",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_\\-0-9]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_\\-0-9/]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z_0-9][a-zA-Z_\\-0-9]*[a-zA-Z0-9]+$|^arn:((aws)|(aws-cn)|(aws-us-gov)):iottwinmaker:[a-z0-9-]+:[0-9]{12}:[\\/a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "(^arn:((aws)|(aws-cn)|(aws-us-gov)):s3:::)([a-zA-Z0-9_-]+)\\/([/.a-zA-Z0-9_-]+$)",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "(^arn:((aws)|(aws-cn)|(aws-us-gov)):s3:::)([/a-zA-Z0-9_-]+$)",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(^\\$\\{Parameters\\.[a-zA-z]+([a-zA-z_0-9]*)\\}$)$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:((aws)|(aws-cn)|(aws-us-gov)):lambda:[a-z0-9-]+:[0-9]{12}:function:[\\/a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("[a-zA-Z0-9_][a-zA-Z_\\-0-9.:]*[a-zA-Z0-9_]+", "u"),
  ),
);

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = InternalServerException;

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const ThrottlingException = InternalServerException;

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
};

export const ValidationException = InternalServerException;

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
};

export const CancelMetadataTransferJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metadataTransferJobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
    }),
  );

export type CancelMetadataTransferJobRequest = {
  readonly metadataTransferJobId: typeof Schema_String.Type;
};

export const AccessDeniedException = InternalServerException;

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const ConflictException = InternalServerException;

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = InternalServerException;

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const CreateSceneResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    creationDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type CreateSceneResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly creationDateTime: typeof Schema_Number.Type;
};

export const CreateWorkspaceResponseContent = CreateSceneResponseContent;

export type CreateWorkspaceResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly creationDateTime: typeof Schema_Number.Type;
};

export const DeleteComponentTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    componentTypeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
  }),
);

export type DeleteComponentTypeRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly componentTypeId: typeof Schema_String.Type;
};

export const DeleteEntityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    entityId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
    isRecursive: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type DeleteEntityRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly entityId: typeof Schema_String.Type;
  readonly isRecursive?: typeof Schema_Boolean.Type;
};

export const DeleteSceneRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    sceneId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
  }),
);

export type DeleteSceneRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly sceneId: typeof Schema_String.Type;
};

export const DeleteSyncJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    syncSource: Schema_String.check(schemaPattern_10),
  }),
);

export type DeleteSyncJobRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly syncSource: typeof Schema_String.Type;
};

export const DeleteWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
  }),
);

export type DeleteWorkspaceRequest = {
  readonly workspaceId: typeof Schema_String.Type;
};

export const DeleteWorkspaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type DeleteWorkspaceResponseContent = {
  readonly message?: typeof Schema_String.Type;
};

export const ExecuteQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    queryStatement: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
      schemaPattern_13,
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(17880),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ExecuteQueryRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly queryStatement: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const QueryTimeoutException = InternalServerException;

export type QueryTimeoutException = {
  readonly message?: typeof Schema_String.Type;
};

export const GetComponentTypeRequest = DeleteComponentTypeRequest;

export type GetComponentTypeRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly componentTypeId: typeof Schema_String.Type;
};

export const GetEntityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    entityId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
  }),
);

export type GetEntityRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly entityId: typeof Schema_String.Type;
};

export const GetMetadataTransferJobRequest = CancelMetadataTransferJobRequest;

export type GetMetadataTransferJobRequest = {
  readonly metadataTransferJobId: typeof Schema_String.Type;
};

export const GetPricingPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ),
);

export type GetPricingPlanRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const ConnectorFailureException = InternalServerException;

export type ConnectorFailureException = {
  readonly message?: typeof Schema_String.Type;
};

export const ConnectorTimeoutException = InternalServerException;

export type ConnectorTimeoutException = {
  readonly message?: typeof Schema_String.Type;
};

export const GetSceneRequest = DeleteSceneRequest;

export type GetSceneRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly sceneId: typeof Schema_String.Type;
};

export const GetSyncJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    syncSource: Schema_String.check(schemaPattern_10),
    workspaceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type GetSyncJobRequest = {
  readonly syncSource: typeof Schema_String.Type;
  readonly workspaceId?: typeof Schema_String.Type;
};

export const GetWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_16,
    ),
  }),
);

export type GetWorkspaceRequest = {
  readonly workspaceId: typeof Schema_String.Type;
};

export const GetWorkspaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      linkedServices: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_10)).check(
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      s3Location: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_12,
          ),
        ),
      ),
      role: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_11,
          ),
        ),
      ),
      creationDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type GetWorkspaceResponseContent = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly linkedServices?: ReadonlyArray<typeof Schema_String.Type>;
  readonly s3Location?: typeof Schema_String.Type;
  readonly role?: typeof Schema_String.Type;
  readonly creationDateTime: typeof Schema_Number.Type;
  readonly updateDateTime: typeof Schema_Number.Type;
};

export const ListComponentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    entityId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
    componentPath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_15,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(17880),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ListComponentsRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly entityId: typeof Schema_String.Type;
  readonly componentPath?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPropertiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    componentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_14,
        ),
      ),
    ),
    componentPath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_15,
        ),
      ),
    ),
    entityId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(17880),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ListPropertiesRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly componentName?: typeof Schema_String.Type;
  readonly componentPath?: typeof Schema_String.Type;
  readonly entityId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListScenesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(17880),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ListScenesRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSyncJobsRequest = ListScenesRequest;

export type ListSyncJobsRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(17880),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceARN: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListWorkspacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(17880),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ListWorkspacesRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const TooManyTagsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type TooManyTagsException = {
  readonly message?: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_17,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceARN: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateSceneResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    updateDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type UpdateSceneResponseContent = {
  readonly updateDateTime: typeof Schema_Number.Type;
};

export const UpdateWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    role: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_11,
        ),
      ),
    ),
    s3Location: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_12,
        ),
      ),
    ),
  }),
);

export type UpdateWorkspaceRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly role?: typeof Schema_String.Type;
  readonly s3Location?: typeof Schema_String.Type;
};

export const UpdateWorkspaceResponseContent = UpdateSceneResponseContent;

export type UpdateWorkspaceResponseContent = {
  readonly updateDateTime: typeof Schema_Number.Type;
};

export const MetadataTransferJobProgress = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      totalCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      succeededCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      skippedCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      failedCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "MetadataTransferJobProgress" }),
);

export type MetadataTransferJobProgress = {
  readonly totalCount?: typeof Schema_Number.Type;
  readonly succeededCount?: typeof Schema_Number.Type;
  readonly skippedCount?: typeof Schema_Number.Type;
  readonly failedCount?: typeof Schema_Number.Type;
};

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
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
        schemaPattern_17,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const State = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "State" }),
);

export type State = typeof Schema_String.Type;

export const SceneMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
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
        Schema_isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "SceneMetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SceneMetadataMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const SyncJobState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SyncJobState" }),
);

export type SyncJobState = typeof Schema_String.Type;

export const Row = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rowData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Json.annotate({ expected: "JSON value" })),
      ),
    ),
  }).annotate({ identifier: "Row" }),
);

export type Row = {
  readonly rowData?: ReadonlyArray<typeof Schema_Json.Type>;
};

export const OrderByTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrderByTime" }),
);

export type OrderByTime = typeof Schema_String.Type;

export const GeneratedSceneMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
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
        Schema_isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "GeneratedSceneMetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type GeneratedSceneMetadataMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ListComponentTypesFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        extendsFrom: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      }).annotate({ title: "extendsFrom" }),
      Schema_Struct({
        namespace: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      }).annotate({ title: "namespace" }),
      Schema_Struct({
        isAbstract: Schema_Boolean,
      }).annotate({ title: "isAbstract" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ListComponentTypesFilter" }),
);

export type ListComponentTypesFilter =
  | {
      readonly extendsFrom: typeof Schema_String.Type;
    }
  | {
      readonly namespace: typeof Schema_String.Type;
    }
  | {
      readonly isAbstract: typeof Schema_Boolean.Type;
    };

export const ListEntitiesFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        parentEntityId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      }).annotate({ title: "parentEntityId" }),
      Schema_Struct({
        componentTypeId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      }).annotate({ title: "componentTypeId" }),
      Schema_Struct({
        externalId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      }).annotate({ title: "externalId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ListEntitiesFilter" }),
);

export type ListEntitiesFilter =
  | {
      readonly parentEntityId: typeof Schema_String.Type;
    }
  | {
      readonly componentTypeId: typeof Schema_String.Type;
    }
  | {
      readonly externalId: typeof Schema_String.Type;
    };

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof Schema_String.Type;

export const DestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DestinationType" }),
);

export type DestinationType = typeof Schema_String.Type;

export const SceneSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sceneId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    contentLocation: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    creationDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "SceneSummary" }),
);

export type SceneSummary = {
  readonly sceneId: typeof Schema_String.Type;
  readonly contentLocation: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly creationDateTime: typeof Schema_Number.Type;
  readonly updateDateTime: typeof Schema_Number.Type;
  readonly description?: typeof Schema_String.Type;
};

export const WorkspaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    linkedServices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_10)).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    creationDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "WorkspaceSummary" }),
);

export type WorkspaceSummary = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly linkedServices?: ReadonlyArray<typeof Schema_String.Type>;
  readonly creationDateTime: typeof Schema_Number.Type;
  readonly updateDateTime: typeof Schema_Number.Type;
};

export const PricingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PricingMode" }),
);

export type PricingMode = typeof Schema_String.Type;

export const MetadataTransferJobState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetadataTransferJobState" }),
);

export type MetadataTransferJobState = typeof Schema_String.Type;

export const CompositeComponentTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      componentTypeId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
    }).annotate({ identifier: "CompositeComponentTypeRequest" }),
);

export type CompositeComponentTypeRequest = {
  readonly componentTypeId?: typeof Schema_String.Type;
};

export const S3SourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    location: Schema_String.check(schemaPattern_19),
  }).annotate({ identifier: "S3SourceConfiguration" }),
);

export type S3SourceConfiguration = {
  readonly location: typeof Schema_String.Type;
};

export const S3DestinationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    location: Schema_String.check(schemaPattern_20),
  }).annotate({ identifier: "S3DestinationConfiguration" }),
);

export type S3DestinationConfiguration = {
  readonly location: typeof Schema_String.Type;
};

export const IotTwinMakerDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workspace: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "IotTwinMakerDestinationConfiguration" }),
  );

export type IotTwinMakerDestinationConfiguration = {
  readonly workspace: typeof Schema_String.Type;
};

export const ColumnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColumnType" }),
);

export type ColumnType = typeof Schema_String.Type;

export const CompositeComponentTypeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      componentTypeId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      isInherited: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "CompositeComponentTypeResponse" }),
);

export type CompositeComponentTypeResponse = {
  readonly componentTypeId?: typeof Schema_String.Type;
  readonly isInherited?: typeof Schema_Boolean.Type;
};

export const UpdateReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateReason" }),
);

export type UpdateReason = typeof Schema_String.Type;

export const InterpolationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InterpolationType" }),
);

export type InterpolationType = typeof Schema_String.Type;

export const SceneErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SceneErrorCode" }),
);

export type SceneErrorCode = typeof Schema_String.Type;

export const SyncResourceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SyncResourceState" }),
);

export type SyncResourceState = typeof Schema_String.Type;

export const SyncResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SyncResourceType" }),
);

export type SyncResourceType = typeof Schema_String.Type;

export const ParentEntityUpdateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParentEntityUpdateType" }),
);

export type ParentEntityUpdateType = typeof Schema_String.Type;

export const ExternalIdProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "ExternalIdProperty",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExternalIdProperty = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof Schema_String.Type;

export const Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(schemaPattern_4)).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "Configuration",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Configuration = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Scope" }),
);

export type Scope = typeof Schema_String.Type;

export const GroupType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupType" }),
);

export type GroupType = typeof Schema_String.Type;

export const PricingTier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PricingTier" }),
);

export type PricingTier = typeof Schema_String.Type;

export const Order = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Order" }),
);

export type Order = typeof Schema_String.Type;

export const DataValueMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_suspend((): Schema_Codec<DataValue> => DataValue),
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
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "DataValueMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DataValueMap = Readonly<
  Record<typeof Schema_String.Type, DataValue>
>;

export const RelationshipValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetEntityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    targetComponentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_14,
        ),
      ),
    ),
  }).annotate({ identifier: "RelationshipValue" }),
);

export type RelationshipValue = {
  readonly targetEntityId?: typeof Schema_String.Type;
  readonly targetComponentName?: typeof Schema_String.Type;
};

export const ComponentUpdateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComponentUpdateType" }),
);

export type ComponentUpdateType = typeof Schema_String.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Type" }),
);

export type Type = typeof Schema_String.Type;

export const Relationship = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetComponentTypeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    relationshipType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "Relationship" }),
);

export type Relationship = {
  readonly targetComponentTypeId?: typeof Schema_String.Type;
  readonly relationshipType?: typeof Schema_String.Type;
};

export const LambdaFunction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_22,
    ),
  }).annotate({ identifier: "LambdaFunction" }),
);

export type LambdaFunction = {
  readonly arn: typeof Schema_String.Type;
};

export const FilterByAssetModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetModelId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_23,
        ),
      ),
    ),
    assetModelExternalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_24,
        ),
      ),
    ),
    includeOffspring: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    includeAssets: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "FilterByAssetModel" }),
);

export type FilterByAssetModel = {
  readonly assetModelId?: typeof Schema_String.Type;
  readonly assetModelExternalId?: typeof Schema_String.Type;
  readonly includeOffspring?: typeof Schema_Boolean.Type;
  readonly includeAssets?: typeof Schema_Boolean.Type;
};

export const FilterByAsset = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_23,
        ),
      ),
    ),
    assetExternalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_24,
        ),
      ),
    ),
    includeOffspring: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    includeAssetModel: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "FilterByAsset" }),
);

export type FilterByAsset = {
  readonly assetId?: typeof Schema_String.Type;
  readonly assetExternalId?: typeof Schema_String.Type;
  readonly includeOffspring?: typeof Schema_Boolean.Type;
  readonly includeAssetModel?: typeof Schema_Boolean.Type;
};

export const FilterByComponentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentTypeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "FilterByComponentType" }),
);

export type FilterByComponentType = {
  readonly componentTypeId: typeof Schema_String.Type;
};

export const FilterByEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entityId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
  }).annotate({ identifier: "FilterByEntity" }),
);

export type FilterByEntity = {
  readonly entityId: typeof Schema_String.Type;
};

export const PropertyUpdateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PropertyUpdateType" }),
);

export type PropertyUpdateType = typeof Schema_String.Type;

export const PropertyGroupUpdateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PropertyGroupUpdateType" }),
);

export type PropertyGroupUpdateType = typeof Schema_String.Type;

export const CreateSyncJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    syncSource: Schema_String.check(schemaPattern_10),
    syncRole: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateSyncJobRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly syncSource: typeof Schema_String.Type;
  readonly syncRole: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const CreateWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    s3Location: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_12,
        ),
      ),
    ),
    role: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_11,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateWorkspaceRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly s3Location?: typeof Schema_String.Type;
  readonly role?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(17880),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: TagMap;
  readonly nextToken?: typeof Schema_String.Type;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceARN: typeof Schema_String.Type;
  readonly tags: TagMap;
};

export const CreateComponentTypeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      creationDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      state: State,
    }),
  );

export type CreateComponentTypeResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly creationDateTime: typeof Schema_Number.Type;
  readonly state: State;
};

export const CreateEntityResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      entityId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
      arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      creationDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      state: State,
    }),
);

export type CreateEntityResponseContent = {
  readonly entityId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly creationDateTime: typeof Schema_Number.Type;
  readonly state: State;
};

export const DeleteComponentTypeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      state: State,
    }),
  );

export type DeleteComponentTypeResponseContent = {
  readonly state: State;
};

export const DeleteEntityResponseContent = DeleteComponentTypeResponseContent;

export type DeleteEntityResponseContent = {
  readonly state: State;
};

export const UpdateComponentTypeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      componentTypeId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      state: State,
    }),
  );

export type UpdateComponentTypeResponseContent = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly componentTypeId: typeof Schema_String.Type;
  readonly state: State;
};

export const UpdateEntityResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      updateDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      state: State,
    }),
);

export type UpdateEntityResponseContent = {
  readonly updateDateTime: typeof Schema_Number.Type;
  readonly state: State;
};

export const CreateSceneRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    sceneId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    contentLocation: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    capabilities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    sceneMetadata: Schema_optionalKey(optionalRestJsonMember(SceneMetadataMap)),
  }),
);

export type CreateSceneRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly sceneId: typeof Schema_String.Type;
  readonly contentLocation: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly capabilities?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: TagMap;
  readonly sceneMetadata?: SceneMetadataMap;
};

export const UpdateSceneRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    sceneId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    contentLocation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    capabilities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
    sceneMetadata: Schema_optionalKey(optionalRestJsonMember(SceneMetadataMap)),
  }),
);

export type UpdateSceneRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly sceneId: typeof Schema_String.Type;
  readonly contentLocation?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly capabilities?: ReadonlyArray<typeof Schema_String.Type>;
  readonly sceneMetadata?: SceneMetadataMap;
};

export const CreateSyncJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      creationDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      state: SyncJobState,
    }),
);

export type CreateSyncJobResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly creationDateTime: typeof Schema_Number.Type;
  readonly state: SyncJobState;
};

export const DeleteSyncJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      state: SyncJobState,
    }),
);

export type DeleteSyncJobResponseContent = {
  readonly state: SyncJobState;
};

export const ListComponentTypesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ListComponentTypesFilter)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(17880),
          schemaPattern_4,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
  }),
);

export type ListComponentTypesRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly filters?: ReadonlyArray<ListComponentTypesFilter>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListEntitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ListEntitiesFilter)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(17880),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ListEntitiesRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly filters?: ReadonlyArray<ListEntitiesFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListScenesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sceneSummaries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SceneSummary)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(17880),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ListScenesResponseContent = {
  readonly sceneSummaries?: ReadonlyArray<SceneSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListWorkspacesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WorkspaceSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(17880),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type ListWorkspacesResponseContent = {
  readonly workspaceSummaries?: ReadonlyArray<WorkspaceSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdatePricingPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pricingMode: PricingMode,
    bundleNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
  }),
);

export type UpdatePricingPlanRequest = {
  readonly pricingMode: PricingMode;
  readonly bundleNames?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListMetadataTransferJobsFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          workspaceId: Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        }).annotate({ title: "workspaceId" }),
        Schema_Struct({
          state: MetadataTransferJobState,
        }).annotate({ title: "state" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ListMetadataTransferJobsFilter" }),
);

export type ListMetadataTransferJobsFilter =
  | {
      readonly workspaceId: typeof Schema_String.Type;
    }
  | {
      readonly state: MetadataTransferJobState;
    };

export const CompositeComponentTypesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, CompositeComponentTypeRequest).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_14,
        ),
      ).annotate({
        identifier: "CompositeComponentTypesRequest",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type CompositeComponentTypesRequest = Readonly<
  Record<typeof Schema_String.Type, CompositeComponentTypeRequest>
>;

export const DestinationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: DestinationType,
    s3Configuration: Schema_optionalKey(
      optionalRestJsonMember(S3DestinationConfiguration),
    ),
    iotTwinMakerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(IotTwinMakerDestinationConfiguration),
    ),
  }).annotate({ identifier: "DestinationConfiguration" }),
);

export type DestinationConfiguration = {
  readonly type: DestinationType;
  readonly s3Configuration?: S3DestinationConfiguration;
  readonly iotTwinMakerConfiguration?: IotTwinMakerDestinationConfiguration;
};

export const ColumnDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(ColumnType)),
  }).annotate({ identifier: "ColumnDescription" }),
);

export type ColumnDescription = {
  readonly name?: typeof Schema_String.Type;
  readonly type?: ColumnType;
};

export const CompositeComponentTypesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, CompositeComponentTypeResponse).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_14,
        ),
      ).annotate({
        identifier: "CompositeComponentTypesResponse",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type CompositeComponentTypesResponse = Readonly<
  Record<typeof Schema_String.Type, CompositeComponentTypeResponse>
>;

export const InterpolationParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    interpolationType: Schema_optionalKey(
      optionalRestJsonMember(InterpolationType),
    ),
    intervalInSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "InterpolationParameters" }),
);

export type InterpolationParameters = {
  readonly interpolationType?: InterpolationType;
  readonly intervalInSeconds?: typeof Schema_Number.Type;
};

export const SceneError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(optionalRestJsonMember(SceneErrorCode)),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "SceneError" }),
);

export type SceneError = {
  readonly code?: SceneErrorCode;
  readonly message?: typeof Schema_String.Type;
};

export const SyncResourceFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        state: SyncResourceState,
      }).annotate({ title: "state" }),
      Schema_Struct({
        resourceType: SyncResourceType,
      }).annotate({ title: "resourceType" }),
      Schema_Struct({
        resourceId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      }).annotate({ title: "resourceId" }),
      Schema_Struct({
        externalId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      }).annotate({ title: "externalId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SyncResourceFilter" }),
);

export type SyncResourceFilter =
  | {
      readonly state: SyncResourceState;
    }
  | {
      readonly resourceType: SyncResourceType;
    }
  | {
      readonly resourceId: typeof Schema_String.Type;
    }
  | {
      readonly externalId: typeof Schema_String.Type;
    };

export const ParentEntityUpdateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    updateType: ParentEntityUpdateType,
    parentEntityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
  }).annotate({ identifier: "ParentEntityUpdateRequest" }),
);

export type ParentEntityUpdateRequest = {
  readonly updateType: ParentEntityUpdateType;
  readonly parentEntityId?: typeof Schema_String.Type;
};

export const EntityPropertyReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_14,
        ),
      ),
    ),
    componentPath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_15,
        ),
      ),
    ),
    externalIdProperty: Schema_optionalKey(
      optionalRestJsonMember(ExternalIdProperty),
    ),
    entityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    propertyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_14,
    ),
  }).annotate({ identifier: "EntityPropertyReference" }),
);

export type EntityPropertyReference = {
  readonly componentName?: typeof Schema_String.Type;
  readonly componentPath?: typeof Schema_String.Type;
  readonly externalIdProperty?: ExternalIdProperty;
  readonly entityId?: typeof Schema_String.Type;
  readonly propertyName: typeof Schema_String.Type;
};

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(optionalRestJsonMember(ErrorCode)),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = {
  readonly code?: ErrorCode;
  readonly message?: typeof Schema_String.Type;
};

export const PropertyGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groupType: Schema_optionalKey(optionalRestJsonMember(GroupType)),
    propertyNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_14,
          ),
        ).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "PropertyGroupRequest" }),
);

export type PropertyGroupRequest = {
  readonly groupType?: GroupType;
  readonly propertyNames?: ReadonlyArray<typeof Schema_String.Type>;
};

export const PropertyGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groupType: GroupType,
    propertyNames: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ).check(
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    isInherited: Schema_Boolean,
  }).annotate({ identifier: "PropertyGroupResponse" }),
);

export type PropertyGroupResponse = {
  readonly groupType: GroupType;
  readonly propertyNames: ReadonlyArray<typeof Schema_String.Type>;
  readonly isInherited: typeof Schema_Boolean.Type;
};

export const ComponentPropertyGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      groupType: GroupType,
      propertyNames: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_14,
        ),
      ).check(
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      isInherited: Schema_Boolean,
    }).annotate({ identifier: "ComponentPropertyGroupResponse" }),
);

export type ComponentPropertyGroupResponse = {
  readonly groupType: GroupType;
  readonly propertyNames: ReadonlyArray<typeof Schema_String.Type>;
  readonly isInherited: typeof Schema_Boolean.Type;
};

export const BundleInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bundleNames: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
    pricingTier: Schema_optionalKey(optionalRestJsonMember(PricingTier)),
  }).annotate({ identifier: "BundleInformation" }),
);

export type BundleInformation = {
  readonly bundleNames: ReadonlyArray<typeof Schema_String.Type>;
  readonly pricingTier?: PricingTier;
};

export const OrderBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    order: Schema_optionalKey(optionalRestJsonMember(Order)),
    propertyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "OrderBy" }),
);

export type OrderBy = {
  readonly order?: Order;
  readonly propertyName: typeof Schema_String.Type;
};

export const DataValue: Schema_Codec<DataValue> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      booleanValue: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      doubleValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      integerValue: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      longValue: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      stringValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      listValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_suspend((): Schema_Codec<DataValue> => DataValue),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
        ),
      ),
      mapValue: Schema_optionalKey(optionalRestJsonMember(DataValueMap)),
      relationshipValue: Schema_optionalKey(
        optionalRestJsonMember(RelationshipValue),
      ),
      expression: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(316),
            schemaPattern_21,
          ),
        ),
      ),
    }).annotate({ identifier: "DataValue" }),
  );

export type DataValue = {
  readonly booleanValue?: typeof Schema_Boolean.Type;
  readonly doubleValue?: typeof Schema_Number.Type;
  readonly integerValue?: typeof Schema_Number.Type;
  readonly longValue?: typeof Schema_Number.Type;
  readonly stringValue?: typeof Schema_String.Type;
  readonly listValue?: ReadonlyArray<DataValue>;
  readonly mapValue?: DataValueMap;
  readonly relationshipValue?: RelationshipValue;
  readonly expression?: typeof Schema_String.Type;
};

export const DataConnector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lambda: Schema_optionalKey(optionalRestJsonMember(LambdaFunction)),
    isNative: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "DataConnector" }),
);

export type DataConnector = {
  readonly lambda?: LambdaFunction;
  readonly isNative?: typeof Schema_Boolean.Type;
};

export const IotSiteWiseSourceConfigurationFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          filterByAssetModel: FilterByAssetModel,
        }).annotate({ title: "filterByAssetModel" }),
        Schema_Struct({
          filterByAsset: FilterByAsset,
        }).annotate({ title: "filterByAsset" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "IotSiteWiseSourceConfigurationFilter" }),
  );

export type IotSiteWiseSourceConfigurationFilter =
  | {
      readonly filterByAssetModel: FilterByAssetModel;
    }
  | {
      readonly filterByAsset: FilterByAsset;
    };

export const IotTwinMakerSourceConfigurationFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          filterByComponentType: FilterByComponentType,
        }).annotate({ title: "filterByComponentType" }),
        Schema_Struct({
          filterByEntity: FilterByEntity,
        }).annotate({ title: "filterByEntity" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "IotTwinMakerSourceConfigurationFilter" }),
  );

export type IotTwinMakerSourceConfigurationFilter =
  | {
      readonly filterByComponentType: FilterByComponentType;
    }
  | {
      readonly filterByEntity: FilterByEntity;
    };

export const ComponentPropertyGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      groupType: Schema_optionalKey(optionalRestJsonMember(GroupType)),
      propertyNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
              schemaPattern_14,
            ),
          ).check(
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      updateType: Schema_optionalKey(
        optionalRestJsonMember(PropertyGroupUpdateType),
      ),
    }).annotate({ identifier: "ComponentPropertyGroupRequest" }),
);

export type ComponentPropertyGroupRequest = {
  readonly groupType?: GroupType;
  readonly propertyNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly updateType?: PropertyGroupUpdateType;
};

export const ListMetadataTransferJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sourceType: SourceType,
      destinationType: DestinationType,
      filters: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ListMetadataTransferJobsFilter)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(17880),
            schemaPattern_4,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(200).annotate({
              expected: "a value less than or equal to 200",
            }),
          ),
        ),
      ),
    }),
);

export type ListMetadataTransferJobsRequest = {
  readonly sourceType: SourceType;
  readonly destinationType: DestinationType;
  readonly filters?: ReadonlyArray<ListMetadataTransferJobsFilter>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ExecuteQueryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      columnDescriptions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ColumnDescription)),
      ),
      rows: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Row))),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(17880),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type ExecuteQueryResponseContent = {
  readonly columnDescriptions?: ReadonlyArray<ColumnDescription>;
  readonly rows?: ReadonlyArray<Row>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetSceneResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    sceneId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    contentLocation: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    creationDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    capabilities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
    sceneMetadata: Schema_optionalKey(optionalRestJsonMember(SceneMetadataMap)),
    generatedSceneMetadata: Schema_optionalKey(
      optionalRestJsonMember(GeneratedSceneMetadataMap),
    ),
    error: Schema_optionalKey(optionalRestJsonMember(SceneError)),
  }),
);

export type GetSceneResponseContent = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly sceneId: typeof Schema_String.Type;
  readonly contentLocation: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly creationDateTime: typeof Schema_Number.Type;
  readonly updateDateTime: typeof Schema_Number.Type;
  readonly description?: typeof Schema_String.Type;
  readonly capabilities?: ReadonlyArray<typeof Schema_String.Type>;
  readonly sceneMetadata?: SceneMetadataMap;
  readonly generatedSceneMetadata?: GeneratedSceneMetadataMap;
  readonly error?: SceneError;
};

export const ListSyncResourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    syncSource: Schema_String.check(schemaPattern_10),
    filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SyncResourceFilter)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(17880),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ListSyncResourcesRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly syncSource: typeof Schema_String.Type;
  readonly filters?: ReadonlyArray<SyncResourceFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const MetadataTransferJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: Schema_optionalKey(optionalRestJsonMember(MetadataTransferJobState)),
    error: Schema_optionalKey(optionalRestJsonMember(ErrorDetails)),
    queuedPosition: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "MetadataTransferJobStatus" }),
);

export type MetadataTransferJobStatus = {
  readonly state?: MetadataTransferJobState;
  readonly error?: ErrorDetails;
  readonly queuedPosition?: typeof Schema_Number.Type;
};

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: Schema_optionalKey(optionalRestJsonMember(State)),
    error: Schema_optionalKey(optionalRestJsonMember(ErrorDetails)),
  }).annotate({ identifier: "Status" }),
);

export type Status = {
  readonly state?: State;
  readonly error?: ErrorDetails;
};

export const SyncJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: Schema_optionalKey(optionalRestJsonMember(SyncJobState)),
    error: Schema_optionalKey(optionalRestJsonMember(ErrorDetails)),
  }).annotate({ identifier: "SyncJobStatus" }),
);

export type SyncJobStatus = {
  readonly state?: SyncJobState;
  readonly error?: ErrorDetails;
};

export const SyncResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: Schema_optionalKey(optionalRestJsonMember(SyncResourceState)),
    error: Schema_optionalKey(optionalRestJsonMember(ErrorDetails)),
  }).annotate({ identifier: "SyncResourceStatus" }),
);

export type SyncResourceStatus = {
  readonly state?: SyncResourceState;
  readonly error?: ErrorDetails;
};

export const PropertyGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PropertyGroupRequest).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "PropertyGroupsRequest",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PropertyGroupsRequest = Readonly<
  Record<typeof Schema_String.Type, PropertyGroupRequest>
>;

export const PropertyGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PropertyGroupResponse).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "PropertyGroupsResponse",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PropertyGroupsResponse = Readonly<
  Record<typeof Schema_String.Type, PropertyGroupResponse>
>;

export const ComponentPropertyGroupResponses = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, ComponentPropertyGroupResponse).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_14,
        ),
      ).annotate({
        identifier: "ComponentPropertyGroupResponses",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ComponentPropertyGroupResponses = Readonly<
  Record<typeof Schema_String.Type, ComponentPropertyGroupResponse>
>;

export const PricingPlan = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    billableEntityCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    bundleInformation: Schema_optionalKey(
      optionalRestJsonMember(BundleInformation),
    ),
    effectiveDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    pricingMode: PricingMode,
    updateDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateReason: UpdateReason,
  }).annotate({ identifier: "PricingPlan" }),
);

export type PricingPlan = {
  readonly billableEntityCount?: typeof Schema_Number.Type;
  readonly bundleInformation?: BundleInformation;
  readonly effectiveDateTime: typeof Schema_Number.Type;
  readonly pricingMode: PricingMode;
  readonly updateDateTime: typeof Schema_Number.Type;
  readonly updateReason: UpdateReason;
};

export const PropertyTableValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, DataValue).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "PropertyTableValue",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PropertyTableValue = Readonly<
  Record<typeof Schema_String.Type, DataValue>
>;

export const PropertyFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    propertyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    operator: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    value: Schema_optionalKey(optionalRestJsonMember(DataValue)),
  }).annotate({ identifier: "PropertyFilter" }),
);

export type PropertyFilter = {
  readonly propertyName?: typeof Schema_String.Type;
  readonly operator?: typeof Schema_String.Type;
  readonly value?: DataValue;
};

export const PropertyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    value: DataValue,
    time: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(35),
        ),
      ),
    ),
  }).annotate({ identifier: "PropertyValue" }),
);

export type PropertyValue = {
  readonly timestamp?: typeof Schema_Number.Type;
  readonly value: DataValue;
  readonly time?: typeof Schema_String.Type;
};

export const PropertyLatestValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    propertyReference: EntityPropertyReference,
    propertyValue: Schema_optionalKey(optionalRestJsonMember(DataValue)),
  }).annotate({ identifier: "PropertyLatestValue" }),
);

export type PropertyLatestValue = {
  readonly propertyReference: EntityPropertyReference;
  readonly propertyValue?: DataValue;
};

export const DataType: Schema_Codec<DataType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: Type,
      nestedType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend((): Schema_Codec<DataType> => DataType),
        ),
      ),
      allowedValues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataValue).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      unitOfMeasure: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      relationship: Schema_optionalKey(optionalRestJsonMember(Relationship)),
    }).annotate({ identifier: "DataType" }),
  );

export type DataType = {
  readonly type: Type;
  readonly nestedType?: DataType;
  readonly allowedValues?: ReadonlyArray<DataValue>;
  readonly unitOfMeasure?: typeof Schema_String.Type;
  readonly relationship?: Relationship;
};

export const FunctionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    requiredProperties: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_14,
          ),
        ).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    scope: Schema_optionalKey(optionalRestJsonMember(Scope)),
    implementedBy: Schema_optionalKey(optionalRestJsonMember(DataConnector)),
  }).annotate({ identifier: "FunctionRequest" }),
);

export type FunctionRequest = {
  readonly requiredProperties?: ReadonlyArray<typeof Schema_String.Type>;
  readonly scope?: Scope;
  readonly implementedBy?: DataConnector;
};

export const FunctionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    requiredProperties: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_14,
          ),
        ).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    scope: Schema_optionalKey(optionalRestJsonMember(Scope)),
    implementedBy: Schema_optionalKey(optionalRestJsonMember(DataConnector)),
    isInherited: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "FunctionResponse" }),
);

export type FunctionResponse = {
  readonly requiredProperties?: ReadonlyArray<typeof Schema_String.Type>;
  readonly scope?: Scope;
  readonly implementedBy?: DataConnector;
  readonly isInherited?: typeof Schema_Boolean.Type;
};

export const IotSiteWiseSourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IotSiteWiseSourceConfigurationFilter),
        ),
      ),
    }).annotate({ identifier: "IotSiteWiseSourceConfiguration" }),
);

export type IotSiteWiseSourceConfiguration = {
  readonly filters?: ReadonlyArray<IotSiteWiseSourceConfigurationFilter>;
};

export const IotTwinMakerSourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspace: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IotTwinMakerSourceConfigurationFilter),
        ),
      ),
    }).annotate({ identifier: "IotTwinMakerSourceConfiguration" }),
);

export type IotTwinMakerSourceConfiguration = {
  readonly workspace: typeof Schema_String.Type;
  readonly filters?: ReadonlyArray<IotTwinMakerSourceConfigurationFilter>;
};

export const ComponentPropertyGroupRequests = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, ComponentPropertyGroupRequest).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_14,
        ),
      ).annotate({
        identifier: "ComponentPropertyGroupRequests",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ComponentPropertyGroupRequests = Readonly<
  Record<typeof Schema_String.Type, ComponentPropertyGroupRequest>
>;

export const CancelMetadataTransferJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metadataTransferJobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      updateDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: MetadataTransferJobStatus,
      progress: Schema_optionalKey(
        optionalRestJsonMember(MetadataTransferJobProgress),
      ),
    }),
  );

export type CancelMetadataTransferJobResponseContent = {
  readonly metadataTransferJobId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly updateDateTime: typeof Schema_Number.Type;
  readonly status: MetadataTransferJobStatus;
  readonly progress?: MetadataTransferJobProgress;
};

export const CreateMetadataTransferJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metadataTransferJobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      creationDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: MetadataTransferJobStatus,
    }),
  );

export type CreateMetadataTransferJobResponseContent = {
  readonly metadataTransferJobId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly creationDateTime: typeof Schema_Number.Type;
  readonly status: MetadataTransferJobStatus;
};

export const MetadataTransferJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metadataTransferJobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    creationDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: MetadataTransferJobStatus,
    progress: Schema_optionalKey(
      optionalRestJsonMember(MetadataTransferJobProgress),
    ),
  }).annotate({ identifier: "MetadataTransferJobSummary" }),
);

export type MetadataTransferJobSummary = {
  readonly metadataTransferJobId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly creationDateTime: typeof Schema_Number.Type;
  readonly updateDateTime: typeof Schema_Number.Type;
  readonly status: MetadataTransferJobStatus;
  readonly progress?: MetadataTransferJobProgress;
};

export const ComponentTypeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    componentTypeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    creationDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(Status)),
    componentTypeName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "ComponentTypeSummary" }),
);

export type ComponentTypeSummary = {
  readonly arn: typeof Schema_String.Type;
  readonly componentTypeId: typeof Schema_String.Type;
  readonly creationDateTime: typeof Schema_Number.Type;
  readonly updateDateTime: typeof Schema_Number.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: Status;
  readonly componentTypeName?: typeof Schema_String.Type;
};

export const EntitySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entityId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
    entityName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_7,
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    parentEntityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    status: Status,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    hasChildEntities: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    creationDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "EntitySummary" }),
);

export type EntitySummary = {
  readonly entityId: typeof Schema_String.Type;
  readonly entityName: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly parentEntityId?: typeof Schema_String.Type;
  readonly status: Status;
  readonly description?: typeof Schema_String.Type;
  readonly hasChildEntities?: typeof Schema_Boolean.Type;
  readonly creationDateTime: typeof Schema_Number.Type;
  readonly updateDateTime: typeof Schema_Number.Type;
};

export const GetSyncJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    syncSource: Schema_String.check(schemaPattern_10),
    syncRole: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    status: SyncJobStatus,
    creationDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type GetSyncJobResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly workspaceId: typeof Schema_String.Type;
  readonly syncSource: typeof Schema_String.Type;
  readonly syncRole: typeof Schema_String.Type;
  readonly status: SyncJobStatus;
  readonly creationDateTime: typeof Schema_Number.Type;
  readonly updateDateTime: typeof Schema_Number.Type;
};

export const SyncJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    workspaceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    syncSource: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(SyncJobStatus)),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updateDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SyncJobSummary" }),
);

export type SyncJobSummary = {
  readonly arn?: typeof Schema_String.Type;
  readonly workspaceId?: typeof Schema_String.Type;
  readonly syncSource?: typeof Schema_String.Type;
  readonly status?: SyncJobStatus;
  readonly creationDateTime?: typeof Schema_Number.Type;
  readonly updateDateTime?: typeof Schema_Number.Type;
};

export const SyncResourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceType: Schema_optionalKey(optionalRestJsonMember(SyncResourceType)),
    externalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    resourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(SyncResourceStatus)),
    updateDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SyncResourceSummary" }),
);

export type SyncResourceSummary = {
  readonly resourceType?: SyncResourceType;
  readonly externalId?: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly status?: SyncResourceStatus;
  readonly updateDateTime?: typeof Schema_Number.Type;
};

export const ComponentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_14,
    ),
    componentTypeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    definedIn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    propertyGroups: Schema_optionalKey(
      optionalRestJsonMember(ComponentPropertyGroupResponses),
    ),
    status: Status,
    syncSource: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    componentPath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_15,
        ),
      ),
    ),
  }).annotate({ identifier: "ComponentSummary" }),
);

export type ComponentSummary = {
  readonly componentName: typeof Schema_String.Type;
  readonly componentTypeId: typeof Schema_String.Type;
  readonly definedIn?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly propertyGroups?: ComponentPropertyGroupResponses;
  readonly status: Status;
  readonly syncSource?: typeof Schema_String.Type;
  readonly componentPath?: typeof Schema_String.Type;
};

export const GetPricingPlanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      currentPricingPlan: PricingPlan,
      pendingPricingPlan: Schema_optionalKey(
        optionalRestJsonMember(PricingPlan),
      ),
    }),
);

export type GetPricingPlanResponseContent = {
  readonly currentPricingPlan: PricingPlan;
  readonly pendingPricingPlan?: PricingPlan;
};

export const UpdatePricingPlanResponseContent = GetPricingPlanResponseContent;

export type UpdatePricingPlanResponseContent = {
  readonly currentPricingPlan: PricingPlan;
  readonly pendingPricingPlan?: PricingPlan;
};

export const GetPropertyValueHistoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      entityId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
      ),
      componentName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_14,
          ),
        ),
      ),
      componentPath: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_15,
          ),
        ),
      ),
      componentTypeId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      selectedProperties: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      propertyFilters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(PropertyFilter).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      startDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      interpolation: Schema_optionalKey(
        optionalRestJsonMember(InterpolationParameters),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(17880),
            schemaPattern_4,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(200).annotate({
              expected: "a value less than or equal to 200",
            }),
          ),
        ),
      ),
      orderByTime: Schema_optionalKey(optionalRestJsonMember(OrderByTime)),
      startTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(35),
          ),
        ),
      ),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(35),
          ),
        ),
      ),
    }),
);

export type GetPropertyValueHistoryRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly entityId?: typeof Schema_String.Type;
  readonly componentName?: typeof Schema_String.Type;
  readonly componentPath?: typeof Schema_String.Type;
  readonly componentTypeId?: typeof Schema_String.Type;
  readonly selectedProperties: ReadonlyArray<typeof Schema_String.Type>;
  readonly propertyFilters?: ReadonlyArray<PropertyFilter>;
  readonly startDateTime?: typeof Schema_Number.Type;
  readonly endDateTime?: typeof Schema_Number.Type;
  readonly interpolation?: InterpolationParameters;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly orderByTime?: OrderByTime;
  readonly startTime?: typeof Schema_String.Type;
  readonly endTime?: typeof Schema_String.Type;
};

export const TabularConditions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    orderBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OrderBy).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    propertyFilters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PropertyFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "TabularConditions" }),
);

export type TabularConditions = {
  readonly orderBy?: ReadonlyArray<OrderBy>;
  readonly propertyFilters?: ReadonlyArray<PropertyFilter>;
};

export const PropertyValueEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entityPropertyReference: EntityPropertyReference,
    propertyValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PropertyValue).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "PropertyValueEntry" }),
);

export type PropertyValueEntry = {
  readonly entityPropertyReference: EntityPropertyReference;
  readonly propertyValues?: ReadonlyArray<PropertyValue>;
};

export const PropertyValueHistory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entityPropertyReference: EntityPropertyReference,
    values: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PropertyValue)),
    ),
  }).annotate({ identifier: "PropertyValueHistory" }),
);

export type PropertyValueHistory = {
  readonly entityPropertyReference: EntityPropertyReference;
  readonly values?: ReadonlyArray<PropertyValue>;
};

export const PropertyLatestValueMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PropertyLatestValue).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "PropertyLatestValueMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PropertyLatestValueMap = Readonly<
  Record<typeof Schema_String.Type, PropertyLatestValue>
>;

export const PropertyDefinitionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataType: Schema_optionalKey(optionalRestJsonMember(DataType)),
    isRequiredInEntity: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    isExternalId: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    isStoredExternally: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    isTimeSeries: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    defaultValue: Schema_optionalKey(optionalRestJsonMember(DataValue)),
    configuration: Schema_optionalKey(optionalRestJsonMember(Configuration)),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "PropertyDefinitionRequest" }),
);

export type PropertyDefinitionRequest = {
  readonly dataType?: DataType;
  readonly isRequiredInEntity?: typeof Schema_Boolean.Type;
  readonly isExternalId?: typeof Schema_Boolean.Type;
  readonly isStoredExternally?: typeof Schema_Boolean.Type;
  readonly isTimeSeries?: typeof Schema_Boolean.Type;
  readonly defaultValue?: DataValue;
  readonly configuration?: Configuration;
  readonly displayName?: typeof Schema_String.Type;
};

export const PropertyDefinitionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataType: DataType,
    isTimeSeries: Schema_Boolean,
    isRequiredInEntity: Schema_Boolean,
    isExternalId: Schema_Boolean,
    isStoredExternally: Schema_Boolean,
    isImported: Schema_Boolean,
    isFinal: Schema_Boolean,
    isInherited: Schema_Boolean,
    defaultValue: Schema_optionalKey(optionalRestJsonMember(DataValue)),
    configuration: Schema_optionalKey(optionalRestJsonMember(Configuration)),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "PropertyDefinitionResponse" }),
);

export type PropertyDefinitionResponse = {
  readonly dataType: DataType;
  readonly isTimeSeries: typeof Schema_Boolean.Type;
  readonly isRequiredInEntity: typeof Schema_Boolean.Type;
  readonly isExternalId: typeof Schema_Boolean.Type;
  readonly isStoredExternally: typeof Schema_Boolean.Type;
  readonly isImported: typeof Schema_Boolean.Type;
  readonly isFinal: typeof Schema_Boolean.Type;
  readonly isInherited: typeof Schema_Boolean.Type;
  readonly defaultValue?: DataValue;
  readonly configuration?: Configuration;
  readonly displayName?: typeof Schema_String.Type;
};

export const FunctionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FunctionRequest).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "FunctionsRequest",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FunctionsRequest = Readonly<
  Record<typeof Schema_String.Type, FunctionRequest>
>;

export const FunctionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FunctionResponse).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "FunctionsResponse",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FunctionsResponse = Readonly<
  Record<typeof Schema_String.Type, FunctionResponse>
>;

export const SourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: SourceType,
    s3Configuration: Schema_optionalKey(
      optionalRestJsonMember(S3SourceConfiguration),
    ),
    iotSiteWiseConfiguration: Schema_optionalKey(
      optionalRestJsonMember(IotSiteWiseSourceConfiguration),
    ),
    iotTwinMakerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(IotTwinMakerSourceConfiguration),
    ),
  }).annotate({ identifier: "SourceConfiguration" }),
);

export type SourceConfiguration = {
  readonly type: SourceType;
  readonly s3Configuration?: S3SourceConfiguration;
  readonly iotSiteWiseConfiguration?: IotSiteWiseSourceConfiguration;
  readonly iotTwinMakerConfiguration?: IotTwinMakerSourceConfiguration;
};

export const ListMetadataTransferJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metadataTransferJobSummaries: Schema_Array(MetadataTransferJobSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(17880),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type ListMetadataTransferJobsResponseContent = {
  readonly metadataTransferJobSummaries: ReadonlyArray<MetadataTransferJobSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListComponentTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      componentTypeSummaries: Schema_Array(ComponentTypeSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(17880),
            schemaPattern_4,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(200).annotate({
              expected: "a value less than or equal to 200",
            }),
          ),
        ),
      ),
    }),
  );

export type ListComponentTypesResponseContent = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly componentTypeSummaries: ReadonlyArray<ComponentTypeSummary>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListEntitiesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      entitySummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EntitySummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(17880),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type ListEntitiesResponseContent = {
  readonly entitySummaries?: ReadonlyArray<EntitySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSyncJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      syncJobSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SyncJobSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(17880),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type ListSyncJobsResponseContent = {
  readonly syncJobSummaries?: ReadonlyArray<SyncJobSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSyncResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      syncResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SyncResourceSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(17880),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type ListSyncResourcesResponseContent = {
  readonly syncResources?: ReadonlyArray<SyncResourceSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListComponentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      componentSummaries: Schema_Array(ComponentSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(17880),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type ListComponentsResponseContent = {
  readonly componentSummaries: ReadonlyArray<ComponentSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CompositeComponentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ComponentSummary).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "CompositeComponentResponse",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CompositeComponentResponse = Readonly<
  Record<typeof Schema_String.Type, ComponentSummary>
>;

export const GetPropertyValueRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_14,
        ),
      ),
    ),
    componentPath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_15,
        ),
      ),
    ),
    componentTypeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    entityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    selectedProperties: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(17880),
          schemaPattern_4,
        ),
      ),
    ),
    propertyGroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_14,
        ),
      ),
    ),
    tabularConditions: Schema_optionalKey(
      optionalRestJsonMember(TabularConditions),
    ),
  }),
);

export type GetPropertyValueRequest = {
  readonly componentName?: typeof Schema_String.Type;
  readonly componentPath?: typeof Schema_String.Type;
  readonly componentTypeId?: typeof Schema_String.Type;
  readonly entityId?: typeof Schema_String.Type;
  readonly selectedProperties: ReadonlyArray<typeof Schema_String.Type>;
  readonly workspaceId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly propertyGroupName?: typeof Schema_String.Type;
  readonly tabularConditions?: TabularConditions;
};

export const BatchPutPropertyValuesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      entries: Schema_Array(PropertyValueEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
);

export type BatchPutPropertyValuesRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly entries: ReadonlyArray<PropertyValueEntry>;
};

export const BatchPutPropertyError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
    errorMessage: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
    entry: PropertyValueEntry,
  }).annotate({ identifier: "BatchPutPropertyError" }),
);

export type BatchPutPropertyError = {
  readonly errorCode: typeof Schema_String.Type;
  readonly errorMessage: typeof Schema_String.Type;
  readonly entry: PropertyValueEntry;
};

export const GetPropertyValueHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      propertyValues: Schema_Array(PropertyValueHistory),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(17880),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type GetPropertyValueHistoryResponseContent = {
  readonly propertyValues: ReadonlyArray<PropertyValueHistory>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetPropertyValueResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      propertyValues: Schema_optionalKey(
        optionalRestJsonMember(PropertyLatestValueMap),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(17880),
            schemaPattern_4,
          ),
        ),
      ),
      tabularPropertyValues: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_Array(PropertyTableValue))),
      ),
    }),
);

export type GetPropertyValueResponseContent = {
  readonly propertyValues?: PropertyLatestValueMap;
  readonly nextToken?: typeof Schema_String.Type;
  readonly tabularPropertyValues?: ReadonlyArray<
    ReadonlyArray<PropertyTableValue>
  >;
};

export const PropertyDefinitionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PropertyDefinitionRequest).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "PropertyDefinitionsRequest",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PropertyDefinitionsRequest = Readonly<
  Record<typeof Schema_String.Type, PropertyDefinitionRequest>
>;

export const PropertyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    definition: Schema_optionalKey(
      optionalRestJsonMember(PropertyDefinitionRequest),
    ),
    value: Schema_optionalKey(optionalRestJsonMember(DataValue)),
    updateType: Schema_optionalKey(optionalRestJsonMember(PropertyUpdateType)),
  }).annotate({ identifier: "PropertyRequest" }),
);

export type PropertyRequest = {
  readonly definition?: PropertyDefinitionRequest;
  readonly value?: DataValue;
  readonly updateType?: PropertyUpdateType;
};

export const PropertyDefinitionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, PropertyDefinitionResponse).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_14,
        ),
      ).annotate({
        identifier: "PropertyDefinitionsResponse",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type PropertyDefinitionsResponse = Readonly<
  Record<typeof Schema_String.Type, PropertyDefinitionResponse>
>;

export const PropertySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    definition: Schema_optionalKey(
      optionalRestJsonMember(PropertyDefinitionResponse),
    ),
    propertyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_14,
    ),
    value: Schema_optionalKey(optionalRestJsonMember(DataValue)),
    areAllPropertyValuesReturned: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "PropertySummary" }),
);

export type PropertySummary = {
  readonly definition?: PropertyDefinitionResponse;
  readonly propertyName: typeof Schema_String.Type;
  readonly value?: DataValue;
  readonly areAllPropertyValuesReturned?: typeof Schema_Boolean.Type;
};

export const PropertyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    definition: Schema_optionalKey(
      optionalRestJsonMember(PropertyDefinitionResponse),
    ),
    value: Schema_optionalKey(optionalRestJsonMember(DataValue)),
    areAllPropertyValuesReturned: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "PropertyResponse" }),
);

export type PropertyResponse = {
  readonly definition?: PropertyDefinitionResponse;
  readonly value?: DataValue;
  readonly areAllPropertyValuesReturned?: typeof Schema_Boolean.Type;
};

export const CreateMetadataTransferJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metadataTransferJobId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      sources: Schema_Array(SourceConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      destination: DestinationConfiguration,
    }),
  );

export type CreateMetadataTransferJobRequest = {
  readonly metadataTransferJobId?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly sources: ReadonlyArray<SourceConfiguration>;
  readonly destination: DestinationConfiguration;
};

export const GetMetadataTransferJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metadataTransferJobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      sources: Schema_Array(SourceConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      destination: DestinationConfiguration,
      metadataTransferJobRole: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_11,
      ),
      reportUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      creationDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: MetadataTransferJobStatus,
      progress: Schema_optionalKey(
        optionalRestJsonMember(MetadataTransferJobProgress),
      ),
    }),
  );

export type GetMetadataTransferJobResponseContent = {
  readonly metadataTransferJobId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly sources: ReadonlyArray<SourceConfiguration>;
  readonly destination: DestinationConfiguration;
  readonly metadataTransferJobRole: typeof Schema_String.Type;
  readonly reportUrl?: typeof Schema_String.Type;
  readonly creationDateTime: typeof Schema_Number.Type;
  readonly updateDateTime: typeof Schema_Number.Type;
  readonly status: MetadataTransferJobStatus;
  readonly progress?: MetadataTransferJobProgress;
};

export const BatchPutPropertyErrorEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errors: Schema_Array(BatchPutPropertyError).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "BatchPutPropertyErrorEntry" }),
);

export type BatchPutPropertyErrorEntry = {
  readonly errors: ReadonlyArray<BatchPutPropertyError>;
};

export const CreateComponentTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    isSingleton: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    componentTypeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    propertyDefinitions: Schema_optionalKey(
      optionalRestJsonMember(PropertyDefinitionsRequest),
    ),
    extendsFrom: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
    ),
    functions: Schema_optionalKey(optionalRestJsonMember(FunctionsRequest)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    propertyGroups: Schema_optionalKey(
      optionalRestJsonMember(PropertyGroupsRequest),
    ),
    componentTypeName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    compositeComponentTypes: Schema_optionalKey(
      optionalRestJsonMember(CompositeComponentTypesRequest),
    ),
  }),
);

export type CreateComponentTypeRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly isSingleton?: typeof Schema_Boolean.Type;
  readonly componentTypeId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly propertyDefinitions?: PropertyDefinitionsRequest;
  readonly extendsFrom?: ReadonlyArray<typeof Schema_String.Type>;
  readonly functions?: FunctionsRequest;
  readonly tags?: TagMap;
  readonly propertyGroups?: PropertyGroupsRequest;
  readonly componentTypeName?: typeof Schema_String.Type;
  readonly compositeComponentTypes?: CompositeComponentTypesRequest;
};

export const UpdateComponentTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    isSingleton: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    componentTypeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    propertyDefinitions: Schema_optionalKey(
      optionalRestJsonMember(PropertyDefinitionsRequest),
    ),
    extendsFrom: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
    ),
    functions: Schema_optionalKey(optionalRestJsonMember(FunctionsRequest)),
    propertyGroups: Schema_optionalKey(
      optionalRestJsonMember(PropertyGroupsRequest),
    ),
    componentTypeName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    compositeComponentTypes: Schema_optionalKey(
      optionalRestJsonMember(CompositeComponentTypesRequest),
    ),
  }),
);

export type UpdateComponentTypeRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly isSingleton?: typeof Schema_Boolean.Type;
  readonly componentTypeId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly propertyDefinitions?: PropertyDefinitionsRequest;
  readonly extendsFrom?: ReadonlyArray<typeof Schema_String.Type>;
  readonly functions?: FunctionsRequest;
  readonly propertyGroups?: PropertyGroupsRequest;
  readonly componentTypeName?: typeof Schema_String.Type;
  readonly compositeComponentTypes?: CompositeComponentTypesRequest;
};

export const PropertyRequests = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PropertyRequest).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "PropertyRequests",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PropertyRequests = Readonly<
  Record<typeof Schema_String.Type, PropertyRequest>
>;

export const GetComponentTypeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      isSingleton: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      componentTypeId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      propertyDefinitions: Schema_optionalKey(
        optionalRestJsonMember(PropertyDefinitionsResponse),
      ),
      extendsFrom: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
              schemaPattern_3,
            ),
          ),
        ),
      ),
      functions: Schema_optionalKey(optionalRestJsonMember(FunctionsResponse)),
      creationDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      isAbstract: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      isSchemaInitialized: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(Status)),
      propertyGroups: Schema_optionalKey(
        optionalRestJsonMember(PropertyGroupsResponse),
      ),
      syncSource: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      componentTypeName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_5,
          ),
        ),
      ),
      compositeComponentTypes: Schema_optionalKey(
        optionalRestJsonMember(CompositeComponentTypesResponse),
      ),
    }),
);

export type GetComponentTypeResponseContent = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly isSingleton?: typeof Schema_Boolean.Type;
  readonly componentTypeId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly propertyDefinitions?: PropertyDefinitionsResponse;
  readonly extendsFrom?: ReadonlyArray<typeof Schema_String.Type>;
  readonly functions?: FunctionsResponse;
  readonly creationDateTime: typeof Schema_Number.Type;
  readonly updateDateTime: typeof Schema_Number.Type;
  readonly arn: typeof Schema_String.Type;
  readonly isAbstract?: typeof Schema_Boolean.Type;
  readonly isSchemaInitialized?: typeof Schema_Boolean.Type;
  readonly status?: Status;
  readonly propertyGroups?: PropertyGroupsResponse;
  readonly syncSource?: typeof Schema_String.Type;
  readonly componentTypeName?: typeof Schema_String.Type;
  readonly compositeComponentTypes?: CompositeComponentTypesResponse;
};

export const ListPropertiesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      propertySummaries: Schema_Array(PropertySummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(17880),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type ListPropertiesResponseContent = {
  readonly propertySummaries: ReadonlyArray<PropertySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const PropertyResponses = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PropertyResponse).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "PropertyResponses",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PropertyResponses = Readonly<
  Record<typeof Schema_String.Type, PropertyResponse>
>;

export const BatchPutPropertyValuesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errorEntries: Schema_Array(BatchPutPropertyErrorEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
  );

export type BatchPutPropertyValuesResponseContent = {
  readonly errorEntries: ReadonlyArray<BatchPutPropertyErrorEntry>;
};

export const ComponentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    componentTypeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    properties: Schema_optionalKey(optionalRestJsonMember(PropertyRequests)),
    propertyGroups: Schema_optionalKey(
      optionalRestJsonMember(ComponentPropertyGroupRequests),
    ),
  }).annotate({ identifier: "ComponentRequest" }),
);

export type ComponentRequest = {
  readonly description?: typeof Schema_String.Type;
  readonly componentTypeId?: typeof Schema_String.Type;
  readonly properties?: PropertyRequests;
  readonly propertyGroups?: ComponentPropertyGroupRequests;
};

export const CompositeComponentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    properties: Schema_optionalKey(optionalRestJsonMember(PropertyRequests)),
    propertyGroups: Schema_optionalKey(
      optionalRestJsonMember(ComponentPropertyGroupRequests),
    ),
  }).annotate({ identifier: "CompositeComponentRequest" }),
);

export type CompositeComponentRequest = {
  readonly description?: typeof Schema_String.Type;
  readonly properties?: PropertyRequests;
  readonly propertyGroups?: ComponentPropertyGroupRequests;
};

export const ComponentUpdateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    updateType: Schema_optionalKey(optionalRestJsonMember(ComponentUpdateType)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    componentTypeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    propertyUpdates: Schema_optionalKey(
      optionalRestJsonMember(PropertyRequests),
    ),
    propertyGroupUpdates: Schema_optionalKey(
      optionalRestJsonMember(ComponentPropertyGroupRequests),
    ),
  }).annotate({ identifier: "ComponentUpdateRequest" }),
);

export type ComponentUpdateRequest = {
  readonly updateType?: ComponentUpdateType;
  readonly description?: typeof Schema_String.Type;
  readonly componentTypeId?: typeof Schema_String.Type;
  readonly propertyUpdates?: PropertyRequests;
  readonly propertyGroupUpdates?: ComponentPropertyGroupRequests;
};

export const CompositeComponentUpdateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      updateType: Schema_optionalKey(
        optionalRestJsonMember(ComponentUpdateType),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      propertyUpdates: Schema_optionalKey(
        optionalRestJsonMember(PropertyRequests),
      ),
      propertyGroupUpdates: Schema_optionalKey(
        optionalRestJsonMember(ComponentPropertyGroupRequests),
      ),
    }).annotate({ identifier: "CompositeComponentUpdateRequest" }),
);

export type CompositeComponentUpdateRequest = {
  readonly updateType?: ComponentUpdateType;
  readonly description?: typeof Schema_String.Type;
  readonly propertyUpdates?: PropertyRequests;
  readonly propertyGroupUpdates?: ComponentPropertyGroupRequests;
};

export const ComponentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_14,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    componentTypeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(Status)),
    definedIn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    properties: Schema_optionalKey(optionalRestJsonMember(PropertyResponses)),
    propertyGroups: Schema_optionalKey(
      optionalRestJsonMember(ComponentPropertyGroupResponses),
    ),
    syncSource: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    areAllPropertiesReturned: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    compositeComponents: Schema_optionalKey(
      optionalRestJsonMember(CompositeComponentResponse),
    ),
    areAllCompositeComponentsReturned: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "ComponentResponse" }),
);

export type ComponentResponse = {
  readonly componentName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly componentTypeId?: typeof Schema_String.Type;
  readonly status?: Status;
  readonly definedIn?: typeof Schema_String.Type;
  readonly properties?: PropertyResponses;
  readonly propertyGroups?: ComponentPropertyGroupResponses;
  readonly syncSource?: typeof Schema_String.Type;
  readonly areAllPropertiesReturned?: typeof Schema_Boolean.Type;
  readonly compositeComponents?: CompositeComponentResponse;
  readonly areAllCompositeComponentsReturned?: typeof Schema_Boolean.Type;
};

export const ComponentsMapRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ComponentRequest).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "ComponentsMapRequest",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ComponentsMapRequest = Readonly<
  Record<typeof Schema_String.Type, ComponentRequest>
>;

export const CompositeComponentsMapRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, CompositeComponentRequest).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_15,
        ),
      ).annotate({
        identifier: "CompositeComponentsMapRequest",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type CompositeComponentsMapRequest = Readonly<
  Record<typeof Schema_String.Type, CompositeComponentRequest>
>;

export const ComponentUpdatesMapRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ComponentUpdateRequest).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "ComponentUpdatesMapRequest",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ComponentUpdatesMapRequest = Readonly<
  Record<typeof Schema_String.Type, ComponentUpdateRequest>
>;

export const CompositeComponentUpdatesMapRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, CompositeComponentUpdateRequest).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_15,
        ),
      ).annotate({
        identifier: "CompositeComponentUpdatesMapRequest",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type CompositeComponentUpdatesMapRequest = Readonly<
  Record<typeof Schema_String.Type, CompositeComponentUpdateRequest>
>;

export const ComponentsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ComponentResponse).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "ComponentsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ComponentsMap = Readonly<
  Record<typeof Schema_String.Type, ComponentResponse>
>;

export const CreateEntityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    entityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    entityName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_7,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    components: Schema_optionalKey(
      optionalRestJsonMember(ComponentsMapRequest),
    ),
    compositeComponents: Schema_optionalKey(
      optionalRestJsonMember(CompositeComponentsMapRequest),
    ),
    parentEntityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateEntityRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly entityId?: typeof Schema_String.Type;
  readonly entityName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly components?: ComponentsMapRequest;
  readonly compositeComponents?: CompositeComponentsMapRequest;
  readonly parentEntityId?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const UpdateEntityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    entityId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
    entityName: Schema_optionalKey(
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
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    componentUpdates: Schema_optionalKey(
      optionalRestJsonMember(ComponentUpdatesMapRequest),
    ),
    compositeComponentUpdates: Schema_optionalKey(
      optionalRestJsonMember(CompositeComponentUpdatesMapRequest),
    ),
    parentEntityUpdate: Schema_optionalKey(
      optionalRestJsonMember(ParentEntityUpdateRequest),
    ),
  }),
);

export type UpdateEntityRequest = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly entityId: typeof Schema_String.Type;
  readonly entityName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly componentUpdates?: ComponentUpdatesMapRequest;
  readonly compositeComponentUpdates?: CompositeComponentUpdatesMapRequest;
  readonly parentEntityUpdate?: ParentEntityUpdateRequest;
};

export const GetEntityResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entityId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
    entityName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_7,
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    status: Status,
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    components: Schema_optionalKey(optionalRestJsonMember(ComponentsMap)),
    parentEntityId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_8,
    ),
    hasChildEntities: Schema_Boolean,
    creationDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    syncSource: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    areAllComponentsReturned: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type GetEntityResponseContent = {
  readonly entityId: typeof Schema_String.Type;
  readonly entityName: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status: Status;
  readonly workspaceId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly components?: ComponentsMap;
  readonly parentEntityId: typeof Schema_String.Type;
  readonly hasChildEntities: typeof Schema_Boolean.Type;
  readonly creationDateTime: typeof Schema_Number.Type;
  readonly updateDateTime: typeof Schema_Number.Type;
  readonly syncSource?: typeof Schema_String.Type;
  readonly areAllComponentsReturned?: typeof Schema_Boolean.Type;
};

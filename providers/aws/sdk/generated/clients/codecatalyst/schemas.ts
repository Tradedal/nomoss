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
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]+(?:[-_\\.][a-zA-Z0-9]+)*$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]+(?:[-_\\. ][a-zA-Z0-9]+)*$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]+(?:[-_a-zA-Z0-9.,;:/\\+=?&$% \\n\t\\r])*$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!.*[.]git$)[\\w\\-.]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(us(?:-gov)?|af|ap|ca|cn|eu|sa)-(central|(?:north|south)?(?:east|west)?)-(\\d+)$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]{3,100}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^$|^[a-zA-Z0-9]+(?:[-_\\.][a-zA-Z0-9]+)*$", "u"),
  ),
);

export const CreateAccessTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    expiresTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }),
);

export type CreateAccessTokenRequest = typeof CreateAccessTokenRequest.Type;

export const CreateAccessTokenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      secret: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(4000),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      expiresTime: Schema_String.annotate({ format: "date-time" }),
      accessTokenId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
      ),
    }),
  );

export type CreateAccessTokenResponseContent =
  typeof CreateAccessTokenResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const CreateDevEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      id: Schema_String.check(schemaPattern_2),
      vpcConnectionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type CreateDevEnvironmentResponseContent =
  typeof CreateDevEnvironmentResponseContent.Type;

export const CreateProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    displayName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_3,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type CreateProjectRequest = typeof CreateProjectRequest.Type;

export const CreateProjectResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      spaceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern,
          ),
        ),
      ),
      name: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      displayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateProjectResponseContent =
  typeof CreateProjectResponseContent.Type;

export const CreateSourceRepositoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
    }),
);

export type CreateSourceRepositoryRequest =
  typeof CreateSourceRepositoryRequest.Type;

export const CreateSourceRepositoryResponseContent =
  CreateSourceRepositoryRequest;

export type CreateSourceRepositoryResponseContent =
  typeof CreateSourceRepositoryResponseContent.Type;

export const CreateSourceRepositoryBranchRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      sourceRepositoryName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      headCommitId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateSourceRepositoryBranchRequest =
  typeof CreateSourceRepositoryBranchRequest.Type;

export const CreateSourceRepositoryBranchResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ref: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      lastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      headCommitId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateSourceRepositoryBranchResponseContent =
  typeof CreateSourceRepositoryBranchResponseContent.Type;

export const DeleteAccessTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(36)),
  }),
);

export type DeleteAccessTokenRequest = typeof DeleteAccessTokenRequest.Type;

export const DeleteDevEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      id: Schema_String.check(schemaPattern_2),
    }),
);

export type DeleteDevEnvironmentRequest =
  typeof DeleteDevEnvironmentRequest.Type;

export const DeleteDevEnvironmentResponseContent = DeleteDevEnvironmentRequest;

export type DeleteDevEnvironmentResponseContent =
  typeof DeleteDevEnvironmentResponseContent.Type;

export const DeleteProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
  }),
);

export type DeleteProjectRequest = typeof DeleteProjectRequest.Type;

export const DeleteProjectResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      displayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DeleteProjectResponseContent =
  typeof DeleteProjectResponseContent.Type;

export const DeleteSourceRepositoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
    }),
);

export type DeleteSourceRepositoryRequest =
  typeof DeleteSourceRepositoryRequest.Type;

export const DeleteSourceRepositoryResponseContent =
  DeleteSourceRepositoryRequest;

export type DeleteSourceRepositoryResponseContent =
  typeof DeleteSourceRepositoryResponseContent.Type;

export const DeleteSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
  }),
);

export type DeleteSpaceRequest = typeof DeleteSpaceRequest.Type;

export const DeleteSpaceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    displayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DeleteSpaceResponseContent = typeof DeleteSpaceResponseContent.Type;

export const GetDevEnvironmentRequest = DeleteDevEnvironmentRequest;

export type GetDevEnvironmentRequest = typeof GetDevEnvironmentRequest.Type;

export const GetProjectRequest = DeleteProjectRequest;

export type GetProjectRequest = typeof GetProjectRequest.Type;

export const GetProjectResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
          schemaPattern,
        ),
      ),
    ),
    name: Schema_String,
    displayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetProjectResponseContent = typeof GetProjectResponseContent.Type;

export const GetSourceRepositoryRequest = DeleteSourceRepositoryRequest;

export type GetSourceRepositoryRequest = typeof GetSourceRepositoryRequest.Type;

export const GetSourceRepositoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      lastUpdatedTime: Schema_String.annotate({ format: "date-time" }),
      createdTime: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type GetSourceRepositoryResponseContent =
  typeof GetSourceRepositoryResponseContent.Type;

export const GetSourceRepositoryCloneUrlsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      sourceRepositoryName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
    }),
  );

export type GetSourceRepositoryCloneUrlsRequest =
  typeof GetSourceRepositoryCloneUrlsRequest.Type;

export const GetSourceRepositoryCloneUrlsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      https: Schema_String,
    }),
  );

export type GetSourceRepositoryCloneUrlsResponseContent =
  typeof GetSourceRepositoryCloneUrlsResponseContent.Type;

export const GetSpaceRequest = DeleteSpaceRequest;

export type GetSpaceRequest = typeof GetSpaceRequest.Type;

export const GetSpaceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    regionName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(16),
      schemaPattern_6,
    ),
    displayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetSpaceResponseContent = typeof GetSpaceResponseContent.Type;

export const GetSubscriptionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
  }),
);

export type GetSubscriptionRequest = typeof GetSubscriptionRequest.Type;

export const GetSubscriptionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      subscriptionType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      awsAccountName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern,
          ),
        ),
      ),
      pendingSubscriptionType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      pendingSubscriptionStartTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type GetSubscriptionResponseContent =
  typeof GetSubscriptionResponseContent.Type;

export const GetUserDetailsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    userName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type GetUserDetailsRequest = typeof GetUserDetailsRequest.Type;

export const GetWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    id: Schema_String.check(schemaPattern_2),
    projectName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
  }),
);

export type GetWorkflowRequest = typeof GetWorkflowRequest.Type;

export const GetWorkflowRunRequest = GetWorkflowRequest;

export type GetWorkflowRunRequest = typeof GetWorkflowRunRequest.Type;

export const ListAccessTokensRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10000),
        ),
      ),
    ),
  }),
);

export type ListAccessTokensRequest = typeof ListAccessTokensRequest.Type;

export const ListDevEnvironmentSessionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      devEnvironmentId: Schema_String.check(schemaPattern_2),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10000),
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
            Schema_isLessThanOrEqualTo(200).annotate({
              expected: "a value less than or equal to 200",
            }),
          ),
        ),
      ),
    }),
  );

export type ListDevEnvironmentSessionsRequest =
  typeof ListDevEnvironmentSessionsRequest.Type;

export const ListEventLogsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    startTime: Schema_String.annotate({ format: "date-time" }),
    endTime: Schema_String.annotate({ format: "date-time" }),
    eventName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10000),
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
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type ListEventLogsRequest = typeof ListEventLogsRequest.Type;

export const ListSourceRepositoriesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10000),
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
            Schema_isLessThanOrEqualTo(200).annotate({
              expected: "a value less than or equal to 200",
            }),
          ),
        ),
      ),
    }),
);

export type ListSourceRepositoriesRequest =
  typeof ListSourceRepositoriesRequest.Type;

export const ListSourceRepositoryBranchesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      sourceRepositoryName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10000),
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
            Schema_isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }),
  );

export type ListSourceRepositoryBranchesRequest =
  typeof ListSourceRepositoryBranchesRequest.Type;

export const ListSpacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10000),
        ),
      ),
    ),
  }),
);

export type ListSpacesRequest = typeof ListSpacesRequest.Type;

export const StartWorkflowRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    projectName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    workflowId: Schema_String.check(schemaPattern_2),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type StartWorkflowRunRequest = typeof StartWorkflowRunRequest.Type;

export const StartWorkflowRunResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      id: Schema_String.check(schemaPattern_2),
      workflowId: Schema_String.check(schemaPattern_2),
    }),
);

export type StartWorkflowRunResponseContent =
  typeof StartWorkflowRunResponseContent.Type;

export const StopDevEnvironmentRequest = DeleteDevEnvironmentRequest;

export type StopDevEnvironmentRequest = typeof StopDevEnvironmentRequest.Type;

export const StopDevEnvironmentSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      id: Schema_String.check(schemaPattern_2),
      sessionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(96),
      ),
    }),
  );

export type StopDevEnvironmentSessionRequest =
  typeof StopDevEnvironmentSessionRequest.Type;

export const StopDevEnvironmentSessionResponseContent =
  StopDevEnvironmentSessionRequest;

export type StopDevEnvironmentSessionResponseContent =
  typeof StopDevEnvironmentSessionResponseContent.Type;

export const UpdateProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type UpdateProjectRequest = typeof UpdateProjectRequest.Type;

export const UpdateProjectResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      spaceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern,
          ),
        ),
      ),
      displayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateProjectResponseContent =
  typeof UpdateProjectResponseContent.Type;

export const UpdateSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type UpdateSpaceRequest = typeof UpdateSpaceRequest.Type;

export const UpdateSpaceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
          schemaPattern,
        ),
      ),
    ),
    displayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateSpaceResponseContent = typeof UpdateSpaceResponseContent.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const VerifySessionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      identity: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }),
);

export type VerifySessionResponseContent =
  typeof VerifySessionResponseContent.Type;

export const RepositoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    branchName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
  }).annotate({ identifier: "RepositoryInput" }),
);

export type RepositoryInput = typeof RepositoryInput.Type;

export const IdeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    runtime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(400)),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
  }).annotate({ identifier: "IdeConfiguration" }),
);

export type IdeConfiguration = typeof IdeConfiguration.Type;

export const InstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InstanceType" }),
);

export type InstanceType = typeof InstanceType.Type;

export const PersistentStorageConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sizeInGiB: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(64).annotate({
          expected: "a value less than or equal to 64",
        }),
      ),
    }).annotate({ identifier: "PersistentStorageConfiguration" }),
);

export type PersistentStorageConfiguration =
  typeof PersistentStorageConfiguration.Type;

export const DevEnvironmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DevEnvironmentStatus" }),
);

export type DevEnvironmentStatus = typeof DevEnvironmentStatus.Type;

export const DevEnvironmentRepositorySummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      repositoryName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      branchName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
    }).annotate({ identifier: "DevEnvironmentRepositorySummary" }),
);

export type DevEnvironmentRepositorySummary =
  typeof DevEnvironmentRepositorySummary.Type;

export const Ide = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    runtime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(400)),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
  }).annotate({ identifier: "Ide" }),
);

export type Ide = typeof Ide.Type;

export const PersistentStorage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sizeInGiB: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(64).annotate({
        expected: "a value less than or equal to 64",
      }),
    ),
  }).annotate({ identifier: "PersistentStorage" }),
);

export type PersistentStorage = typeof PersistentStorage.Type;

export const EmailAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    email: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    verified: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "EmailAddress" }),
);

export type EmailAddress = typeof EmailAddress.Type;

export const WorkflowDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_String,
  }).annotate({ identifier: "WorkflowDefinition" }),
);

export type WorkflowDefinition = typeof WorkflowDefinition.Type;

export const WorkflowRunMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkflowRunMode" }),
);

export type WorkflowRunMode = typeof WorkflowRunMode.Type;

export const WorkflowStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkflowStatus" }),
);

export type WorkflowStatus = typeof WorkflowStatus.Type;

export const WorkflowRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkflowRunStatus" }),
);

export type WorkflowRunStatus = typeof WorkflowRunStatus.Type;

export const WorkflowRunStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "WorkflowRunStatusReason" }),
);

export type WorkflowRunStatusReason = typeof WorkflowRunStatusReason.Type;

export const AccessTokenSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(36)),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    expiresTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "AccessTokenSummary" }),
);

export type AccessTokenSummary = typeof AccessTokenSummary.Type;

export const DevEnvironmentSessionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      devEnvironmentId: Schema_String.check(schemaPattern_2),
      startedTime: Schema_String.annotate({ format: "date-time" }),
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(96),
      ),
    }).annotate({ identifier: "DevEnvironmentSessionSummary" }),
);

export type DevEnvironmentSessionSummary =
  typeof DevEnvironmentSessionSummary.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String,
    values: Schema_Array(Schema_String),
    comparisonOperator: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const ProjectSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    displayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ProjectSummary" }),
);

export type ProjectSummary = typeof ProjectSummary.Type;

export const ListSourceRepositoriesItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_2),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    lastUpdatedTime: Schema_String.annotate({ format: "date-time" }),
    createdTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ListSourceRepositoriesItem" }),
);

export type ListSourceRepositoriesItem = typeof ListSourceRepositoriesItem.Type;

export const ListSourceRepositoryBranchesItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ref: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      lastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      headCommitId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ListSourceRepositoryBranchesItem" }),
  );

export type ListSourceRepositoryBranchesItem =
  typeof ListSourceRepositoryBranchesItem.Type;

export const SpaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    regionName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(16),
      schemaPattern_6,
    ),
    displayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SpaceSummary" }),
);

export type SpaceSummary = typeof SpaceSummary.Type;

export const WorkflowRunSortCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "WorkflowRunSortCriteria" }),
);

export type WorkflowRunSortCriteria = typeof WorkflowRunSortCriteria.Type;

export const WorkflowSortCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "WorkflowSortCriteria" }),
);

export type WorkflowSortCriteria = typeof WorkflowSortCriteria.Type;

export const DevEnvironmentAccessDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      streamUrl: Schema_String.annotate({ format: "password" }),
      tokenValue: Schema_String.annotate({ format: "password" }),
    }).annotate({
      identifier: "DevEnvironmentAccessDetails",
      format: "password",
    }),
);

export type DevEnvironmentAccessDetails =
  typeof DevEnvironmentAccessDetails.Type;

export const OperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OperationType" }),
);

export type OperationType = typeof OperationType.Type;

export const ProjectInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    projectId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ProjectInformation" }),
);

export type ProjectInformation = typeof ProjectInformation.Type;

export const EventPayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    data: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EventPayload" }),
);

export type EventPayload = typeof EventPayload.Type;

export const FilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterKey" }),
);

export type FilterKey = typeof FilterKey.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = typeof ComparisonOperator.Type;

export const WorkflowDefinitionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_String,
  }).annotate({ identifier: "WorkflowDefinitionSummary" }),
);

export type WorkflowDefinitionSummary = typeof WorkflowDefinitionSummary.Type;

export const DevEnvironmentSessionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DevEnvironmentSessionType" }),
);

export type DevEnvironmentSessionType = typeof DevEnvironmentSessionType.Type;

export const ExecuteCommandSessionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      command: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      arguments: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "ExecuteCommandSessionConfiguration" }),
  );

export type ExecuteCommandSessionConfiguration =
  typeof ExecuteCommandSessionConfiguration.Type;

export const UserType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserType" }),
);

export type UserType = typeof UserType.Type;

export const StartDevEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    projectName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    id: Schema_String.check(schemaPattern_2),
    ides: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IdeConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    instanceType: Schema_optionalKey(optionalRestJsonMember(InstanceType)),
    inactivityTimeoutMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1200).annotate({
            expected: "a value less than or equal to 1200",
          }),
        ),
      ),
    ),
  }),
);

export type StartDevEnvironmentRequest = typeof StartDevEnvironmentRequest.Type;

export const UpdateDevEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      id: Schema_String.check(schemaPattern_2),
      alias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_8),
        ),
      ),
      ides: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IdeConfiguration).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      instanceType: Schema_optionalKey(optionalRestJsonMember(InstanceType)),
      inactivityTimeoutMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1200).annotate({
              expected: "a value less than or equal to 1200",
            }),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
);

export type UpdateDevEnvironmentRequest =
  typeof UpdateDevEnvironmentRequest.Type;

export const UpdateDevEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(schemaPattern_2),
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      alias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      ides: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IdeConfiguration).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      instanceType: Schema_optionalKey(optionalRestJsonMember(InstanceType)),
      inactivityTimeoutMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1200).annotate({
              expected: "a value less than or equal to 1200",
            }),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
  );

export type UpdateDevEnvironmentResponseContent =
  typeof UpdateDevEnvironmentResponseContent.Type;

export const CreateDevEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      repositories: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RepositoryInput)),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      alias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      ides: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IdeConfiguration).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      instanceType: InstanceType,
      inactivityTimeoutMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1200).annotate({
              expected: "a value less than or equal to 1200",
            }),
          ),
        ),
      ),
      persistentStorage: PersistentStorageConfiguration,
      vpcConnectionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type CreateDevEnvironmentRequest =
  typeof CreateDevEnvironmentRequest.Type;

export const StartDevEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      id: Schema_String.check(schemaPattern_2),
      status: DevEnvironmentStatus,
    }),
  );

export type StartDevEnvironmentResponseContent =
  typeof StartDevEnvironmentResponseContent.Type;

export const StopDevEnvironmentResponseContent =
  StartDevEnvironmentResponseContent;

export type StopDevEnvironmentResponseContent =
  typeof StopDevEnvironmentResponseContent.Type;

export const GetDevEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      id: Schema_String.check(schemaPattern_2),
      lastUpdatedTime: Schema_String.annotate({ format: "date-time" }),
      creatorId: Schema_String.check(Schema_isMaxCodePoints(1024)),
      status: DevEnvironmentStatus,
      statusReason: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1024)),
        ),
      ),
      repositories: Schema_Array(DevEnvironmentRepositorySummary),
      alias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(128)),
        ),
      ),
      ides: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Ide).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
        ),
      ),
      instanceType: InstanceType,
      inactivityTimeoutMinutes: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1200).annotate({
          expected: "a value less than or equal to 1200",
        }),
      ),
      persistentStorage: PersistentStorage,
      vpcConnectionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type GetDevEnvironmentResponseContent =
  typeof GetDevEnvironmentResponseContent.Type;

export const DevEnvironmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
          schemaPattern,
        ),
      ),
    ),
    projectName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
          schemaPattern,
        ),
      ),
    ),
    id: Schema_String.check(schemaPattern_2),
    lastUpdatedTime: Schema_String.annotate({ format: "date-time" }),
    creatorId: Schema_String.check(Schema_isMaxCodePoints(1024)),
    status: DevEnvironmentStatus,
    statusReason: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1024))),
    ),
    repositories: Schema_Array(DevEnvironmentRepositorySummary),
    alias: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(128))),
    ),
    ides: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Ide).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
      ),
    ),
    instanceType: InstanceType,
    inactivityTimeoutMinutes: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1200).annotate({
        expected: "a value less than or equal to 1200",
      }),
    ),
    persistentStorage: PersistentStorage,
    vpcConnectionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "DevEnvironmentSummary" }),
);

export type DevEnvironmentSummary = typeof DevEnvironmentSummary.Type;

export const GetUserDetailsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      userId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      userName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      displayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      primaryEmail: Schema_optionalKey(optionalRestJsonMember(EmailAddress)),
      version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetUserDetailsResponseContent =
  typeof GetUserDetailsResponseContent.Type;

export const GetWorkflowResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    projectName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    id: Schema_String.check(schemaPattern_2),
    name: Schema_String,
    sourceRepositoryName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_5,
        ),
      ),
    ),
    sourceBranchName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    definition: WorkflowDefinition,
    createdTime: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedTime: Schema_String.annotate({ format: "date-time" }),
    runMode: WorkflowRunMode,
    status: WorkflowStatus,
  }),
);

export type GetWorkflowResponseContent = typeof GetWorkflowResponseContent.Type;

export const GetWorkflowRunResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      id: Schema_String.check(schemaPattern_2),
      workflowId: Schema_String.check(schemaPattern_2),
      status: WorkflowRunStatus,
      statusReasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WorkflowRunStatusReason)),
      ),
      startTime: Schema_String.annotate({ format: "date-time" }),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastUpdatedTime: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type GetWorkflowRunResponseContent =
  typeof GetWorkflowRunResponseContent.Type;

export const WorkflowRunSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_2),
    workflowId: Schema_String.check(schemaPattern_2),
    workflowName: Schema_String,
    status: WorkflowRunStatus,
    statusReasons: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(WorkflowRunStatusReason)),
    ),
    startTime: Schema_String.annotate({ format: "date-time" }),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdatedTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "WorkflowRunSummary" }),
);

export type WorkflowRunSummary = typeof WorkflowRunSummary.Type;

export const ListAccessTokensResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_Array(AccessTokenSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListAccessTokensResponseContent =
  typeof ListAccessTokensResponseContent.Type;

export const ListDevEnvironmentSessionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_Array(DevEnvironmentSessionSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDevEnvironmentSessionsResponseContent =
  typeof ListDevEnvironmentSessionsResponseContent.Type;

export const ListDevEnvironmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    projectName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
          schemaPattern,
        ),
      ),
    ),
    filters: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Filter))),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10000),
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
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
  }),
);

export type ListDevEnvironmentsRequest = typeof ListDevEnvironmentsRequest.Type;

export const ListProjectsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ProjectSummary)),
      ),
    }),
);

export type ListProjectsResponseContent =
  typeof ListProjectsResponseContent.Type;

export const ListSourceRepositoriesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ListSourceRepositoriesItem)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSourceRepositoriesResponseContent =
  typeof ListSourceRepositoriesResponseContent.Type;

export const ListSourceRepositoryBranchesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      items: Schema_Array(ListSourceRepositoryBranchesItem),
    }),
  );

export type ListSourceRepositoryBranchesResponseContent =
  typeof ListSourceRepositoryBranchesResponseContent.Type;

export const ListSpacesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    items: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SpaceSummary)),
    ),
  }),
);

export type ListSpacesResponseContent = typeof ListSpacesResponseContent.Type;

export const ListWorkflowRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    workflowId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    projectName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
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
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    sortBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(WorkflowRunSortCriteria).check(Schema_isMaxLength(1)),
      ),
    ),
  }),
);

export type ListWorkflowRunsRequest = typeof ListWorkflowRunsRequest.Type;

export const ListWorkflowsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    projectName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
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
    sortBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(WorkflowSortCriteria).check(Schema_isMaxLength(1)),
      ),
    ),
  }),
);

export type ListWorkflowsRequest = typeof ListWorkflowsRequest.Type;

export const StartDevEnvironmentSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accessDetails: DevEnvironmentAccessDetails,
      sessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(96),
          ),
        ),
      ),
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      id: Schema_String.check(schemaPattern_2),
    }),
  );

export type StartDevEnvironmentSessionResponseContent =
  typeof StartDevEnvironmentSessionResponseContent.Type;

export const ProjectListFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: FilterKey,
    values: Schema_Array(Schema_String),
    comparisonOperator: Schema_optionalKey(
      optionalRestJsonMember(ComparisonOperator),
    ),
  }).annotate({ identifier: "ProjectListFilter" }),
);

export type ProjectListFilter = typeof ProjectListFilter.Type;

export const WorkflowSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_2),
    name: Schema_String,
    sourceRepositoryName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    sourceBranchName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    definition: WorkflowDefinitionSummary,
    createdTime: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedTime: Schema_String.annotate({ format: "date-time" }),
    runMode: WorkflowRunMode,
    status: WorkflowStatus,
  }).annotate({ identifier: "WorkflowSummary" }),
);

export type WorkflowSummary = typeof WorkflowSummary.Type;

export const DevEnvironmentSessionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessionType: DevEnvironmentSessionType,
      executeCommandSessionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ExecuteCommandSessionConfiguration),
      ),
    }).annotate({ identifier: "DevEnvironmentSessionConfiguration" }),
  );

export type DevEnvironmentSessionConfiguration =
  typeof DevEnvironmentSessionConfiguration.Type;

export const UserIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userType: UserType,
    principalId: Schema_String,
    userName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    awsAccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UserIdentity" }),
);

export type UserIdentity = typeof UserIdentity.Type;

export const ListDevEnvironmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_Array(DevEnvironmentSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDevEnvironmentsResponseContent =
  typeof ListDevEnvironmentsResponseContent.Type;

export const ListWorkflowRunsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WorkflowRunSummary)),
      ),
    }),
);

export type ListWorkflowRunsResponseContent =
  typeof ListWorkflowRunsResponseContent.Type;

export const ListProjectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10000),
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
    filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ProjectListFilter)),
    ),
  }),
);

export type ListProjectsRequest = typeof ListProjectsRequest.Type;

export const ListWorkflowsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WorkflowSummary)),
      ),
    }),
);

export type ListWorkflowsResponseContent =
  typeof ListWorkflowsResponseContent.Type;

export const StartDevEnvironmentSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      spaceName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      projectName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      id: Schema_String.check(schemaPattern_2),
      sessionConfiguration: DevEnvironmentSessionConfiguration,
    }),
  );

export type StartDevEnvironmentSessionRequest =
  typeof StartDevEnvironmentSessionRequest.Type;

export const EventLogEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    eventName: Schema_String,
    eventType: Schema_String,
    eventCategory: Schema_String,
    eventSource: Schema_String,
    eventTime: Schema_String.annotate({ format: "date-time" }),
    operationType: OperationType,
    userIdentity: UserIdentity,
    projectInformation: Schema_optionalKey(
      optionalRestJsonMember(ProjectInformation),
    ),
    requestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    requestPayload: Schema_optionalKey(optionalRestJsonMember(EventPayload)),
    responsePayload: Schema_optionalKey(optionalRestJsonMember(EventPayload)),
    errorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sourceIpAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userAgent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EventLogEntry" }),
);

export type EventLogEntry = typeof EventLogEntry.Type;

export const ListEventLogsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      items: Schema_Array(EventLogEntry),
    }),
);

export type ListEventLogsResponseContent =
  typeof ListEventLogsResponseContent.Type;

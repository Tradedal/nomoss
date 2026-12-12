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
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^d[a-z0-9]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\\.)?$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^$|^arn:aws:iam::\\d{12}:role.+$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:aws:amplify:", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(s3|https|http):\\/\\/", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.{3,7}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:cloudformation:[a-z0-9-]+:\\d{12}:stack\\/.+\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:acm:[a-z0-9-]+:\\d{12}:certificate\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:aws:wafv2:", "u")),
);

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const DependentServiceFailureException = BadRequestException;

export type DependentServiceFailureException =
  typeof DependentServiceFailureException.Type;

export const InternalFailureException = BadRequestException;

export type InternalFailureException = typeof InternalFailureException.Type;

export const LimitExceededException = BadRequestException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const UnauthorizedException = BadRequestException;

export type UnauthorizedException = typeof UnauthorizedException.Type;

export const CreateBackendEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(20),
        schemaPattern_3,
      ),
      environmentName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      stackName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      deploymentArtifacts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type CreateBackendEnvironmentRequest =
  typeof CreateBackendEnvironmentRequest.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const CreateWebhookRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_3,
    ),
    branchName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateWebhookRequest = typeof CreateWebhookRequest.Type;

export const DeleteAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_3,
    ),
  }),
);

export type DeleteAppRequest = typeof DeleteAppRequest.Type;

export const DeleteBackendEnvironmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(20),
        schemaPattern_3,
      ),
      environmentName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
    }),
);

export type DeleteBackendEnvironmentRequest =
  typeof DeleteBackendEnvironmentRequest.Type;

export const DeleteBranchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_3,
    ),
    branchName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
  }),
);

export type DeleteBranchRequest = typeof DeleteBranchRequest.Type;

export const DeleteDomainAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(20),
        schemaPattern_3,
      ),
      domainName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
    }),
);

export type DeleteDomainAssociationRequest =
  typeof DeleteDomainAssociationRequest.Type;

export const DeleteJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_3,
    ),
    branchName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    jobId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_5,
    ),
  }),
);

export type DeleteJobRequest = typeof DeleteJobRequest.Type;

export const DeleteWebhookRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    webhookId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
  }),
);

export type DeleteWebhookRequest = typeof DeleteWebhookRequest.Type;

export const GenerateAccessLogsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    domainName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
    ),
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_3,
    ),
  }),
);

export type GenerateAccessLogsRequest = typeof GenerateAccessLogsRequest.Type;

export const GenerateAccessLogsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      logUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
    }),
  );

export type GenerateAccessLogsResponseContent =
  typeof GenerateAccessLogsResponseContent.Type;

export const GetAppRequest = DeleteAppRequest;

export type GetAppRequest = typeof GetAppRequest.Type;

export const GetArtifactUrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    artifactId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
  }),
);

export type GetArtifactUrlRequest = typeof GetArtifactUrlRequest.Type;

export const GetArtifactUrlResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      artifactId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
        schemaPattern_2,
      ),
      artifactUrl: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1000),
      ),
    }),
);

export type GetArtifactUrlResponseContent =
  typeof GetArtifactUrlResponseContent.Type;

export const GetBackendEnvironmentRequest = DeleteBackendEnvironmentRequest;

export type GetBackendEnvironmentRequest =
  typeof GetBackendEnvironmentRequest.Type;

export const GetBranchRequest = DeleteBranchRequest;

export type GetBranchRequest = typeof GetBranchRequest.Type;

export const GetDomainAssociationRequest = DeleteDomainAssociationRequest;

export type GetDomainAssociationRequest =
  typeof GetDomainAssociationRequest.Type;

export const GetJobRequest = DeleteJobRequest;

export type GetJobRequest = typeof GetJobRequest.Type;

export const GetWebhookRequest = DeleteWebhookRequest;

export type GetWebhookRequest = typeof GetWebhookRequest.Type;

export const ListAppsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
          schemaPattern_2,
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
  }),
);

export type ListAppsRequest = typeof ListAppsRequest.Type;

export const ListArtifactsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_3,
    ),
    branchName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    jobId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_5,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
          schemaPattern_2,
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
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
  }),
);

export type ListArtifactsRequest = typeof ListArtifactsRequest.Type;

export const ListBackendEnvironmentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(20),
        schemaPattern_3,
      ),
      environmentName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
            schemaPattern_2,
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
            Schema_isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }),
);

export type ListBackendEnvironmentsRequest =
  typeof ListBackendEnvironmentsRequest.Type;

export const ListBranchesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_3,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
          schemaPattern_2,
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
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
  }),
);

export type ListBranchesRequest = typeof ListBranchesRequest.Type;

export const ListDomainAssociationsRequest = ListBranchesRequest;

export type ListDomainAssociationsRequest =
  typeof ListDomainAssociationsRequest.Type;

export const ListJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_3,
    ),
    branchName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
          schemaPattern_2,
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
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
  }),
);

export type ListJobsRequest = typeof ListJobsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_String,
    message: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
    ),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ListWebhooksRequest = ListBranchesRequest;

export type ListWebhooksRequest = typeof ListWebhooksRequest.Type;

export const StopJobRequest = DeleteJobRequest;

export type StopJobRequest = typeof StopJobRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_10,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateWebhookRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    webhookId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    branchName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateWebhookRequest = typeof UpdateWebhookRequest.Type;

export const Platform = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Platform" }),
);

export type Platform = typeof Platform.Type;

export const EnvironmentVariables = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(5500),
      schemaPattern_2,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "EnvironmentVariables",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EnvironmentVariables = typeof EnvironmentVariables.Type;

export const CustomRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    target: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    status: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(7),
          schemaPattern_11,
        ),
      ),
    ),
    condition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "CustomRule" }),
);

export type CustomRule = typeof CustomRule.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_12,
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
        schemaPattern_10,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const BackendEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    backendEnvironmentArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
      schemaPattern_2,
    ),
    environmentName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    stackName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    deploymentArtifacts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern,
        ),
      ),
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "BackendEnvironment" }),
);

export type BackendEnvironment = typeof BackendEnvironment.Type;

export const Stage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Stage" }),
);

export type Stage = typeof Stage.Type;

export const Backend = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stackArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "Backend" }),
);

export type Backend = typeof Backend.Type;

export const FileMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(32),
      schemaPattern_2,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "FileMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FileMap = typeof FileMap.Type;

export const FileUploadUrls = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "FileUploadUrls",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FileUploadUrls = typeof FileUploadUrls.Type;

export const SubDomainSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    prefix: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    branchName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
  }).annotate({ identifier: "SubDomainSetting" }),
);

export type SubDomainSetting = typeof SubDomainSetting.Type;

export const Webhook = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    webhookArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
    webhookId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    webhookUrl: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
    appId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_3,
        ),
      ),
    ),
    branchName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    description: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
      schemaPattern_2,
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Webhook" }),
);

export type Webhook = typeof Webhook.Type;

export const Artifact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    artifactFileName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
    artifactId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "Artifact" }),
);

export type Artifact = typeof Artifact.Type;

export const SourceUrlType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceUrlType" }),
);

export type SourceUrlType = typeof SourceUrlType.Type;

export const JobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(10).annotate({ identifier: "JobType" }),
  ),
);

export type JobType = typeof JobType.Type;

export const BuildComputeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BuildComputeType" }),
);

export type BuildComputeType = typeof BuildComputeType.Type;

export const CacheConfigType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CacheConfigType" }),
);

export type CacheConfigType = typeof CacheConfigType.Type;

export const ProductionBranch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lastDeployTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    status: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(7),
          schemaPattern_11,
        ),
      ),
    ),
    thumbnailUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    branchName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "ProductionBranch" }),
);

export type ProductionBranch = typeof ProductionBranch.Type;

export const RepositoryCloneMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RepositoryCloneMethod" }),
);

export type RepositoryCloneMethod = typeof RepositoryCloneMethod.Type;

export const CertificateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CertificateType" }),
);

export type CertificateType = typeof CertificateType.Type;

export const DomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainStatus" }),
);

export type DomainStatus = typeof DomainStatus.Type;

export const UpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateStatus" }),
);

export type UpdateStatus = typeof UpdateStatus.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const WafStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WafStatus" }),
);

export type WafStatus = typeof WafStatus.Type;

export const Screenshots = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2000)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
    ).annotate({
      identifier: "Screenshots",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Screenshots = typeof Screenshots.Type;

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
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateBackendEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      backendEnvironment: BackendEnvironment,
    }),
  );

export type CreateBackendEnvironmentResponseContent =
  typeof CreateBackendEnvironmentResponseContent.Type;

export const DeleteBackendEnvironmentResponseContent =
  CreateBackendEnvironmentResponseContent;

export type DeleteBackendEnvironmentResponseContent =
  typeof DeleteBackendEnvironmentResponseContent.Type;

export const GetBackendEnvironmentResponseContent =
  CreateBackendEnvironmentResponseContent;

export type GetBackendEnvironmentResponseContent =
  typeof GetBackendEnvironmentResponseContent.Type;

export const ListBackendEnvironmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      backendEnvironments: Schema_Array(BackendEnvironment),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListBackendEnvironmentsResponseContent =
  typeof ListBackendEnvironmentsResponseContent.Type;

export const AutoBranchCreationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stage: Schema_optionalKey(optionalRestJsonMember(Stage)),
    framework: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    enableAutoBuild: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    environmentVariables: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentVariables),
    ),
    basicAuthCredentials: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
          schemaPattern_2,
        ),
      ),
    ),
    enableBasicAuth: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enablePerformanceMode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    buildSpec: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25000),
          schemaPattern,
        ),
      ),
    ),
    enablePullRequestPreview: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    pullRequestEnvironmentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(20),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "AutoBranchCreationConfig" }),
);

export type AutoBranchCreationConfig = typeof AutoBranchCreationConfig.Type;

export const CreateBranchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_3,
    ),
    branchName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
    stage: Schema_optionalKey(optionalRestJsonMember(Stage)),
    framework: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    enableNotification: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    enableAutoBuild: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enableSkewProtection: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    environmentVariables: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentVariables),
    ),
    basicAuthCredentials: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
          schemaPattern_2,
        ),
      ),
    ),
    enableBasicAuth: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enablePerformanceMode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    buildSpec: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25000),
          schemaPattern,
        ),
      ),
    ),
    ttl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(32),
          schemaPattern_4,
        ),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    enablePullRequestPreview: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    pullRequestEnvironmentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(20),
          schemaPattern_2,
        ),
      ),
    ),
    backendEnvironmentArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
    backend: Schema_optionalKey(optionalRestJsonMember(Backend)),
    computeRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateBranchRequest = typeof CreateBranchRequest.Type;

export const UpdateBranchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_3,
    ),
    branchName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
    framework: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    stage: Schema_optionalKey(optionalRestJsonMember(Stage)),
    enableNotification: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    enableAutoBuild: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enableSkewProtection: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    environmentVariables: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentVariables),
    ),
    basicAuthCredentials: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
          schemaPattern_2,
        ),
      ),
    ),
    enableBasicAuth: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enablePerformanceMode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    buildSpec: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25000),
          schemaPattern,
        ),
      ),
    ),
    ttl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(32),
          schemaPattern_4,
        ),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    enablePullRequestPreview: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    pullRequestEnvironmentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(20),
          schemaPattern_2,
        ),
      ),
    ),
    backendEnvironmentArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
    backend: Schema_optionalKey(optionalRestJsonMember(Backend)),
    computeRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateBranchRequest = typeof UpdateBranchRequest.Type;

export const Branch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    branchArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
      schemaPattern_2,
    ),
    branchName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    description: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
      schemaPattern_2,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    stage: Stage,
    displayName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    enableNotification: Schema_Boolean,
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    environmentVariables: EnvironmentVariables,
    enableAutoBuild: Schema_Boolean,
    enableSkewProtection: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    customDomains: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(255)),
    framework: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    activeJobId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
    totalNumberOfJobs: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
    enableBasicAuth: Schema_Boolean,
    enablePerformanceMode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    thumbnailUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    basicAuthCredentials: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
          schemaPattern_2,
        ),
      ),
    ),
    buildSpec: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25000),
          schemaPattern,
        ),
      ),
    ),
    ttl: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(32),
      schemaPattern_4,
    ),
    associatedResources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    ),
    enablePullRequestPreview: Schema_Boolean,
    pullRequestEnvironmentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(20),
          schemaPattern_2,
        ),
      ),
    ),
    destinationBranch: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    sourceBranch: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    backendEnvironmentArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
    backend: Schema_optionalKey(optionalRestJsonMember(Backend)),
    computeRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "Branch" }),
);

export type Branch = typeof Branch.Type;

export const CreateDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_3,
    ),
    branchName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    fileMap: Schema_optionalKey(optionalRestJsonMember(FileMap)),
  }),
);

export type CreateDeploymentRequest = typeof CreateDeploymentRequest.Type;

export const CreateDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      fileUploadUrls: FileUploadUrls,
      zipUploadUrl: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1000),
      ),
    }),
);

export type CreateDeploymentResponseContent =
  typeof CreateDeploymentResponseContent.Type;

export const SubDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subDomainSetting: SubDomainSetting,
    verified: Schema_Boolean,
    dnsRecord: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
  }).annotate({ identifier: "SubDomain" }),
);

export type SubDomain = typeof SubDomain.Type;

export const CreateWebhookResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      webhook: Webhook,
    }),
);

export type CreateWebhookResponseContent =
  typeof CreateWebhookResponseContent.Type;

export const DeleteWebhookResponseContent = CreateWebhookResponseContent;

export type DeleteWebhookResponseContent =
  typeof DeleteWebhookResponseContent.Type;

export const GetWebhookResponseContent = CreateWebhookResponseContent;

export type GetWebhookResponseContent = typeof GetWebhookResponseContent.Type;

export const ListWebhooksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      webhooks: Schema_Array(Webhook),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListWebhooksResponseContent =
  typeof ListWebhooksResponseContent.Type;

export const UpdateWebhookResponseContent = CreateWebhookResponseContent;

export type UpdateWebhookResponseContent =
  typeof UpdateWebhookResponseContent.Type;

export const ListArtifactsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      artifacts: Schema_Array(Artifact),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListArtifactsResponseContent =
  typeof ListArtifactsResponseContent.Type;

export const StartDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_3,
    ),
    branchName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    jobId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    sourceUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3000),
          schemaPattern_9,
        ),
      ),
    ),
    sourceUrlType: Schema_optionalKey(optionalRestJsonMember(SourceUrlType)),
  }),
);

export type StartDeploymentRequest = typeof StartDeploymentRequest.Type;

export const StartJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_3,
    ),
    branchName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    jobId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    jobType: JobType,
    jobReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    commitId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    commitMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10000),
          schemaPattern_2,
        ),
      ),
    ),
    commitTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type StartJobRequest = typeof StartJobRequest.Type;

export const JobConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    buildComputeType: BuildComputeType,
  }).annotate({ identifier: "JobConfig" }),
);

export type JobConfig = typeof JobConfig.Type;

export const CacheConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: CacheConfigType,
  }).annotate({ identifier: "CacheConfig" }),
);

export type CacheConfig = typeof CacheConfig.Type;

export const CertificateSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: CertificateType,
    customCertificateArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_14,
        ),
      ),
    ),
  }).annotate({ identifier: "CertificateSettings" }),
);

export type CertificateSettings = typeof CertificateSettings.Type;

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: CertificateType,
    customCertificateArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_14,
        ),
      ),
    ),
    certificateVerificationDNSRecord: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
  }).annotate({ identifier: "Certificate" }),
);

export type Certificate = typeof Certificate.Type;

export const JobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
    jobId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_5,
    ),
    commitId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    commitMessage: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10000),
      schemaPattern_2,
    ),
    commitTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: JobStatus,
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    jobType: JobType,
    sourceUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3000),
          schemaPattern_9,
        ),
      ),
    ),
    sourceUrlType: Schema_optionalKey(optionalRestJsonMember(SourceUrlType)),
  }).annotate({ identifier: "JobSummary" }),
);

export type JobSummary = typeof JobSummary.Type;

export const WafConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    webAclArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_15,
        ),
      ),
    ),
    wafStatus: Schema_optionalKey(optionalRestJsonMember(WafStatus)),
    statusReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
  }).annotate({ identifier: "WafConfiguration" }),
);

export type WafConfiguration = typeof WafConfiguration.Type;

export const Step = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stepName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
    ),
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: JobStatus,
    endTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    logUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    artifactsUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    testArtifactsUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    testConfigUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    screenshots: Schema_optionalKey(optionalRestJsonMember(Screenshots)),
    statusReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    context: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Step" }),
);

export type Step = typeof Step.Type;

export const CreateBranchResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      branch: Branch,
    }),
);

export type CreateBranchResponseContent =
  typeof CreateBranchResponseContent.Type;

export const DeleteBranchResponseContent = CreateBranchResponseContent;

export type DeleteBranchResponseContent =
  typeof DeleteBranchResponseContent.Type;

export const GetBranchResponseContent = CreateBranchResponseContent;

export type GetBranchResponseContent = typeof GetBranchResponseContent.Type;

export const ListBranchesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      branches: Schema_Array(Branch).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(255),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListBranchesResponseContent =
  typeof ListBranchesResponseContent.Type;

export const UpdateBranchResponseContent = CreateBranchResponseContent;

export type UpdateBranchResponseContent =
  typeof UpdateBranchResponseContent.Type;

export const CreateAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
    repository: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
    platform: Schema_optionalKey(optionalRestJsonMember(Platform)),
    computeRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
    iamServiceRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
    oauthToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
          schemaPattern_2,
        ),
      ),
    ),
    accessToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern,
        ),
      ),
    ),
    environmentVariables: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentVariables),
    ),
    enableBranchAutoBuild: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    enableBranchAutoDeletion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    enableBasicAuth: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    basicAuthCredentials: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
          schemaPattern_2,
        ),
      ),
    ),
    customRules: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CustomRule)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    buildSpec: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25000),
          schemaPattern,
        ),
      ),
    ),
    customHeaders: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(25000),
          schemaPattern_2,
        ),
      ),
    ),
    enableAutoBranchCreation: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    autoBranchCreationPatterns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    ),
    autoBranchCreationConfig: Schema_optionalKey(
      optionalRestJsonMember(AutoBranchCreationConfig),
    ),
    jobConfig: Schema_optionalKey(optionalRestJsonMember(JobConfig)),
    cacheConfig: Schema_optionalKey(optionalRestJsonMember(CacheConfig)),
  }),
);

export type CreateAppRequest = typeof CreateAppRequest.Type;

export const UpdateAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_3,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
    platform: Schema_optionalKey(optionalRestJsonMember(Platform)),
    computeRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
    iamServiceRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
    environmentVariables: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentVariables),
    ),
    enableBranchAutoBuild: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    enableBranchAutoDeletion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    enableBasicAuth: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    basicAuthCredentials: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
          schemaPattern_2,
        ),
      ),
    ),
    customRules: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CustomRule)),
    ),
    buildSpec: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25000),
          schemaPattern,
        ),
      ),
    ),
    customHeaders: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(25000),
          schemaPattern_2,
        ),
      ),
    ),
    enableAutoBranchCreation: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    autoBranchCreationPatterns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    ),
    autoBranchCreationConfig: Schema_optionalKey(
      optionalRestJsonMember(AutoBranchCreationConfig),
    ),
    repository: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
    oauthToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
          schemaPattern_2,
        ),
      ),
    ),
    accessToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern,
        ),
      ),
    ),
    jobConfig: Schema_optionalKey(optionalRestJsonMember(JobConfig)),
    cacheConfig: Schema_optionalKey(optionalRestJsonMember(CacheConfig)),
  }),
);

export type UpdateAppRequest = typeof UpdateAppRequest.Type;

export const CreateDomainAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(20),
        schemaPattern_3,
      ),
      domainName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
      enableAutoSubDomain: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      subDomainSettings: Schema_Array(SubDomainSetting).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(500),
      ),
      autoSubDomainCreationPatterns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern,
            ),
          ),
        ),
      ),
      autoSubDomainIAMRole: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_7,
          ),
        ),
      ),
      certificateSettings: Schema_optionalKey(
        optionalRestJsonMember(CertificateSettings),
      ),
    }),
);

export type CreateDomainAssociationRequest =
  typeof CreateDomainAssociationRequest.Type;

export const UpdateDomainAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(20),
        schemaPattern_3,
      ),
      domainName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_6,
      ),
      enableAutoSubDomain: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      subDomainSettings: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SubDomainSetting).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(500),
          ),
        ),
      ),
      autoSubDomainCreationPatterns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern,
            ),
          ),
        ),
      ),
      autoSubDomainIAMRole: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_7,
          ),
        ),
      ),
      certificateSettings: Schema_optionalKey(
        optionalRestJsonMember(CertificateSettings),
      ),
    }),
);

export type UpdateDomainAssociationRequest =
  typeof UpdateDomainAssociationRequest.Type;

export const DomainAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainAssociationArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
    domainName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern_6,
    ),
    enableAutoSubDomain: Schema_Boolean,
    autoSubDomainCreationPatterns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    ),
    autoSubDomainIAMRole: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_7,
        ),
      ),
    ),
    domainStatus: DomainStatus,
    updateStatus: Schema_optionalKey(optionalRestJsonMember(UpdateStatus)),
    statusReason: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
    certificateVerificationDNSRecord: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    subDomains: Schema_Array(SubDomain).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(500),
    ),
    certificate: Schema_optionalKey(optionalRestJsonMember(Certificate)),
  }).annotate({ identifier: "DomainAssociation" }),
);

export type DomainAssociation = typeof DomainAssociation.Type;

export const DeleteJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobSummary: JobSummary,
  }),
);

export type DeleteJobResponseContent = typeof DeleteJobResponseContent.Type;

export const ListJobsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobSummaries: Schema_Array(JobSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListJobsResponseContent = typeof ListJobsResponseContent.Type;

export const StartDeploymentResponseContent = DeleteJobResponseContent;

export type StartDeploymentResponseContent =
  typeof StartDeploymentResponseContent.Type;

export const StartJobResponseContent = DeleteJobResponseContent;

export type StartJobResponseContent = typeof StartJobResponseContent.Type;

export const StopJobResponseContent = DeleteJobResponseContent;

export type StopJobResponseContent = typeof StopJobResponseContent.Type;

export const App = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_3,
    ),
    appArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    description: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
      schemaPattern_2,
    ),
    repository: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
      schemaPattern_2,
    ),
    platform: Platform,
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    computeRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
    iamServiceRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_2,
        ),
      ),
    ),
    environmentVariables: EnvironmentVariables,
    defaultDomain: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
    enableBranchAutoBuild: Schema_Boolean,
    enableBranchAutoDeletion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    enableBasicAuth: Schema_Boolean,
    basicAuthCredentials: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
          schemaPattern_2,
        ),
      ),
    ),
    customRules: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CustomRule)),
    ),
    productionBranch: Schema_optionalKey(
      optionalRestJsonMember(ProductionBranch),
    ),
    buildSpec: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25000),
          schemaPattern,
        ),
      ),
    ),
    customHeaders: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(25000),
          schemaPattern_2,
        ),
      ),
    ),
    enableAutoBranchCreation: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    autoBranchCreationPatterns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    ),
    autoBranchCreationConfig: Schema_optionalKey(
      optionalRestJsonMember(AutoBranchCreationConfig),
    ),
    repositoryCloneMethod: Schema_optionalKey(
      optionalRestJsonMember(RepositoryCloneMethod),
    ),
    cacheConfig: Schema_optionalKey(optionalRestJsonMember(CacheConfig)),
    webhookCreateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    wafConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WafConfiguration),
    ),
    jobConfig: Schema_optionalKey(optionalRestJsonMember(JobConfig)),
  }).annotate({ identifier: "App" }),
);

export type App = typeof App.Type;

export const Job = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    summary: JobSummary,
    steps: Schema_Array(Step),
  }).annotate({ identifier: "Job" }),
);

export type Job = typeof Job.Type;

export const CreateDomainAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domainAssociation: DomainAssociation,
    }),
  );

export type CreateDomainAssociationResponseContent =
  typeof CreateDomainAssociationResponseContent.Type;

export const DeleteDomainAssociationResponseContent =
  CreateDomainAssociationResponseContent;

export type DeleteDomainAssociationResponseContent =
  typeof DeleteDomainAssociationResponseContent.Type;

export const GetDomainAssociationResponseContent =
  CreateDomainAssociationResponseContent;

export type GetDomainAssociationResponseContent =
  typeof GetDomainAssociationResponseContent.Type;

export const ListDomainAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domainAssociations: Schema_Array(DomainAssociation).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(255),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListDomainAssociationsResponseContent =
  typeof ListDomainAssociationsResponseContent.Type;

export const UpdateDomainAssociationResponseContent =
  CreateDomainAssociationResponseContent;

export type UpdateDomainAssociationResponseContent =
  typeof UpdateDomainAssociationResponseContent.Type;

export const CreateAppResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    app: App,
  }),
);

export type CreateAppResponseContent = typeof CreateAppResponseContent.Type;

export const DeleteAppResponseContent = CreateAppResponseContent;

export type DeleteAppResponseContent = typeof DeleteAppResponseContent.Type;

export const GetAppResponseContent = CreateAppResponseContent;

export type GetAppResponseContent = typeof GetAppResponseContent.Type;

export const ListAppsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    apps: Schema_Array(App),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListAppsResponseContent = typeof ListAppsResponseContent.Type;

export const UpdateAppResponseContent = CreateAppResponseContent;

export type UpdateAppResponseContent = typeof UpdateAppResponseContent.Type;

export const GetJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    job: Job,
  }),
);

export type GetJobResponseContent = typeof GetJobResponseContent.Type;

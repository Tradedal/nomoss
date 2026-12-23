// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  optionalKey,
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z_-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_/-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:*/-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9/_+=.:@-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^dp-[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9/_+=.@-]+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    fieldName: Schema_String,
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const DeliveryOptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeliveryOptionType" }),
);

export type DeliveryOptionType = typeof DeliveryOptionType.Type;

export const DeploymentConfigurationJobStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DeploymentConfigurationJobStatus" }),
  );

export type DeploymentConfigurationJobStatus =
  typeof DeploymentConfigurationJobStatus.Type;

export const DeploymentConfigurationJobErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DeploymentConfigurationJobErrorCode",
    }),
  );

export type DeploymentConfigurationJobErrorCode =
  typeof DeploymentConfigurationJobErrorCode.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const DeploymentParameterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(400),
      schemaPattern_7,
    ),
    secretString: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(15000),
    ),
  }).annotate({ identifier: "DeploymentParameterInput" }),
);

export type DeploymentParameterInput = typeof DeploymentParameterInput.Type;

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern_5),
  ).check(
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "TagsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagsMap = typeof TagsMap.Type;

export const DataAsAServiceConfigurationDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      fulfillmentUrl: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
      ),
    }).annotate({ identifier: "DataAsAServiceConfigurationDetail" }),
  );

export type DataAsAServiceConfigurationDetail =
  typeof DataAsAServiceConfigurationDetail.Type;

export const GetDeploymentConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      catalog: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      productId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      deliveryOptionType: DeliveryOptionType,
    }),
  );

export type GetDeploymentConfigurationRequest =
  typeof GetDeploymentConfigurationRequest.Type;

export const GetDeploymentConfigurationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      catalog: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      productId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      deliveryOptionType: DeliveryOptionType,
      jobId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
    }),
  );

export type GetDeploymentConfigurationJobRequest =
  typeof GetDeploymentConfigurationJobRequest.Type;

export const ListDeploymentConfigurationJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      catalog: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      productId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      deliveryOptionType: DeliveryOptionType,
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 20 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListDeploymentConfigurationJobsRequest =
  typeof ListDeploymentConfigurationJobsRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const PutDeploymentParameterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      catalog: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      productId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      agreementId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      deploymentParameter: DeploymentParameterInput,
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      expirationDate: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type PutDeploymentParameterRequest =
  typeof PutDeploymentParameterRequest.Type;

export const PutDeploymentParameterResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      agreementId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      deploymentParameterId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(32),
        schemaPattern_6,
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type PutDeploymentParameterResponseContent =
  typeof PutDeploymentParameterResponseContent.Type;

export const DeploymentConfigurationDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          dataAsAService: DataAsAServiceConfigurationDetail,
        }).annotate({ title: "dataAsAService" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DeploymentConfigurationDetail" }),
);

export type DeploymentConfigurationDetail =
  typeof DeploymentConfigurationDetail.Type;

export const GetDeploymentConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      configuration: DeploymentConfigurationDetail,
    }),
  );

export type GetDeploymentConfigurationResponseContent =
  typeof GetDeploymentConfigurationResponseContent.Type;

export const GetDeploymentConfigurationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
      configuration: DeploymentConfigurationDetail,
      status: DeploymentConfigurationJobStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      configurationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      endedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      errorCode: optionalKey(
        optionalRestJsonMember(DeploymentConfigurationJobErrorCode),
      ),
      message: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetDeploymentConfigurationJobResponseContent =
  typeof GetDeploymentConfigurationJobResponseContent.Type;

export const StartDeploymentConfigurationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      catalog: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      productId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      deliveryOptionType: DeliveryOptionType,
      configuration: DeploymentConfigurationDetail,
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type StartDeploymentConfigurationJobRequest =
  typeof StartDeploymentConfigurationJobRequest.Type;

export const StartDeploymentConfigurationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
      configuration: DeploymentConfigurationDetail,
      status: DeploymentConfigurationJobStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StartDeploymentConfigurationJobResponseContent =
  typeof StartDeploymentConfigurationJobResponseContent.Type;

export const DeploymentConfigurationJobSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
      status: DeploymentConfigurationJobStatus,
      configuration: DeploymentConfigurationDetail,
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "DeploymentConfigurationJobSummary" }),
  );

export type DeploymentConfigurationJobSummary =
  typeof DeploymentConfigurationJobSummary.Type;

export const ListDeploymentConfigurationJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobs: Schema_Array(DeploymentConfigurationJobSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListDeploymentConfigurationJobsResponseContent =
  typeof ListDeploymentConfigurationJobsResponseContent.Type;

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
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z-_.#/]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z0-9\\-]+)?:([a-zA-Z0-9\\-]+):([a-z0-9\\-]+)?:([0-9]{12})?:(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[a-z][a-z0-9\\-]+", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z0-9\\-]+)?:resource-explorer-2:([a-z0-9\\-]+)?:([0-9]{12})?:managed-view\\/(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:kms:[a-z0-9-]+:\\d{12}:key\\/(mrk-)?[a-f0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:[\\._\\-/#A-Za-z0-9]+|\\$\\{[A-Za-z]+(?:\\.[A-Za-z]+){1,2}\\})+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z_\\-:]+$", "u")),
);

export const CreateCentralizationRuleForOrganizationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateCentralizationRuleForOrganizationResponseContent = {
  readonly RuleArn?: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    amznErrorType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = {
  readonly Message?: typeof Schema_String.Type;
  readonly amznErrorType?: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = {
  readonly Message?: typeof Schema_String.Type;
  readonly ResourceId?: typeof Schema_String.Type;
  readonly ResourceType?: typeof Schema_String.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    amznErrorType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = {
  readonly Message?: typeof Schema_String.Type;
  readonly amznErrorType?: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ServiceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      QuotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      amznErrorType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException = {
  readonly Message?: typeof Schema_String.Type;
  readonly ResourceId?: typeof Schema_String.Type;
  readonly ResourceType?: typeof Schema_String.Type;
  readonly ServiceCode?: typeof Schema_String.Type;
  readonly QuotaCode?: typeof Schema_String.Type;
  readonly amznErrorType?: typeof Schema_String.Type;
};

export const TooManyRequestsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type TooManyRequestsException = {
  readonly Message?: typeof Schema_String.Type;
};

export const CreateDatasetIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_2,
      ),
      RoleArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_2,
      ),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type CreateDatasetIntegrationResponseContent = {
  readonly Arn: typeof Schema_String.Type;
  readonly RoleArn: typeof Schema_String.Type;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly UpdatedAt: typeof Schema_Number.Type;
};

export const CreateS3TableIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateS3TableIntegrationResponseContent = {
  readonly Arn?: typeof Schema_String.Type;
};

export const CreateTelemetryPipelineResponseContent =
  CreateS3TableIntegrationResponseContent;

export type CreateTelemetryPipelineResponseContent = {
  readonly Arn?: typeof Schema_String.Type;
};

export const CreateTelemetryRuleResponseContent =
  CreateCentralizationRuleForOrganizationResponseContent;

export type CreateTelemetryRuleResponseContent = {
  readonly RuleArn?: typeof Schema_String.Type;
};

export const CreateTelemetryRuleForOrganizationResponseContent =
  CreateCentralizationRuleForOrganizationResponseContent;

export type CreateTelemetryRuleForOrganizationResponseContent = {
  readonly RuleArn?: typeof Schema_String.Type;
};

export const DeleteCentralizationRuleForOrganizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuleIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
      ),
    }),
  );

export type DeleteCentralizationRuleForOrganizationInput = {
  readonly RuleIdentifier: typeof Schema_String.Type;
};

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
  readonly ResourceId?: typeof Schema_String.Type;
  readonly ResourceType?: typeof Schema_String.Type;
};

export const DeleteDatasetIntegrationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_2,
      ),
    }),
);

export type DeleteDatasetIntegrationInput = {
  readonly Arn: typeof Schema_String.Type;
};

export const DeleteS3TableIntegrationInput = DeleteDatasetIntegrationInput;

export type DeleteS3TableIntegrationInput = {
  readonly Arn: typeof Schema_String.Type;
};

export const InvalidStateException = TooManyRequestsException;

export type InvalidStateException = {
  readonly Message?: typeof Schema_String.Type;
};

export const DeleteTelemetryPipelineInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PipelineIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
      ),
    }),
);

export type DeleteTelemetryPipelineInput = {
  readonly PipelineIdentifier: typeof Schema_String.Type;
};

export const DeleteTelemetryRuleInput =
  DeleteCentralizationRuleForOrganizationInput;

export type DeleteTelemetryRuleInput = {
  readonly RuleIdentifier: typeof Schema_String.Type;
};

export const DeleteTelemetryRuleForOrganizationInput =
  DeleteCentralizationRuleForOrganizationInput;

export type DeleteTelemetryRuleForOrganizationInput = {
  readonly RuleIdentifier: typeof Schema_String.Type;
};

export const GetCentralizationRuleForOrganizationInput =
  DeleteCentralizationRuleForOrganizationInput;

export type GetCentralizationRuleForOrganizationInput = {
  readonly RuleIdentifier: typeof Schema_String.Type;
};

export const GetDatasetIntegrationInput = DeleteDatasetIntegrationInput;

export type GetDatasetIntegrationInput = {
  readonly Arn: typeof Schema_String.Type;
};

export const GetDatasetIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ),
      ),
      RoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ),
      ),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetDatasetIntegrationResponseContent = {
  readonly Arn?: typeof Schema_String.Type;
  readonly RoleArn?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
};

export const GetS3TableIntegrationInput = DeleteDatasetIntegrationInput;

export type GetS3TableIntegrationInput = {
  readonly Arn: typeof Schema_String.Type;
};

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Never.Type>
>;

export const GetTelemetryPipelineInput = DeleteTelemetryPipelineInput;

export type GetTelemetryPipelineInput = {
  readonly PipelineIdentifier: typeof Schema_String.Type;
};

export const GetTelemetryRuleInput =
  DeleteCentralizationRuleForOrganizationInput;

export type GetTelemetryRuleInput = {
  readonly RuleIdentifier: typeof Schema_String.Type;
};

export const GetTelemetryRuleForOrganizationInput =
  DeleteCentralizationRuleForOrganizationInput;

export type GetTelemetryRuleForOrganizationInput = {
  readonly RuleIdentifier: typeof Schema_String.Type;
};

export const ListCentralizationRulesForOrganizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuleNamePrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      AllRegions: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCentralizationRulesForOrganizationInput = {
  readonly RuleNamePrefix?: typeof Schema_String.Type;
  readonly AllRegions?: typeof Schema_Boolean.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListDatasetIntegrationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDatasetIntegrationsInput = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListS3TableIntegrationsInput = ListDatasetIntegrationsInput;

export type ListS3TableIntegrationsInput = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_2,
    ),
  }),
);

export type ListTagsForResourceInput = {
  readonly ResourceARN: typeof Schema_String.Type;
};

export const ListTelemetryPipelinesInput = ListDatasetIntegrationsInput;

export type ListTelemetryPipelinesInput = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListTelemetryRulesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleNamePrefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListTelemetryRulesInput = {
  readonly RuleNamePrefix?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListTelemetryRulesForOrganizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuleNamePrefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SourceAccountIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_5,
            ),
          ).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      SourceOrganizationUnitIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_6)).check(
            Schema_isMinLength(1),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTelemetryRulesForOrganizationInput = {
  readonly RuleNamePrefix?: typeof Schema_String.Type;
  readonly SourceAccountIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SourceOrganizationUnitIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const StartTelemetryEvaluationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Regions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(Schema_isMinLength(1))).check(
            Schema_isMinLength(1),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      AllRegions: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type StartTelemetryEvaluationInput = {
  readonly Regions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly AllRegions?: typeof Schema_Boolean.Type;
};

export const StartTelemetryEvaluationForOrganizationInput =
  StartTelemetryEvaluationInput;

export type StartTelemetryEvaluationForOrganizationInput = {
  readonly Regions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly AllRegions?: typeof Schema_Boolean.Type;
};

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_2,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceInput = {
  readonly ResourceARN: typeof Schema_String.Type;
  readonly TagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateCentralizationRuleForOrganizationResponseContent =
  CreateCentralizationRuleForOrganizationResponseContent;

export type UpdateCentralizationRuleForOrganizationResponseContent = {
  readonly RuleArn?: typeof Schema_String.Type;
};

export const UpdateDatasetIntegrationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_2,
      ),
      RoleArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_2,
      ),
    }),
);

export type UpdateDatasetIntegrationInput = {
  readonly Arn: typeof Schema_String.Type;
  readonly RoleArn: typeof Schema_String.Type;
};

export const UpdateDatasetIntegrationResponseContent =
  CreateDatasetIntegrationResponseContent;

export type UpdateDatasetIntegrationResponseContent = {
  readonly Arn: typeof Schema_String.Type;
  readonly RoleArn: typeof Schema_String.Type;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly UpdatedAt: typeof Schema_Number.Type;
};

export const UpdateTelemetryRuleResponseContent =
  CreateCentralizationRuleForOrganizationResponseContent;

export type UpdateTelemetryRuleResponseContent = {
  readonly RuleArn?: typeof Schema_String.Type;
};

export const UpdateTelemetryRuleForOrganizationResponseContent =
  CreateCentralizationRuleForOrganizationResponseContent;

export type UpdateTelemetryRuleForOrganizationResponseContent = {
  readonly RuleArn?: typeof Schema_String.Type;
};

export const TagMapInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_7,
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "TagMapInput",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMapInput = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const TelemetryPipelineConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Body: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(24000),
      ),
    }).annotate({ identifier: "TelemetryPipelineConfiguration" }),
);

export type TelemetryPipelineConfiguration = {
  readonly Body: typeof Schema_String.Type;
};

export const RuleHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleHealth" }),
);

export type RuleHealth = typeof Schema_String.Type;

export const CentralizationFailureReason = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CentralizationFailureReason" }),
);

export type CentralizationFailureReason = typeof Schema_String.Type;

export const TagPropagationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TagPropagationStatus" }),
);

export type TagPropagationStatus = typeof Schema_String.Type;

export const TagPropagationFailureReason = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "TagPropagationFailureReason" }),
);

export type TagPropagationFailureReason = typeof Schema_String.Type;

export const ContextGraphStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContextGraphStatus" }),
);

export type ContextGraphStatus = typeof Schema_String.Type;

export const IntegrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntegrationStatus" }),
);

export type IntegrationStatus = typeof Schema_String.Type;

export const TelemetryEnrichmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TelemetryEnrichmentStatus" }),
);

export type TelemetryEnrichmentStatus = typeof Schema_String.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Schema_String.Type;

export const RegionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Region: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FailureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RuleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "RegionStatus" }),
);

export type RegionStatus = {
  readonly Region?: typeof Schema_String.Type;
  readonly Status?: typeof Schema_String.Type;
  readonly FailureReason?: typeof Schema_String.Type;
  readonly RuleArn?: typeof Schema_String.Type;
};

export const DatasetIntegrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_2,
    ),
    RoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DatasetIntegrationSummary" }),
);

export type DatasetIntegrationSummary = {
  readonly Arn: typeof Schema_String.Type;
  readonly RoleArn?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
};

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof Schema_String.Type;

export const TagMapOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TagMapOutput",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMapOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const SignalType: Schema_Codec<SignalType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "SignalType" }),
  );

export type SignalType = typeof Schema_String.Type;

export const FieldMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "FieldMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FieldMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const SSEAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SSEAlgorithm" }),
);

export type SSEAlgorithm = typeof Schema_String.Type;

export const TelemetryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TelemetryType" }),
);

export type TelemetryType = typeof Schema_String.Type;

export const TelemetrySourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TelemetrySourceType" }),
);

export type TelemetrySourceType = typeof Schema_String.Type;

export const TelemetryPipelineStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TelemetryPipelineStatus" }),
);

export type TelemetryPipelineStatus = typeof Schema_String.Type;

export const TelemetryPipelineStatusReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "TelemetryPipelineStatusReason" }),
);

export type TelemetryPipelineStatusReason = {
  readonly Description?: typeof Schema_String.Type;
};

export const TelemetryState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TelemetryState" }),
);

export type TelemetryState = typeof Schema_String.Type;

export const RecordFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecordFormat" }),
);

export type RecordFormat = typeof Schema_String.Type;

export const PipelineOutputError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PipelineOutputError" }),
);

export type PipelineOutputError = {
  readonly Message?: typeof Schema_String.Type;
};

export const SourceMetricsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MetricsSelectionCriteria: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }).annotate({ identifier: "SourceMetricsConfiguration" }),
);

export type SourceMetricsConfiguration = {
  readonly MetricsSelectionCriteria?: typeof Schema_String.Type;
};

export const SourceContextGraphConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "SourceContextGraphConfiguration" }),
);

export type SourceContextGraphConfiguration = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const DestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DestinationType" }),
);

export type DestinationType = typeof Schema_String.Type;

export const VPCFlowLogParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogFormat: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TrafficType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxAggregationInterval: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "VPCFlowLogParameters" }),
);

export type VPCFlowLogParameters = {
  readonly LogFormat?: typeof Schema_String.Type;
  readonly TrafficType?: typeof Schema_String.Type;
  readonly MaxAggregationInterval?: typeof Schema_Number.Type;
};

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Source" }),
);

export type Source = {
  readonly Type?: typeof Schema_String.Type;
};

export const DataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DataSource" }),
);

export type DataSource = {
  readonly Name?: typeof Schema_String.Type;
  readonly Type?: typeof Schema_String.Type;
};

export const EncryptedLogGroupStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptedLogGroupStrategy" }),
);

export type EncryptedLogGroupStrategy = typeof Schema_String.Type;

export const LogsBackupConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Region: Schema_String.check(Schema_isMinLength(1)),
    KmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "LogsBackupConfiguration" }),
);

export type LogsBackupConfiguration = {
  readonly Region: typeof Schema_String.Type;
  readonly KmsKeyArn?: typeof Schema_String.Type;
};

export const LogGroupNameConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogGroupNamePattern: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "LogGroupNameConfiguration" }),
);

export type LogGroupNameConfiguration = {
  readonly LogGroupNamePattern: typeof Schema_String.Type;
};

export const DeletionProtection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeletionProtection" }),
);

export type DeletionProtection = typeof Schema_String.Type;

export const MetricsBackupConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Region: Schema_String.check(Schema_isMinLength(1)),
  }).annotate({ identifier: "MetricsBackupConfiguration" }),
);

export type MetricsBackupConfiguration = {
  readonly Region: typeof Schema_String.Type;
};

export const OutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutputFormat" }),
);

export type OutputFormat = typeof Schema_String.Type;

export const WAFLogType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WAFLogType" }),
);

export type WAFLogType = typeof Schema_String.Type;

export const LogType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogType" }),
);

export type LogType = typeof Schema_String.Type;

export const MskEnhancedMonitoringLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MskEnhancedMonitoringLevel" }),
);

export type MskEnhancedMonitoringLevel = typeof Schema_String.Type;

export const EncryptionStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionStrategy" }),
);

export type EncryptionStrategy = typeof Schema_String.Type;

export const EncryptionConflictResolutionStrategy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EncryptionConflictResolutionStrategy",
    }),
  );

export type EncryptionConflictResolutionStrategy = typeof Schema_String.Type;

export const EncryptionScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionScope" }),
);

export type EncryptionScope = typeof Schema_String.Type;

export const TagConflictResolutionStrategy = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "TagConflictResolutionStrategy" }),
);

export type TagConflictResolutionStrategy = typeof Schema_String.Type;

export const AdvancedFieldSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Field: Schema_String,
    Equals: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    StartsWith: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    EndsWith: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    NotEquals: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    NotStartsWith: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    NotEndsWith: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "AdvancedFieldSelector" }),
);

export type AdvancedFieldSelector = {
  readonly Field: typeof Schema_String.Type;
  readonly Equals?: ReadonlyArray<typeof Schema_String.Type>;
  readonly StartsWith?: ReadonlyArray<typeof Schema_String.Type>;
  readonly EndsWith?: ReadonlyArray<typeof Schema_String.Type>;
  readonly NotEquals?: ReadonlyArray<typeof Schema_String.Type>;
  readonly NotStartsWith?: ReadonlyArray<typeof Schema_String.Type>;
  readonly NotEndsWith?: ReadonlyArray<typeof Schema_String.Type>;
};

export const SingleHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
  }).annotate({ identifier: "SingleHeader" }),
);

export type SingleHeader = {
  readonly Name?: typeof Schema_String.Type;
};

export const FilterBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterBehavior" }),
);

export type FilterBehavior = typeof Schema_String.Type;

export const FilterRequirement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterRequirement" }),
);

export type FilterRequirement = typeof Schema_String.Type;

export const LabelNameCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "LabelNameCondition" }),
);

export type LabelNameCondition = {
  readonly LabelName?: typeof Schema_String.Type;
};

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Action" }),
);

export type Action = typeof Schema_String.Type;

export const CreateDatasetIntegrationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RoleArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_2,
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMapInput)),
    }),
);

export type CreateDatasetIntegrationInput = {
  readonly RoleArn: typeof Schema_String.Type;
  readonly Tags?: TagMapInput;
};

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_2,
    ),
    Tags: TagMapInput,
  }),
);

export type TagResourceInput = {
  readonly ResourceARN: typeof Schema_String.Type;
  readonly Tags: TagMapInput;
};

export const CreateTelemetryPipelineInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern_3,
      ),
      Configuration: TelemetryPipelineConfiguration,
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMapInput)),
    }),
);

export type CreateTelemetryPipelineInput = {
  readonly Name: typeof Schema_String.Type;
  readonly Configuration: TelemetryPipelineConfiguration;
  readonly Tags?: TagMapInput;
};

export const UpdateTelemetryPipelineInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PipelineIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
      ),
      Configuration: TelemetryPipelineConfiguration,
    }),
);

export type UpdateTelemetryPipelineInput = {
  readonly PipelineIdentifier: typeof Schema_String.Type;
  readonly Configuration: TelemetryPipelineConfiguration;
};

export const ValidateTelemetryPipelineConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Configuration: TelemetryPipelineConfiguration,
    }),
  );

export type ValidateTelemetryPipelineConfigurationInput = {
  readonly Configuration: TelemetryPipelineConfiguration;
};

export const CentralizationRuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    RuleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_2,
        ),
      ),
    ),
    CreatorAccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreatedTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CreatedRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    LastUpdateTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    RuleHealth: Schema_optionalKey(optionalRestJsonMember(RuleHealth)),
    FailureReason: Schema_optionalKey(
      optionalRestJsonMember(CentralizationFailureReason),
    ),
    TagPropagationStatus: Schema_optionalKey(
      optionalRestJsonMember(TagPropagationStatus),
    ),
    TagPropagationFailureReason: Schema_optionalKey(
      optionalRestJsonMember(TagPropagationFailureReason),
    ),
    ContextGraphStatus: Schema_optionalKey(
      optionalRestJsonMember(ContextGraphStatus),
    ),
    DestinationAccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    DestinationRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
  }).annotate({ identifier: "CentralizationRuleSummary" }),
);

export type CentralizationRuleSummary = {
  readonly RuleName?: typeof Schema_String.Type;
  readonly RuleArn?: typeof Schema_String.Type;
  readonly CreatorAccountId?: typeof Schema_String.Type;
  readonly CreatedTimeStamp?: typeof Schema_Number.Type;
  readonly CreatedRegion?: typeof Schema_String.Type;
  readonly LastUpdateTimeStamp?: typeof Schema_Number.Type;
  readonly RuleHealth?: RuleHealth;
  readonly FailureReason?: CentralizationFailureReason;
  readonly TagPropagationStatus?: TagPropagationStatus;
  readonly TagPropagationFailureReason?: TagPropagationFailureReason;
  readonly ContextGraphStatus?: ContextGraphStatus;
  readonly DestinationAccountId?: typeof Schema_String.Type;
  readonly DestinationRegion?: typeof Schema_String.Type;
};

export const IntegrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_2,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(IntegrationStatus)),
  }).annotate({ identifier: "IntegrationSummary" }),
);

export type IntegrationSummary = {
  readonly Arn?: typeof Schema_String.Type;
  readonly Status?: IntegrationStatus;
};

export const GetTelemetryEnrichmentStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(
        optionalRestJsonMember(TelemetryEnrichmentStatus),
      ),
      AwsResourceExplorerManagedViewArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type GetTelemetryEnrichmentStatusResponseContent = {
  readonly Status?: TelemetryEnrichmentStatus;
  readonly AwsResourceExplorerManagedViewArn?: typeof Schema_String.Type;
};

export const StartTelemetryEnrichmentResponseContent =
  GetTelemetryEnrichmentStatusResponseContent;

export type StartTelemetryEnrichmentResponseContent = {
  readonly Status?: TelemetryEnrichmentStatus;
  readonly AwsResourceExplorerManagedViewArn?: typeof Schema_String.Type;
};

export const StopTelemetryEnrichmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(
        optionalRestJsonMember(TelemetryEnrichmentStatus),
      ),
    }),
  );

export type StopTelemetryEnrichmentResponseContent = {
  readonly Status?: TelemetryEnrichmentStatus;
};

export const GetTelemetryEvaluationStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(optionalRestJsonMember(Status)),
      FailureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      HomeRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      RegionStatuses: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RegionStatus)),
      ),
    }),
  );

export type GetTelemetryEvaluationStatusResponseContent = {
  readonly Status?: Status;
  readonly FailureReason?: typeof Schema_String.Type;
  readonly HomeRegion?: typeof Schema_String.Type;
  readonly RegionStatuses?: ReadonlyArray<RegionStatus>;
};

export const GetTelemetryEvaluationStatusForOrganizationResponseContent =
  GetTelemetryEvaluationStatusResponseContent;

export type GetTelemetryEvaluationStatusForOrganizationResponseContent = {
  readonly Status?: Status;
  readonly FailureReason?: typeof Schema_String.Type;
  readonly HomeRegion?: typeof Schema_String.Type;
  readonly RegionStatuses?: ReadonlyArray<RegionStatus>;
};

export const ListDatasetIntegrationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DatasetIntegrationSummaries: Schema_Array(DatasetIntegrationSummary),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDatasetIntegrationsResponseContent = {
  readonly DatasetIntegrationSummaries: ReadonlyArray<DatasetIntegrationSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: TagMapOutput,
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly Tags: TagMapOutput;
};

export const ValidationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FieldMap: Schema_optionalKey(optionalRestJsonMember(FieldMap)),
  }).annotate({ identifier: "ValidationError" }),
);

export type ValidationError = {
  readonly Message?: typeof Schema_String.Type;
  readonly Reason?: typeof Schema_String.Type;
  readonly FieldMap?: FieldMap;
};

export const Encryption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SseAlgorithm: SSEAlgorithm,
    KmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "Encryption" }),
);

export type Encryption = {
  readonly SseAlgorithm: SSEAlgorithm;
  readonly KmsKeyArn?: typeof Schema_String.Type;
};

export const TelemetryRuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    RuleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LastUpdateTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    TelemetryType: Schema_optionalKey(optionalRestJsonMember(TelemetryType)),
    TelemetrySourceTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TelemetrySourceType)),
    ),
  }).annotate({ identifier: "TelemetryRuleSummary" }),
);

export type TelemetryRuleSummary = {
  readonly RuleName?: typeof Schema_String.Type;
  readonly RuleArn?: typeof Schema_String.Type;
  readonly CreatedTimeStamp?: typeof Schema_Number.Type;
  readonly LastUpdateTimeStamp?: typeof Schema_Number.Type;
  readonly ResourceType?: ResourceType;
  readonly TelemetryType?: TelemetryType;
  readonly TelemetrySourceTypes?: ReadonlyArray<TelemetrySourceType>;
};

export const TelemetryPipeline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreatedTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LastUpdateTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_2,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(28),
          schemaPattern_3,
        ),
      ),
    ),
    Configuration: Schema_optionalKey(
      optionalRestJsonMember(TelemetryPipelineConfiguration),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(TelemetryPipelineStatus)),
    StatusReason: Schema_optionalKey(
      optionalRestJsonMember(TelemetryPipelineStatusReason),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMapOutput)),
  }).annotate({ identifier: "TelemetryPipeline" }),
);

export type TelemetryPipeline = {
  readonly CreatedTimeStamp?: typeof Schema_Number.Type;
  readonly LastUpdateTimeStamp?: typeof Schema_Number.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Configuration?: TelemetryPipelineConfiguration;
  readonly Status?: TelemetryPipelineStatus;
  readonly StatusReason?: TelemetryPipelineStatusReason;
  readonly Tags?: TagMapOutput;
};

export const TelemetryConfigurationState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, TelemetryState).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "TelemetryConfigurationState",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TelemetryConfigurationState = Readonly<
  Record<typeof Schema_String.Type, TelemetryState>
>;

export const Record1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Data: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_optionalKey(optionalRestJsonMember(RecordFormat)),
  }).annotate({ identifier: "Record" }),
);

export type Record1 = {
  readonly Data?: typeof Schema_String.Type;
  readonly Type?: RecordFormat;
};

export const ConfigurationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Sources: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Source))),
    DataSources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DataSource)),
    ),
    Processors: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    ProcessorCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Sinks: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "ConfigurationSummary" }),
);

export type ConfigurationSummary = {
  readonly Sources?: ReadonlyArray<Source>;
  readonly DataSources?: ReadonlyArray<DataSource>;
  readonly Processors?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ProcessorCount?: typeof Schema_Number.Type;
  readonly Sinks?: ReadonlyArray<typeof Schema_String.Type>;
};

export const SourceLogsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogGroupSelectionCriteria: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "*" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    DataSourceSelectionCriteria: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    EncryptedLogGroupStrategy: EncryptedLogGroupStrategy,
  }).annotate({ identifier: "SourceLogsConfiguration" }),
);

export type SourceLogsConfiguration = {
  readonly LogGroupSelectionCriteria?: typeof Schema_String.Type;
  readonly DataSourceSelectionCriteria?: typeof Schema_String.Type;
  readonly EncryptedLogGroupStrategy: EncryptedLogGroupStrategy;
};

export const DestinationMetricsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BackupConfiguration: Schema_optionalKey(
        optionalRestJsonMember(MetricsBackupConfiguration),
      ),
    }).annotate({ identifier: "DestinationMetricsConfiguration" }),
);

export type DestinationMetricsConfiguration = {
  readonly BackupConfiguration?: MetricsBackupConfiguration;
};

export const ELBLoadBalancerLoggingParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OutputFormat: Schema_optionalKey(optionalRestJsonMember(OutputFormat)),
      FieldDelimiter: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ELBLoadBalancerLoggingParameters" }),
  );

export type ELBLoadBalancerLoggingParameters = {
  readonly OutputFormat?: OutputFormat;
  readonly FieldDelimiter?: typeof Schema_String.Type;
};

export const LogDeliveryParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogTypes: Schema_optionalKey(optionalRestJsonMember(Schema_Array(LogType))),
  }).annotate({ identifier: "LogDeliveryParameters" }),
);

export type LogDeliveryParameters = {
  readonly LogTypes?: ReadonlyArray<LogType>;
};

export const MskMonitoringParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnhancedMonitoring: Schema_optionalKey(
      optionalRestJsonMember(MskEnhancedMonitoringLevel),
    ),
  }).annotate({ identifier: "MskMonitoringParameters" }),
);

export type MskMonitoringParameters = {
  readonly EnhancedMonitoring?: MskEnhancedMonitoringLevel;
};

export const LogsEncryptionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EncryptionStrategy: EncryptionStrategy,
      KmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ),
      ),
      EncryptionConflictResolutionStrategy: Schema_optionalKey(
        optionalRestJsonMember(EncryptionConflictResolutionStrategy),
      ),
      EncryptionScope: Schema_optionalKey(
        optionalRestJsonMember(EncryptionScope),
      ),
    }).annotate({ identifier: "LogsEncryptionConfiguration" }),
);

export type LogsEncryptionConfiguration = {
  readonly EncryptionStrategy: EncryptionStrategy;
  readonly KmsKeyArn?: typeof Schema_String.Type;
  readonly EncryptionConflictResolutionStrategy?: EncryptionConflictResolutionStrategy;
  readonly EncryptionScope?: EncryptionScope;
};

export const TagPropagationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DestinationRoleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      TagConflictResolutionStrategy: Schema_optionalKey(
        optionalRestJsonMember(TagConflictResolutionStrategy),
      ),
    }).annotate({ identifier: "TagPropagationConfiguration" }),
);

export type TagPropagationConfiguration = {
  readonly DestinationRoleArn: typeof Schema_String.Type;
  readonly TagConflictResolutionStrategy?: TagConflictResolutionStrategy;
};

export const AdvancedEventSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FieldSelectors: Schema_Array(AdvancedFieldSelector),
  }).annotate({ identifier: "AdvancedEventSelector" }),
);

export type AdvancedEventSelector = {
  readonly Name?: typeof Schema_String.Type;
  readonly FieldSelectors: ReadonlyArray<AdvancedFieldSelector>;
};

export const FieldToMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SingleHeader: Schema_optionalKey(optionalRestJsonMember(SingleHeader)),
    UriPath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    QueryString: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Method: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FieldToMatch" }),
);

export type FieldToMatch = {
  readonly SingleHeader?: SingleHeader;
  readonly UriPath?: typeof Schema_String.Type;
  readonly QueryString?: typeof Schema_String.Type;
  readonly Method?: typeof Schema_String.Type;
};

export const ActionCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: Schema_optionalKey(optionalRestJsonMember(Action)),
  }).annotate({ identifier: "ActionCondition" }),
);

export type ActionCondition = {
  readonly Action?: Action;
};

export const ListCentralizationRulesForOrganizationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CentralizationRuleSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CentralizationRuleSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCentralizationRulesForOrganizationResponseContent = {
  readonly CentralizationRuleSummaries?: ReadonlyArray<CentralizationRuleSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListS3TableIntegrationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IntegrationSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(IntegrationSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListS3TableIntegrationsResponseContent = {
  readonly IntegrationSummaries?: ReadonlyArray<IntegrationSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Errors: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationError)),
    ),
  }),
);

export type ValidationException = {
  readonly Message?: typeof Schema_String.Type;
  readonly Errors?: ReadonlyArray<ValidationError>;
};

export const ValidateTelemetryPipelineConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ValidationError)),
      ),
    }),
  );

export type ValidateTelemetryPipelineConfigurationResponseContent = {
  readonly Errors?: ReadonlyArray<ValidationError>;
};

export const CreateS3TableIntegrationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Encryption: Encryption,
      RoleArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_2,
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMapInput)),
    }),
);

export type CreateS3TableIntegrationInput = {
  readonly Encryption: Encryption;
  readonly RoleArn: typeof Schema_String.Type;
  readonly Tags?: TagMapInput;
};

export const GetS3TableIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ),
      ),
      RoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(IntegrationStatus)),
      Encryption: Schema_optionalKey(optionalRestJsonMember(Encryption)),
      DestinationTableBucketArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ),
      ),
      CreatedTimeStamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetS3TableIntegrationResponseContent = {
  readonly Arn?: typeof Schema_String.Type;
  readonly RoleArn?: typeof Schema_String.Type;
  readonly Status?: IntegrationStatus;
  readonly Encryption?: Encryption;
  readonly DestinationTableBucketArn?: typeof Schema_String.Type;
  readonly CreatedTimeStamp?: typeof Schema_Number.Type;
};

export const ListTelemetryRulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TelemetryRuleSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TelemetryRuleSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTelemetryRulesResponseContent = {
  readonly TelemetryRuleSummaries?: ReadonlyArray<TelemetryRuleSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListTelemetryRulesForOrganizationResponseContent =
  ListTelemetryRulesResponseContent;

export type ListTelemetryRulesForOrganizationResponseContent = {
  readonly TelemetryRuleSummaries?: ReadonlyArray<TelemetryRuleSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetTelemetryPipelineResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Pipeline: Schema_optionalKey(optionalRestJsonMember(TelemetryPipeline)),
    }),
  );

export type GetTelemetryPipelineResponseContent = {
  readonly Pipeline?: TelemetryPipeline;
};

export const ListResourceTelemetryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceIdentifierPrefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(768),
        ),
      ),
    ),
    ResourceTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(9),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    TelemetryConfigurationState: Schema_optionalKey(
      optionalRestJsonMember(TelemetryConfigurationState),
    ),
    ResourceTags: Schema_optionalKey(optionalRestJsonMember(TagMapInput)),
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

export type ListResourceTelemetryInput = {
  readonly ResourceIdentifierPrefix?: typeof Schema_String.Type;
  readonly ResourceTypes?: ReadonlyArray<ResourceType>;
  readonly TelemetryConfigurationState?: TelemetryConfigurationState;
  readonly ResourceTags?: TagMapInput;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListResourceTelemetryForOrganizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountIdentifiers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_5,
            ),
          ).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      ResourceIdentifierPrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(768),
          ),
        ),
      ),
      ResourceTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourceType).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(9),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      TelemetryConfigurationState: Schema_optionalKey(
        optionalRestJsonMember(TelemetryConfigurationState),
      ),
      ResourceTags: Schema_optionalKey(optionalRestJsonMember(TagMapInput)),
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

export type ListResourceTelemetryForOrganizationInput = {
  readonly AccountIdentifiers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ResourceIdentifierPrefix?: typeof Schema_String.Type;
  readonly ResourceTypes?: ReadonlyArray<ResourceType>;
  readonly TelemetryConfigurationState?: TelemetryConfigurationState;
  readonly ResourceTags?: TagMapInput;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const TelemetryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_5,
        ),
      ),
    ),
    TelemetryConfigurationState: Schema_optionalKey(
      optionalRestJsonMember(TelemetryConfigurationState),
    ),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    ResourceIdentifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ResourceTags: Schema_optionalKey(optionalRestJsonMember(TagMapOutput)),
    LastUpdateTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TelemetrySourceType: Schema_optionalKey(
      optionalRestJsonMember(TelemetrySourceType),
    ),
  }).annotate({ identifier: "TelemetryConfiguration" }),
);

export type TelemetryConfiguration = {
  readonly AccountIdentifier?: typeof Schema_String.Type;
  readonly TelemetryConfigurationState?: TelemetryConfigurationState;
  readonly ResourceType?: ResourceType;
  readonly ResourceIdentifier?: typeof Schema_String.Type;
  readonly ResourceTags?: TagMapOutput;
  readonly LastUpdateTimeStamp?: typeof Schema_Number.Type;
  readonly TelemetrySourceType?: TelemetrySourceType;
};

export const TestTelemetryPipelineInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Records: Schema_Array(Record1),
    Configuration: TelemetryPipelineConfiguration,
    SignalType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend((): Schema_Codec<SignalType> => SignalType).annotate({
          default: "LOG",
        }),
      ),
    ),
  }),
);

export type TestTelemetryPipelineInput = {
  readonly Records: ReadonlyArray<Record1>;
  readonly Configuration: TelemetryPipelineConfiguration;
  readonly SignalType?: SignalType;
};

export const PipelineOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Record: Schema_optionalKey(optionalRestJsonMember(Record1)),
    Error: Schema_optionalKey(optionalRestJsonMember(PipelineOutputError)),
  }).annotate({ identifier: "PipelineOutput" }),
);

export type PipelineOutput = {
  readonly Record?: Record1;
  readonly Error?: PipelineOutputError;
};

export const TelemetryPipelineSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreatedTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LastUpdateTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_2,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(28),
          schemaPattern_3,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(TelemetryPipelineStatus)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMapOutput)),
    ConfigurationSummary: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationSummary),
    ),
  }).annotate({ identifier: "TelemetryPipelineSummary" }),
);

export type TelemetryPipelineSummary = {
  readonly CreatedTimeStamp?: typeof Schema_Number.Type;
  readonly LastUpdateTimeStamp?: typeof Schema_Number.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Status?: TelemetryPipelineStatus;
  readonly Tags?: TagMapOutput;
  readonly ConfigurationSummary?: ConfigurationSummary;
};

export const CentralizationRuleSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Regions: Schema_Array(Schema_String.check(Schema_isMinLength(1))).check(
      Schema_isMinLength(1),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    Scope: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    SourceLogsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SourceLogsConfiguration),
    ),
    SourceMetricsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SourceMetricsConfiguration),
    ),
    SourceContextGraphConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SourceContextGraphConfiguration),
    ),
  }).annotate({ identifier: "CentralizationRuleSource" }),
);

export type CentralizationRuleSource = {
  readonly Regions: ReadonlyArray<typeof Schema_String.Type>;
  readonly Scope?: typeof Schema_String.Type;
  readonly SourceLogsConfiguration?: SourceLogsConfiguration;
  readonly SourceMetricsConfiguration?: SourceMetricsConfiguration;
  readonly SourceContextGraphConfiguration?: SourceContextGraphConfiguration;
};

export const DestinationLogsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LogsEncryptionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(LogsEncryptionConfiguration),
      ),
      BackupConfiguration: Schema_optionalKey(
        optionalRestJsonMember(LogsBackupConfiguration),
      ),
      LogGroupNameConfiguration: Schema_optionalKey(
        optionalRestJsonMember(LogGroupNameConfiguration),
      ),
      TagPropagationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(TagPropagationConfiguration),
      ),
      LogGroupDeletionProtection: Schema_optionalKey(
        optionalRestJsonMember(DeletionProtection),
      ),
    }).annotate({ identifier: "DestinationLogsConfiguration" }),
);

export type DestinationLogsConfiguration = {
  readonly LogsEncryptionConfiguration?: LogsEncryptionConfiguration;
  readonly BackupConfiguration?: LogsBackupConfiguration;
  readonly LogGroupNameConfiguration?: LogGroupNameConfiguration;
  readonly TagPropagationConfiguration?: TagPropagationConfiguration;
  readonly LogGroupDeletionProtection?: DeletionProtection;
};

export const CloudtrailParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdvancedEventSelectors: Schema_Array(AdvancedEventSelector),
  }).annotate({ identifier: "CloudtrailParameters" }),
);

export type CloudtrailParameters = {
  readonly AdvancedEventSelectors: ReadonlyArray<AdvancedEventSelector>;
};

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionCondition: Schema_optionalKey(
      optionalRestJsonMember(ActionCondition),
    ),
    LabelNameCondition: Schema_optionalKey(
      optionalRestJsonMember(LabelNameCondition),
    ),
  }).annotate({ identifier: "Condition" }),
);

export type Condition = {
  readonly ActionCondition?: ActionCondition;
  readonly LabelNameCondition?: LabelNameCondition;
};

export const ListResourceTelemetryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TelemetryConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TelemetryConfiguration)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListResourceTelemetryResponseContent = {
  readonly TelemetryConfigurations?: ReadonlyArray<TelemetryConfiguration>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListResourceTelemetryForOrganizationResponseContent =
  ListResourceTelemetryResponseContent;

export type ListResourceTelemetryForOrganizationResponseContent = {
  readonly TelemetryConfigurations?: ReadonlyArray<TelemetryConfiguration>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const TestTelemetryPipelineResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Results: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PipelineOutput)),
      ),
    }),
  );

export type TestTelemetryPipelineResponseContent = {
  readonly Results?: ReadonlyArray<PipelineOutput>;
};

export const ListTelemetryPipelinesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PipelineSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TelemetryPipelineSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTelemetryPipelinesResponseContent = {
  readonly PipelineSummaries?: ReadonlyArray<TelemetryPipelineSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CentralizationRuleDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Region: Schema_String.check(Schema_isMinLength(1)),
      Account: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_5,
          ),
        ),
      ),
      DestinationLogsConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DestinationLogsConfiguration),
      ),
      DestinationMetricsConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DestinationMetricsConfiguration),
      ),
    }).annotate({ identifier: "CentralizationRuleDestination" }),
);

export type CentralizationRuleDestination = {
  readonly Region: typeof Schema_String.Type;
  readonly Account?: typeof Schema_String.Type;
  readonly DestinationLogsConfiguration?: DestinationLogsConfiguration;
  readonly DestinationMetricsConfiguration?: DestinationMetricsConfiguration;
};

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Behavior: Schema_optionalKey(optionalRestJsonMember(FilterBehavior)),
    Requirement: Schema_optionalKey(optionalRestJsonMember(FilterRequirement)),
    Conditions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Condition).check(Schema_isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = {
  readonly Behavior?: FilterBehavior;
  readonly Requirement?: FilterRequirement;
  readonly Conditions?: ReadonlyArray<Condition>;
};

export const CentralizationRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Source: CentralizationRuleSource,
    Destination: CentralizationRuleDestination,
  }).annotate({ identifier: "CentralizationRule" }),
);

export type CentralizationRule = {
  readonly Source: CentralizationRuleSource;
  readonly Destination: CentralizationRuleDestination;
};

export const LoggingFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Filter).check(Schema_isMinLength(1))),
    ),
    DefaultBehavior: Schema_optionalKey(optionalRestJsonMember(FilterBehavior)),
  }).annotate({ identifier: "LoggingFilter" }),
);

export type LoggingFilter = {
  readonly Filters?: ReadonlyArray<Filter>;
  readonly DefaultBehavior?: FilterBehavior;
};

export const CreateCentralizationRuleForOrganizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuleName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      Rule: CentralizationRule,
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMapInput)),
    }),
  );

export type CreateCentralizationRuleForOrganizationInput = {
  readonly RuleName: typeof Schema_String.Type;
  readonly Rule: CentralizationRule;
  readonly Tags?: TagMapInput;
};

export const GetCentralizationRuleForOrganizationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuleName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern,
          ),
        ),
      ),
      RuleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ),
      ),
      CreatorAccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      CreatedTimeStamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      CreatedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      LastUpdateTimeStamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      RuleHealth: Schema_optionalKey(optionalRestJsonMember(RuleHealth)),
      FailureReason: Schema_optionalKey(
        optionalRestJsonMember(CentralizationFailureReason),
      ),
      TagPropagationStatus: Schema_optionalKey(
        optionalRestJsonMember(TagPropagationStatus),
      ),
      TagPropagationFailureReason: Schema_optionalKey(
        optionalRestJsonMember(TagPropagationFailureReason),
      ),
      ContextGraphStatus: Schema_optionalKey(
        optionalRestJsonMember(ContextGraphStatus),
      ),
      CentralizationRule: Schema_optionalKey(
        optionalRestJsonMember(CentralizationRule),
      ),
    }),
  );

export type GetCentralizationRuleForOrganizationResponseContent = {
  readonly RuleName?: typeof Schema_String.Type;
  readonly RuleArn?: typeof Schema_String.Type;
  readonly CreatorAccountId?: typeof Schema_String.Type;
  readonly CreatedTimeStamp?: typeof Schema_Number.Type;
  readonly CreatedRegion?: typeof Schema_String.Type;
  readonly LastUpdateTimeStamp?: typeof Schema_Number.Type;
  readonly RuleHealth?: RuleHealth;
  readonly FailureReason?: CentralizationFailureReason;
  readonly TagPropagationStatus?: TagPropagationStatus;
  readonly TagPropagationFailureReason?: TagPropagationFailureReason;
  readonly ContextGraphStatus?: ContextGraphStatus;
  readonly CentralizationRule?: CentralizationRule;
};

export const UpdateCentralizationRuleForOrganizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuleIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
      ),
      Rule: CentralizationRule,
    }),
  );

export type UpdateCentralizationRuleForOrganizationInput = {
  readonly RuleIdentifier: typeof Schema_String.Type;
  readonly Rule: CentralizationRule;
};

export const WAFLoggingParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RedactedFields: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FieldToMatch).check(Schema_isMaxLength(100)),
      ),
    ),
    LoggingFilter: Schema_optionalKey(optionalRestJsonMember(LoggingFilter)),
    LogType: Schema_optionalKey(optionalRestJsonMember(WAFLogType)),
  }).annotate({ identifier: "WAFLoggingParameters" }),
);

export type WAFLoggingParameters = {
  readonly RedactedFields?: ReadonlyArray<FieldToMatch>;
  readonly LoggingFilter?: LoggingFilter;
  readonly LogType?: WAFLogType;
};

export const TelemetryDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DestinationType: Schema_optionalKey(
        optionalRestJsonMember(DestinationType),
      ),
      DestinationPattern: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      RetentionInDays: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(3653).annotate({
              expected: "a value less than or equal to 3653",
            }),
          ),
        ),
      ),
      VPCFlowLogParameters: Schema_optionalKey(
        optionalRestJsonMember(VPCFlowLogParameters),
      ),
      CloudtrailParameters: Schema_optionalKey(
        optionalRestJsonMember(CloudtrailParameters),
      ),
      ELBLoadBalancerLoggingParameters: Schema_optionalKey(
        optionalRestJsonMember(ELBLoadBalancerLoggingParameters),
      ),
      WAFLoggingParameters: Schema_optionalKey(
        optionalRestJsonMember(WAFLoggingParameters),
      ),
      LogDeliveryParameters: Schema_optionalKey(
        optionalRestJsonMember(LogDeliveryParameters),
      ),
      MskMonitoringParameters: Schema_optionalKey(
        optionalRestJsonMember(MskMonitoringParameters),
      ),
      KmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }).annotate({ identifier: "TelemetryDestinationConfiguration" }),
  );

export type TelemetryDestinationConfiguration = {
  readonly DestinationType?: DestinationType;
  readonly DestinationPattern?: typeof Schema_String.Type;
  readonly RetentionInDays?: typeof Schema_Number.Type;
  readonly VPCFlowLogParameters?: VPCFlowLogParameters;
  readonly CloudtrailParameters?: CloudtrailParameters;
  readonly ELBLoadBalancerLoggingParameters?: ELBLoadBalancerLoggingParameters;
  readonly WAFLoggingParameters?: WAFLoggingParameters;
  readonly LogDeliveryParameters?: LogDeliveryParameters;
  readonly MskMonitoringParameters?: MskMonitoringParameters;
  readonly KmsKeyArn?: typeof Schema_String.Type;
};

export const TelemetryRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    TelemetryType: TelemetryType,
    TelemetrySourceTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TelemetrySourceType)),
    ),
    DestinationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(TelemetryDestinationConfiguration),
    ),
    Scope: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SelectionCriteria: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    AllowFieldUpdates: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    Regions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMinLength(1))).check(
          Schema_isMinLength(1),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    AllRegions: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "TelemetryRule" }),
);

export type TelemetryRule = {
  readonly ResourceType?: ResourceType;
  readonly TelemetryType: TelemetryType;
  readonly TelemetrySourceTypes?: ReadonlyArray<TelemetrySourceType>;
  readonly DestinationConfiguration?: TelemetryDestinationConfiguration;
  readonly Scope?: typeof Schema_String.Type;
  readonly SelectionCriteria?: typeof Schema_String.Type;
  readonly AllowFieldUpdates?: typeof Schema_Boolean.Type;
  readonly Regions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly AllRegions?: typeof Schema_Boolean.Type;
};

export const CreateTelemetryRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    Rule: TelemetryRule,
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMapInput)),
  }),
);

export type CreateTelemetryRuleInput = {
  readonly RuleName: typeof Schema_String.Type;
  readonly Rule: TelemetryRule;
  readonly Tags?: TagMapInput;
};

export const CreateTelemetryRuleForOrganizationInput = CreateTelemetryRuleInput;

export type CreateTelemetryRuleForOrganizationInput = {
  readonly RuleName: typeof Schema_String.Type;
  readonly Rule: TelemetryRule;
  readonly Tags?: TagMapInput;
};

export const GetTelemetryRuleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RuleName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern,
          ),
        ),
      ),
      RuleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ),
      ),
      CreatedTimeStamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      LastUpdateTimeStamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      TelemetryRule: Schema_optionalKey(optionalRestJsonMember(TelemetryRule)),
      HomeRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      IsReplicated: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      RegionStatuses: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RegionStatus)),
      ),
    }),
);

export type GetTelemetryRuleResponseContent = {
  readonly RuleName?: typeof Schema_String.Type;
  readonly RuleArn?: typeof Schema_String.Type;
  readonly CreatedTimeStamp?: typeof Schema_Number.Type;
  readonly LastUpdateTimeStamp?: typeof Schema_Number.Type;
  readonly TelemetryRule?: TelemetryRule;
  readonly HomeRegion?: typeof Schema_String.Type;
  readonly IsReplicated?: typeof Schema_Boolean.Type;
  readonly RegionStatuses?: ReadonlyArray<RegionStatus>;
};

export const GetTelemetryRuleForOrganizationResponseContent =
  GetTelemetryRuleResponseContent;

export type GetTelemetryRuleForOrganizationResponseContent = {
  readonly RuleName?: typeof Schema_String.Type;
  readonly RuleArn?: typeof Schema_String.Type;
  readonly CreatedTimeStamp?: typeof Schema_Number.Type;
  readonly LastUpdateTimeStamp?: typeof Schema_Number.Type;
  readonly TelemetryRule?: TelemetryRule;
  readonly HomeRegion?: typeof Schema_String.Type;
  readonly IsReplicated?: typeof Schema_Boolean.Type;
  readonly RegionStatuses?: ReadonlyArray<RegionStatus>;
};

export const UpdateTelemetryRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    Rule: TelemetryRule,
  }),
);

export type UpdateTelemetryRuleInput = {
  readonly RuleIdentifier: typeof Schema_String.Type;
  readonly Rule: TelemetryRule;
};

export const UpdateTelemetryRuleForOrganizationInput = UpdateTelemetryRuleInput;

export type UpdateTelemetryRuleForOrganizationInput = {
  readonly RuleIdentifier: typeof Schema_String.Type;
  readonly Rule: TelemetryRule;
};

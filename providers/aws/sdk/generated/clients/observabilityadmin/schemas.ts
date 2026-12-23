// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  isUnique,
  Json,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z-_.#/]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z0-9\\-]+)?:([a-zA-Z0-9\\-]+):([a-z0-9\\-]+)?:([0-9]{12})?:(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9\\-_.]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("[a-z][a-z0-9\\-]+", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-z0-9]+|arn:aws[a-z0-9\\-]*:observabilityadmin:[a-z0-9-]+:[0-9]{12}:connector\\/(azure\\/)?[a-z0-9]+)$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z0-9\\-]+)?:resource-explorer-2:([a-z0-9\\-]+)?:([0-9]{12})?:managed-view\\/(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:observabilityadmin:[a-z0-9\\-]+:[0-9]{12}:telemetry-enrichments\\/[a-z][a-z0-9]{9,63}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9\\-]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9+/=_-]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:kms:[a-z0-9-]+:\\d{12}:key\\/(mrk-)?[a-f0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:config:[a-z0-9\\-]+:[0-9]{12}:connector\\/[^\\r\\n]+$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:config:[a-z0-9\\-]+:[0-9]{12}:configuration-recorder\\/[^\\r\\n]+$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z0-9]+\\.[A-Za-z0-9]+\\/[A-Za-z0-9/]+$", "u"),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-\\w._()]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z][A-Za-z0-9-]{4,48}[A-Za-z0-9]$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:[\\._\\-/#A-Za-z0-9]+|\\$\\{[A-Za-z]+(?:\\.[A-Za-z]+){1,2}\\})+$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[^<>%&\\\\?/${}'\"`\\u0000-\\u001F\\u007F]+$", "u"),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[^${}'\"`\\\\<>\\u0000-\\u001F\\u007F]*$", "u"),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^\\/[sS][uU][bB][sS][cC][rR][iI][pP][tT][iI][oO][nN][sS]\\/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}(\\/[rR][eE][sS][oO][uU][rR][cC][eE][gG][rR][oO][uU][pP][sS]\\/[^/${}'\"`\\\\<>%&?#\\s\\u0000-\\u001F\\u007F]+)?\\/[pP][rR][oO][vV][iI][dD][eE][rR][sS]\\/[A-Za-z0-9.]+\\/[^/${}'\"`\\\\<>%&?#\\s\\u0000-\\u001F\\u007F]+(\\/[^/${}'\"`\\\\<>%&?#\\s\\u0000-\\u001F\\u007F]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^\\/[sS][uU][bB][sS][cC][rR][iI][pP][tT][iI][oO][nN][sS]\\/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\\/[rR][eE][sS][oO][uU][rR][cC][eE][gG][rR][oO][uU][pP][sS]\\/[^/${}'\"`\\\\<>%&?#\\s\\u0000-\\u001F\\u007F]+\\/[pP][rR][oO][vV][iI][dD][eE][rR][sS]\\/[mM][iI][cC][rR][oO][sS][oO][fF][tT]\\.[sS][tT][oO][rR][aA][gG][eE]\\/[sS][tT][oO][rR][aA][gG][eE][aA][cC][cC][oO][uU][nN][tT][sS]\\/[a-z0-9]{3,24}$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z_\\-:.]+$", "u")),
);

export const CreateCentralizationRuleForOrganizationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RuleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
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
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    amznErrorType: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = {
  readonly Message?: typeof Schema_String.Type;
  readonly amznErrorType?: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = {
  readonly Message?: typeof Schema_String.Type;
  readonly ResourceId?: typeof Schema_String.Type;
  readonly ResourceType?: typeof Schema_String.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    amznErrorType: optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: optionalKey(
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
    Struct({
      Message: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceId: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceType: optionalKey(optionalRestJsonMember(Schema_String)),
      ServiceCode: optionalKey(optionalRestJsonMember(Schema_String)),
      QuotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
      amznErrorType: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type TooManyRequestsException = {
  readonly Message?: typeof Schema_String.Type;
};

export const CreateDatasetIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_2,
      ),
      RoleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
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
    Struct({
      Arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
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
    Struct({
      RuleIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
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

export const DeleteConnectorInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectorIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_6,
    ),
  }),
);

export type DeleteConnectorInput = {
  readonly ConnectorIdentifier: typeof Schema_String.Type;
};

export const InvalidStateException = TooManyRequestsException;

export type InvalidStateException = {
  readonly Message?: typeof Schema_String.Type;
};

export const DeleteDatasetIntegrationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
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

export const DeleteTelemetryPipelineInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PipelineIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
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

export const GetConnectorInput = DeleteConnectorInput;

export type GetConnectorInput = {
  readonly ConnectorIdentifier: typeof Schema_String.Type;
};

export const GetConnectorTelemetryManifestInput = DeleteConnectorInput;

export type GetConnectorTelemetryManifestInput = {
  readonly ConnectorIdentifier: typeof Schema_String.Type;
};

export const GetDatasetIntegrationInput = DeleteDatasetIntegrationInput;

export type GetDatasetIntegrationInput = {
  readonly Arn: typeof Schema_String.Type;
};

export const GetDatasetIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ),
      ),
      RoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      UpdatedAt: optionalKey(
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
  Schema_Record(Schema_String, Never),
);

export type Unit = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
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

export const GetThirdPartyTelemetryEnrichmentInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TelemetryEnrichmentIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
      ),
    }),
  );

export type GetThirdPartyTelemetryEnrichmentInput = {
  readonly TelemetryEnrichmentIdentifier: typeof Schema_String.Type;
};

export const ListCentralizationRulesForOrganizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RuleNamePrefix: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      AllRegions: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCentralizationRulesForOrganizationInput = {
  readonly RuleNamePrefix?: typeof Schema_String.Type;
  readonly AllRegions?: typeof Schema_Boolean.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListConnectorsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(8192),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListConnectorsInput = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListDatasetIntegrationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    ResourceARN: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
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
  Struct({
    RuleNamePrefix: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListTelemetryRulesInput = {
  readonly RuleNamePrefix?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListTelemetryRulesForOrganizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RuleNamePrefix: optionalKey(optionalRestJsonMember(Schema_String)),
      SourceAccountIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(12),
              isMaxCodePoints(12),
              schemaPattern_11,
            ),
          ).check(
            isMinLength(1),
            isMaxLength(10),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      SourceOrganizationUnitIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_12)).check(
            isMinLength(1),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTelemetryRulesForOrganizationInput = {
  readonly RuleNamePrefix?: typeof Schema_String.Type;
  readonly SourceAccountIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SourceOrganizationUnitIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const PutConnectorTelemetryManifestResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Version: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type PutConnectorTelemetryManifestResponseContent = {
  readonly Version: typeof Schema_Number.Type;
};

export const StartTelemetryEvaluationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Regions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMinLength(1))).check(
            isMinLength(1),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      AllRegions: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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

export const StartTelemetryPipelineRefreshInput = DeleteTelemetryPipelineInput;

export type StartTelemetryPipelineRefreshInput = {
  readonly PipelineIdentifier: typeof Schema_String.Type;
};

export const StopThirdPartyTelemetryEnrichmentInput =
  GetThirdPartyTelemetryEnrichmentInput;

export type StopThirdPartyTelemetryEnrichmentInput = {
  readonly TelemetryEnrichmentIdentifier: typeof Schema_String.Type;
};

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_2,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_13,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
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
    Struct({
      Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_2,
      ),
      RoleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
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
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_13,
    ),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_13,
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
    Struct({
      Body: Schema_String.check(isMinLength(1), isMaxCodePoints(24000)),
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

export const SetupFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SetupFormat" }),
);

export type SetupFormat = typeof Schema_String.Type;

export const ConnectorProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorProvider" }),
);

export type ConnectorProvider = typeof Schema_String.Type;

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
  Struct({
    Region: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    Status: optionalKey(optionalRestJsonMember(Schema_String)),
    FailureReason: optionalKey(optionalRestJsonMember(Schema_String)),
    RuleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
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

export const ThirdPartyTelemetryEnrichmentStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ThirdPartyTelemetryEnrichmentStatus",
    }),
  );

export type ThirdPartyTelemetryEnrichmentStatus = typeof Schema_String.Type;

export const TagMapOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "TagMapOutput",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMapOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const DatasetIntegrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_2,
    ),
    RoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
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

export const ThirdPartyTelemetrySource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThirdPartyTelemetrySource" }),
);

export type ThirdPartyTelemetrySource = typeof Schema_String.Type;

export const SignalType: Codec<SignalType> = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SignalType" }),
);

export type SignalType = typeof Schema_String.Type;

export const FieldMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "FieldMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FieldMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const AzureConnectorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TenantIdentifier: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_14,
      ),
      ClientIdentifier: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_14,
      ),
    }).annotate({ identifier: "AzureConnectorConfiguration" }),
);

export type AzureConnectorConfiguration = {
  readonly TenantIdentifier: typeof Schema_String.Type;
  readonly ClientIdentifier: typeof Schema_String.Type;
};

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
    Struct({
      Description: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "TelemetryPipelineStatusReason" }),
);

export type TelemetryPipelineStatusReason = {
  readonly Description?: typeof Schema_String.Type;
};

export const SourceProgress = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Active: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Total: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "SourceProgress" }),
);

export type SourceProgress = {
  readonly Active?: typeof Schema_Number.Type;
  readonly Total?: typeof Schema_Number.Type;
};

export const AzureTelemetrySourceConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsConfigConnectorArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
      ServiceLinkedRecorderArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_17,
          ),
        ),
      ),
    }).annotate({ identifier: "AzureTelemetrySourceConfigurationOutput" }),
  );

export type AzureTelemetrySourceConfigurationOutput = {
  readonly AwsConfigConnectorArn?: typeof Schema_String.Type;
  readonly ServiceLinkedRecorderArn?: typeof Schema_String.Type;
};

export const TelemetryState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TelemetryState" }),
);

export type TelemetryState = typeof Schema_String.Type;

export const AzureTelemetrySourceConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsConfigConnectorArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_16,
      ),
    }).annotate({ identifier: "AzureTelemetrySourceConfigurationInput" }),
  );

export type AzureTelemetrySourceConfigurationInput = {
  readonly AwsConfigConnectorArn: typeof Schema_String.Type;
};

export const RecordFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecordFormat" }),
);

export type RecordFormat = typeof Schema_String.Type;

export const PipelineOutputError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PipelineOutputError" }),
);

export type PipelineOutputError = {
  readonly Message?: typeof Schema_String.Type;
};

export const SourceMetricsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MetricsSelectionCriteria: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
  }).annotate({ identifier: "SourceMetricsConfiguration" }),
);

export type SourceMetricsConfiguration = {
  readonly MetricsSelectionCriteria?: typeof Schema_String.Type;
};

export const SourceProfilesConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProfilesSelectionCriteria: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }).annotate({ identifier: "SourceProfilesConfiguration" }),
);

export type SourceProfilesConfiguration = {
  readonly ProfilesSelectionCriteria?: typeof Schema_String.Type;
};

export const SourceContextGraphConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "SourceContextGraphConfiguration" }),
);

export type SourceContextGraphConfiguration = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const DestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DestinationType" }),
);

export type DestinationType = typeof Schema_String.Type;

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Source" }),
);

export type Source = {
  readonly Type?: typeof Schema_String.Type;
};

export const DataSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(optionalRestJsonMember(Schema_String)),
    Type: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DataSource" }),
);

export type DataSource = {
  readonly Name?: typeof Schema_String.Type;
  readonly Type?: typeof Schema_String.Type;
};

export const AzureManagementGroupsQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ParentManagementGroupId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(90),
          schemaPattern_20,
        ),
      ),
    ),
  }).annotate({ identifier: "AzureManagementGroupsQuery" }),
);

export type AzureManagementGroupsQuery = {
  readonly ParentManagementGroupId?: typeof Schema_String.Type;
};

export const AzureSubscriptionsQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ManagementGroupId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(90),
          schemaPattern_20,
        ),
      ),
    ),
  }).annotate({ identifier: "AzureSubscriptionsQuery" }),
);

export type AzureSubscriptionsQuery = {
  readonly ManagementGroupId?: typeof Schema_String.Type;
};

export const AzureManagementGroupSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(90),
        schemaPattern_20,
      ),
      Name: optionalKey(optionalRestJsonMember(Schema_String)),
      DisplayName: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "AzureManagementGroupSummary" }),
);

export type AzureManagementGroupSummary = {
  readonly Id: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
};

export const AzureSubscriptionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubscriptionId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_14,
    ),
    DisplayName: optionalKey(optionalRestJsonMember(Schema_String)),
    State: optionalKey(optionalRestJsonMember(Schema_String)),
    ManagementGroupId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(90),
          schemaPattern_20,
        ),
      ),
    ),
  }).annotate({ identifier: "AzureSubscriptionSummary" }),
);

export type AzureSubscriptionSummary = {
  readonly SubscriptionId: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly State?: typeof Schema_String.Type;
  readonly ManagementGroupId?: typeof Schema_String.Type;
};

export const AzureEventHubSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    EventHubName: Schema_String,
    NamespaceName: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(50),
      schemaPattern_21,
    ),
    FullyQualifiedNamespace: Schema_String,
    Region: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_19,
        ),
      ),
    ),
    SubscriptionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_14,
        ),
      ),
    ),
  }).annotate({ identifier: "AzureEventHubSummary" }),
);

export type AzureEventHubSummary = {
  readonly ResourceId: typeof Schema_String.Type;
  readonly EventHubName: typeof Schema_String.Type;
  readonly NamespaceName: typeof Schema_String.Type;
  readonly FullyQualifiedNamespace: typeof Schema_String.Type;
  readonly Region?: typeof Schema_String.Type;
  readonly SubscriptionId?: typeof Schema_String.Type;
};

export const EncryptedLogGroupStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptedLogGroupStrategy" }),
);

export type EncryptedLogGroupStrategy = typeof Schema_String.Type;

export const CentralizeWithDataProtection = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CentralizeWithDataProtection" }),
);

export type CentralizeWithDataProtection = typeof Schema_String.Type;

export const LogsBackupConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: Schema_String.check(isMinLength(1)),
    KmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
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
  Struct({
    LogGroupNamePattern: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_22,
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
  Struct({
    Region: Schema_String.check(isMinLength(1)),
  }).annotate({ identifier: "MetricsBackupConfiguration" }),
);

export type MetricsBackupConfiguration = {
  readonly Region: typeof Schema_String.Type;
};

export const ProfilesBackupConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Region: Schema_String.check(isMinLength(1)),
    }).annotate({ identifier: "ProfilesBackupConfiguration" }),
);

export type ProfilesBackupConfiguration = {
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

export const AzureTelemetryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AzureTelemetryType" }),
);

export type AzureTelemetryType = typeof Schema_String.Type;

export const AzureQueryScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ManagementGroupId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(90),
          schemaPattern_20,
        ),
      ),
    ),
    SubscriptionIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_14,
          ),
        ).check(isMinLength(1), isMaxLength(1000)),
      ),
    ),
  }).annotate({ identifier: "AzureQueryScope" }),
);

export type AzureQueryScope = {
  readonly ManagementGroupId?: typeof Schema_String.Type;
  readonly SubscriptionIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const TagFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_24,
    ),
    Values: Schema_Array(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
        schemaPattern_25,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }).annotate({ identifier: "TagFilter" }),
);

export type TagFilter = {
  readonly Key: typeof Schema_String.Type;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
};

export const AzureResourceTags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    ).annotate({
      identifier: "AzureResourceTags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AzureResourceTags = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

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

export const VPCFlowLogTagFieldResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "VPCFlowLogTagFieldResourceType" }),
);

export type VPCFlowLogTagFieldResourceType = typeof Schema_String.Type;

export const AdvancedFieldSelector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Field: Schema_String,
    Equals: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    StartsWith: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    EndsWith: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    NotEquals: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    NotStartsWith: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    NotEndsWith: optionalKey(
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
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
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

export const AzureResourceIdScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_19,
    ),
    ResourceIds: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_26,
      ),
    ).check(isMinLength(1), isMaxLength(1000)),
  }).annotate({ identifier: "AzureResourceIdScope" }),
);

export type AzureResourceIdScope = {
  readonly Region: typeof Schema_String.Type;
  readonly ResourceIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const AzureEventHubTier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AzureEventHubTier" }),
);

export type AzureEventHubTier = typeof Schema_String.Type;

export const AzureAwsManagedFlowLogs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RetentionDays: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(365).annotate({
        expected: "a value less than or equal to 365",
      }),
    ),
  }).annotate({ identifier: "AzureAwsManagedFlowLogs" }),
);

export type AzureAwsManagedFlowLogs = {
  readonly RetentionDays: typeof Schema_Number.Type;
};

export const FilterRequirement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterRequirement" }),
);

export type FilterRequirement = typeof Schema_String.Type;

export const AllSubscriptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AllSubscriptions" }),
);

export type AllSubscriptions = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const AzureFlowLogStorageAccountScope = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Region: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_19,
      ),
      StorageAccountIds: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_27,
        ),
      ).check(isMinLength(1), isMaxLength(100)),
    }).annotate({ identifier: "AzureFlowLogStorageAccountScope" }),
);

export type AzureFlowLogStorageAccountScope = {
  readonly Region: typeof Schema_String.Type;
  readonly StorageAccountIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const LabelNameCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LabelName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_28,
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
    Struct({
      RoleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_2,
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMapInput)),
    }),
);

export type CreateDatasetIntegrationInput = {
  readonly RoleArn: typeof Schema_String.Type;
  readonly Tags?: TagMapInput;
};

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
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
    Struct({
      Name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(28),
        schemaPattern_5,
      ),
      Configuration: TelemetryPipelineConfiguration,
      Tags: optionalKey(optionalRestJsonMember(TagMapInput)),
    }),
);

export type CreateTelemetryPipelineInput = {
  readonly Name: typeof Schema_String.Type;
  readonly Configuration: TelemetryPipelineConfiguration;
  readonly Tags?: TagMapInput;
};

export const UpdateTelemetryPipelineInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PipelineIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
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
    Struct({
      Configuration: TelemetryPipelineConfiguration,
    }),
  );

export type ValidateTelemetryPipelineConfigurationInput = {
  readonly Configuration: TelemetryPipelineConfiguration;
};

export const CentralizationRuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    RuleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_2,
        ),
      ),
    ),
    CreatorAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
    CreatedTimeStamp: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    CreatedRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    LastUpdateTimeStamp: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    RuleHealth: optionalKey(optionalRestJsonMember(RuleHealth)),
    FailureReason: optionalKey(
      optionalRestJsonMember(CentralizationFailureReason),
    ),
    TagPropagationStatus: optionalKey(
      optionalRestJsonMember(TagPropagationStatus),
    ),
    TagPropagationFailureReason: optionalKey(
      optionalRestJsonMember(TagPropagationFailureReason),
    ),
    ContextGraphStatus: optionalKey(optionalRestJsonMember(ContextGraphStatus)),
    DestinationAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
    DestinationRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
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

export const GetConnectorTelemetrySetupInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConnectorIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_6,
      ),
      Format: optionalKey(optionalRestJsonMember(SetupFormat)),
    }),
);

export type GetConnectorTelemetrySetupInput = {
  readonly ConnectorIdentifier: typeof Schema_String.Type;
  readonly Format?: SetupFormat;
};

export const SetupArtifact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileName: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    Content: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(262144)),
    Format: SetupFormat,
    ContentType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
      ),
    ),
  }).annotate({ identifier: "SetupArtifact" }),
);

export type SetupArtifact = {
  readonly FileName: typeof Schema_String.Type;
  readonly Content: typeof Schema_String.Type;
  readonly Format: SetupFormat;
  readonly ContentType?: typeof Schema_String.Type;
};

export const ConnectorSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_2,
    ),
    Provider: ConnectorProvider,
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    CreatedTimeStamp: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ConnectorSummary" }),
);

export type ConnectorSummary = {
  readonly Arn: typeof Schema_String.Type;
  readonly Provider: ConnectorProvider;
  readonly Name?: typeof Schema_String.Type;
  readonly CreatedTimeStamp?: typeof Schema_Number.Type;
};

export const IntegrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_2,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(IntegrationStatus)),
  }).annotate({ identifier: "IntegrationSummary" }),
);

export type IntegrationSummary = {
  readonly Arn?: typeof Schema_String.Type;
  readonly Status?: IntegrationStatus;
};

export const GetTelemetryEnrichmentStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(optionalRestJsonMember(TelemetryEnrichmentStatus)),
      AwsResourceExplorerManagedViewArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_7,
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
    Struct({
      Status: optionalKey(optionalRestJsonMember(TelemetryEnrichmentStatus)),
    }),
  );

export type StopTelemetryEnrichmentResponseContent = {
  readonly Status?: TelemetryEnrichmentStatus;
};

export const GetTelemetryEvaluationStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(optionalRestJsonMember(Status)),
      FailureReason: optionalKey(optionalRestJsonMember(Schema_String)),
      HomeRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      RegionStatuses: optionalKey(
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

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Tags: TagMapOutput,
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly Tags: TagMapOutput;
};

export const ListDatasetIntegrationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DatasetIntegrationSummaries: Schema_Array(DatasetIntegrationSummary),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDatasetIntegrationsResponseContent = {
  readonly DatasetIntegrationSummaries: ReadonlyArray<DatasetIntegrationSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListThirdPartyTelemetryEnrichmentsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(
        optionalRestJsonMember(ThirdPartyTelemetryEnrichmentStatus),
      ),
      TelemetrySource: optionalKey(
        optionalRestJsonMember(ThirdPartyTelemetrySource),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListThirdPartyTelemetryEnrichmentsInput = {
  readonly Status?: ThirdPartyTelemetryEnrichmentStatus;
  readonly TelemetrySource?: ThirdPartyTelemetrySource;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const StopThirdPartyTelemetryEnrichmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_9,
      ),
      TelemetrySource: ThirdPartyTelemetrySource,
      Status: ThirdPartyTelemetryEnrichmentStatus,
      StatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type StopThirdPartyTelemetryEnrichmentResponseContent = {
  readonly Name: typeof Schema_String.Type;
  readonly TelemetrySource: ThirdPartyTelemetrySource;
  readonly Status: ThirdPartyTelemetryEnrichmentStatus;
  readonly StatusReason?: typeof Schema_String.Type;
};

export const ThirdPartyTelemetryEnrichmentSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_9,
          ),
        ),
      ),
      TelemetrySource: optionalKey(
        optionalRestJsonMember(ThirdPartyTelemetrySource),
      ),
      Status: optionalKey(
        optionalRestJsonMember(ThirdPartyTelemetryEnrichmentStatus),
      ),
    }).annotate({ identifier: "ThirdPartyTelemetryEnrichmentSummary" }),
  );

export type ThirdPartyTelemetryEnrichmentSummary = {
  readonly Name?: typeof Schema_String.Type;
  readonly TelemetrySource?: ThirdPartyTelemetrySource;
  readonly Status?: ThirdPartyTelemetryEnrichmentStatus;
};

export const ValidationError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: optionalKey(optionalRestJsonMember(Schema_String)),
    FieldMap: optionalKey(optionalRestJsonMember(FieldMap)),
  }).annotate({ identifier: "ValidationError" }),
);

export type ValidationError = {
  readonly Message?: typeof Schema_String.Type;
  readonly Reason?: typeof Schema_String.Type;
  readonly FieldMap?: FieldMap;
};

export const ConnectorConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Azure: AzureConnectorConfiguration,
      }).annotate({ title: "Azure" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConnectorConfiguration" }),
);

export type ConnectorConfiguration = {
  readonly Azure: AzureConnectorConfiguration;
};

export const Encryption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SseAlgorithm: SSEAlgorithm,
    KmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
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
  Struct({
    RuleName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    RuleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedTimeStamp: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LastUpdateTimeStamp: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ResourceType: optionalKey(optionalRestJsonMember(ResourceType)),
    TelemetryType: optionalKey(optionalRestJsonMember(TelemetryType)),
    TelemetrySourceTypes: optionalKey(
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

export const TelemetrySourceConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          Azure: AzureTelemetrySourceConfigurationOutput,
        }).annotate({ title: "Azure" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "TelemetrySourceConfigurationOutput" }),
  );

export type TelemetrySourceConfigurationOutput = {
  readonly Azure: AzureTelemetrySourceConfigurationOutput;
};

export const TelemetryConfigurationState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, TelemetryState).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "TelemetryConfigurationState",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TelemetryConfigurationState = Readonly<
  Record<typeof Schema_String.Type, TelemetryState>
>;

export const TelemetrySourceConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          Azure: AzureTelemetrySourceConfigurationInput,
        }).annotate({ title: "Azure" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "TelemetrySourceConfigurationInput" }),
  );

export type TelemetrySourceConfigurationInput = {
  readonly Azure: AzureTelemetrySourceConfigurationInput;
};

export const Record1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Data: optionalKey(optionalRestJsonMember(Schema_String)),
    Type: optionalKey(optionalRestJsonMember(RecordFormat)),
  }).annotate({ identifier: "Record" }),
);

export type Record1 = {
  readonly Data?: typeof Schema_String.Type;
  readonly Type?: RecordFormat;
};

export const ConfigurationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Sources: optionalKey(optionalRestJsonMember(Schema_Array(Source))),
    DataSources: optionalKey(optionalRestJsonMember(Schema_Array(DataSource))),
    Processors: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    ProcessorCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Sinks: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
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
  Struct({
    LogGroupSelectionCriteria: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "*" }).check(
          isMinLength(1),
          isMaxCodePoints(2000),
        ),
      ),
    ),
    DataSourceSelectionCriteria: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
    EncryptedLogGroupStrategy: EncryptedLogGroupStrategy,
    CentralizeWithDataProtection: optionalKey(
      optionalRestJsonMember(CentralizeWithDataProtection),
    ),
  }).annotate({ identifier: "SourceLogsConfiguration" }),
);

export type SourceLogsConfiguration = {
  readonly LogGroupSelectionCriteria?: typeof Schema_String.Type;
  readonly DataSourceSelectionCriteria?: typeof Schema_String.Type;
  readonly EncryptedLogGroupStrategy: EncryptedLogGroupStrategy;
  readonly CentralizeWithDataProtection?: CentralizeWithDataProtection;
};

export const DestinationMetricsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BackupConfiguration: optionalKey(
        optionalRestJsonMember(MetricsBackupConfiguration),
      ),
    }).annotate({ identifier: "DestinationMetricsConfiguration" }),
);

export type DestinationMetricsConfiguration = {
  readonly BackupConfiguration?: MetricsBackupConfiguration;
};

export const DestinationProfilesConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupConfiguration: optionalKey(
        optionalRestJsonMember(ProfilesBackupConfiguration),
      ),
    }).annotate({ identifier: "DestinationProfilesConfiguration" }),
  );

export type DestinationProfilesConfiguration = {
  readonly BackupConfiguration?: ProfilesBackupConfiguration;
};

export const ELBLoadBalancerLoggingParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OutputFormat: optionalKey(optionalRestJsonMember(OutputFormat)),
      FieldDelimiter: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ELBLoadBalancerLoggingParameters" }),
  );

export type ELBLoadBalancerLoggingParameters = {
  readonly OutputFormat?: OutputFormat;
  readonly FieldDelimiter?: typeof Schema_String.Type;
};

export const LogDeliveryParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LogTypes: optionalKey(optionalRestJsonMember(Schema_Array(LogType))),
  }).annotate({ identifier: "LogDeliveryParameters" }),
);

export type LogDeliveryParameters = {
  readonly LogTypes?: ReadonlyArray<LogType>;
};

export const MskMonitoringParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EnhancedMonitoring: optionalKey(
      optionalRestJsonMember(MskEnhancedMonitoringLevel),
    ),
  }).annotate({ identifier: "MskMonitoringParameters" }),
);

export type MskMonitoringParameters = {
  readonly EnhancedMonitoring?: MskEnhancedMonitoringLevel;
};

export const AzureResourceTypesQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Scope: optionalKey(optionalRestJsonMember(AzureQueryScope)),
  }).annotate({ identifier: "AzureResourceTypesQuery" }),
);

export type AzureResourceTypesQuery = {
  readonly Scope?: AzureQueryScope;
};

export const AzureRegionsQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Scope: optionalKey(optionalRestJsonMember(AzureQueryScope)),
  }).annotate({ identifier: "AzureRegionsQuery" }),
);

export type AzureRegionsQuery = {
  readonly Scope?: AzureQueryScope;
};

export const AzureEventHubsQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Scope: optionalKey(optionalRestJsonMember(AzureQueryScope)),
    NamespaceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(6),
          isMaxCodePoints(50),
          schemaPattern_21,
        ),
      ),
    ),
    Region: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_19,
        ),
      ),
    ),
  }).annotate({ identifier: "AzureEventHubsQuery" }),
);

export type AzureEventHubsQuery = {
  readonly Scope?: AzureQueryScope;
  readonly NamespaceName?: typeof Schema_String.Type;
  readonly Region?: typeof Schema_String.Type;
};

export const AzureResourceIdsQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Scope: optionalKey(optionalRestJsonMember(AzureQueryScope)),
    ResourceType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_18,
        ),
      ),
    ),
    Region: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_19,
        ),
      ),
    ),
    TagFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TagFilter).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "AzureResourceIdsQuery" }),
);

export type AzureResourceIdsQuery = {
  readonly Scope?: AzureQueryScope;
  readonly ResourceType?: typeof Schema_String.Type;
  readonly Region?: typeof Schema_String.Type;
  readonly TagFilters?: ReadonlyArray<TagFilter>;
};

export const AzureResourceIdentifierSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceId: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ResourceType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_18,
          ),
        ),
      ),
      Region: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_19,
          ),
        ),
      ),
      SubscriptionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_14,
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(AzureResourceTags)),
    }).annotate({ identifier: "AzureResourceIdentifierSummary" }),
);

export type AzureResourceIdentifierSummary = {
  readonly ResourceId: typeof Schema_String.Type;
  readonly ResourceType?: typeof Schema_String.Type;
  readonly Region?: typeof Schema_String.Type;
  readonly SubscriptionId?: typeof Schema_String.Type;
  readonly Tags?: AzureResourceTags;
};

export const LogsEncryptionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EncryptionStrategy: EncryptionStrategy,
      KmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ),
      ),
      EncryptionConflictResolutionStrategy: optionalKey(
        optionalRestJsonMember(EncryptionConflictResolutionStrategy),
      ),
      EncryptionScope: optionalKey(optionalRestJsonMember(EncryptionScope)),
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
    Struct({
      DestinationRoleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_23,
      ),
      TagConflictResolutionStrategy: optionalKey(
        optionalRestJsonMember(TagConflictResolutionStrategy),
      ),
    }).annotate({ identifier: "TagPropagationConfiguration" }),
);

export type TagPropagationConfiguration = {
  readonly DestinationRoleArn: typeof Schema_String.Type;
  readonly TagConflictResolutionStrategy?: TagConflictResolutionStrategy;
};

export const VPCFlowLogTagFieldSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceType: VPCFlowLogTagFieldResourceType,
      TagKeys: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ).check(isMinLength(1), isMaxLength(2)),
    }).annotate({ identifier: "VPCFlowLogTagFieldSpecification" }),
);

export type VPCFlowLogTagFieldSpecification = {
  readonly ResourceType: VPCFlowLogTagFieldResourceType;
  readonly TagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const AdvancedEventSelector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(optionalRestJsonMember(Schema_String)),
    FieldSelectors: Schema_Array(AdvancedFieldSelector),
  }).annotate({ identifier: "AdvancedEventSelector" }),
);

export type AdvancedEventSelector = {
  readonly Name?: typeof Schema_String.Type;
  readonly FieldSelectors: ReadonlyArray<AdvancedFieldSelector>;
};

export const FieldToMatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SingleHeader: optionalKey(optionalRestJsonMember(SingleHeader)),
    UriPath: optionalKey(optionalRestJsonMember(Schema_String)),
    QueryString: optionalKey(optionalRestJsonMember(Schema_String)),
    Method: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FieldToMatch" }),
);

export type FieldToMatch = {
  readonly SingleHeader?: SingleHeader;
  readonly UriPath?: typeof Schema_String.Type;
  readonly QueryString?: typeof Schema_String.Type;
  readonly Method?: typeof Schema_String.Type;
};

export const AzureEventHubConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tier: AzureEventHubTier,
    PartitionCount: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "AzureEventHubConfiguration" }),
);

export type AzureEventHubConfiguration = {
  readonly Tier: AzureEventHubTier;
  readonly PartitionCount: typeof Schema_Number.Type;
};

export const AzureSubscriptionScope = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        All: AllSubscriptions,
      }).annotate({ title: "All" }),
      Struct({
        Ids: Schema_Array(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_14,
          ),
        ).check(isMinLength(1), isMaxLength(1000)),
      }).annotate({ title: "Ids" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AzureSubscriptionScope" }),
);

export type AzureSubscriptionScope =
  | {
      readonly All: AllSubscriptions;
    }
  | {
      readonly Ids: ReadonlyArray<typeof Schema_String.Type>;
    };

export const AzureCustomerManagedFlowLogs = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StorageAccounts: Schema_Array(AzureFlowLogStorageAccountScope).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }).annotate({ identifier: "AzureCustomerManagedFlowLogs" }),
);

export type AzureCustomerManagedFlowLogs = {
  readonly StorageAccounts: ReadonlyArray<AzureFlowLogStorageAccountScope>;
};

export const ActionCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: optionalKey(optionalRestJsonMember(Action)),
  }).annotate({ identifier: "ActionCondition" }),
);

export type ActionCondition = {
  readonly Action?: Action;
};

export const ListCentralizationRulesForOrganizationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CentralizationRuleSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(CentralizationRuleSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCentralizationRulesForOrganizationResponseContent = {
  readonly CentralizationRuleSummaries?: ReadonlyArray<CentralizationRuleSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetConnectorTelemetrySetupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Artifacts: Schema_Array(SetupArtifact).check(
        isMinLength(0),
        isMaxLength(50),
      ),
      RequiredPermissionsToApply: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      Format: SetupFormat,
      Provider: optionalKey(optionalRestJsonMember(ConnectorProvider)),
      ManifestVersion: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetConnectorTelemetrySetupResponseContent = {
  readonly Artifacts: ReadonlyArray<SetupArtifact>;
  readonly RequiredPermissionsToApply?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly Format: SetupFormat;
  readonly Provider?: ConnectorProvider;
  readonly ManifestVersion?: typeof Schema_Number.Type;
};

export const ListConnectorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConnectorSummaries: Schema_Array(ConnectorSummary),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(8192),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListConnectorsResponseContent = {
  readonly ConnectorSummaries: ReadonlyArray<ConnectorSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListS3TableIntegrationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IntegrationSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(IntegrationSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListS3TableIntegrationsResponseContent = {
  readonly IntegrationSummaries?: ReadonlyArray<IntegrationSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListThirdPartyTelemetryEnrichmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TelemetryEnrichments: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ThirdPartyTelemetryEnrichmentSummary).check(
            isMaxLength(100),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListThirdPartyTelemetryEnrichmentsResponseContent = {
  readonly TelemetryEnrichments?: ReadonlyArray<ThirdPartyTelemetryEnrichmentSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    Errors: optionalKey(optionalRestJsonMember(Schema_Array(ValidationError))),
  }),
);

export type ValidationException = {
  readonly Message?: typeof Schema_String.Type;
  readonly Errors?: ReadonlyArray<ValidationError>;
};

export const ValidateTelemetryPipelineConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Errors: optionalKey(
        optionalRestJsonMember(Schema_Array(ValidationError)),
      ),
    }),
  );

export type ValidateTelemetryPipelineConfigurationResponseContent = {
  readonly Errors?: ReadonlyArray<ValidationError>;
};

export const CreateConnectorInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectorConfiguration: ConnectorConfiguration,
    RoleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_2,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_3,
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMapInput)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type CreateConnectorInput = {
  readonly ConnectorConfiguration: ConnectorConfiguration;
  readonly RoleArn: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Tags?: TagMapInput;
  readonly ClientToken?: typeof Schema_String.Type;
};

export const Connector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_2,
    ),
    Provider: ConnectorProvider,
    ConnectorConfiguration: ConnectorConfiguration,
    RoleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_2,
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    CreatedTimeStamp: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Connector" }),
);

export type Connector = {
  readonly Arn: typeof Schema_String.Type;
  readonly Provider: ConnectorProvider;
  readonly ConnectorConfiguration: ConnectorConfiguration;
  readonly RoleArn: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly CreatedTimeStamp?: typeof Schema_Number.Type;
};

export const CreateS3TableIntegrationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Encryption: Encryption,
      RoleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_2,
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMapInput)),
    }),
);

export type CreateS3TableIntegrationInput = {
  readonly Encryption: Encryption;
  readonly RoleArn: typeof Schema_String.Type;
  readonly Tags?: TagMapInput;
};

export const GetS3TableIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ),
      ),
      RoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(IntegrationStatus)),
      Encryption: optionalKey(optionalRestJsonMember(Encryption)),
      DestinationTableBucketArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ),
      ),
      CreatedTimeStamp: optionalKey(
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
    Struct({
      TelemetryRuleSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(TelemetryRuleSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const GetThirdPartyTelemetryEnrichmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_9,
      ),
      Status: ThirdPartyTelemetryEnrichmentStatus,
      StatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      TelemetrySourceConfiguration: TelemetrySourceConfigurationOutput,
      Tags: optionalKey(optionalRestJsonMember(TagMapOutput)),
    }),
  );

export type GetThirdPartyTelemetryEnrichmentResponseContent = {
  readonly Arn?: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Status: ThirdPartyTelemetryEnrichmentStatus;
  readonly StatusReason?: typeof Schema_String.Type;
  readonly TelemetrySourceConfiguration: TelemetrySourceConfigurationOutput;
  readonly Tags?: TagMapOutput;
};

export const StartThirdPartyTelemetryEnrichmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_9,
      ),
      Status: ThirdPartyTelemetryEnrichmentStatus,
      StatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      TelemetrySourceConfiguration: TelemetrySourceConfigurationOutput,
      Tags: optionalKey(optionalRestJsonMember(TagMapOutput)),
    }),
  );

export type StartThirdPartyTelemetryEnrichmentResponseContent = {
  readonly Arn: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Status: ThirdPartyTelemetryEnrichmentStatus;
  readonly StatusReason?: typeof Schema_String.Type;
  readonly TelemetrySourceConfiguration: TelemetrySourceConfigurationOutput;
  readonly Tags?: TagMapOutput;
};

export const ListResourceTelemetryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceIdentifierPrefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(768)),
      ),
    ),
    ResourceTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceType).check(
          isMinLength(1),
          isMaxLength(9),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    TelemetryConfigurationState: optionalKey(
      optionalRestJsonMember(TelemetryConfigurationState),
    ),
    ResourceTags: optionalKey(optionalRestJsonMember(TagMapInput)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      AccountIdentifiers: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(12),
              isMaxCodePoints(12),
              schemaPattern_11,
            ),
          ).check(
            isMinLength(1),
            isMaxLength(10),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      ResourceIdentifierPrefix: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(768)),
        ),
      ),
      ResourceTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourceType).check(
            isMinLength(1),
            isMaxLength(9),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      TelemetryConfigurationState: optionalKey(
        optionalRestJsonMember(TelemetryConfigurationState),
      ),
      ResourceTags: optionalKey(optionalRestJsonMember(TagMapInput)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    AccountIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
    TelemetryConfigurationState: optionalKey(
      optionalRestJsonMember(TelemetryConfigurationState),
    ),
    ResourceType: optionalKey(optionalRestJsonMember(ResourceType)),
    ResourceIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceTags: optionalKey(optionalRestJsonMember(TagMapOutput)),
    LastUpdateTimeStamp: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TelemetrySourceType: optionalKey(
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

export const StartThirdPartyTelemetryEnrichmentInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_9,
      ),
      TelemetrySourceConfiguration: TelemetrySourceConfigurationInput,
      Tags: optionalKey(optionalRestJsonMember(TagMapInput)),
    }),
  );

export type StartThirdPartyTelemetryEnrichmentInput = {
  readonly Name: typeof Schema_String.Type;
  readonly TelemetrySourceConfiguration: TelemetrySourceConfigurationInput;
  readonly Tags?: TagMapInput;
};

export const TestTelemetryPipelineInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Records: Schema_Array(Record1),
    Configuration: TelemetryPipelineConfiguration,
    SignalType: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<SignalType> => SignalType).annotate({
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
  Struct({
    Record: optionalKey(optionalRestJsonMember(Record1)),
    Error: optionalKey(optionalRestJsonMember(PipelineOutputError)),
  }).annotate({ identifier: "PipelineOutput" }),
);

export type PipelineOutput = {
  readonly Record?: Record1;
  readonly Error?: PipelineOutputError;
};

export const TelemetryPipeline = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreatedTimeStamp: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LastUpdateTimeStamp: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_2,
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(28),
          schemaPattern_5,
        ),
      ),
    ),
    Configuration: optionalKey(
      optionalRestJsonMember(TelemetryPipelineConfiguration),
    ),
    Status: optionalKey(optionalRestJsonMember(TelemetryPipelineStatus)),
    StatusReason: optionalKey(
      optionalRestJsonMember(TelemetryPipelineStatusReason),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMapOutput)),
    LastRefreshTimeStamp: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SourceProgress: optionalKey(optionalRestJsonMember(SourceProgress)),
    ConfigurationSummary: optionalKey(
      optionalRestJsonMember(ConfigurationSummary),
    ),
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
  readonly LastRefreshTimeStamp?: typeof Schema_Number.Type;
  readonly SourceProgress?: SourceProgress;
  readonly ConfigurationSummary?: ConfigurationSummary;
};

export const TelemetryPipelineSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreatedTimeStamp: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LastUpdateTimeStamp: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_2,
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(28),
          schemaPattern_5,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(TelemetryPipelineStatus)),
    Tags: optionalKey(optionalRestJsonMember(TagMapOutput)),
    ConfigurationSummary: optionalKey(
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
  Struct({
    Regions: Schema_Array(Schema_String.check(isMinLength(1))).check(
      isMinLength(1),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    Scope: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
    SourceLogsConfiguration: optionalKey(
      optionalRestJsonMember(SourceLogsConfiguration),
    ),
    SourceMetricsConfiguration: optionalKey(
      optionalRestJsonMember(SourceMetricsConfiguration),
    ),
    SourceProfilesConfiguration: optionalKey(
      optionalRestJsonMember(SourceProfilesConfiguration),
    ),
    SourceContextGraphConfiguration: optionalKey(
      optionalRestJsonMember(SourceContextGraphConfiguration),
    ),
  }).annotate({ identifier: "CentralizationRuleSource" }),
);

export type CentralizationRuleSource = {
  readonly Regions: ReadonlyArray<typeof Schema_String.Type>;
  readonly Scope?: typeof Schema_String.Type;
  readonly SourceLogsConfiguration?: SourceLogsConfiguration;
  readonly SourceMetricsConfiguration?: SourceMetricsConfiguration;
  readonly SourceProfilesConfiguration?: SourceProfilesConfiguration;
  readonly SourceContextGraphConfiguration?: SourceContextGraphConfiguration;
};

export const AzureConnectorQuery = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        ManagementGroups: AzureManagementGroupsQuery,
      }).annotate({ title: "ManagementGroups" }),
      Struct({
        Subscriptions: AzureSubscriptionsQuery,
      }).annotate({ title: "Subscriptions" }),
      Struct({
        ResourceTypes: AzureResourceTypesQuery,
      }).annotate({ title: "ResourceTypes" }),
      Struct({
        Regions: AzureRegionsQuery,
      }).annotate({ title: "Regions" }),
      Struct({
        ResourceIds: AzureResourceIdsQuery,
      }).annotate({ title: "ResourceIds" }),
      Struct({
        EventHubs: AzureEventHubsQuery,
      }).annotate({ title: "EventHubs" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AzureConnectorQuery" }),
);

export type AzureConnectorQuery =
  | {
      readonly ManagementGroups: AzureManagementGroupsQuery;
    }
  | {
      readonly Subscriptions: AzureSubscriptionsQuery;
    }
  | {
      readonly ResourceTypes: AzureResourceTypesQuery;
    }
  | {
      readonly Regions: AzureRegionsQuery;
    }
  | {
      readonly ResourceIds: AzureResourceIdsQuery;
    }
  | {
      readonly EventHubs: AzureEventHubsQuery;
    };

export const AzureConnectorQueryResults = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        ManagementGroups: Schema_Array(AzureManagementGroupSummary),
      }).annotate({ title: "ManagementGroups" }),
      Struct({
        Subscriptions: Schema_Array(AzureSubscriptionSummary),
      }).annotate({ title: "Subscriptions" }),
      Struct({
        ResourceTypes: Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_18,
          ),
        ),
      }).annotate({ title: "ResourceTypes" }),
      Struct({
        Regions: Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_19,
          ),
        ),
      }).annotate({ title: "Regions" }),
      Struct({
        ResourceIds: Schema_Array(AzureResourceIdentifierSummary),
      }).annotate({ title: "ResourceIds" }),
      Struct({
        EventHubs: Schema_Array(AzureEventHubSummary),
      }).annotate({ title: "EventHubs" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AzureConnectorQueryResults" }),
);

export type AzureConnectorQueryResults =
  | {
      readonly ManagementGroups: ReadonlyArray<AzureManagementGroupSummary>;
    }
  | {
      readonly Subscriptions: ReadonlyArray<AzureSubscriptionSummary>;
    }
  | {
      readonly ResourceTypes: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly Regions: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly ResourceIds: ReadonlyArray<AzureResourceIdentifierSummary>;
    }
  | {
      readonly EventHubs: ReadonlyArray<AzureEventHubSummary>;
    };

export const DestinationLogsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LogsEncryptionConfiguration: optionalKey(
        optionalRestJsonMember(LogsEncryptionConfiguration),
      ),
      BackupConfiguration: optionalKey(
        optionalRestJsonMember(LogsBackupConfiguration),
      ),
      LogGroupNameConfiguration: optionalKey(
        optionalRestJsonMember(LogGroupNameConfiguration),
      ),
      TagPropagationConfiguration: optionalKey(
        optionalRestJsonMember(TagPropagationConfiguration),
      ),
      LogGroupDeletionProtection: optionalKey(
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

export const VPCFlowLogParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LogFormat: optionalKey(optionalRestJsonMember(Schema_String)),
    TrafficType: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxAggregationInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TagFieldSpecifications: optionalKey(
      optionalRestJsonMember(
        Schema_Array(VPCFlowLogTagFieldSpecification).check(
          isMinLength(1),
          isMaxLength(3),
        ),
      ),
    ),
  }).annotate({ identifier: "VPCFlowLogParameters" }),
);

export type VPCFlowLogParameters = {
  readonly LogFormat?: typeof Schema_String.Type;
  readonly TrafficType?: typeof Schema_String.Type;
  readonly MaxAggregationInterval?: typeof Schema_Number.Type;
  readonly TagFieldSpecifications?: ReadonlyArray<VPCFlowLogTagFieldSpecification>;
};

export const CloudtrailParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdvancedEventSelectors: Schema_Array(AdvancedEventSelector),
  }).annotate({ identifier: "CloudtrailParameters" }),
);

export type CloudtrailParameters = {
  readonly AdvancedEventSelectors: ReadonlyArray<AdvancedEventSelector>;
};

export const AzureScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Subscriptions: optionalKey(optionalRestJsonMember(AzureSubscriptionScope)),
    Regions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_19,
          ),
        ).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
    ResourceTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_18,
          ),
        ).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
    TagFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TagFilter).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    Resources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AzureResourceIdScope).check(
          isMinLength(1),
          isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "AzureScope" }),
);

export type AzureScope = {
  readonly Subscriptions?: AzureSubscriptionScope;
  readonly Regions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ResourceTypes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly TagFilters?: ReadonlyArray<TagFilter>;
  readonly Resources?: ReadonlyArray<AzureResourceIdScope>;
};

export const AzureFlowLogsInfrastructure = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          CustomerManaged: AzureCustomerManagedFlowLogs,
        }).annotate({ title: "CustomerManaged" }),
        Struct({
          AwsManaged: AzureAwsManagedFlowLogs,
        }).annotate({ title: "AwsManaged" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AzureFlowLogsInfrastructure" }),
);

export type AzureFlowLogsInfrastructure =
  | {
      readonly CustomerManaged: AzureCustomerManagedFlowLogs;
    }
  | {
      readonly AwsManaged: AzureAwsManagedFlowLogs;
    };

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionCondition: optionalKey(optionalRestJsonMember(ActionCondition)),
    LabelNameCondition: optionalKey(optionalRestJsonMember(LabelNameCondition)),
  }).annotate({ identifier: "Condition" }),
);

export type Condition = {
  readonly ActionCondition?: ActionCondition;
  readonly LabelNameCondition?: LabelNameCondition;
};

export const CreateConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Connector: Connector,
    }),
);

export type CreateConnectorResponseContent = {
  readonly Connector: Connector;
};

export const GetConnectorResponseContent = CreateConnectorResponseContent;

export type GetConnectorResponseContent = {
  readonly Connector: Connector;
};

export const ListResourceTelemetryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TelemetryConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(TelemetryConfiguration)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      Results: optionalKey(
        optionalRestJsonMember(Schema_Array(PipelineOutput)),
      ),
    }),
  );

export type TestTelemetryPipelineResponseContent = {
  readonly Results?: ReadonlyArray<PipelineOutput>;
};

export const GetTelemetryPipelineResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Pipeline: optionalKey(optionalRestJsonMember(TelemetryPipeline)),
    }),
  );

export type GetTelemetryPipelineResponseContent = {
  readonly Pipeline?: TelemetryPipeline;
};

export const ListTelemetryPipelinesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PipelineSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(TelemetryPipelineSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTelemetryPipelinesResponseContent = {
  readonly PipelineSummaries?: ReadonlyArray<TelemetryPipelineSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ConnectorQuery = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Azure: AzureConnectorQuery,
      }).annotate({ title: "Azure" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConnectorQuery" }),
);

export type ConnectorQuery = {
  readonly Azure: AzureConnectorQuery;
};

export const ConnectorQueryResults = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Azure: AzureConnectorQueryResults,
      }).annotate({ title: "Azure" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConnectorQueryResults" }),
);

export type ConnectorQueryResults = {
  readonly Azure: AzureConnectorQueryResults;
};

export const CentralizationRuleDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Region: Schema_String.check(isMinLength(1)),
      Account: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_11,
          ),
        ),
      ),
      DestinationLogsConfiguration: optionalKey(
        optionalRestJsonMember(DestinationLogsConfiguration),
      ),
      DestinationMetricsConfiguration: optionalKey(
        optionalRestJsonMember(DestinationMetricsConfiguration),
      ),
      DestinationProfilesConfiguration: optionalKey(
        optionalRestJsonMember(DestinationProfilesConfiguration),
      ),
    }).annotate({ identifier: "CentralizationRuleDestination" }),
);

export type CentralizationRuleDestination = {
  readonly Region: typeof Schema_String.Type;
  readonly Account?: typeof Schema_String.Type;
  readonly DestinationLogsConfiguration?: DestinationLogsConfiguration;
  readonly DestinationMetricsConfiguration?: DestinationMetricsConfiguration;
  readonly DestinationProfilesConfiguration?: DestinationProfilesConfiguration;
};

export const AzureScopeItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TelemetryTypes: Schema_Array(AzureTelemetryType).check(
      isMinLength(1),
      isMaxLength(3),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    Scope: AzureScope,
  }).annotate({ identifier: "AzureScopeItem" }),
);

export type AzureScopeItem = {
  readonly TelemetryTypes: ReadonlyArray<AzureTelemetryType>;
  readonly Scope: AzureScope;
};

export const AzureInfrastructure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubscriptionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_14,
        ),
      ),
    ),
    EventHubs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AzureEventHubConfiguration).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    ),
    FlowLogs: optionalKey(optionalRestJsonMember(AzureFlowLogsInfrastructure)),
  }).annotate({ identifier: "AzureInfrastructure" }),
);

export type AzureInfrastructure = {
  readonly SubscriptionId?: typeof Schema_String.Type;
  readonly EventHubs?: ReadonlyArray<AzureEventHubConfiguration>;
  readonly FlowLogs?: AzureFlowLogsInfrastructure;
};

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Behavior: optionalKey(optionalRestJsonMember(FilterBehavior)),
    Requirement: optionalKey(optionalRestJsonMember(FilterRequirement)),
    Conditions: optionalKey(
      optionalRestJsonMember(Schema_Array(Condition).check(isMinLength(1))),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = {
  readonly Behavior?: FilterBehavior;
  readonly Requirement?: FilterRequirement;
  readonly Conditions?: ReadonlyArray<Condition>;
};

export const ListResourcesByConnectorInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConnectorIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_6,
      ),
      Selector: ConnectorQuery,
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(8192),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListResourcesByConnectorInput = {
  readonly ConnectorIdentifier: typeof Schema_String.Type;
  readonly Selector: ConnectorQuery;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListResourcesByConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Results: ConnectorQueryResults,
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(8192),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListResourcesByConnectorResponseContent = {
  readonly Results: ConnectorQueryResults;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CentralizationRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Source: CentralizationRuleSource,
    Destination: CentralizationRuleDestination,
  }).annotate({ identifier: "CentralizationRule" }),
);

export type CentralizationRule = {
  readonly Source: CentralizationRuleSource;
  readonly Destination: CentralizationRuleDestination;
};

export const TelemetryManifestSource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Azure: Schema_Array(AzureScopeItem).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      }).annotate({ title: "Azure" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TelemetryManifestSource" }),
);

export type TelemetryManifestSource = {
  readonly Azure: ReadonlyArray<AzureScopeItem>;
};

export const TelemetryManifestInfrastructure = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          Azure: AzureInfrastructure,
        }).annotate({ title: "Azure" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "TelemetryManifestInfrastructure" }),
);

export type TelemetryManifestInfrastructure = {
  readonly Azure: AzureInfrastructure;
};

export const LoggingFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(
      optionalRestJsonMember(Schema_Array(Filter).check(isMinLength(1))),
    ),
    DefaultBehavior: optionalKey(optionalRestJsonMember(FilterBehavior)),
  }).annotate({ identifier: "LoggingFilter" }),
);

export type LoggingFilter = {
  readonly Filters?: ReadonlyArray<Filter>;
  readonly DefaultBehavior?: FilterBehavior;
};

export const CreateCentralizationRuleForOrganizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RuleName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern,
      ),
      Rule: CentralizationRule,
      Tags: optionalKey(optionalRestJsonMember(TagMapInput)),
    }),
  );

export type CreateCentralizationRuleForOrganizationInput = {
  readonly RuleName: typeof Schema_String.Type;
  readonly Rule: CentralizationRule;
  readonly Tags?: TagMapInput;
};

export const GetCentralizationRuleForOrganizationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RuleName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern,
          ),
        ),
      ),
      RuleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ),
      ),
      CreatorAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
      CreatedTimeStamp: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      CreatedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      LastUpdateTimeStamp: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      RuleHealth: optionalKey(optionalRestJsonMember(RuleHealth)),
      FailureReason: optionalKey(
        optionalRestJsonMember(CentralizationFailureReason),
      ),
      TagPropagationStatus: optionalKey(
        optionalRestJsonMember(TagPropagationStatus),
      ),
      TagPropagationFailureReason: optionalKey(
        optionalRestJsonMember(TagPropagationFailureReason),
      ),
      ContextGraphStatus: optionalKey(
        optionalRestJsonMember(ContextGraphStatus),
      ),
      CentralizationRule: optionalKey(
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
    Struct({
      RuleIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
      ),
      Rule: CentralizationRule,
    }),
  );

export type UpdateCentralizationRuleForOrganizationInput = {
  readonly RuleIdentifier: typeof Schema_String.Type;
  readonly Rule: CentralizationRule;
};

export const TelemetryManifest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Source: TelemetryManifestSource,
    Infrastructure: optionalKey(
      optionalRestJsonMember(TelemetryManifestInfrastructure),
    ),
  }).annotate({ identifier: "TelemetryManifest" }),
);

export type TelemetryManifest = {
  readonly Source: TelemetryManifestSource;
  readonly Infrastructure?: TelemetryManifestInfrastructure;
};

export const WAFLoggingParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RedactedFields: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FieldToMatch).check(isMaxLength(100)),
      ),
    ),
    LoggingFilter: optionalKey(optionalRestJsonMember(LoggingFilter)),
    LogType: optionalKey(optionalRestJsonMember(WAFLogType)),
  }).annotate({ identifier: "WAFLoggingParameters" }),
);

export type WAFLoggingParameters = {
  readonly RedactedFields?: ReadonlyArray<FieldToMatch>;
  readonly LoggingFilter?: LoggingFilter;
  readonly LogType?: WAFLogType;
};

export const GetConnectorTelemetryManifestResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Manifest: TelemetryManifest,
      Version: Schema_Number.check(Schema_isFinite()),
      LastUpdateTimeStamp: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetConnectorTelemetryManifestResponseContent = {
  readonly Manifest: TelemetryManifest;
  readonly Version: typeof Schema_Number.Type;
  readonly LastUpdateTimeStamp?: typeof Schema_Number.Type;
};

export const PutConnectorTelemetryManifestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConnectorIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_6,
      ),
      Manifest: TelemetryManifest,
      ExpectedVersion: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type PutConnectorTelemetryManifestInput = {
  readonly ConnectorIdentifier: typeof Schema_String.Type;
  readonly Manifest: TelemetryManifest;
  readonly ExpectedVersion?: typeof Schema_Number.Type;
  readonly ClientToken?: typeof Schema_String.Type;
};

export const TelemetryDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DestinationType: optionalKey(optionalRestJsonMember(DestinationType)),
      DestinationPattern: optionalKey(optionalRestJsonMember(Schema_String)),
      RetentionInDays: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(3653).annotate({
              expected: "a value less than or equal to 3653",
            }),
          ),
        ),
      ),
      VPCFlowLogParameters: optionalKey(
        optionalRestJsonMember(VPCFlowLogParameters),
      ),
      CloudtrailParameters: optionalKey(
        optionalRestJsonMember(CloudtrailParameters),
      ),
      ELBLoadBalancerLoggingParameters: optionalKey(
        optionalRestJsonMember(ELBLoadBalancerLoggingParameters),
      ),
      WAFLoggingParameters: optionalKey(
        optionalRestJsonMember(WAFLoggingParameters),
      ),
      LogDeliveryParameters: optionalKey(
        optionalRestJsonMember(LogDeliveryParameters),
      ),
      MskMonitoringParameters: optionalKey(
        optionalRestJsonMember(MskMonitoringParameters),
      ),
      KmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_15,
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
  Struct({
    ResourceType: optionalKey(optionalRestJsonMember(ResourceType)),
    TelemetryType: TelemetryType,
    TelemetrySourceTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(TelemetrySourceType)),
    ),
    DestinationConfiguration: optionalKey(
      optionalRestJsonMember(TelemetryDestinationConfiguration),
    ),
    Scope: optionalKey(optionalRestJsonMember(Schema_String)),
    SelectionCriteria: optionalKey(optionalRestJsonMember(Schema_String)),
    AllowFieldUpdates: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Regions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1))).check(
          isMinLength(1),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    AllRegions: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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
  Struct({
    RuleName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern,
    ),
    Rule: TelemetryRule,
    Tags: optionalKey(optionalRestJsonMember(TagMapInput)),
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
    Struct({
      RuleName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern,
          ),
        ),
      ),
      RuleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ),
      ),
      CreatedTimeStamp: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      LastUpdateTimeStamp: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      TelemetryRule: optionalKey(optionalRestJsonMember(TelemetryRule)),
      HomeRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      IsReplicated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      RegionStatuses: optionalKey(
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
  Struct({
    RuleIdentifier: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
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
